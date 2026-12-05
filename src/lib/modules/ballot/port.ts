import type { VoteBallotEntity, BallotReceipt } from './types';
import type { CastVoteDto } from './dto';

export interface BallotPort {
  castVote(data: CastVoteDto): Promise<BallotReceipt>;
  countByElectionId(electionId: string): Promise<number>;
  countByCandidateId(candidateId: string): Promise<number>;
  countAll(): Promise<number>;
  getReceiptsByUserId(userId: string): Promise<BallotReceipt[]>;
}
