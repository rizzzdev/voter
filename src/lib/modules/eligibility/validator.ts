import { z } from 'zod';

export const registerEligibilitySchema = z.object({
  electionId: z.string().min(1, 'ID pemilihan wajib ada'),
  userId: z.string().min(1, 'ID pemilih wajib ada')
});
