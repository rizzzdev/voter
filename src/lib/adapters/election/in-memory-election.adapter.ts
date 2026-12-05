import type {
  ElectionPort,
  ElectionEntity,
  ElectionWithCounts,
  CreateElectionDto,
  UpdateElectionDto,
  ElectionFilterQuery,
  PaginatedResult
} from '$lib/modules';

export class InMemoryElectionAdapter implements ElectionPort {
  private elections: Map<string, ElectionEntity> = new Map();

  constructor(initialElections: ElectionEntity[] = []) {
    for (const election of initialElections) {
      this.elections.set(election.id, { ...election });
    }
  }

  async findMany(query?: ElectionFilterQuery): Promise<PaginatedResult<ElectionWithCounts>> {
    let list = Array.from(this.elections.values()).filter((election) => !election.deletedAt);

    if (query?.search) {
      const searchTerm = query.search.toLowerCase();
      list = list.filter(
        (election) =>
          election.title.toLowerCase().includes(searchTerm) || election.description?.toLowerCase().includes(searchTerm)
      );
    }

    if (query?.status) {
      list = list.filter((election) => election.status === query.status);
    }

    if (query?.resultVisibility) {
      list = list.filter((election) => election.resultVisibility === query.resultVisibility);
    }

    if (query?.isFeatured !== undefined) {
      list = list.filter((election) => !!election.isFeatured === query.isFeatured);
    }

    list.sort((electionA, electionB) => electionB.createdAt.getTime() - electionA.createdAt.getTime());

    const page = query?.page && query.page > 0 ? query.page : 1;
    const limit = query?.limit && query.limit > 0 ? query.limit : 10;
    const total = list.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const startIndex = (page - 1) * limit;
    const items = list.slice(startIndex, startIndex + limit).map((election) => this.toWithCounts(election));

    return { items, total, page, limit, totalPages };
  }

  async findById(id: string): Promise<ElectionWithCounts | null> {
    const election = this.elections.get(id);
    if (!election || election.deletedAt) return null;
    return this.toWithCounts(election);
  }

  async findActive(): Promise<ElectionWithCounts[]> {
    const list = Array.from(this.elections.values()).filter((election) => !election.deletedAt && election.status === 'ACTIVE');
    return list.map((election) => this.toWithCounts(election));
  }

  async getFeatured(): Promise<ElectionWithCounts | null> {
    const all = Array.from(this.elections.values()).filter((election) => !election.deletedAt);
    const featured = all.find((election) => election.isFeatured === true);
    if (featured) return this.toWithCounts(featured);

    const active = all.find((election) => election.status === 'ACTIVE');
    return active ? this.toWithCounts(active) : (all[0] ? this.toWithCounts(all[0]) : null);
  }

  async setFeatured(id: string): Promise<boolean> {
    const target = this.elections.get(id);
    if (!target || target.deletedAt) return false;

    // Reset others
    for (const [key, election] of this.elections.entries()) {
      if (election.isFeatured) {
        this.elections.set(key, { ...election, isFeatured: false });
      }
    }

    this.elections.set(id, { ...target, isFeatured: true });
    return true;
  }

  private toWithCounts(election: ElectionEntity): ElectionWithCounts {
    return {
      ...election,
      candidateCount: 3, // Mocked dynamically
      totalVoters: 250,
      votedCount: 185
    };
  }

  async create(data: CreateElectionDto): Promise<ElectionEntity> {
    const id = crypto.randomUUID();
    const now = new Date();
    const existingCount = Array.from(this.elections.values()).filter((election) => !election.deletedAt).length;

    const election: ElectionEntity = {
      id,
      title: data.title,
      description: data.description || null,
      bannerUrl: data.bannerUrl || null,
      startDate: typeof data.startDate === 'string' ? new Date(data.startDate) : data.startDate,
      endDate: typeof data.endDate === 'string' ? new Date(data.endDate) : data.endDate,
      candidateType: data.candidateType || 'PAIRED',
      status: data.status || 'DRAFT',
      resultVisibility: data.resultVisibility || 'ADMIN_ONLY_UNTIL_CLOSED',
      // Election pertama otomatis featured, sama seperti PrismaElectionAdapter — lihat invarian
      // "tepat 1 featured" di ElectionService.
      isFeatured: existingCount === 0,
      waBlastTemplate: data.waBlastTemplate || null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
      createdBy: data.createdBy || null,
      updatedBy: null,
      deletedBy: null
    };

    this.elections.set(id, election);
    return { ...election };
  }

  async update(id: string, data: UpdateElectionDto): Promise<ElectionEntity | null> {
    const election = this.elections.get(id);
    if (!election || election.deletedAt) return null;

    const updated: ElectionEntity = {
      ...election,
      title: data.title !== undefined ? data.title : election.title,
      description: data.description !== undefined ? data.description : election.description,
      bannerUrl: data.bannerUrl !== undefined ? data.bannerUrl : election.bannerUrl,
      startDate: data.startDate !== undefined ? (typeof data.startDate === 'string' ? new Date(data.startDate) : data.startDate) : election.startDate,
      endDate: data.endDate !== undefined ? (typeof data.endDate === 'string' ? new Date(data.endDate) : data.endDate) : election.endDate,
      candidateType: data.candidateType !== undefined ? data.candidateType : election.candidateType,
      status: data.status !== undefined ? data.status : election.status,
      resultVisibility: data.resultVisibility !== undefined ? data.resultVisibility : election.resultVisibility,
      waBlastTemplate: data.waBlastTemplate !== undefined ? data.waBlastTemplate : election.waBlastTemplate,
      updatedAt: new Date(),
      updatedBy: data.updatedBy || null
    };

    this.elections.set(id, updated);
    return { ...updated };
  }

  async softDelete(id: string, deletedBy?: string): Promise<boolean> {
    const election = this.elections.get(id);
    if (!election || election.deletedAt) return false;

    if (election.isFeatured) {
      throw new Error(
        'Tidak bisa menghapus pemilihan yang sedang menjadi sorotan utama. Jadikan pemilihan lain sebagai sorotan terlebih dahulu.'
      );
    }

    election.deletedAt = new Date();
    election.deletedBy = deletedBy || null;
    this.elections.set(id, election);
    return true;
  }
}
