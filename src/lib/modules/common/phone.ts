/**
 * Menerima 08xxx / +628xxx / 628xxx (boleh ada spasi, strip, atau kurung), mengembalikan
 * bentuk baku 628xxxxxxxxx. Mengembalikan null kalau nomornya tidak bisa dikenali sebagai
 * nomor Indonesia yang wajar (dipakai untuk validasi field phone di User & fitur WA Blast).
 */
export function normalizeIndonesianPhone(raw: string): string | null {
  const digitsOnly = raw.replace(/[\s\-().]/g, '').replace(/^\+/, '');

  let normalized: string;
  if (digitsOnly.startsWith('62')) {
    normalized = digitsOnly;
  } else if (digitsOnly.startsWith('0')) {
    normalized = `62${digitsOnly.slice(1)}`;
  } else {
    return null;
  }

  if (!/^62\d{8,13}$/.test(normalized)) {
    return null;
  }

  return normalized;
}
