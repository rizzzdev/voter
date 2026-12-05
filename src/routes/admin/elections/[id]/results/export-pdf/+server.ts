import { container } from '$lib/container';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ params, locals }) => {
  if (!locals.user || locals.user.role !== 'ADMIN') {
    return new Response('Unauthorized', { status: 401 });
  }

  const pdfRes = await container.reportService.generateMinutesPdf(params.id);
  if (!pdfRes.success || !pdfRes.data) {
    return new Response(pdfRes.error || 'Gagal membuat berita acara', { status: 404 });
  }

  await container.auditLogService.log({
    userId: locals.user.id,
    action: 'REPORT_EXPORTED',
    details: { electionId: params.id, filename: pdfRes.data.filename }
  });

  return new Response(new Uint8Array(pdfRes.data.content), {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${pdfRes.data.filename}"`,
      'X-Content-Type-Options': 'nosniff'
    }
  });
};
