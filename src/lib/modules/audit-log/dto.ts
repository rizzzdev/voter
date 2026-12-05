import type { PaginationQuery } from '../common';

export interface CreateAuditLogDto {
  userId?: string;
  action: string;
  details?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
}

export interface AuditLogFilterQuery extends PaginationQuery {
  action?: string;
  userId?: string;
}
