import { container } from '$lib/container';
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, parent }) => {
  const { user } = await parent();
  if (!user) throw redirect(303, '/auth/login');
  if (user.mustChangePassword) throw redirect(303, '/auth/change-password');

  const electionRes = await container.electionService.findById(params.id);
  if (!electionRes.success || !electionRes.data) {
    throw redirect(303, '/voter/elections');
  }

  const election = electionRes.data;
  const isVisible = election.resultVisibility === 'PUBLIC' || election.status === 'CLOSED';
  if (!isVisible) {
    throw redirect(303, `/voter/elections/${params.id}`);
  }

  const tallyRes = await container.reportService.getElectionTally(params.id);
  if (!tallyRes.success || !tallyRes.data) {
    throw redirect(303, `/voter/elections/${params.id}`);
  }

  return {
    user,
    tally: tallyRes.data
  };
};
