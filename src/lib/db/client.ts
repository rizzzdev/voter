import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

declare global {
  var __prismaInstance: PrismaClient | undefined;
  var __pgPoolInstance: Pool | undefined;
}

const connectionString =
  process.env.DATABASE_URL ||
  'postgresql://postgres:nightwitch96@localhost:5433/voter_db?schema=public';

export const pool =
  globalThis.__pgPoolInstance ??
  new Pool({
    connectionString,
    max: 5,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000
  });

if (process.env.NODE_ENV !== 'production') {
  globalThis.__pgPoolInstance = pool;
}

const adapter = new PrismaPg(pool, { disposeExternalPool: true });

export const prisma =
  globalThis.__prismaInstance ??
  new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error']
  });

if (process.env.NODE_ENV !== 'production') {
  globalThis.__prismaInstance = prisma;
}

// Graceful connection pool drain on process termination (SIGTERM / SIGINT)
if (typeof process !== 'undefined') {
  let isShuttingDown = false;
  const cleanShutdown = async (signal: string) => {
    if (isShuttingDown) return;
    isShuttingDown = true;
    try {
      await prisma.$disconnect();
      await pool.end();
    } catch {
      // Ignore shutdown errors during abrupt exit
    }
  };

  process.once('SIGINT', () => void cleanShutdown('SIGINT'));
  process.once('SIGTERM', () => void cleanShutdown('SIGTERM'));
}

export default prisma;
