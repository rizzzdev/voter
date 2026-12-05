import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().min(1, 'Username wajib diisi'),
  password: z.string().min(1, 'Password wajib diisi').optional()
});

export const tokenLoginSchema = z.object({
  token: z.string().trim().min(1, 'Token wajib diisi')
});

export const changePasswordSchema = z.object({
  userId: z.string().min(1),
  oldPassword: z.string().optional(),
  newPassword: z.string().min(6, 'Password baru minimal 6 karakter'),
  confirmPassword: z.string().min(6, 'Konfirmasi password wajib diisi')
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: 'Konfirmasi password tidak cocok',
  path: ['confirmPassword']
});
