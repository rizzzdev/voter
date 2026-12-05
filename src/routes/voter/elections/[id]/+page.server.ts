import { container } from '$lib/container';
import { getOrSetCache } from '$lib/server';
import { fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import {
  isElectionVotingOpen,
  getElectionVotingBlockReason,
  toPublicElection,
  toPublicCandidate
} from '$lib/modules';

export const load: PageServerLoad = async ({ params, parent }) => {
  const { user } = await parent();
  if (!user) throw redirect(303, '/auth/login');
  if (user.mustChangePassword) throw redirect(303, '/auth/change-password');

  // Cached for display purposes only — the auto-lock time/status check inside the `castVote`
  // action below re-fetches this fresh and MUST keep doing so (a stale cached ACTIVE status
  // here must never be able to let a vote through after the election has actually closed).
  const electionRes = await getOrSetCache(`elections:${params.id}`, 15_000, () =>
    container.electionService.findById(params.id)
  );
  if (!electionRes.success || !electionRes.data) {
    throw redirect(303, '/voter/elections');
  }

  const election = electionRes.data;

  // Check eligibility — always live, never cached (vote-once integrity).
  const eligRes = await container.eligibilityService.checkEligibility(election.id, user.id);
  const isEligible = eligRes.data?.isEligible || false;
  const hasVoted = eligRes.data?.hasVoted || false;

  // Load candidates (cached — candidate rosters don't change while voting is open)
  const candRes = await getOrSetCache(`candidates:${election.id}`, 20_000, () =>
    container.candidateService.findByElectionId(election.id)
  );
  const candidates = candRes.success && candRes.data ? candRes.data : [];

  // Get user receipt if already voted
  let receipt = null;
  if (hasVoted) {
    const receiptsRes = await container.ballotService.getReceiptsByUserId(user.id);
    receipt = receiptsRes.data?.find((voteReceipt) => voteReceipt.electionId === election.id) || null;
  }

  return {
    user,
    // Stripped of admin-only fields before reaching the client — see SECURITY_AUDIT.md #8.
    election: toPublicElection(election),
    candidates: candidates.map(toPublicCandidate),
    isEligible,
    hasVoted,
    receipt
  };
};

export const actions: Actions = {
  castVote: async ({ request, params, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user) return fail(401, { error: 'Sesi telah berakhir' });

    const formData = await request.formData();
    const candidateId = String(formData.get('candidateId') || '');
    const electionId = params.id;

    if (!candidateId) {
      return fail(400, { error: 'Silakan tentukan pilihan kandidat Anda' });
    }

    // Auto-lock: status + startDate + endDate
    const electionRes = await container.electionService.findById(electionId);
    if (!electionRes.success || !electionRes.data) {
      return fail(404, { error: 'Pemilihan tidak ditemukan' });
    }

    const election = electionRes.data;
    if (!isElectionVotingOpen(election)) {
      return fail(400, { error: getElectionVotingBlockReason(election) });
    }

    // Cast vote atomically via BallotService
    const voteRes = await container.ballotService.castVote({
      electionId,
      candidateId,
      userId: user.id
    });

    if (!voteRes.success || !voteRes.data) {
      return fail(400, { error: voteRes.error || 'Gagal mencatat suara' });
    }

    // Audit log (without candidateId to preserve secrecy!)
    await container.auditLogService.log({
      userId: user.id,
      action: 'VOTE_CAST',
      details: { electionId, status: 'SUCCESS' }
    });

    return {
      success: true,
      receipt: voteRes.data
    };
  }
};
