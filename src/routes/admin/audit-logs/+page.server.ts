import { container } from '$lib/container';
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url, parent }) => {
  const { user } = await parent();
  if (!user || user.role !== 'ADMIN') throw redirect(303, '/auth/login');

  const page = Number(url.searchParams.get('page')) || 1;
  const search = url.searchParams.get('search') || undefined;
  const action = url.searchParams.get('action') || undefined;

  const response = await container.auditLogService.findMany({
    page,
    limit: 10,
    search,
    action
  });

  return {
    user,
    logData: response.data || { items: [], total: 0, page: 1, limit: 10, totalPages: 1 },
    filters: {
      search: search || '',
      action: action || ''
    }
  };
};
