import { container } from '$lib/container';
import { fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async ({ parent }) => {
  const { user } = await parent();
  if (!user) {
    throw redirect(303, '/auth/login');
  }
  return { user };
};

export const actions: Actions = {
  default: async ({ request, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user) {
      return fail(401, { error: 'Sesi telah berakhir, silakan login kembali' });
    }

    const formData = await request.formData();
    const oldPassword = String(formData.get('oldPassword') || '');
    const newPassword = String(formData.get('newPassword') || '');
    const confirmPassword = String(formData.get('confirmPassword') || '');

    if (newPassword.length < 6) {
      return fail(400, { error: 'Password baru minimal harus 6 karakter' });
    }

    if (newPassword !== confirmPassword) {
      return fail(400, { error: 'Konfirmasi password baru tidak cocok' });
    }

    const response = await container.authService.changePassword({
      userId: user.id,
      oldPassword,
      newPassword,
      confirmPassword
    });

    if (!response.success) {
      return fail(400, { error: response.error || 'Gagal mengubah kata sandi' });
    }

    await container.auditLogService.log({
      userId: user.id,
      action: 'PASSWORD_CHANGED',
      details: { username: user.username }
    });

    if (user.role === 'ADMIN') {
      throw redirect(303, '/admin/dashboard');
    }
    throw redirect(303, '/voter/dashboard');
  }
};
