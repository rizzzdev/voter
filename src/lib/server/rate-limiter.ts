/**
 * Leak-Free Sliding Window Rate Limiter
 * Primary backend: native Bun.redis (RESP3 client, sorted-set sliding window) so limits are
 * shared across process restarts and future multi-instance deployment.
 * Falls back to an in-memory sliding window (auto-purged, unref'd sweep timer) when Redis
 * is unreachable, so the app degrades gracefully instead of failing closed/open silently.
 */

import { logger } from './logger';

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetMs: number;
  limit: number;
}

export interface RateLimiterStats {
  backend: 'redis' | 'memory-fallback';
  activeKeys: number;
}

interface BunRedisClient {
  zadd(key: string, score: number, member: string): Promise<number>;
  zremrangebyscore(key: string, min: string, max: string): Promise<number>;
  zcard(key: string): Promise<number>;
  expire(key: string, seconds: number): Promise<number>;
  del(key: string): Promise<number>;
}

declare const Bun: { redis?: BunRedisClient } | undefined;

class SlidingWindowRateLimiter {
  private readonly memoryHits = new Map<string, number[]>();
  private sweepTimer: ReturnType<typeof setInterval> | null = null;
  private readonly sweepIntervalMs = 60_000;
  private redisWarned = false;

  constructor() {
    this.startAutoPurge();
  }

  private startAutoPurge(): void {
    this.sweepTimer = setInterval(() => {
      this.purgeMemory();
    }, this.sweepIntervalMs);

    if (this.sweepTimer && typeof this.sweepTimer.unref === 'function') {
      this.sweepTimer.unref();
    }
  }

  private purgeMemory(maxAgeMs = 600_000): void {
    const now = Date.now();
    let purgedCount = 0;

    for (const [key, timestamps] of this.memoryHits.entries()) {
      const activeTimestamps = timestamps.filter((timestamp) => now - timestamp < maxAgeMs);
      if (activeTimestamps.length === 0) {
        this.memoryHits.delete(key);
        purgedCount++;
      } else if (activeTimestamps.length !== timestamps.length) {
        this.memoryHits.set(key, activeTimestamps);
      }
    }

    if (purgedCount > 0) {
      logger.debug('Rate limiter memory auto-purged', { purgedKeys: purgedCount, remainingKeys: this.memoryHits.size });
    }
  }

  private getRedis(): BunRedisClient | null {
    return typeof Bun !== 'undefined' && Bun?.redis ? Bun.redis : null;
  }

  private warnRedisFallback(err: unknown): void {
    if (!this.redisWarned) {
      this.redisWarned = true;
      logger.warn('Redis unreachable for rate limiter — degrading to in-memory sliding window', {
        error: err instanceof Error ? err.message : String(err)
      });
    }
  }

  private markRedisRecovered(): void {
    if (this.redisWarned) {
      this.redisWarned = false;
      logger.info('Redis reconnected — rate limiter resumed shared-store mode');
    }
  }

  /**
   * Read-only gate: reports whether `key` is currently blocked WITHOUT recording a new hit.
   * Use before doing sensitive work (e.g. verifying a password) so blocked requests short-circuit.
   */
  async checkBlocked(key: string, maxRequests: number, windowSeconds: number): Promise<RateLimitResult> {
    const redis = this.getRedis();
    if (redis) {
      try {
        const now = Date.now();
        const windowStart = now - windowSeconds * 1000;
        await redis.zremrangebyscore(key, '-inf', windowStart.toString());
        const count = await redis.zcard(key);
        this.markRedisRecovered();

        if (count >= maxRequests) {
          return { allowed: false, remaining: 0, resetMs: windowSeconds * 1000, limit: maxRequests };
        }
        return { allowed: true, remaining: maxRequests - count, resetMs: windowSeconds * 1000, limit: maxRequests };
      } catch (err) {
        this.warnRedisFallback(err);
      }
    }

    return this.checkBlockedMemory(key, maxRequests, windowSeconds);
  }

  /** Records one hit for `key` — call only on the event you intend to count (e.g. a failed login). */
  async recordHit(key: string, windowSeconds: number): Promise<void> {
    const redis = this.getRedis();
    if (redis) {
      try {
        const now = Date.now();
        await redis.zadd(key, now, `${now}-${crypto.randomUUID()}`);
        await redis.expire(key, windowSeconds * 2);
        this.markRedisRecovered();
        return;
      } catch (err) {
        this.warnRedisFallback(err);
      }
    }

    this.recordHitMemory(key);
  }

  /**
   * Consumes one request slot immediately (checks + records in one call).
   * Use for generic all-request throttling (e.g. `/api/*`), where every request counts.
   */
  async consume(key: string, maxRequests: number, windowSeconds: number): Promise<RateLimitResult> {
    const result = await this.checkBlocked(key, maxRequests, windowSeconds);
    if (result.allowed) {
      await this.recordHit(key, windowSeconds);
    }
    return result;
  }

  private checkBlockedMemory(key: string, maxRequests: number, windowSeconds: number): RateLimitResult {
    const now = Date.now();
    const windowStart = now - windowSeconds * 1000;
    const timestamps = (this.memoryHits.get(key) || []).filter((timestamp) => timestamp > windowStart);
    this.memoryHits.set(key, timestamps);

    if (timestamps.length >= maxRequests) {
      const oldestInWindow = timestamps[0];
      const resetMs = Math.max(0, oldestInWindow + windowSeconds * 1000 - now);
      return { allowed: false, remaining: 0, resetMs, limit: maxRequests };
    }

    return {
      allowed: true,
      remaining: maxRequests - timestamps.length,
      resetMs: windowSeconds * 1000,
      limit: maxRequests
    };
  }

  private recordHitMemory(key: string): void {
    const timestamps = this.memoryHits.get(key) || [];
    timestamps.push(Date.now());
    this.memoryHits.set(key, timestamps);
  }

  /** Returns internal cache diagnostics — reflects only the in-memory fallback map. */
  getStats(): RateLimiterStats {
    return {
      backend: this.getRedis() ? 'redis' : 'memory-fallback',
      activeKeys: this.memoryHits.size
    };
  }

  /** Manually clears the in-memory fallback cache (useful for testing). */
  clear(): void {
    this.memoryHits.clear();
  }

  /** Stops the cleanup timer. */
  destroy(): void {
    if (this.sweepTimer) {
      clearInterval(this.sweepTimer);
      this.sweepTimer = null;
    }
  }
}

export const rateLimiter = new SlidingWindowRateLimiter();
