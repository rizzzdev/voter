import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { container } from '$lib/container';
import { logger } from '$lib/server';

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5MB — matches SPEC.md upload ceiling
const ALLOWED_MIME_TYPES = new Set(['image/png', 'image/jpeg', 'image/jpg', 'image/webp']);

/**
 * SECURITY_AUDIT.md #11 — `file.type` is a client-supplied MIME label (from the browser, trivial
 * to spoof from devtools/curl), so it alone can't be trusted to gate what gets written to disk.
 * This checks the actual leading bytes of the upload against each format's real file signature
 * before accepting it — endpoint is admin-only, but this stops an admin account (e.g. one
 * created via #1 before that was fixed) from uploading an SVG/HTML payload mislabeled as image/png.
 */
function matchesImageMagicBytes(buffer: ArrayBuffer, mimeType: string): boolean {
  const bytes = new Uint8Array(buffer.slice(0, 12));
  switch (mimeType) {
    case 'image/png':
      return (
        bytes.length >= 8 &&
        bytes[0] === 0x89 &&
        bytes[1] === 0x50 &&
        bytes[2] === 0x4e &&
        bytes[3] === 0x47 &&
        bytes[4] === 0x0d &&
        bytes[5] === 0x0a &&
        bytes[6] === 0x1a &&
        bytes[7] === 0x0a
      );
    case 'image/jpeg':
    case 'image/jpg':
      return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    case 'image/webp':
      return (
        bytes.length >= 12 &&
        bytes[0] === 0x52 &&
        bytes[1] === 0x49 &&
        bytes[2] === 0x46 &&
        bytes[3] === 0x46 &&
        bytes[8] === 0x57 &&
        bytes[9] === 0x45 &&
        bytes[10] === 0x42 &&
        bytes[11] === 0x50
      );
    default:
      return false;
  }
}

export const POST: RequestHandler = async ({ request, locals }) => {
  if (!locals.user || locals.user.role !== 'ADMIN') {
    return json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Reject oversized bodies before buffering them into memory (1GB VPS resilience).
  const contentLength = Number(request.headers.get('content-length') || '0');
  if (contentLength > MAX_UPLOAD_BYTES) {
    return json({ error: 'Ukuran berkas melebihi batas maksimal 5MB' }, { status: 400 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return json({ error: 'Gagal membaca data unggahan' }, { status: 400 });
  }

  const file = formData.get('file');
  if (!(file instanceof File)) {
    return json({ error: 'Berkas tidak ditemukan pada request' }, { status: 400 });
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    return json({ error: 'Ukuran berkas melebihi batas maksimal 5MB' }, { status: 400 });
  }

  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return json({ error: 'Format berkas harus PNG, JPG, JPEG, atau WebP' }, { status: 400 });
  }

  const buffer = await file.arrayBuffer();

  if (!matchesImageMagicBytes(buffer, file.type)) {
    return json({ error: 'Isi berkas tidak cocok dengan format PNG, JPG, JPEG, atau WebP yang sebenarnya' }, { status: 400 });
  }

  const response = await container.storageService.upload({
    name: file.name,
    type: file.type,
    buffer
  });

  if (!response.success || !response.data) {
    logger.error('File upload failed', { error: response.error });
    return json({ error: response.error || 'Gagal menyimpan berkas' }, { status: 500 });
  }

  return json({
    success: true,
    id: response.data.id,
    url: response.data.url,
    size: response.data.size,
    mimeType: response.data.mimeType
  });
};
