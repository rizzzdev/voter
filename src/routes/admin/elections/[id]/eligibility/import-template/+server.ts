import ExcelJS from 'exceljs';
import type { RequestHandler } from './$types';

const TEMPLATE_ROWS = [{ username: 'murid.andi' }, { username: 'guru.rahmat' }, { username: 'staf.dewi' }];

export const GET: RequestHandler = async ({ locals }) => {
  if (!locals.user || locals.user.role !== 'ADMIN') {
    return new Response('Unauthorized', { status: 401 });
  }

  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('DPT Import');

  sheet.columns = [{ header: 'username', key: 'username', width: 20 }];
  sheet.getRow(1).font = { bold: true };
  sheet.addRows(TEMPLATE_ROWS);

  const buffer = await workbook.xlsx.writeBuffer();

  return new Response(buffer, {
    status: 200,
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': 'attachment; filename="template-import-dpt-election.xlsx"',
      'X-Content-Type-Options': 'nosniff'
    }
  });
};
