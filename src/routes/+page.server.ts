import { container } from '$lib/container';
import { getOrSetCache } from '$lib/server';
import type { PageServerLoad } from './$types';
import type { CandidateEntity } from '$lib/modules';
import { toPublicElection, toPublicCandidate } from '$lib/modules';

export const load: PageServerLoad = async ({ parent }) => {
  const { user } = await parent();

  // Ambil pemilihan yang dijadikan sorotan utama oleh admin (atau fallback ke aktif terbaru).
  // Cached: this is the public landing page (anonymous traffic included), and featured-election
  // data changes rarely — caching it is what keeps this page cheap under concurrent load.
  const featuredRes = await getOrSetCache('elections:featured', 15_000, () =>
    container.electionService.getFeatured()
  );
  const mainElection = featuredRes.success && featuredRes.data ? featuredRes.data : null;

  let candidates: CandidateEntity[] = [];
  if (mainElection) {
    const candRes = await getOrSetCache(`candidates:${mainElection.id}`, 20_000, () =>
      container.candidateService.findByElectionId(mainElection.id)
    );
    if (candRes.success && candRes.data) {
      candidates = candRes.data;
    }
  }

  return {
    // Stripped of admin-only fields (createdBy/updatedBy/deletedBy, waBlastTemplate) before
    // going into the anonymous-accessible SSR payload — see SECURITY_AUDIT.md #8.
    election: mainElection ? toPublicElection(mainElection) : null,
    candidates: candidates.map(toPublicCandidate),
    user
  };
};
