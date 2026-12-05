import type {
  BallotPort,
  VoteBallotEntity,
  BallotReceipt,
  CastVoteDto,
  VoterEligibilityPort
} from '$lib/modules';
import { InMemoryCandidateAdapter } from '../candidate/in-memory-candidate.adapter';

export class InMemoryBallotAdapter implements BallotPort {
  // 🛡️ Secret Ballot: Map of ballots without userId
  private ballots: Map<string, VoteBallotEntity> = new Map();
  // Receipt vault: only contains hash & electionId, zero candidate linkability!
  private userReceipts: Map<string, BallotReceipt[]> = new Map();

  constructor(
    private readonly eligibilityAdapter?: VoterEligibilityPort,
    private readonly candidateAdapter?: InMemoryCandidateAdapter,
    initialBallots: VoteBallotEntity[] = [],
    initialReceipts: [string, BallotReceipt[]][] = []
  ) {
    for (const ballot of initialBallots) {
      this.ballots.set(ballot.id, { ...ballot });
    }
    for (const [userId, receipts] of initialReceipts) {
      this.userReceipts.set(userId, [...receipts]);
    }
  }

  async castVote(data: CastVoteDto): Promise<BallotReceipt> {
    // 1. Verify eligibility
    if (this.eligibilityAdapter) {
      const eligibility = await this.eligibilityAdapter.findByElectionAndUser(data.electionId, data.userId);
      if (!eligibility) {
        throw new Error('Anda tidak terdaftar dalam Daftar Pemilih Tetap (DPT) untuk pemilihan ini');
      }
      if (eligibility.hasVoted) {
        throw new Error('Hak suara Anda telah digunakan sebelumnya. Pemungutan suara hanya dapat dilakukan 1 kali.');
      }
      await this.eligibilityAdapter.markAsVoted(data.electionId, data.userId);
    }

    // 2. Generate cryptographic SHA-256 ballot hash
    const ballotId = crypto.randomUUID();
    const votedAt = new Date();
    const entropy = `${data.electionId}_${ballotId}_${votedAt.getTime()}_${Math.random()}`;
    const ballotHash = `VOTE-${Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(entropy))))
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('')
      .substring(0, 24)
      .toUpperCase()}`;

    // 3. Store anonymous VoteBallot (ZERO userId column!)
    const ballot: VoteBallotEntity = {
      id: ballotId,
      electionId: data.electionId,
      candidateId: data.candidateId,
      ballotHash,
      votedAt
    };
    this.ballots.set(ballotId, ballot);

    // Increment candidate tally
    if (this.candidateAdapter) {
      this.candidateAdapter.incrementVote(data.candidateId);
    }

    // 4. Record user cryptographic receipt (NO candidateId stored!)
    const receipt: BallotReceipt = {
      ballotHash,
      electionId: data.electionId,
      votedAt
    };

    const list = this.userReceipts.get(data.userId) || [];
    list.push(receipt);
    this.userReceipts.set(data.userId, list);

    return receipt;
  }

  async countByElectionId(electionId: string): Promise<number> {
    let count = 0;
    for (const ballot of this.ballots.values()) {
      if (ballot.electionId === electionId) count++;
    }
    return count;
  }

  async countByCandidateId(candidateId: string): Promise<number> {
    let count = 0;
    for (const ballot of this.ballots.values()) {
      if (ballot.candidateId === candidateId) count++;
    }
    return count;
  }

  async countAll(): Promise<number> {
    return this.ballots.size;
  }

  async getReceiptsByUserId(userId: string): Promise<BallotReceipt[]> {
    return this.userReceipts.get(userId) || [];
  }
}
