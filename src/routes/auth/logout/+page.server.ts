import { container } from '$lib/container';
import { redirect } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions: Actions = {
  default: async ({ cookies }) => {
    const token = cookies.get('session_token');
    if (token) {
      await container.authService.destroySession(token);
      cookies.delete('session_token', { path: '/' });
    }
    throw redirect(303, '/auth/login');
  }
};
