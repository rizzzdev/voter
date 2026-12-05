import type { Election, ElectionStatus, ResultVisibility, CandidateType } from '$lib/db';

export type ElectionEntity = Election;

export type { ElectionStatus, ResultVisibility, CandidateType };

export interface ElectionWithCounts extends ElectionEntity {
  candidateCount?: number;
  totalVoters?: number;
  votedCount?: number;
}
