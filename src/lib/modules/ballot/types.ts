import type { VoteBallot } from '$lib/db';

export type VoteBallotEntity = VoteBallot;

export interface BallotReceipt {
  ballotHash: string;
  electionId: string;
  electionTitle?: string;
  votedAt: Date;
}
