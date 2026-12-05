import { AuditLogRepository } from './repository';
import type { CreateAuditLogDto, AuditLogFilterQuery } from './dto';
import type { AuditLogEntity, AuditLogWithUser } from './types';
import type { ApiResponse, PaginatedResult } from '../common';
import { toSafeErrorMessage } from '../../errors';
import { createAuditLogSchema } from './validator';

export class AuditLogService {
  constructor(private readonly repo: AuditLogRepository) {}

  async findMany(query?: AuditLogFilterQuery): Promise<ApiResponse<PaginatedResult<AuditLogWithUser>>> {
    try {
      const data = await this.repo.findMany(query);
      return { success: true, data };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memuat log audit');
      return { success: false, error: errorMsg };
    }
  }

  async log(dto: CreateAuditLogDto): Promise<ApiResponse<AuditLogEntity>> {
    const parse = createAuditLogSchema.safeParse(dto);
    if (!parse.success) {
      return { success: false, error: parse.error.issues[0]?.message || 'Data audit log tidak valid' };
    }

    try {
      const created = await this.repo.create(dto);
      return { success: true, data: created };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal mencatat audit log');
      return { success: false, error: errorMsg };
    }
  }
}
