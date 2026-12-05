import { promises as fs } from 'node:fs';
import path from 'node:path';
import type { RequestHandler } from './$types';

const MIME_TYPES: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.gif': 'image/gif',
  '.pdf': 'application/pdf',
  '.csv': 'text/csv; charset=utf-8',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.json': 'application/json'
};

export const GET: RequestHandler = async ({ params }) => {
  if (!params.file) {
    return new Response('Bad Request: File path required', { status: 400 });
  }

  // Prevent path traversal attacks (OWASP A01 / A03)
  const safeFileName = path.basename(params.file);

  // Resolve upload directory with Windows/Docker compatibility
  const rawDir = process.env.UPLOAD_DIR || './uploads';
  const uploadDir =
    process.platform === 'win32' && rawDir.startsWith('/app/')
      ? path.resolve(process.cwd(), 'uploads')
      : path.resolve(process.cwd(), rawDir);

  const filePath = path.resolve(uploadDir, safeFileName);

  // Ensure resolved path is strictly within uploadDir
  if (!filePath.startsWith(uploadDir)) {
    return new Response('Forbidden: Access Denied', { status: 403 });
  }

  try {
    const fileBuffer = await fs.readFile(filePath);
    const ext = path.extname(safeFileName).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    return new Response(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=86400',
        'X-Content-Type-Options': 'nosniff'
      }
    });
  } catch (err: unknown) {
    return new Response('File Not Found', {
      status: 404,
      headers: {
        'X-Content-Type-Options': 'nosniff'
      }
    });
  }
};
