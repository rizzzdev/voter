import type { ElectionWithCounts } from '../election/types';
import type { CandidateEntity } from '../candidate/types';

/**
 * SECURITY_AUDIT.md #8 — `load()` functions historically returned the raw Prisma-shaped entity
 * straight to the client (it's the SvelteKit-inferred return type, nothing enforced this).
 * That included `createdBy`/`updatedBy`/`deletedBy` (admin account UUIDs) and, for elections,
 * `waBlastTemplate` (internal WA blast redaction template) — none of which any voter-facing page
 * actually renders. These strip exactly those fields before the data leaves the server; every
 * other field stays, since the rest (title, candidate photos, vision/mission, schedule, …) is
 * legitimate public campaign content.
 */
export function toPublicElection<T extends ElectionWithCounts>(election: T) {
  const { createdBy, updatedBy, deletedBy, deletedAt, waBlastTemplate, ...safe } = election;
  return safe;
}

export type PublicCandidate = Omit<CandidateEntity, 'createdBy' | 'updatedBy' | 'deletedBy' | 'deletedAt'>;

export function toPublicCandidate<T extends CandidateEntity>(candidate: T) {
  const { createdBy, updatedBy, deletedBy, deletedAt, ...safe } = candidate;
  return safe;
}
