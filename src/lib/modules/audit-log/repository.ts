import type { AuditLogPort } from './port';
import type { AuditLogEntity, AuditLogWithUser } from './types';
import type { CreateAuditLogDto, AuditLogFilterQuery } from './dto';
import type { PaginatedResult } from '../common';

export class AuditLogRepository {
  constructor(private readonly adapter: AuditLogPort) {}

  async findMany(query?: AuditLogFilterQuery): Promise<PaginatedResult<AuditLogWithUser>> {
    return this.adapter.findMany(query);
  }

  async create(data: CreateAuditLogDto): Promise<AuditLogEntity> {
    return this.adapter.create(data);
  }
}
