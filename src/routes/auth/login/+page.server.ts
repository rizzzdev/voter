import { container } from '$lib/container';
import { fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import { rateLimiter } from '$lib/server';
import { dev } from '$app/environment';

const LOGIN_FAIL_LIMIT = 5;
const LOGIN_FAIL_WINDOW_SECONDS = 60;

export const load: PageServerLoad = async ({ parent }) => {
  const { user } = await parent();
  if (user) {
    if (user.mustChangePassword) {
      throw redirect(303, '/auth/change-password');
    }
    if (user.role === 'ADMIN') {
      throw redirect(303, '/admin/dashboard');
    }
    throw redirect(303, '/voter/dashboard');
  }
  return {};
};

export const actions: Actions = {
  login: async ({ request, cookies, getClientAddress }) => {
    let clientIp = '127.0.0.1';
    try {
      clientIp = getClientAddress();
    } catch {
      clientIp = '127.0.0.1';
    }
    const rateLimitKey = `auth_login_fail:${clientIp}`;

    const gate = await rateLimiter.checkBlocked(rateLimitKey, LOGIN_FAIL_LIMIT, LOGIN_FAIL_WINDOW_SECONDS);
    if (!gate.allowed) {
      return fail(429, {
        error: `Terlalu banyak percobaan gagal. Silakan tunggu ${Math.ceil(gate.resetMs / 1000)} detik sebelum mencoba lagi.`
      });
    }

    const formData = await request.formData();
    const username = String(formData.get('username') || '').trim();
    const password = String(formData.get('password') || '');

    if (!username || !password) {
      return fail(400, { error: 'Username dan password wajib diisi' });
    }

    const response = await container.authService.login({ username, password });
    if (!response.success || !response.data) {
      await rateLimiter.recordHit(rateLimitKey, LOGIN_FAIL_WINDOW_SECONDS);
      return fail(401, { error: response.error || 'Username atau password salah' });
    }

    const { token, user } = response.data;

    cookies.set('session_token', token, {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      secure: !dev,
      maxAge: 60 * 60 * 24
    });

    await container.auditLogService.log({
      userId: user.id,
      action: 'LOGIN',
      details: { username: user.username, role: user.role }
    });

    if (user.mustChangePassword) {
      throw redirect(303, '/auth/change-password');
    }

    if (user.role === 'ADMIN') {
      throw redirect(303, '/admin/dashboard');
    }
    throw redirect(303, '/voter/dashboard');
  }
};
