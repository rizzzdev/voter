import { z } from 'zod';

export const createCandidateSchema = z.object({
  electionId: z.string().min(1, 'ID pemilihan wajib ada'),
  candidateType: z.enum(['INDIVIDUAL', 'PAIRED']).optional(),
  candidateNumber: z.coerce.number().int().min(1, 'Nomor urut minimal 1'),
  name: z.string().min(2, 'Nama ketua/calon wajib diisi'),
  viceName: z.string().optional().or(z.literal('')),
  photoUrl: z.string().optional().or(z.literal('')),
  bannerOrientation: z.enum(['portrait', 'landscape']).optional(),
  vision: z.string().min(5, 'Visi wajib diisi (minimal 5 karakter)'),
  mission: z.union([z.string().min(5, 'Misi wajib diisi'), z.array(z.string()).min(1, 'Minimal 1 misi')]),
  workPrograms: z.union([z.string(), z.array(z.string())]).optional()
});

export const updateCandidateSchema = createCandidateSchema.partial();
