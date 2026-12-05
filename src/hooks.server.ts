import { redirect, type Handle, type HandleServerError } from '@sveltejs/kit';
import { container } from '$lib/container';
import { logger, rateLimiter, getServerEnv } from '$lib/server';

// Sesi hasil login token (/auth/token) punya `electionId` terisi — sesi jenis ini cuma boleh
// menyentuh halaman pencoblosan itu sendiri, tidak boleh menjelajah halaman voter/admin lain
// (mis. ganti URL manual ke /voter/dashboard). Sesi login username/password biasa (electionId
// null) sama sekali tidak terpengaruh oleh guard ini.
const TOKEN_SESSION_ALLOWED_PATHS = new Set(['/voter/vote', '/auth/token', '/auth/logout']);

// Runs once at module load (server boot). Throws — and crashes startup immediately — if a
// required env var (DATABASE_URL, SESSION_SECRET, REGISTRATION_SECRET, ...) is missing or
// invalid, instead of letting the app run half-configured and fail unpredictably mid-request.
getServerEnv();

export const handle: Handle = async ({ event, resolve }) => {
  const startTime = performance.now();
  event.locals.requestId = crypto.randomUUID();

  // 1. IP & Rate Limiting Defense
  let clientIp = '127.0.0.1';
  try {
    clientIp = event.getClientAddress();
  } catch {
    clientIp = event.request.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';
  }

  const pathname = event.url.pathname;

  // Rate limit sensitive endpoints
  // NOTE: /auth/login's failed-attempt limiter (5/min, failures only) lives in the
  // `login` form action itself — see src/routes/auth/login/+page.server.ts — because
  // it must count credential FAILURES, not every GET/POST to the page.
  if (pathname.startsWith('/api/')) {
    const limit = await rateLimiter.consume(`api:${clientIp}`, 120, 60);
    if (!limit.allowed) {
      logger.warn('Rate limit exceeded for API', {
        requestId: event.locals.requestId,
        ip: clientIp,
        path: pathname
      });
      return new Response(
        JSON.stringify({ error: 'Batas permintaan API terlampaui. Silakan perlambat frekuensi request.' }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': String(Math.ceil(limit.resetMs / 1000))
          }
        }
      );
    }
  }

  // 2. Pintu Masuk Login Token Selalu Mulai dari Sesi Kosong
  // Membuka /auth/token atau /voter/vote?token=... SELALU menutup sesi aktif apa pun di
  // perangkat ini lebih dulu (admin, voter biasa, maupun sesi token lain) — terlepas token
  // di URL nanti valid, sudah dipakai, atau tidak aktif. Dilakukan di sini (sebelum resolusi
  // sesi) supaya semua layout/load untuk request ini sudah melihat pengunjung anonim.
  const isTokenEntryRequest =
    pathname === '/auth/token' || (pathname === '/voter/vote' && event.url.searchParams.has('token'));
  if (isTokenEntryRequest) {
    const staleSessionToken = event.cookies.get('session_token');
    if (staleSessionToken) {
      await container.authService.destroySession(staleSessionToken);
      event.cookies.delete('session_token', { path: '/' });
    }
  }

  // 3. Cryptographic / Verified Session Resolution
  const sessionToken = event.cookies.get('session_token');
  if (sessionToken) {
    const session = await container.authService.validateSessionToken(sessionToken);
    if (session) {
      event.locals.userSessionId = session.userId;
      event.locals.userRole = session.role;
      event.locals.user = session;
    } else {
      // Sesi kadaluarsa atau tidak valid — bersihkan cookie secara aman
      event.cookies.delete('session_token', { path: '/' });
    }
  }

  // 3. Kunci Sesi Login Token ke Halaman Pencoblosan Saja
  if (event.locals.user?.electionId && !TOKEN_SESSION_ALLOWED_PATHS.has(pathname) && !pathname.startsWith('/uploads/')) {
    throw redirect(303, '/voter/vote');
  }

  // 4. Resolve Request
  const response = await resolve(event);

  // 5. OWASP Top 10 Security Headers
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  response.headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  // Only over an actual HTTPS deployment (production, behind Traefik/TLS) — sending this over
  // plain HTTP in local dev is meaningless and browsers ignore it there anyway, but guarding by
  // NODE_ENV keeps `bun run dev` from emitting a header that implies a guarantee dev doesn't meet.
  if (getServerEnv().NODE_ENV === 'production') {
    response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  }
  // CSP itself is emitted by SvelteKit from the `kit.csp` config in svelte.config.js — not here.

  // 6. Structured JSON Request Logging
  const latencyMs = Math.round(performance.now() - startTime);
  if (!pathname.startsWith('/api/health')) {
    logger.info('HTTP Request Handled', {
      requestId: event.locals.requestId,
      method: event.request.method,
      path: pathname,
      statusCode: response.status,
      latencyMs,
      userId: event.locals.userSessionId,
      role: event.locals.userRole
    });
  }

  return response;
};

export const handleError: HandleServerError = async ({ error, event }) => {
  const errorMessage = error instanceof Error ? error.message : 'Unknown Server Error';
  logger.error('Unhandled Server Exception', {
    requestId: event.locals.requestId,
    path: event.url.pathname,
    error: errorMessage,
    stack: error instanceof Error ? error.stack : undefined
  });

  return {
    message: 'Terjadi kesalahan sistem internal. Silakan hubungi panitia pemilihan.'
  };
};
