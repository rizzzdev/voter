import type {
  BallotPort,
  VoteBallotEntity,
  BallotReceipt,
  CastVoteDto,
  VoterEligibilityPort
} from '$lib/modules';
import { prisma } from '$lib/db';
import { ValidationError } from '$lib/errors';

export class PrismaBallotAdapter implements BallotPort {
  private userReceipts: Map<string, BallotReceipt[]> = new Map();

  constructor(
    private readonly eligibilityAdapter?: VoterEligibilityPort,
    initialReceipts: [string, BallotReceipt[]][] = []
  ) {
    for (const [userId, receipts] of initialReceipts) {
      this.userReceipts.set(userId, [...receipts]);
    }
  }

  async castVote(data: CastVoteDto): Promise<BallotReceipt> {
    const eligibility = await prisma.voterEligibility.findFirst({
      where: {
        electionId: data.electionId,
        userId: data.userId,
        deletedAt: null
      }
    });

    if (!eligibility) {
      throw new ValidationError(
        'Anda tidak terdaftar dalam Daftar Pemilih Tetap (DPT) untuk pemilihan ini'
      );
    }

    if (eligibility.hasVoted) {
      throw new ValidationError(
        'Hak suara Anda telah digunakan sebelumnya. Pemungutan suara hanya dapat dilakukan 1 kali.'
      );
    }

    const candidate = await prisma.candidate.findFirst({
      where: { id: data.candidateId, electionId: data.electionId, deletedAt: null }
    });

    if (!candidate) {
      throw new ValidationError('Kandidat yang dipilih tidak valid atau tidak terdaftar');
    }

    const votedAt = new Date();
    const entropy = `${data.electionId}_${data.userId}_${votedAt.getTime()}_${Math.random()}`;
    const { createHash } = await import('node:crypto');
    const hashHex = createHash('sha256').update(entropy).digest('hex').substring(0, 24).toUpperCase();
    const ballotHash = `VOTE-${hashHex}`;

    // Interactive transaction: conditional update (`hasVoted: false` di WHERE, bukan cuma di id)
    // memastikan PostgreSQL mengunci baris ini dan mengevaluasi ulang kondisinya sebelum commit.
    // Dua castVote() paralel untuk voter yang sama akan serialize di sini — request kedua akan
    // mendapati count === 0 (baris sudah hasVoted: true oleh request pertama) dan dibatalkan,
    // menutup race condition double-voting yang lolos dari cek awal (findFirst) di atas.
    await prisma.$transaction(async (tx) => {
      const { count } = await tx.voterEligibility.updateMany({
        where: { id: eligibility.id, hasVoted: false },
        data: {
          hasVoted: true,
          votedAt
        }
      });

      if (count === 0) {
        throw new ValidationError(
          'Hak suara Anda telah digunakan sebelumnya. Pemungutan suara hanya dapat dilakukan 1 kali.'
        );
      }

      await tx.voteBallot.create({
        data: {
          electionId: data.electionId,
          candidateId: data.candidateId,
          ballotHash,
          votedAt
        }
      });
    });

    const receipt: BallotReceipt = {
      ballotHash,
      electionId: data.electionId,
      votedAt
    };

    const userList = this.userReceipts.get(data.userId) || [];
    userList.push(receipt);
    this.userReceipts.set(data.userId, userList);

    return receipt;
  }

  async countByElectionId(electionId: string): Promise<number> {
    return await prisma.voteBallot.count({
      where: { electionId }
    });
  }

  async countByCandidateId(candidateId: string): Promise<number> {
    return await prisma.voteBallot.count({
      where: { candidateId }
    });
  }

  async countAll(): Promise<number> {
    return await prisma.voteBallot.count();
  }

  async getReceiptsByUserId(userId: string): Promise<BallotReceipt[]> {
    const memoryReceipts = this.userReceipts.get(userId) || [];

    // Query all elections where this voter has voted
    const votedEligibilities = await prisma.voterEligibility.findMany({
      where: {
        userId,
        hasVoted: true,
        deletedAt: null
      },
      include: {
        election: {
          select: { title: true }
        }
      }
    });

    const receipts: BallotReceipt[] = [];
    const { createHash } = await import('node:crypto');

    for (const elig of votedEligibilities) {
      const existing = memoryReceipts.find((receipt) => receipt.electionId === elig.electionId);
      if (existing) {
        receipts.push({
          ...existing,
          electionTitle: elig.election.title
        });
      } else {
        // Deterministic receipt hash for historical / seeded votes
        const dateStr = elig.votedAt ? elig.votedAt.toISOString() : elig.createdAt.toISOString();
        const hashSeed = `${elig.userId}_${elig.electionId}_${dateStr}`;
        const hashHex = createHash('sha256').update(hashSeed).digest('hex').substring(0, 24).toUpperCase();
        receipts.push({
          ballotHash: `VOTE-${hashHex}`,
          electionId: elig.electionId,
          electionTitle: elig.election.title,
          votedAt: elig.votedAt || elig.createdAt
        });
      }
    }

    return receipts;
  }
}
