import type {
  VoterEligibilityPort,
  VoterEligibilityEntity,
  EligibilityWithUser,
  RegisterEligibilityDto,
  EligibilityFilterQuery,
  PaginatedResult,
  UserPort
} from '$lib/modules';
import { prisma } from '$lib/db';
import { ValidationError } from '$lib/errors';

// Token pencoblosan: numerik saja (huruf sempat dicoba tapi menimbulkan ambiguitas baca),
// panjang bisa diubah di sini kapan saja. 6 digit = 1.000.000 kombinasi.
const TOKEN_LENGTH = 6;

function generateNumericToken(length: number = TOKEN_LENGTH): string {
  const digits = crypto.getRandomValues(new Uint32Array(length));
  let token = '';
  for (const digit of digits) {
    token += (digit % 10).toString();
  }
  return token;
}

export class PrismaEligibilityAdapter implements VoterEligibilityPort {
  constructor(private readonly userAdapter?: UserPort) {}

  /**
   * Retry sampai dapat token numerik yang belum dipakai di antara DPT yang masih aktif DAN
   * belum coblos — persis scope partial unique index `idx_voter_eligibilities_token_active`
   * (lihat migrasi SQL). Token milik pemilih yang SUDAH coblos dianggap bebas dipakai ulang.
   */
  private async generateUniqueToken(): Promise<string> {
    const MAX_ATTEMPTS = 100;
    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      const candidate = generateNumericToken();
      const existing = await prisma.voterEligibility.findFirst({
        where: { token: candidate, hasVoted: false, deletedAt: null }
      });
      if (!existing) return candidate;
    }
    throw new ValidationError(
      `Gagal membuat token unik setelah ${MAX_ATTEMPTS} percobaan — kombinasi ${TOKEN_LENGTH} digit kemungkinan sudah hampir habis, perbesar TOKEN_LENGTH.`
    );
  }

  async findMany(query: EligibilityFilterQuery): Promise<PaginatedResult<EligibilityWithUser>> {
    const page = query.page && query.page > 0 ? query.page : 1;
    const limit = query.limit && query.limit > 0 ? query.limit : 10;
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = {
      electionId: query.electionId,
      deletedAt: null,
      // Sudah pernah voting tetap tampil walau akun user kemudian dinonaktifkan,
      // supaya total DPT di sini selalu konsisten dengan turnout di halaman results.
      OR: [{ hasVoted: true }, { user: { deletedAt: null } }]
    };

    if (query.hasVoted !== undefined) {
      where.hasVoted = query.hasVoted;
    }

    const userWhere: Record<string, unknown> = {};

    if (query.search) {
      const searchTerm = query.search.trim();
      userWhere.OR = [
        { username: { contains: searchTerm, mode: 'insensitive' } },
        { fullName: { contains: searchTerm, mode: 'insensitive' } },
        { group: { contains: searchTerm, mode: 'insensitive' } }
      ];
    }

    if (query.userType) {
      userWhere.userType = query.userType;
    }

    if (query.group) {
      userWhere.group = { contains: query.group.trim(), mode: 'insensitive' };
    }

    if (Object.keys(userWhere).length > 0) {
      where.user = userWhere;
    }

    const [total, rawItems] = await Promise.all([
      prisma.voterEligibility.count({ where }),
      prisma.voterEligibility.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: {
          user: true
        }
      })
    ]);

    const items: EligibilityWithUser[] = rawItems.map((record) => ({
      id: record.id,
      electionId: record.electionId,
      userId: record.userId,
      token: record.token,
      hasVoted: record.hasVoted,
      votedAt: record.votedAt,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      deletedAt: record.deletedAt,
      createdBy: record.createdBy,
      updatedBy: record.updatedBy,
      deletedBy: record.deletedBy,
      user: record.user
        ? {
            id: record.user.id,
            username: record.user.username,
            fullName: record.user.fullName,
            userType: record.user.userType,
            group: record.user.group,
            phone: record.user.phone,
            deletedAt: record.user.deletedAt
          }
        : undefined
    }));

    const totalPages = Math.ceil(total / limit) || 1;
    return { items, total, page, limit, totalPages };
  }

  async findByElectionAndUser(electionId: string, userId: string): Promise<VoterEligibilityEntity | null> {
    return await prisma.voterEligibility.findFirst({
      where: {
        electionId,
        userId,
        deletedAt: null
      }
    });
  }

  async findByToken(token: string): Promise<VoterEligibilityEntity | null> {
    const trimmed = token.trim();
    if (!trimmed) return null;

    // Karena token dari pemilih yang sudah coblos boleh dipakai ulang (lihat generateUniqueToken),
    // beberapa baris DPT bisa punya nilai token yang sama sekaligus. Prioritaskan baris yang masih
    // aktif (belum coblos) — itu satu-satunya kandidat login yang valid — baru fallback ke baris
    // lama yang sudah coblos supaya pesan "token sudah digunakan" tetap bisa muncul kalau memang
    // tidak ada pemegang aktif token itu.
    return await prisma.voterEligibility.findFirst({
      where: {
        token: trimmed,
        deletedAt: null
      },
      orderBy: { hasVoted: 'asc' }
    });
  }

  async findEligibleElectionsByUserId(userId: string): Promise<string[]> {
    const list = await prisma.voterEligibility.findMany({
      where: {
        userId,
        deletedAt: null
      },
      select: { electionId: true }
    });

    return list.map((item) => item.electionId);
  }

  async register(data: RegisterEligibilityDto): Promise<VoterEligibilityEntity> {
    const existing = await this.findByElectionAndUser(data.electionId, data.userId);
    if (existing) {
      return existing;
    }

    const token = await this.generateUniqueToken();

    return await prisma.voterEligibility.create({
      data: {
        electionId: data.electionId,
        userId: data.userId,
        hasVoted: false,
        token,
        createdBy: data.createdBy || null
      }
    });
  }

  async resetToken(id: string): Promise<VoterEligibilityEntity | null> {
    const existing = await prisma.voterEligibility.findFirst({ where: { id, deletedAt: null } });
    if (!existing) return null;

    if (existing.hasVoted) {
      throw new ValidationError(
        'Pemilih yang sudah memberikan suara tidak dapat direset tokennya demi integritas pemilu'
      );
    }

    const token = await this.generateUniqueToken();

    return await prisma.voterEligibility.update({
      where: { id },
      data: { token }
    });
  }

  async markAsVoted(electionId: string, userId: string): Promise<boolean> {
    const existing = await this.findByElectionAndUser(electionId, userId);
    if (!existing) return false;

    await prisma.voterEligibility.update({
      where: { id: existing.id },
      data: {
        hasVoted: true,
        votedAt: new Date()
      }
    });

    return true;
  }

  async softDelete(id: string, deletedBy?: string): Promise<boolean> {
    const record = await prisma.voterEligibility.findFirst({
      where: { id, deletedAt: null }
    });

    if (!record) return false;

    if (record.hasVoted) {
      throw new ValidationError(
        'Pemilih yang sudah memberikan suara tidak dapat dihapus dari DPT demi integritas pemilu'
      );
    }

    await prisma.voterEligibility.update({
      where: { id },
      data: {
        deletedAt: new Date(),
        deletedBy: deletedBy || null
      }
    });

    return true;
  }

  async softDeleteAllForUser(userId: string, deletedBy?: string): Promise<number> {
    const result = await prisma.voterEligibility.updateMany({
      where: { userId, hasVoted: false, deletedAt: null },
      data: { deletedAt: new Date(), deletedBy: deletedBy || null }
    });
    return result.count;
  }
}
