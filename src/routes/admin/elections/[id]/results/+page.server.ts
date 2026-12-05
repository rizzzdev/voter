import { container } from '$lib/container';
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, parent }) => {
  const { user } = await parent();
  if (!user || user.role !== 'ADMIN') throw redirect(303, '/auth/login');

  const tallyRes = await container.reportService.getElectionTally(params.id);
  if (!tallyRes.success || !tallyRes.data) {
    throw redirect(303, '/admin/elections');
  }

  return {
    user,
    tally: tallyRes.data
  };
};
