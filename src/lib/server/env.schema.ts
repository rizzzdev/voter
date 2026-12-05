import "dotenv/config";
import { z } from 'zod';

export const envSchema = z.object({
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  REDIS_URL: z.string().default('redis://localhost:6379'),
  SESSION_SECRET: z.string().min(32, 'SESSION_SECRET must be at least 32 characters'),
  // Gerbang secret key /auth/register — sengaja env var TERPISAH dari SESSION_SECRET (jangan
  // reuse). SESSION_SECRET juga menurunkan kunci enkripsi secret-box DB (lihat secret-box.ts);
  // secret registrasi ini harus disebar ke panitia/calon pendaftar, jadi kalau reuse SESSION_SECRET,
  // kebocorannya sekaligus membuka jalan bikin akun ADMIN *dan* dekripsi secret WA Blast API key.
  REGISTRATION_SECRET: z.string().min(16, 'REGISTRATION_SECRET must be at least 16 characters'),
  UPLOAD_DIR: z.string().default('./uploads'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development')
});

export type ServerEnv = z.infer<typeof envSchema>;

let parsedEnv: ServerEnv | null = null;

export function getServerEnv(): ServerEnv {
  if (!parsedEnv) {
    const result = envSchema.safeParse(process.env);
    if (!result.success) {
      const formatted = result.error.format();
      console.error('❌ Environment validation failed:', JSON.stringify(formatted, null, 2));
      throw new Error(`Invalid environment variables: ${JSON.stringify(formatted)}`);
    }
    parsedEnv = result.data;
  }
  return parsedEnv;
}
