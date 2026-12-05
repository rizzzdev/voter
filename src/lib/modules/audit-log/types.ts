import type { AuditLog } from '$lib/db';

export type AuditLogEntity = AuditLog;

export interface AuditLogWithUser extends AuditLogEntity {
  userFullName?: string;
  userRole?: string;
}
