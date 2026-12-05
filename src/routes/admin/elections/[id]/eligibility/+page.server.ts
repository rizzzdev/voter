import { container } from '$lib/container';
import { fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import type { UserType } from '$lib/db';
import ExcelJS from 'exceljs';
import { Readable } from 'node:stream';
import { DEFAULT_WA_BLAST_TEMPLATE, renderWaBlastTemplate, getWaBlastSapaan, formatToWIB } from '$lib/modules';

const WA_BLAST_SEND_DELAY_MS = 1200;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const MAX_IMPORT_BYTES = 5 * 1024 * 1024;
const USERNAME_HEADER_ALIASES = new Set(['username', 'user', 'akun', 'namapengguna']);

function normalizeHeaderKey(key: string): string {
  return key.toLowerCase().trim().replace(/[\s_-]+/g, '');
}

function cellToString(value: ExcelJS.CellValue): string {
  if (value === null || value === undefined) return '';
  if (value instanceof Date) return value.toISOString();
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return String(value);
  }
  if ('richText' in value) return value.richText.map((part) => part.text).join('');
  if ('text' in value) return value.text;
  if ('result' in value) return cellToString(value.result ?? '');
  return '';
}

async function loadWorksheet(buffer: Buffer<ArrayBuffer>, ext: string): Promise<ExcelJS.Worksheet> {
  const workbook = new ExcelJS.Workbook();
  if (ext === 'csv') {
    return await workbook.csv.read(Readable.from(buffer));
  }
  // exceljs's own type declarations shadow the global `Buffer` with `interface Buffer extends ArrayBuffer {}`,
  // which conflicts with @types/node's generic Buffer — pass the underlying ArrayBuffer to satisfy both.
  await workbook.xlsx.load(buffer.buffer);
  const worksheet = workbook.worksheets[0];
  if (!worksheet) throw new Error('Berkas tidak memiliki sheet data');
  return worksheet;
}

function parseUsernameFile(sheet: ExcelJS.Worksheet): { usernames: string[]; totalRows: number } {
  let usernameColumn: number | null = null;
  sheet.getRow(1).eachCell({ includeEmpty: false }, (cell, columnNumber) => {
    if (usernameColumn === null && USERNAME_HEADER_ALIASES.has(normalizeHeaderKey(cellToString(cell.value)))) {
      usernameColumn = columnNumber;
    }
  });

  // Tidak ada header yang cocok — anggap kolom pertama sebagai username (file sesederhana mungkin).
  const targetColumn = usernameColumn ?? 1;

  const usernames: string[] = [];
  let totalRows = 0;

  sheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1 && usernameColumn !== null) return; // baris header beneran, lewati
    const value = cellToString(row.getCell(targetColumn).value).trim();
    if (!value) return;
    totalRows++;
    usernames.push(value);
  });

  return { usernames, totalRows };
}

