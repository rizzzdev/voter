import type {
  AuditLogPort,
  AuditLogEntity,
  AuditLogWithUser,
  CreateAuditLogDto,
  AuditLogFilterQuery,
  PaginatedResult,
  UserPort
} from '$lib/modules';

export class InMemoryAuditLogAdapter implements AuditLogPort {
  private logs: Map<string, AuditLogEntity> = new Map();

  constructor(
    initialLogs: AuditLogEntity[] = [],
    private readonly userAdapter?: UserPort
  ) {
    for (const log of initialLogs) {
      this.logs.set(log.id, { ...log });
    }
  }

  async findMany(query?: AuditLogFilterQuery): Promise<PaginatedResult<AuditLogWithUser>> {
    let list = Array.from(this.logs.values());

    if (query?.action) {
      list = list.filter((log) => log.action.toLowerCase().includes(query.action!.toLowerCase()));
    }

    if (query?.userId) {
      list = list.filter((log) => log.userId === query.userId);
    }

    if (query?.search) {
      const searchTerm = query.search.toLowerCase();
      list = list.filter(
        (log) =>
          log.action.toLowerCase().includes(searchTerm) ||
          log.ipAddress?.toLowerCase().includes(searchTerm) ||
          log.userAgent?.toLowerCase().includes(searchTerm)
      );
    }

    list.sort((logA, logB) => logB.createdAt.getTime() - logA.createdAt.getTime());

    const enriched: AuditLogWithUser[] = [];
    for (const item of list) {
      let userName = 'Sistem / Anonim';
      let userRole = '-';

      if (item.userId && this.userAdapter) {
        const user = await this.userAdapter.findById(item.userId);
        if (user) {
          userName = user.fullName;
          userRole = user.role;
        }
      }

      enriched.push({
        ...item,
        userFullName: userName,
        userRole: userRole
      });
    }

    const page = query?.page && query.page > 0 ? query.page : 1;
    const limit = query?.limit && query.limit > 0 ? query.limit : 10;
    const total = enriched.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const startIndex = (page - 1) * limit;
    const items = enriched.slice(startIndex, startIndex + limit);

    return { items, total, page, limit, totalPages };
  }

  async create(data: CreateAuditLogDto): Promise<AuditLogEntity> {
    const id = crypto.randomUUID();
    const log: AuditLogEntity = {
      id,
      userId: data.userId || null,
      action: data.action,
      details: (data.details ?? null) as AuditLogEntity['details'],
      ipAddress: data.ipAddress || '127.0.0.1',
      userAgent: data.userAgent || 'Prototype-Browser/1.0',
      createdAt: new Date()
    };

    this.logs.set(id, log);
    return { ...log };
  }
}
