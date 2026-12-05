import ExcelJS from 'exceljs';
import { container } from '$lib/container';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ params, locals }) => {
  if (!locals.user || locals.user.role !== 'ADMIN') {
    return new Response('Unauthorized', { status: 401 });
  }

  const electionRes = await container.electionService.findById(params.id);
  if (!electionRes.success || !electionRes.data) {
    return new Response('Pemilihan tidak ditemukan', { status: 404 });
  }
  const election = electionRes.data;

  const eligRes = await container.eligibilityService.findMany({
    electionId: params.id,
    page: 1,
    limit: 100000
  });
  const items = eligRes.data?.items || [];

  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('DPT');

  sheet.columns = [
    { header: 'username', key: 'username', width: 20 },
    { header: 'nama', key: 'nama', width: 28 },
    { header: 'token', key: 'token', width: 12 },
    { header: 'status', key: 'status', width: 16 },
    { header: 'waktuMemilih', key: 'waktuMemilih', width: 22 }
  ];
  sheet.getRow(1).font = { bold: true };

  sheet.addRows(
    items.map((item) => ({
      username: item.user?.username || '',
      nama: item.user?.fullName || '',
      token: item.token || '',
      status: item.hasVoted ? 'Sudah Memilih' : 'Belum Memilih',
      waktuMemilih: item.votedAt ? new Date(item.votedAt).toISOString() : ''
    }))
  );

  const buffer = await workbook.xlsx.writeBuffer();
  const safeTitle = election.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase();

  return new Response(buffer, {
    status: 200,
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': `attachment; filename="dpt-${safeTitle}.xlsx"`,
      'X-Content-Type-Options': 'nosniff'
    }
  });
};
