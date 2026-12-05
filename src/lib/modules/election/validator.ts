import { z } from 'zod';

export const createElectionSchema = z.object({
  title: z.string().min(3, 'Judul pemilihan minimal 3 karakter'),
  description: z.string().optional(),
  bannerUrl: z.string().url('URL banner tidak valid').optional().or(z.literal('')),
  startDate: z.string().or(z.date()),
  endDate: z.string().or(z.date()),
  candidateType: z.enum(['INDIVIDUAL', 'PAIRED']).default('PAIRED'),
  status: z.enum(['DRAFT', 'ACTIVE', 'PAUSED', 'CLOSED', 'ARCHIVED']).default('DRAFT'),
  resultVisibility: z.enum(['PUBLIC', 'ADMIN_ONLY_UNTIL_CLOSED']).default('ADMIN_ONLY_UNTIL_CLOSED'),
  waBlastTemplate: z.string().optional()
});

export const updateElectionSchema = createElectionSchema.partial();
