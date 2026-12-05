import { container } from '$lib/container';
import { fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import type { UserType, UserRole, UserStatus } from '$lib/db';
import type { CreateUserDto } from '$lib/modules/user/dto';
import { createUserSchema } from '$lib/modules/user/validator';
import ExcelJS from 'exceljs';
import { Readable } from 'node:stream';
import { generateRandomPassword } from '$lib/server';

const MAX_IMPORT_BYTES = 5 * 1024 * 1024;
const DEFAULT_IMPORT_PASSWORD = 'Murid123!';

const FIELD_ALIASES: Record<string, 'username' | 'fullName' | 'userType' | 'group' | 'password' | 'phone'> = {
  username: 'username',
  fullname: 'fullName',
  nama: 'fullName',
  namalengkap: 'fullName',
  usertype: 'userType',
  tipe: 'userType',
  tipepengguna: 'userType',
  kategori: 'userType',
  group: 'group',
  rombel: 'group',
  kelas: 'group',
  defaultpassword: 'password',
  password: 'password',
  katasandi: 'password',
  phone: 'phone',
  notelp: 'phone',
  nohp: 'phone',
  telepon: 'phone',
  whatsapp: 'phone',
  wa: 'phone'
};

const USER_TYPE_ALIASES: Record<string, UserType> = {
  student: 'STUDENT',
  siswa: 'STUDENT',
  murid: 'STUDENT',
  teacher: 'TEACHER',
  guru: 'TEACHER',
  pendidik: 'TEACHER',
  staff: 'STAFF',
  staf: 'STAFF',
  tatausaha: 'STAFF',
  tu: 'STAFF',
  other: 'OTHER',
  lainnya: 'OTHER',
  komite: 'OTHER'
};

function normalizeKey(key: string): string {
  return key.toLowerCase().trim().replace(/[\s_-]+/g, '');
}

function resolveUserType(raw: string): UserType | null {
  const key = normalizeKey(raw);
  if (USER_TYPE_ALIASES[key]) return USER_TYPE_ALIASES[key];
  const upper = raw.trim().toUpperCase();
  if (upper === 'STUDENT' || upper === 'TEACHER' || upper === 'STAFF' || upper === 'OTHER') return upper;
  return null;
}

interface ImportRowError {
  row: number;
  reason: string;
}

interface ParsedImport {
  validRows: CreateUserDto[];
  errors: ImportRowError[];
  totalRows: number;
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

async function loadDptWorksheet(buffer: Buffer<ArrayBuffer>, ext: string): Promise<ExcelJS.Worksheet> {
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

function parseDptFile(sheet: ExcelJS.Worksheet): ParsedImport {
  const columnFieldMap = new Map<number, 'username' | 'fullName' | 'userType' | 'group' | 'password' | 'phone'>();
  sheet.getRow(1).eachCell({ includeEmpty: false }, (cell, columnNumber) => {
    const canon = FIELD_ALIASES[normalizeKey(cellToString(cell.value))];
    if (canon) columnFieldMap.set(columnNumber, canon);
  });

  const validRows: CreateUserDto[] = [];
  const errors: ImportRowError[] = [];
  const seenUsernames = new Set<string>();
  let totalRows = 0;

  sheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return; // header row

    totalRows++;

    const normalized: Partial<Record<'username' | 'fullName' | 'userType' | 'group' | 'password' | 'phone', string>> = {};
    columnFieldMap.forEach((field, columnNumber) => {
      normalized[field] = cellToString(row.getCell(columnNumber).value).trim();
    });

    const username = normalized.username || '';
    const fullName = normalized.fullName || '';
    const group = normalized.group || '';
    const userTypeRaw = normalized.userType || '';
    const passwordRaw = normalized.password || '';

    if (!username || !fullName || !group || !userTypeRaw) {
      errors.push({ row: rowNumber, reason: 'Kolom wajib (username, fullName, userType, group) tidak lengkap' });
      return;
    }

    const userType = resolveUserType(userTypeRaw);
    if (!userType) {
      errors.push({ row: rowNumber, reason: `userType "${userTypeRaw}" tidak dikenali (gunakan STUDENT/TEACHER/STAFF/OTHER)` });
      return;
    }

    const usernameKey = username.toLowerCase();
    if (seenUsernames.has(usernameKey)) {
      errors.push({ row: rowNumber, reason: `Username "${username}" duplikat di dalam berkas` });
      return;
    }

    const parse = createUserSchema.safeParse({
      username,
      fullName,
      userType,
      group,
      password: passwordRaw || DEFAULT_IMPORT_PASSWORD,
      role: 'VOTER',
      mustChangePassword: true,
      phone: normalized.phone || undefined
    });

    if (!parse.success) {
      errors.push({ row: rowNumber, reason: parse.error.issues[0]?.message || 'Data tidak valid' });
      return;
    }

    seenUsernames.add(usernameKey);
    validRows.push(parse.data);
  });

  return { validRows, errors, totalRows };
}

export const load: PageServerLoad = async ({ url, parent }) => {
  const { user } = await parent();
  if (!user || user.role !== 'ADMIN') throw redirect(303, '/auth/login');

  const page = Number(url.searchParams.get('page')) || 1;
  const search = url.searchParams.get('search') || undefined;
  const userType = (url.searchParams.get('userType') as UserType) || undefined;
  const group = url.searchParams.get('group') || undefined;
  const role = (url.searchParams.get('role') as UserRole) || undefined;
  const status = (url.searchParams.get('status') as UserStatus) || undefined;

  const response = await container.userService.findMany({
    page,
    limit: 10,
    search,
    userType,
    group,
    role,
    status
  });

  // Untuk modal bulk-status: semua user (aktif + nonaktif, supaya bisa reaktivasi massal).
  // Untuk modal bulk-group: hanya user AKTIF (user INACTIVE wajib group kosong).
  const [allUsersRes, activeUsersRes] = await Promise.all([
    container.userService.findMany({ limit: 1000 }),
    container.userService.findMany({ limit: 1000, status: 'ACTIVE' })
  ]);

  return {
    user,
    userData: response.data || { items: [], total: 0, page: 1, limit: 10, totalPages: 1 },
    allUsers: allUsersRes.data?.items || [],
    activeUsers: activeUsersRes.data?.items || [],
    filters: {
      search: search || '',
      userType: userType || '',
      group: group || '',
      role: role || '',
      status: status || ''
    }
  };
};

export const actions: Actions = {
  createUser: async ({ request, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const username = String(formData.get('username') || '').trim();
    const fullName = String(formData.get('fullName') || '').trim();
    const userType = (formData.get('userType') as UserType) || 'STUDENT';
    const group = String(formData.get('group') || '').trim();
    const role = (formData.get('role') as UserRole) || 'VOTER';
    const password = String(formData.get('password') || 'Murid123!');
    const phone = String(formData.get('phone') || '').trim() || undefined;

    const response = await container.userService.create({
      username,
      fullName,
      userType,
      group,
      role,
      password,
      phone,
      mustChangePassword: role === 'VOTER',
      createdBy: user.id
    });

    if (!response.success) {
      return fail(400, { error: response.error || 'Gagal menambahkan pengguna' });
    }

    await container.auditLogService.log({
      userId: user.id,
      action: 'USER_CREATED',
      details: { username, fullName, role }
    });

    return { success: true, message: `Pengguna ${fullName} berhasil dibuat` };
  },

  updateUser: async ({ request, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const id = String(formData.get('id') || '');
    const username = String(formData.get('username') || '').trim();
    const fullName = String(formData.get('fullName') || '').trim();
    const userType = (formData.get('userType') as UserType) || 'STUDENT';
    const group = String(formData.get('group') || '').trim();
    const role = (formData.get('role') as UserRole) || 'VOTER';
    const mustChangePassword = formData.get('mustChangePassword') === 'true';
    const phone = String(formData.get('phone') || '').trim() || null;

    if (!id || !username || !fullName || !group) {
      return fail(400, { error: 'Username, nama lengkap, dan rombel wajib diisi' });
    }

    const response = await container.userService.update(id, {
      username,
      fullName,
      userType,
      group,
      role,
      mustChangePassword,
      phone,
      updatedBy: user.id
    });

    if (!response.success) {
      return fail(400, { error: response.error || 'Gagal memperbarui pengguna' });
    }

    await container.auditLogService.log({
      userId: user.id,
      action: 'USER_UPDATED',
      details: { targetUserId: id, username, fullName, role, group }
    });

    return { success: true, message: `Data pengguna ${fullName} (@${username}) berhasil diperbarui` };
  },

  resetPassword: async ({ request, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const id = String(formData.get('id') || '');
    // Password acak per-reset (bukan konstanta tetap di seluruh sistem) — menutup window
    // pengambilalihan akun antara reset & login pertama pemilik akun, karena penyerang tidak
    // bisa lagi menebak/tahu satu nilai default yang sama untuk semua user.
    const randomPass = generateRandomPassword();

    const response = await container.userService.resetPassword(id, randomPass, user.id);
    if (!response.success) {
      return fail(400, { error: response.error || 'Gagal mereset password' });
    }

    await container.auditLogService.log({
      userId: user.id,
      action: 'PASSWORD_RESET_BY_ADMIN',
      details: { targetUserId: id }
    });

    return { success: true, message: `Password berhasil direset ke "${randomPass}"` };
  },

  importExcel: async ({ request, cookies }) => {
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

    let parsed: ParsedImport;
    try {
      const buffer = Buffer.from(await file.arrayBuffer());
      const sheet = await loadDptWorksheet(buffer, ext);
      parsed = parseDptFile(sheet);
    } catch {
      return fail(400, { error: 'Gagal membaca berkas. Pastikan formatnya sesuai template yang disediakan.' });
    }

    const { validRows, errors, totalRows } = parsed;

    if (validRows.length === 0) {
      return fail(400, {
        error: 'Tidak ada baris valid untuk diimpor',
        totalRows,
        invalidRows: errors.slice(0, 20),
        invalidRowsCount: errors.length
      });
    }

    const taskRes = await container.taskService.startTask('EXCEL_VOTER_IMPORT', validRows.length);
    const task = taskRes.data;

    const createRes = await container.userService.createMany(validRows);
    if (!createRes.success) {
      return fail(500, { error: createRes.error || 'Gagal menyimpan data hasil impor' });
    }

    const imported = createRes.data?.count ?? 0;
    const skippedExisting = validRows.length - imported;

    if (task) {
      await container.taskService.completeTask(task.id, {
        totalRows,
        validRows: validRows.length,
        imported,
        skippedExisting,
        invalidRows: errors.length
      });
    }

    await container.auditLogService.log({
      userId: user.id,
      action: 'DPT_IMPORTED',
      details: { fileName: file.name, totalRows, imported, skippedExisting, invalidRows: errors.length, taskId: task?.id }
    });

    let message = `Berhasil menambahkan ${imported} pemilih baru dari ${totalRows} baris berkas.`;
    if (skippedExisting > 0) message += ` ${skippedExisting} baris dilewati karena username sudah terdaftar.`;
    if (errors.length > 0) message += ` ${errors.length} baris tidak valid dilewati.`;

    return {
      success: true,
      importTask: task,
      imported,
      totalRows,
      skippedExisting,
      invalidRows: errors.slice(0, 20),
      invalidRowsCount: errors.length,
      message
    };
  },

  deleteUser: async ({ request, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const id = String(formData.get('id') || '');

    const response = await container.userService.softDelete(id, user.id);
    if (!response.success) {
      return fail(400, { error: response.error || 'Gagal menghapus pengguna' });
    }

    return { success: true };
  },

  updateStatus: async ({ request, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const id = String(formData.get('id') || '');
    const status = (formData.get('status') as UserStatus) || 'ACTIVE';

    const result = await applyStatusChange(id, status, user.id);
    if (!result.success) {
      return fail(400, { error: result.error || 'Gagal memperbarui status pengguna' });
    }

    await container.auditLogService.log({
      userId: user.id,
      action: 'USER_STATUS_UPDATED',
      details: { targetUserId: id, status }
    });

    return {
      success: true,
      message: status === 'INACTIVE' ? 'Pengguna berhasil dinonaktifkan' : 'Pengguna berhasil diaktifkan kembali'
    };
  },

  bulkUpdateStatus: async ({ request, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const status = (formData.get('status') as UserStatus) || 'ACTIVE';
    const userIds = formData
      .getAll('userIds')
      .map((entry) => String(entry))
      .filter((entry) => entry.length > 0);

    if (userIds.length === 0) {
      return fail(400, { error: 'Silakan pilih minimal satu pengguna' });
    }

    let successCount = 0;
    for (const id of userIds) {
      const result = await applyStatusChange(id, status, user.id);
      if (result.success) successCount++;
    }

    await container.auditLogService.log({
      userId: user.id,
      action: 'USER_BULK_STATUS_UPDATED',
      details: { requested: userIds.length, updated: successCount, status }
    });

    return {
      success: true,
      bulkStatusSuccess: true,
      message: `Berhasil memperbarui status ${successCount} dari ${userIds.length} pengguna.`
    };
  },

  bulkUpdateGroup: async ({ request, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const group = String(formData.get('group') || '').trim();
    const userIds = formData
      .getAll('userIds')
      .map((entry) => String(entry))
      .filter((entry) => entry.length > 0);

    if (!group) {
      return fail(400, { error: 'Rombel / grup tujuan wajib diisi' });
    }
    if (userIds.length === 0) {
      return fail(400, { error: 'Silakan pilih minimal satu pengguna' });
    }

    let successCount = 0;
    for (const id of userIds) {
      const result = await container.userService.update(id, { group, updatedBy: user.id });
      if (result.success) successCount++;
    }

    await container.auditLogService.log({
      userId: user.id,
      action: 'USER_BULK_GROUP_UPDATED',
      details: { requested: userIds.length, updated: successCount, group }
    });

    return {
      success: true,
      bulkGroupSuccess: true,
      message: `Berhasil memperbarui grup ${successCount} dari ${userIds.length} pengguna menjadi "${group}".`
    };
  }
};

// Dipakai oleh updateStatus (single) & bulkUpdateStatus (loop) — satu tempat untuk 3 langkah
// orkestrasi cross-domain saat status berubah ke INACTIVE: kosongkan group, paksa logout semua
// sesi aktif, dan cabut baris DPT yang belum coblos (baris yang sudah coblos sengaja dibiarkan,
// itu jejak audit historis). Saat kembali ke ACTIVE, group TETAP kosong (admin isi ulang manual).
async function applyStatusChange(
  id: string,
  status: UserStatus,
  actorId: string
): Promise<{ success: boolean; error?: string }> {
  const updateRes = await container.userService.update(
    id,
    status === 'INACTIVE' ? { status, group: null, updatedBy: actorId } : { status, updatedBy: actorId }
  );
  if (!updateRes.success) {
    return { success: false, error: updateRes.error };
  }

  if (status === 'INACTIVE') {
    await container.authService.destroySessionsByUserId(id);
    await container.eligibilityService.softDeleteAllForUser(id, actorId);
  }

  return { success: true };
}
