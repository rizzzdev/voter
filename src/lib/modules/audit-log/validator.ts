import { z } from 'zod';

export const createAuditLogSchema = z.object({
  userId: z.string().optional(),
  action: z.string().min(1, 'Aksi audit log wajib diisi'),
  details: z.record(z.string(), z.unknown()).optional(),
  ipAddress: z.string().optional(),
  userAgent: z.string().optional()
});
