import { z } from 'zod';

export const createDebateQuestionCategorySchema = z.object({
  electionId: z.string().min(1, 'ID pemilihan wajib ada'),
  name: z.string().min(2, 'Nama kategori wajib diisi')
});

export const updateDebateQuestionCategorySchema = z.object({
  name: z.string().min(2, 'Nama kategori wajib diisi').optional()
});

export const createDebateQuestionSchema = z.object({
  categoryId: z.string().min(1, 'ID kategori wajib ada'),
  text: z.string().min(5, 'Pertanyaan wajib diisi (minimal 5 karakter)')
});

export const updateDebateQuestionSchema = z.object({
  text: z.string().min(5, 'Pertanyaan wajib diisi (minimal 5 karakter)').optional()
});
