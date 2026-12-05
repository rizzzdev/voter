import { container } from '$lib/container';
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent }) => {
  const { user } = await parent();
  if (!user) {
    throw redirect(303, '/auth/login');
  }

  if (user.mustChangePassword) {
    throw redirect(303, '/auth/change-password');
  }

  // Get active elections
  const electionsRes = await container.electionService.findActive();
  const activeElections = electionsRes.success && electionsRes.data ? electionsRes.data : [];

  // Check eligibility status for each active election
  const electionsWithStatus = [];
  for (const election of activeElections) {
    const eligRes = await container.eligibilityService.checkEligibility(election.id, user.id);
    const isEligible = eligRes.success && eligRes.data?.isEligible;
    const hasVoted = eligRes.success && eligRes.data?.hasVoted;

    electionsWithStatus.push({
      ...election,
      isEligible,
      hasVoted
    });
  }

  // Get ballot receipts
  const receiptsRes = await container.ballotService.getReceiptsByUserId(user.id);
  const receipts = receiptsRes.success && receiptsRes.data ? receiptsRes.data : [];

  const eligibleCount = electionsWithStatus.filter((election) => election.isEligible).length;
  const votedCount = electionsWithStatus.filter((election) => election.hasVoted).length;
  const pendingCount = electionsWithStatus.filter((election) => election.isEligible && !election.hasVoted).length;

  return {
    user,
    elections: electionsWithStatus,
    eligibleCount,
    votedCount,
    pendingCount,
    receiptCount: receipts.length
  };
};
