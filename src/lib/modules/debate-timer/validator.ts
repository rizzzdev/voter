import { z } from 'zod';

export const startDebateTimerSchema = z.object({
  electionId: z.string().min(1, 'ID pemilihan wajib ada'),
  durationSeconds: z.coerce.number().int().min(5, 'Durasi minimal 5 detik').max(3 * 60 * 60, 'Durasi maksimal 3 jam')
});
