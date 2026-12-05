import ExcelJS from 'exceljs';
import type { RequestHandler } from './$types';

const TEMPLATE_ROWS = [
  { username: 'murid.andi', fullName: 'Andi Wijaya', userType: 'STUDENT', group: 'XII MIPA 1', defaultPassword: 'Murid123!', phone: '081234567890' },
  { username: 'guru.rahmat', fullName: 'Rahmat Hidayat', userType: 'TEACHER', group: 'Guru', defaultPassword: 'Murid123!', phone: '6281234567891' },
  { username: 'staf.dewi', fullName: 'Dewi Lestari', userType: 'STAFF', group: 'Tata Usaha', defaultPassword: '', phone: '' }
];

export const GET: RequestHandler = async ({ locals }) => {
  if (!locals.user || locals.user.role !== 'ADMIN') {
    return new Response('Unauthorized', { status: 401 });
  }

  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('DPT');

  sheet.columns = [
    { header: 'username', key: 'username', width: 18 },
    { header: 'fullName', key: 'fullName', width: 22 },
    { header: 'userType', key: 'userType', width: 12 },
    { header: 'group', key: 'group', width: 16 },
    { header: 'defaultPassword', key: 'defaultPassword', width: 16 },
    { header: 'phone', key: 'phone', width: 16 }
  ];
  sheet.getRow(1).font = { bold: true };
  sheet.addRows(TEMPLATE_ROWS);

  const buffer = await workbook.xlsx.writeBuffer();

  return new Response(buffer, {
    status: 200,
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': 'attachment; filename="template-import-dpt.xlsx"',
      'X-Content-Type-Options': 'nosniff'
    }
  });
};
