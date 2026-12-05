import { container } from '$lib/container';
import { fail } from '@sveltejs/kit';
import type { Actions } from './$types';
import type { UserType } from '$lib/db';
import { rateLimiter, getServerEnv } from '$lib/server';
import { timingSafeEqual } from 'node:crypto';

const SECRET_FAIL_LIMIT = 5;
const SECRET_FAIL_WINDOW_SECONDS = 60;

/**
 * Constant-time string compare — mencegah timing attack yang bisa menebak SESSION_SECRET
 * karakter demi karakter dari selisih waktu respons. Panjang beda -> langsung false (link
 * timingSafeEqual mensyaratkan buffer sama panjang), kebocoran info panjang diterima karena
 * SESSION_SECRET selalu string acak panjang, bukan sesuatu yang berarti kalau panjangnya bocor.
 */
function secureCompare(a: string, b: string): boolean {
  const bufferA = Buffer.from(a);
  const bufferB = Buffer.from(b);
  if (bufferA.length !== bufferB.length) return false;
  return timingSafeEqual(bufferA, bufferB);
}

/**
 * Verifikasi ulang secret key terhadap REGISTRATION_SECRET (env var khusus, TERPISAH dari
 * SESSION_SECRET — dulu sempat reuse SESSION_SECRET di sini, tapi itu berarti secret yang
 * disebar ke panitia/calon pendaftar sama dengan kunci penurunan enkripsi secret-box DB, lihat
 * src/lib/server/secret-box.ts), dipakai di KEDUA action (verifySecret DAN createUser). Gerbang
 * di UI cuma kenyamanan tampilan — otoritas sebenarnya selalu di sini, supaya membuka form lewat
 * F12 devtools (tanpa pernah tahu secret aslinya) tidak berguna: field tersembunyi `secretKey`
 * di form registrasi tetap harus berisi nilai yang benar saat disubmit, dan itu divalidasi ulang
 * di server, bukan dipercaya dari state client manapun.
 */
function isValidSecret(candidate: string): boolean {
  if (!candidate) return false;
  return secureCompare(candidate, getServerEnv().REGISTRATION_SECRET);
}

export const actions: Actions = {
  verifySecret: async ({ request, getClientAddress }) => {
    let clientIp = '127.0.0.1';
    try {
      clientIp = getClientAddress();
    } catch {
      clientIp = '127.0.0.1';
    }
    const rateLimitKey = `auth_register_secret_fail:${clientIp}`;

    const gate = await rateLimiter.checkBlocked(rateLimitKey, SECRET_FAIL_LIMIT, SECRET_FAIL_WINDOW_SECONDS);
    if (!gate.allowed) {
      return fail(429, {
        error: `Terlalu banyak percobaan gagal. Silakan tunggu ${Math.ceil(gate.resetMs / 1000)} detik sebelum mencoba lagi.`
      });
    }

    const formData = await request.formData();
    const secretKey = String(formData.get('secretKey') || '');

    if (!isValidSecret(secretKey)) {
      await rateLimiter.recordHit(rateLimitKey, SECRET_FAIL_WINDOW_SECONDS);
      return fail(403, { error: 'Secret key tidak valid' });
    }

    return { secretVerified: true };
  },

  createUser: async ({ request, getClientAddress }) => {
    let clientIp = '127.0.0.1';
    try {
      clientIp = getClientAddress();
    } catch {
      clientIp = '127.0.0.1';
    }
    const rateLimitKey = `auth_register_secret_fail:${clientIp}`;

    const gate = await rateLimiter.checkBlocked(rateLimitKey, SECRET_FAIL_LIMIT, SECRET_FAIL_WINDOW_SECONDS);
    if (!gate.allowed) {
      return fail(429, {
        error: `Terlalu banyak percobaan gagal. Silakan tunggu ${Math.ceil(gate.resetMs / 1000)} detik sebelum mencoba lagi.`
      });
    }

    const formData = await request.formData();
    const secretKey = String(formData.get('secretKey') || '');

    // Re-validasi wajib: tidak pernah percaya bahwa gerbang sudah "dilewati" sebelumnya di
    // client — secret key yang SAMA dan BENAR harus ikut disubmit lagi di sini.
    if (!isValidSecret(secretKey)) {
      await rateLimiter.recordHit(rateLimitKey, SECRET_FAIL_WINDOW_SECONDS);
      return fail(403, { error: 'Secret key tidak valid atau sudah berubah. Muat ulang halaman dan verifikasi kembali.' });
    }

    const username = String(formData.get('username') || '').trim();
    const fullName = String(formData.get('fullName') || '').trim();
    const userType = (formData.get('userType') as UserType) || 'STUDENT';
    const group = String(formData.get('group') || '').trim();
    const password = String(formData.get('password') || '');

    // Role SELALU 'VOTER' di jalur self-registrasi ini — jangan pernah baca role dari form
    // data (client-controlled). Akun ADMIN hanya boleh dibuat lewat /admin/users, yang sudah
    // punya guard `role !== 'ADMIN'` di server.
    const result = await container.userService.create({
      username,
      fullName,
      userType,
      group,
      role: 'VOTER',
      password,
      mustChangePassword: false
    });

    if (!result.success) {
      return fail(400, { error: result.error || 'Gagal membuat akun', secretVerified: true });
    }

    await container.auditLogService.log({
      action: 'USER_SELF_REGISTERED_VIA_SECRET',
      details: { username, fullName, role: 'VOTER' },
      ipAddress: clientIp,
      userAgent: request.headers.get('user-agent') || undefined
    });

    return { success: true, secretVerified: true, message: `Akun ${fullName} (@${username}) berhasil dibuat.` };
  }
};
