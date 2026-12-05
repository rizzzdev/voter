import type {
  AuditLogPort,
  AuditLogEntity,
  AuditLogWithUser,
  CreateAuditLogDto,
  AuditLogFilterQuery,
  PaginatedResult,
  UserPort
} from '$lib/modules';
import { prisma, type Prisma } from '$lib/db';


export class PrismaAuditLogAdapter implements AuditLogPort {
  constructor(private readonly userAdapter?: UserPort) {}

  async findMany(query?: AuditLogFilterQuery): Promise<PaginatedResult<AuditLogWithUser>> {
    const page = query?.page && query.page > 0 ? query.page : 1;
    const limit = query?.limit && query.limit > 0 ? query.limit : 10;
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = {};

    if (query?.action) {
      where.action = { contains: query.action.trim(), mode: 'insensitive' };
    }

    if (query?.userId) {
      where.userId = query.userId;
    }

    if (query?.search) {
      const searchTerm = query.search.trim();
      where.OR = [
        { action: { contains: searchTerm, mode: 'insensitive' } },
        { ipAddress: { contains: searchTerm, mode: 'insensitive' } },
        { userAgent: { contains: searchTerm, mode: 'insensitive' } }
      ];
    }

    const [total, rawLogs] = await Promise.all([
      prisma.auditLog.count({ where }),
      prisma.auditLog.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: {
          user: {
            select: {
              fullName: true,
              role: true
            }
          }
        }
      })
    ]);

    const items: AuditLogWithUser[] = rawLogs.map((log) => ({
      id: log.id,
      userId: log.userId,
      action: log.action,
      details: log.details,
      ipAddress: log.ipAddress,
      userAgent: log.userAgent,
      createdAt: log.createdAt,
      userFullName: log.user ? log.user.fullName : 'Sistem / Anonim',
      userRole: log.user ? log.user.role : '-'
    }));

    const totalPages = Math.ceil(total / limit) || 1;
    return { items, total, page, limit, totalPages };
  }

  async create(data: CreateAuditLogDto): Promise<AuditLogEntity> {
    return await prisma.auditLog.create({
      data: {
        userId: data.userId || null,
        action: data.action.trim(),
        details: (data.details ?? undefined) as Prisma.InputJsonValue | undefined,
        ipAddress: data.ipAddress || '127.0.0.1',
        userAgent: data.userAgent || 'Voter-Server/1.0'
      }
    });
  }
}
