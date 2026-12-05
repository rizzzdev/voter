import type {
  VoterEligibilityPort,
  VoterEligibilityEntity,
  EligibilityWithUser,
  RegisterEligibilityDto,
  EligibilityFilterQuery,
  PaginatedResult,
  UserPort
} from '$lib/modules';

// Harus sinkron dengan TOKEN_LENGTH di PrismaEligibilityAdapter.
const TOKEN_LENGTH = 6;

export class InMemoryEligibilityAdapter implements VoterEligibilityPort {
  private eligibilities: Map<string, VoterEligibilityEntity> = new Map();

  constructor(
    initialRecords: VoterEligibilityEntity[] = [],
    private readonly userAdapter?: UserPort
  ) {
    for (const record of initialRecords) {
      this.eligibilities.set(record.id, { ...record });
    }
  }

  async findMany(query: EligibilityFilterQuery): Promise<PaginatedResult<EligibilityWithUser>> {
    let list = Array.from(this.eligibilities.values()).filter(
      (record) => !record.deletedAt && record.electionId === query.electionId
    );

    if (query.hasVoted !== undefined) {
      list = list.filter((record) => record.hasVoted === query.hasVoted);
    }

    // Enrich with user info
    const enriched: EligibilityWithUser[] = [];
    for (const item of list) {
      let userObj: EligibilityWithUser['user'] = undefined;
      if (this.userAdapter) {
        const user = await this.userAdapter.findById(item.userId);
        if (user) {
          userObj = {
            id: user.id,
            username: user.username,
            fullName: user.fullName,
            userType: user.userType,
            group: user.group,
            phone: user.phone,
            deletedAt: user.deletedAt
          };
        }
      }

      // Filter by search / userType / group if user info exists
      let matches = true;
      if (userObj) {
        if (query.search) {
          const searchTerm = query.search.toLowerCase();
          matches =
            userObj.username.toLowerCase().includes(searchTerm) ||
            userObj.fullName.toLowerCase().includes(searchTerm) ||
            (userObj.group || '').toLowerCase().includes(searchTerm);
        }
        if (matches && query.userType) {
          matches = userObj.userType === query.userType;
        }
        if (matches && query.group) {
          matches = (userObj.group || '').toLowerCase().includes(query.group.toLowerCase());
        }
      }

      if (matches) {
        enriched.push({ ...item, user: userObj });
      }
    }

    enriched.sort((eligA, eligB) => eligB.createdAt.getTime() - eligA.createdAt.getTime());

    const page = query.page && query.page > 0 ? query.page : 1;
    const limit = query.limit && query.limit > 0 ? query.limit : 10;
    const total = enriched.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const startIndex = (page - 1) * limit;
    const items = enriched.slice(startIndex, startIndex + limit);

    return { items, total, page, limit, totalPages };
  }

  async findByElectionAndUser(electionId: string, userId: string): Promise<VoterEligibilityEntity | null> {
    for (const record of this.eligibilities.values()) {
      if (!record.deletedAt && record.electionId === electionId && record.userId === userId) {
        return { ...record };
      }
    }
    return null;
  }

  async findByToken(token: string): Promise<VoterEligibilityEntity | null> {
    const trimmed = token.trim();
    if (!trimmed) return null;

    // Sama seperti PrismaEligibilityAdapter.findByToken: token yang sudah coblos boleh dipakai
    // ulang, jadi lebih dari satu baris DPT bisa punya nilai token yang sama — prioritaskan
    // baris aktif (belum coblos), baru fallback ke baris yang sudah coblos.
    let votedMatch: VoterEligibilityEntity | null = null;
    for (const record of this.eligibilities.values()) {
      if (!record.deletedAt && record.token === trimmed) {
        if (!record.hasVoted) return { ...record };
        if (!votedMatch) votedMatch = record;
      }
    }
    return votedMatch ? { ...votedMatch } : null;
  }

  async findEligibleElectionsByUserId(userId: string): Promise<string[]> {
    const ids: string[] = [];
    for (const record of this.eligibilities.values()) {
      if (!record.deletedAt && record.userId === userId) {
        ids.push(record.electionId);
      }
    }
    return ids;
  }

  /**
   * Sama seperti PrismaEligibilityAdapter: numerik, panjang di TOKEN_LENGTH, retry sampai unik
   * di antara DPT aktif yang belum coblos — token milik yang sudah coblos boleh dipakai ulang.
   */
  private generateUniqueToken(): string {
    const MAX_ATTEMPTS = 100;
    const used = new Set(
      Array.from(this.eligibilities.values())
        .filter((record) => !record.deletedAt && !record.hasVoted)
        .map((record) => record.token)
        .filter((token): token is string => Boolean(token))
    );

    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      const digits = crypto.getRandomValues(new Uint32Array(TOKEN_LENGTH));
      let candidate = '';
      for (const digit of digits) {
        candidate += (digit % 10).toString();
      }
      if (!used.has(candidate)) return candidate;
    }

    throw new Error(
      `Gagal membuat token unik setelah ${MAX_ATTEMPTS} percobaan — kombinasi ${TOKEN_LENGTH} digit kemungkinan sudah hampir habis.`
    );
  }

  async register(data: RegisterEligibilityDto): Promise<VoterEligibilityEntity> {
    const id = crypto.randomUUID();
    const now = new Date();
    const record: VoterEligibilityEntity = {
      id,
      electionId: data.electionId,
      userId: data.userId,
      token: this.generateUniqueToken(),
      hasVoted: false,
      votedAt: null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
      createdBy: data.createdBy || null,
      updatedBy: null,
      deletedBy: null
    };

    this.eligibilities.set(id, record);
    return { ...record };
  }

  async resetToken(id: string): Promise<VoterEligibilityEntity | null> {
    const record = this.eligibilities.get(id);
    if (!record || record.deletedAt) return null;

    if (record.hasVoted) {
      throw new Error('Pemilih yang sudah memberikan suara tidak dapat direset tokennya demi integritas pemilu');
    }

    record.token = this.generateUniqueToken();
    record.updatedAt = new Date();
    this.eligibilities.set(id, record);
    return { ...record };
  }

  async markAsVoted(electionId: string, userId: string): Promise<boolean> {
    for (const [id, record] of this.eligibilities.entries()) {
      if (!record.deletedAt && record.electionId === electionId && record.userId === userId) {
        record.hasVoted = true;
        record.votedAt = new Date();
        record.updatedAt = new Date();
        this.eligibilities.set(id, record);
        return true;
      }
    }
    return false;
  }

  async softDelete(id: string, deletedBy?: string): Promise<boolean> {
    const record = this.eligibilities.get(id);
    if (!record || record.deletedAt) return false;
    if (record.hasVoted) {
      throw new Error('Pemilih yang sudah memberikan suara tidak dapat dihapus dari DPT demi integritas pemilu');
    }

    record.deletedAt = new Date();
    record.deletedBy = deletedBy || null;
    this.eligibilities.set(id, record);
    return true;
  }

  async softDeleteAllForUser(userId: string, deletedBy?: string): Promise<number> {
    let count = 0;
    for (const [id, record] of this.eligibilities.entries()) {
      if (!record.deletedAt && record.userId === userId && !record.hasVoted) {
        record.deletedAt = new Date();
        record.deletedBy = deletedBy || null;
        this.eligibilities.set(id, record);
        count++;
      }
    }
    return count;
  }

  getAllInMemory(): VoterEligibilityEntity[] {
    return Array.from(this.eligibilities.values());
  }
}
