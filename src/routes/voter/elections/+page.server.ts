import { container } from '$lib/container';
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent }) => {
  const { user } = await parent();
  if (!user) throw redirect(303, '/auth/login');
  if (user.mustChangePassword) throw redirect(303, '/auth/change-password');

  const electionsRes = await container.electionService.findActive();
  const elections = electionsRes.success && electionsRes.data ? electionsRes.data : [];

  const list = [];
  for (const election of elections) {
    const eligRes = await container.eligibilityService.checkEligibility(election.id, user.id);
    list.push({
      ...election,
      isEligible: eligRes.data?.isEligible || false,
      hasVoted: eligRes.data?.hasVoted || false
    });
  }

  return { user, elections: list };
};
