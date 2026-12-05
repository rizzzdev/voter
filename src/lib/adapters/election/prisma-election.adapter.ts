import type {
  ElectionPort,
  ElectionEntity,
  ElectionWithCounts,
  CreateElectionDto,
  UpdateElectionDto,
  ElectionFilterQuery,
  PaginatedResult
} from '$lib/modules';
import { prisma } from '$lib/db';
import { ValidationError } from '$lib/errors';

export class PrismaElectionAdapter implements ElectionPort {
  async findMany(query?: ElectionFilterQuery): Promise<PaginatedResult<ElectionWithCounts>> {
    const page = query?.page && query.page > 0 ? query.page : 1;
    const limit = query?.limit && query.limit > 0 ? query.limit : 10;
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = {
      deletedAt: null
    };

    if (query?.search) {
      const searchTerm = query.search.trim();
      where.OR = [
        { title: { contains: searchTerm, mode: 'insensitive' } },
        { description: { contains: searchTerm, mode: 'insensitive' } }
      ];
    }

    if (query?.status) {
      where.status = query.status;
    }

    if (query?.resultVisibility) {
      where.resultVisibility = query.resultVisibility;
    }

    if (query?.isFeatured !== undefined) {
      where.isFeatured = query.isFeatured;
    }

    const [total, rawItems] = await Promise.all([
      prisma.election.count({ where }),
      prisma.election.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: {
          _count: {
            select: {
              candidates: { where: { deletedAt: null } },
              eligibilities: { where: { deletedAt: null } },
              ballots: true
            }
          }
        }
      })
    ]);

    const items: ElectionWithCounts[] = rawItems.map((election) => ({
      id: election.id,
      title: election.title,
      description: election.description,
      bannerUrl: election.bannerUrl,
      startDate: election.startDate,
      endDate: election.endDate,
      candidateType: election.candidateType,
      status: election.status,
      resultVisibility: election.resultVisibility,
      isFeatured: election.isFeatured,
      waBlastTemplate: election.waBlastTemplate,
      createdAt: election.createdAt,
      updatedAt: election.updatedAt,
      deletedAt: election.deletedAt,
      createdBy: election.createdBy,
      updatedBy: election.updatedBy,
      deletedBy: election.deletedBy,
      candidateCount: Number(election._count.candidates),
      totalVoters: Number(election._count.eligibilities),
      votedCount: Number(election._count.ballots)
    }));

    const totalPages = Math.ceil(total / limit) || 1;
    return { items, total, page, limit, totalPages };
  }

  async findById(id: string): Promise<ElectionWithCounts | null> {
    const election = await prisma.election.findFirst({
      where: { id, deletedAt: null },
      include: {
        _count: {
          select: {
            candidates: { where: { deletedAt: null } },
            eligibilities: { where: { deletedAt: null } },
            ballots: true
          }
        }
      }
    });

    if (!election) return null;

    return {
      id: election.id,
      title: election.title,
      description: election.description,
      bannerUrl: election.bannerUrl,
      startDate: election.startDate,
      endDate: election.endDate,
      candidateType: election.candidateType,
      status: election.status,
      resultVisibility: election.resultVisibility,
      isFeatured: election.isFeatured,
      waBlastTemplate: election.waBlastTemplate,
      createdAt: election.createdAt,
      updatedAt: election.updatedAt,
      deletedAt: election.deletedAt,
      createdBy: election.createdBy,
      updatedBy: election.updatedBy,
      deletedBy: election.deletedBy,
      candidateCount: Number(election._count.candidates),
      totalVoters: Number(election._count.eligibilities),
      votedCount: Number(election._count.ballots)
    };
  }

  async findActive(): Promise<ElectionWithCounts[]> {
    const list = await prisma.election.findMany({
      where: { status: 'ACTIVE', deletedAt: null },
      orderBy: { startDate: 'desc' },
      include: {
        _count: {
          select: {
            candidates: { where: { deletedAt: null } },
            eligibilities: { where: { deletedAt: null } },
            ballots: true
          }
        }
      }
    });

    return list.map((election) => ({
      id: election.id,
      title: election.title,
      description: election.description,
      bannerUrl: election.bannerUrl,
      startDate: election.startDate,
      endDate: election.endDate,
      candidateType: election.candidateType,
      status: election.status,
      resultVisibility: election.resultVisibility,
      isFeatured: election.isFeatured,
      waBlastTemplate: election.waBlastTemplate,
      createdAt: election.createdAt,
      updatedAt: election.updatedAt,
      deletedAt: election.deletedAt,
      createdBy: election.createdBy,
      updatedBy: election.updatedBy,
      deletedBy: election.deletedBy,
      candidateCount: Number(election._count.candidates),
      totalVoters: Number(election._count.eligibilities),
      votedCount: Number(election._count.ballots)
    }));
  }

  async getFeatured(): Promise<ElectionWithCounts | null> {
    const featured = await prisma.election.findFirst({
      where: { isFeatured: true, deletedAt: null },
      select: { id: true }
    });

    return featured ? this.findById(featured.id) : null;
  }

  /**
   * Satu-satunya cara mengubah election featured. Atomik: unset semua lalu set target dalam
   * 1 transaction, supaya partial unique index `idx_elections_featured_unique` (lihat migrasi)
   * tidak pernah dilanggar — dan tidak ada state "0 featured" yang terekspos di antaranya.
   */
  async setFeatured(id: string): Promise<boolean> {
    const election = await prisma.election.findFirst({ where: { id, deletedAt: null } });
    if (!election) return false;
    if (election.isFeatured) return true;

    await prisma.$transaction([
      prisma.election.updateMany({
        where: { isFeatured: true, NOT: { id } },
        data: { isFeatured: false }
      }),
      prisma.election.update({
        where: { id },
        data: { isFeatured: true }
      })
    ]);

    return true;
  }

  async create(data: CreateElectionDto): Promise<ElectionEntity> {
    const startDate = typeof data.startDate === 'string' ? new Date(data.startDate) : data.startDate;
    const endDate = typeof data.endDate === 'string' ? new Date(data.endDate) : data.endDate;

    // Election pertama di sistem otomatis jadi featured, supaya invarian "tepat 1 featured"
    // (begitu ada minimal 1 election) tidak pernah bolong sejak awal.
    const existingCount = await prisma.election.count({ where: { deletedAt: null } });

    return await prisma.election.create({
      data: {
        title: data.title.trim(),
        description: data.description ? data.description.trim() : null,
        bannerUrl: data.bannerUrl || null,
        startDate,
        endDate,
        candidateType: data.candidateType || 'PAIRED',
        status: data.status || 'DRAFT',
        resultVisibility: data.resultVisibility || 'ADMIN_ONLY_UNTIL_CLOSED',
        isFeatured: existingCount === 0,
        createdBy: data.createdBy || null
      }
    });
  }

  async update(id: string, data: UpdateElectionDto): Promise<ElectionEntity | null> {
    const existing = await prisma.election.findFirst({ where: { id, deletedAt: null } });
    if (!existing) return null;

    const startDate =
      data.startDate !== undefined
        ? typeof data.startDate === 'string'
          ? new Date(data.startDate)
          : data.startDate
        : undefined;

    const endDate =
      data.endDate !== undefined
        ? typeof data.endDate === 'string'
          ? new Date(data.endDate)
          : data.endDate
        : undefined;

    return await prisma.election.update({
      where: { id },
      data: {
        title: data.title !== undefined ? data.title.trim() : undefined,
        description: data.description !== undefined ? data.description?.trim() || null : undefined,
        bannerUrl: data.bannerUrl !== undefined ? data.bannerUrl || null : undefined,
        startDate,
        endDate,
        candidateType: data.candidateType !== undefined ? data.candidateType : undefined,
        status: data.status !== undefined ? data.status : undefined,
        resultVisibility: data.resultVisibility !== undefined ? data.resultVisibility : undefined,
        waBlastTemplate: data.waBlastTemplate !== undefined ? data.waBlastTemplate : undefined,
        updatedBy: data.updatedBy || null
      }
    });
  }

  async softDelete(id: string, deletedBy?: string): Promise<boolean> {
    const existing = await prisma.election.findFirst({ where: { id, deletedAt: null } });
    if (!existing) return false;

    if (existing.isFeatured) {
      throw new ValidationError(
        'Tidak bisa menghapus pemilihan yang sedang menjadi sorotan utama. Jadikan pemilihan lain sebagai sorotan terlebih dahulu.'
      );
    }

    await prisma.election.update({
      where: { id },
      data: {
        deletedAt: new Date(),
        deletedBy: deletedBy || null
      }
    });

    return true;
  }
}