export const load: PageServerLoad = async ({ params, url, parent }) => {
  const { user } = await parent();
  if (!user || user.role !== 'ADMIN') throw redirect(303, '/auth/login');

  const electionRes = await container.electionService.findById(params.id);
  if (!electionRes.success || !electionRes.data) throw redirect(303, '/admin/elections');

  const page = Number(url.searchParams.get('page')) || 1;
  const search = url.searchParams.get('search') || undefined;
  const userType = (url.searchParams.get('userType') as UserType) || undefined;
  const hasVotedParam = url.searchParams.get('hasVoted');
  const hasVoted = hasVotedParam !== null && hasVotedParam !== '' ? hasVotedParam === 'true' : undefined;

  const eligRes = await container.eligibilityService.findMany({
    electionId: params.id,
    page,
    limit: 10,
    search,
    userType,
    hasVoted
  });

  // Load available users not yet in DPT for modal selection (excludes users already registered in this election)
  // Hanya user AKTIF yang boleh ditawarkan sebagai calon pemilih baru.
  const allUsersRes = await container.userService.findMany({ limit: 500, status: 'ACTIVE' });
  const registeredRes = await container.eligibilityService.findMany({ electionId: params.id, page: 1, limit: 10000 });
  const registeredUserIds = new Set((registeredRes.data?.items || []).map((item) => item.userId));
  const allUsers = (allUsersRes.data?.items || []).filter((candidate) => !registeredUserIds.has(candidate.id));

  // Kandidat untuk modal "Hapus Massal" — hanya baris yang belum memberikan suara yang boleh dihapus.
  const deletableEligibility = (registeredRes.data?.items || []).filter((item) => !item.hasVoted);

  // Kandidat untuk modal "Kirim WA Blast" — belum coblos DAN punya nomor HP terdaftar
  // (link login token yang dikirim ke DPT yang sudah coblos cuma jadi jalan buntu).
  const waBlastCandidates = deletableEligibility.filter((item) => !!item.user?.phone);
  const noPhoneCount = deletableEligibility.length - waBlastCandidates.length;

  const waBlastSettingRes = await container.waBlastService.getSetting();
  const waBlastSetting = waBlastSettingRes.data || null;
  const election = electionRes.data;

  return {
    user,
    election,
    eligibilityData: eligRes.data || { items: [], total: 0, page: 1, limit: 10, totalPages: 1 },
    allUsers,
    deletableEligibility,
    waBlastCandidates,
    noPhoneCount,
    waBlastConfigured: !!waBlastSetting,
    hasElectionOverride: !!election.waBlastTemplate,
    effectiveWaBlastTemplate: election.waBlastTemplate || waBlastSetting?.defaultTemplate || DEFAULT_WA_BLAST_TEMPLATE,
    globalDefaultTemplate: waBlastSetting?.defaultTemplate || null,
    filters: {
      search: search || '',
      userType: userType || '',
      hasVoted: hasVotedParam || ''
    }
  };
};

