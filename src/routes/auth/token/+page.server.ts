import { container } from '$lib/container';
import { fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import { rateLimiter } from '$lib/server';
import { dev } from '$app/environment';

const TOKEN_FAIL_LIMIT = 5;
const TOKEN_FAIL_WINDOW_SECONDS = 60;

export const load: PageServerLoad = async ({ url }) => {
  // Sesi aktif apa pun sudah ditutup di hooks.server.ts sebelum load ini jalan — halaman ini
  // selalu tampil sebagai pintu masuk token yang bersih, tidak lagi melempar ke dashboard.
  // Pesan error dari redirect login token via URL (/voter/vote?token=...) yang gagal —
  // supaya peringatannya sama persis dengan submit token langsung di halaman ini.
  const error = url.searchParams.get('error') || undefined;
  return { error };
};

export const actions: Actions = {
  loginWithToken: async ({ request, cookies, getClientAddress }) => {
    let clientIp = '127.0.0.1';
    try {
      clientIp = getClientAddress();
    } catch {
      clientIp = '127.0.0.1';
    }
    const rateLimitKey = `auth_token_fail:${clientIp}`;

    const gate = await rateLimiter.checkBlocked(rateLimitKey, TOKEN_FAIL_LIMIT, TOKEN_FAIL_WINDOW_SECONDS);
    if (!gate.allowed) {
      return fail(429, {
        error: `Terlalu banyak percobaan gagal. Silakan tunggu ${Math.ceil(gate.resetMs / 1000)} detik sebelum mencoba lagi.`
      });
    }

    const formData = await request.formData();
    const token = String(formData.get('token') || '').trim();

    if (!token) {
      return fail(400, { error: 'Token wajib diisi' });
    }

    const response = await container.authService.loginWithToken({ token });
    if (!response.success || !response.data) {
      await rateLimiter.recordHit(rateLimitKey, TOKEN_FAIL_WINDOW_SECONDS);
      return fail(401, { error: response.error || 'Token tidak valid' });
    }

    const { token: sessionToken, user } = response.data;

    cookies.set('session_token', sessionToken, {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      secure: !dev,
      maxAge: 60 * 60 * 24
    });

    await container.auditLogService.log({
      userId: user.id,
      action: 'LOGIN_TOKEN',
      details: { electionId: user.electionId }
    });

    throw redirect(303, '/voter/vote');
  }
};
