import { z } from 'zod';
import { normalizeIndonesianPhone } from '../common/phone';

const phoneField = z
  .string()
  .trim()
  .optional()
  .nullable()
  .transform((val, ctx) => {
    if (!val) return null;
    const normalized = normalizeIndonesianPhone(val);
    if (!normalized) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Nomor HP tidak valid (gunakan format 08xxx atau 628xxx)' });
      return z.NEVER;
    }
    return normalized;
  });

export const createUserSchema = z.object({
  username: z
    .string()
    .min(3, 'Username minimal 3 karakter')
    .max(50, 'Username maksimal 50 karakter')
    .regex(/^[a-zA-Z0-9._-]+$/, 'Username hanya boleh huruf, angka, titik, underscore, atau strip'),
  password: z.string().min(6, 'Password minimal 6 karakter').optional(),
  fullName: z.string().min(2, 'Nama lengkap wajib diisi'),
  userType: z.enum(['STUDENT', 'TEACHER', 'STAFF', 'OTHER']),
  group: z.string().min(1, 'Rombel / Grup wajib diisi'),
  role: z.enum(['ADMIN', 'VOTER']).default('VOTER'),
  mustChangePassword: z.boolean().default(true),
  phone: phoneField
});

export const updateUserSchema = z.object({
  username: z
    .string()
    .min(3, 'Username minimal 3 karakter')
    .max(50, 'Username maksimal 50 karakter')
    .regex(/^[a-zA-Z0-9._-]+$/, 'Username hanya boleh huruf, angka, titik, underscore, atau strip')
    .optional(),
  fullName: z.string().min(2, 'Nama lengkap minimal 2 karakter').optional(),
  userType: z.enum(['STUDENT', 'TEACHER', 'STAFF', 'OTHER']).optional(),
  // Nullable — dikosongkan otomatis saat status user diubah ke INACTIVE.
  group: z.string().min(1, 'Rombel / Grup tidak boleh kosong').nullable().optional(),
  role: z.enum(['ADMIN', 'VOTER']).optional(),
  status: z.enum(['ACTIVE', 'INACTIVE']).optional(),
  mustChangePassword: z.boolean().optional(),
  phone: phoneField
});
