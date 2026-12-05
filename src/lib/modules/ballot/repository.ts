import type { BallotPort } from './port';
import type { BallotReceipt } from './types';
import type { CastVoteDto } from './dto';

export class BallotRepository {
  constructor(private readonly adapter: BallotPort) {}

  async castVote(data: CastVoteDto): Promise<BallotReceipt> {
    return this.adapter.castVote(data);
  }

  async countByElectionId(electionId: string): Promise<number> {
    return this.adapter.countByElectionId(electionId);
  }

  async countByCandidateId(candidateId: string): Promise<number> {
    return this.adapter.countByCandidateId(candidateId);
  }

  async countAll(): Promise<number> {
    return this.adapter.countAll();
  }

  async getReceiptsByUserId(userId: string): Promise<BallotReceipt[]> {
    return this.adapter.getReceiptsByUserId(userId);
  }
}