export const actions: Actions = {
  addVoter: async ({ request, params, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const userIds = formData
      .getAll('userIds')
      .map((entry) => String(entry))
      .filter((entry) => entry.length > 0);

    if (userIds.length === 0) {
      return fail(400, { error: 'Silakan pilih minimal satu pemilih yang akan didaftarkan' });
    }

    const failures: { userId: string; reason: string }[] = [];
    let registeredCount = 0;

    for (const userId of userIds) {
      const response = await container.eligibilityService.register({
        electionId: params.id,
        userId,
        createdBy: user.id
      });

      if (response.success) {
        registeredCount++;
      } else {
        failures.push({ userId, reason: response.error || 'Gagal mendaftarkan' });
      }
    }

    if (registeredCount === 0) {
      return fail(400, {
        error:
          userIds.length === 1
            ? failures[0]?.reason || 'Gagal mendaftarkan pemilih ke DPT'
            : `Semua ${userIds.length} pemilih gagal didaftarkan (kemungkinan sudah terdaftar).`,
        failures
      });
    }

    await container.auditLogService.log({
      userId: user.id,
      action: 'DPT_BULK_REGISTERED',
      details: { electionId: params.id, requested: userIds.length, registered: registeredCount, failed: failures.length }
    });

    let message = `Berhasil mendaftarkan ${registeredCount} dari ${userIds.length} pemilih ke DPT.`;
    if (failures.length > 0) message += ` ${failures.length} gagal (kemungkinan sudah terdaftar).`;

    return { success: true, registeredCount, requestedCount: userIds.length, failures, message };
  },

  importDpt: async ({ request, params, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const file = formData.get('file');

    if (!(file instanceof File) || file.size === 0) {
      return fail(400, { error: 'Silakan pilih berkas Excel (.xlsx) atau CSV untuk diimpor' });
    }

    if (file.size > MAX_IMPORT_BYTES) {
      return fail(400, { error: 'Ukuran berkas melebihi batas maksimal 5MB' });
    }

    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!ext || !['xlsx', 'csv'].includes(ext)) {
      return fail(400, { error: 'Format berkas harus .xlsx atau .csv' });
    }

    let usernames: string[];
    let totalRows: number;
    try {
      const buffer = Buffer.from(await file.arrayBuffer());
      const sheet = await loadWorksheet(buffer, ext);
      ({ usernames, totalRows } = parseUsernameFile(sheet));
    } catch {
      return fail(400, { error: 'Gagal membaca berkas. Pastikan berkas berisi kolom username.' });
    }

    if (usernames.length === 0) {
      return fail(400, { error: 'Tidak ada username yang ditemukan di dalam berkas' });
    }

    const notFound: string[] = [];
    const alreadyRegistered: string[] = [];
    let registeredCount = 0;

    for (const username of usernames) {
      const userLookup = await container.userService.findByUsername(username);
      if (!userLookup.success || !userLookup.data) {
        notFound.push(username);
        continue;
      }

      const response = await container.eligibilityService.register({
        electionId: params.id,
        userId: userLookup.data.id,
        createdBy: user.id
      });

      if (response.success) {
        registeredCount++;
      } else {
        alreadyRegistered.push(username);
      }
    }

    await container.auditLogService.log({
      userId: user.id,
      action: 'DPT_EXCEL_IMPORTED',
      details: {
        electionId: params.id,
        fileName: file.name,
        totalRows,
        registered: registeredCount,
        notFound: notFound.length,
        alreadyRegistered: alreadyRegistered.length
      }
    });

    let message = `Berhasil mendaftarkan ${registeredCount} dari ${totalRows} baris ke DPT.`;
    if (alreadyRegistered.length > 0) message += ` ${alreadyRegistered.length} sudah terdaftar sebelumnya.`;
    if (notFound.length > 0) message += ` ${notFound.length} username tidak ditemukan.`;

    return {
      success: true,
      importDptSuccess: true,
      totalRows,
      registeredCount,
      notFound: notFound.slice(0, 20),
      notFoundCount: notFound.length,
      alreadyRegisteredCount: alreadyRegistered.length,
      message
    };
  },

  resetAllTokens: async ({ params, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const pendingRes = await container.eligibilityService.findMany({
      electionId: params.id,
      page: 1,
      limit: 10000,
      hasVoted: false
    });
    const targets = pendingRes.data?.items || [];

    if (targets.length === 0) {
      return fail(400, {
        error: 'Tidak ada pemilih dengan token yang bisa direset (DPT kosong atau semua sudah memberikan suara)'
      });
    }

    let resetCount = 0;
    for (const item of targets) {
      const response = await container.eligibilityService.resetToken(item.id);
      if (response.success) resetCount++;
    }

    const votedRes = await container.eligibilityService.findMany({
      electionId: params.id,
      page: 1,
      limit: 1,
      hasVoted: true
    });
    const votedCount = votedRes.data?.total || 0;

    await container.auditLogService.log({
      userId: user.id,
      action: 'DPT_TOKEN_RESET_ALL',
      details: { electionId: params.id, resetCount, votedCount }
    });

    return {
      success: true,
      resetAllSuccess: true,
      resetCount,
      votedCount,
      message:
        votedCount > 0
          ? `Berhasil mereset ${resetCount} token pemilih. ${votedCount} pemilih yang sudah memberikan suara tidak terpengaruh.`
          : `Berhasil mereset ${resetCount} token pemilih.`
    };
  },

  resetToken: async ({ request, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const id = String(formData.get('id') || '');

    const response = await container.eligibilityService.resetToken(id);
    if (!response.success || !response.data) {
      return fail(400, { error: response.error || 'Gagal mereset token pemilih' });
    }

    await container.auditLogService.log({
      userId: user.id,
      action: 'DPT_TOKEN_RESET',
      details: { eligibilityId: id }
    });

    return { success: true, newToken: response.data.token };
  },

  removeVoter: async ({ request, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const id = String(formData.get('id') || '');

    const response = await container.eligibilityService.softDelete(id, user.id);
    if (!response.success) {
      return fail(400, { error: response.error || 'Gagal menghapus pemilih dari DPT' });
    }

    return { success: true };
  },

  bulkRemoveVoters: async ({ request, params, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const ids = formData
      .getAll('ids')
      .map((entry) => String(entry))
      .filter((entry) => entry.length > 0);

    if (ids.length === 0) {
      return fail(400, { error: 'Silakan pilih minimal satu pemilih yang akan dihapus' });
    }

    let removedCount = 0;
    for (const id of ids) {
      const response = await container.eligibilityService.softDelete(id, user.id);
      if (response.success) removedCount++;
    }

    if (removedCount === 0) {
      return fail(400, { error: `Semua ${ids.length} pemilih gagal dihapus dari DPT.` });
    }

    await container.auditLogService.log({
      userId: user.id,
      action: 'DPT_BULK_REMOVED',
      details: { electionId: params.id, requested: ids.length, removed: removedCount }
    });

    let message = `Berhasil menghapus ${removedCount} dari ${ids.length} pemilih dari DPT.`;
    if (removedCount < ids.length) message += ` ${ids.length - removedCount} gagal dihapus.`;

    return { success: true, bulkRemoveSuccess: true, removedCount, requestedCount: ids.length, message };
  },

  sendWaBlast: async ({ request, params, cookies, url }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const settingRes = await container.waBlastService.getSetting();
    if (!settingRes.data) {
      return fail(400, { error: 'Fonnte API key belum diatur. Atur dulu di menu Pengaturan.' });
    }

    const formData = await request.formData();
    const template = String(formData.get('template') || '').trim();
    const eligibilityIds = formData
      .getAll('eligibilityIds')
      .map((entry) => String(entry))
      .filter((entry) => entry.length > 0);

    if (!template) {
      return fail(400, { error: 'Redaksi pesan wajib diisi' });
    }
    if (eligibilityIds.length === 0) {
      return fail(400, { error: 'Silakan pilih minimal satu pemilih untuk dikirimi WA' });
    }

    const electionRes = await container.electionService.findById(params.id);
    if (!electionRes.success || !electionRes.data) {
      return fail(404, { error: 'Pemilihan tidak ditemukan' });
    }
    const election = electionRes.data;

    // Simpan sebagai redaksi khusus election ini — dipakai lagi sebagai default textarea saat
    // modal ini dibuka berikutnya.
    await container.electionService.update(params.id, { waBlastTemplate: template, updatedBy: user.id });

    // Ambil ulang data DPT dari server (jangan percaya nama/telepon/token kiriman client) —
    // hanya id yang dipakai untuk menentukan siapa yang dipilih.
    const eligibilityRes = await container.eligibilityService.findMany({
      electionId: params.id,
      page: 1,
      limit: 10000,
      hasVoted: false
    });
    const eligibleRows = eligibilityRes.data?.items || [];
    const selectedIds = new Set(eligibilityIds);
    const targets = eligibleRows.filter((item) => selectedIds.has(item.id) && !!item.user?.phone && !!item.token);

    if (targets.length === 0) {
      return fail(400, { error: 'Tidak ada pemilih terpilih yang memiliki nomor HP terdaftar' });
    }

    const jadwal = `${formatToWIB(election.startDate)} - ${formatToWIB(election.endDate)}`;
    let sent = 0;
    const failures: { name: string; phone: string; reason: string }[] = [];

    for (let i = 0; i < targets.length; i++) {
      const item = targets[i];
      const phone = item.user!.phone!;
      const link = `${url.origin}/voter/vote?token=${item.token}`;
      const message = renderWaBlastTemplate(template, {
        sapaan: getWaBlastSapaan(item.user!.userType),
        nama: item.user!.fullName,
        link,
        election: election.title,
        jadwal
      });

      const sendRes = await container.waBlastService.sendMessage(phone, message);
      if (sendRes.success) {
        sent++;
      } else {
        failures.push({ name: item.user!.fullName, phone, reason: sendRes.error || 'Gagal mengirim' });
      }

      if (i < targets.length - 1) {
        await sleep(WA_BLAST_SEND_DELAY_MS);
      }
    }

    await container.auditLogService.log({
      userId: user.id,
      action: 'WA_BLAST_SENT',
      details: { electionId: params.id, requested: targets.length, sent, failed: failures.length }
    });

    let message = `Berhasil mengirim WA ke ${sent} dari ${targets.length} pemilih.`;
    if (failures.length > 0) message += ` ${failures.length} gagal dikirim.`;

    return {
      success: true,
      waBlastSuccess: true,
      sent,
      failed: failures.length,
      requested: targets.length,
      failures,
      message
    };
  }
};
