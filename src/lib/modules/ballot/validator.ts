import { z } from 'zod';

export const castVoteSchema = z.object({
  electionId: z.string().min(1, 'ID pemilihan wajib ada'),
  candidateId: z.string().min(1, 'ID kandidat wajib dipilih'),
  userId: z.string().min(1, 'ID pemilih wajib ada')
});
