/**
 * Short-TTL in-memory cache for read-heavy, slow-changing query results (e.g. featured election,
 * candidate lists) that were previously re-queried from PostgreSQL on every single page render —
 * including anonymous requests to the public landing page, which multiplies fast under load since
 * the DB pool is capped at 5 connections (see src/lib/db/client.ts).
 *
 * NEVER use this for anything correctness-critical: session validity, `hasVoted`/eligibility
 * status, live vote tallies, or the auto-lock election-status check inside `castVote`. Those must
 * always read fresh from the database.
 *
 * Per-process only — fine for the current single-instance deployment (docker-compose.yml has no
 * replicas). If the app is ever horizontally scaled, this cache stops being shared across
 * instances and should move to Redis (already used for the rate limiter).
 */

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const store = new Map<string, CacheEntry<unknown>>();
// Coalesces concurrent cache misses on the same key into a single in-flight fetch, so a TTL
// expiry under load doesn't turn into a stampede of N simultaneous identical DB queries (N = every
// request that missed the cache in the same instant) competing for the 5-connection pool.
const inFlight = new Map<string, Promise<unknown>>();

/** Returns the cached value for `key` if still fresh, otherwise calls `fetcher`, caches, and returns it. */
export function getOrSetCache<T>(key: string, ttlMs: number, fetcher: () => Promise<T>): Promise<T> {
  const cached = store.get(key);
  const now = Date.now();
  if (cached && cached.expiresAt > now) {
    return Promise.resolve(cached.value as T);
  }

  const pending = inFlight.get(key);
  if (pending) {
    return pending as Promise<T>;
  }

  const promise = fetcher()
    .then((value) => {
      store.set(key, { value, expiresAt: Date.now() + ttlMs });
      inFlight.delete(key);
      return value;
    })
    .catch((err: unknown) => {
      inFlight.delete(key);
      throw err;
    });

  inFlight.set(key, promise);
  return promise;
}

/** Drops one cached key, or every key sharing a prefix when `key` ends with `*`. */
export function invalidateCache(key: string): void {
  if (key.endsWith('*')) {
    const prefix = key.slice(0, -1);
    for (const existingKey of store.keys()) {
      if (existingKey.startsWith(prefix)) store.delete(existingKey);
    }
    return;
  }
  store.delete(key);
}
