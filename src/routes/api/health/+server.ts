import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/db';
import { logger } from '$lib/server';
import { toSafeErrorMessage } from '$lib/errors';
import { existsSync } from 'node:fs';
import path from 'node:path';

// SECURITY_AUDIT.md #7 — this endpoint is unauthenticated and publicly routable (Traefik has no
// path-based restriction on it), so the response body is kept to the bare minimum a Docker
// healthcheck / uptime monitor needs. Runtime version, internal filesystem paths, DB latency and
// rate-limiter backend details used to leak here — that's fingerprinting material for an
// attacker, not something the public response needs. That detail is logged server-side instead,
// where only people with log access can see it.
export const GET: RequestHandler = async () => {
  const timestamp = new Date().toISOString();

  let isDbHealthy = false;
  const dbStart = performance.now();
  try {
    await prisma.$queryRaw`SELECT 1`;
    isDbHealthy = true;
  } catch (err: unknown) {
    logger.error('Health check: database unreachable', {
      error: toSafeErrorMessage(err, 'Database tidak dapat dijangkau'),
      latencyMs: Math.round(performance.now() - dbStart)
    });
  }

  const rawDir = process.env.UPLOAD_DIR || './uploads';
  const uploadDir =
    process.platform === 'win32' && rawDir.startsWith('/app/')
      ? path.resolve(process.cwd(), 'uploads')
      : path.resolve(process.cwd(), rawDir);
  const isStorageAvailable = existsSync(uploadDir);

  const overallStatus = isDbHealthy && isStorageAvailable ? 'healthy' : 'degraded';
  const statusCode = isDbHealthy ? 200 : 503;

  if (overallStatus === 'degraded') {
    logger.warn('Health check degraded', { database: isDbHealthy, storage: isStorageAvailable, uploadDir });
  }

  return json(
    {
      status: overallStatus,
      timestamp,
      database: isDbHealthy,
      storage: isStorageAvailable
    },
    {
      status: statusCode,
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
        'X-Content-Type-Options': 'nosniff'
      }
    }
  );
};
