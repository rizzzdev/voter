import type { AuditLogEntity, AuditLogWithUser } from './types';
import type { CreateAuditLogDto, AuditLogFilterQuery } from './dto';
import type { PaginatedResult } from '../common';

export interface AuditLogPort {
  findMany(query?: AuditLogFilterQuery): Promise<PaginatedResult<AuditLogWithUser>>;
  create(data: CreateAuditLogDto): Promise<AuditLogEntity>;
}
