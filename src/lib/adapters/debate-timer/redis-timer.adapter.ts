/**
 * Debate timer state, backed by Bun's native Redis client (same RESP3 client used by the rate
 * limiter — see src/lib/server/rate-limiter.ts) so `startedAt` survives page reloads and process
 * restarts. Falls back to an in-memory Map when Redis is unreachable, matching the rate limiter's
 * degrade-gracefully philosophy (state stays correct for the current process, just not shared
 * across restarts/instances until Redis comes back).
 */

import type { DebateTimerPort } from '$lib/modules';
import type { DebateTimerState } from '$lib/modules';
import { logger } from '$lib/server';

interface BunRedisClient {
  get(key: string): Promise<string | null>;
  set(key: string, value: string): Promise<string | null>;
  expire(key: string, seconds: number): Promise<number>;
  del(key: string): Promise<number>;
}

declare const Bun: { redis?: BunRedisClient } | undefined;

const KEY_PREFIX = 'debate-timer:';
// Cadangan pembersihan kalau panitia lupa stop/reset — bukan sumber kebenaran status timer
// (status RUNNING/STOPPED tetap eksplisit di dalam value, lihat DebateTimerService).
const SAFETY_TTL_SECONDS = 6 * 60 * 60;

export class RedisTimerAdapter implements DebateTimerPort {
  private readonly memoryStore = new Map<string, DebateTimerState>();
  private redisWarned = false;

  private getRedis(): BunRedisClient | null {
    return typeof Bun !== 'undefined' && Bun?.redis ? Bun.redis : null;
  }

  private warnFallback(err: unknown): void {
    if (!this.redisWarned) {
      this.redisWarned = true;
      logger.warn('Redis unreachable for debate timer — degrading to in-memory state', {
        error: err instanceof Error ? err.message : String(err)
      });
    }
  }

  private markRecovered(): void {
    if (this.redisWarned) {
      this.redisWarned = false;
      logger.info('Redis reconnected — debate timer resumed shared-store mode');
    }
  }

  async getState(electionId: string): Promise<DebateTimerState | null> {
    const redis = this.getRedis();
    if (redis) {
      try {
        const raw = await redis.get(KEY_PREFIX + electionId);
        this.markRecovered();
        return raw ? (JSON.parse(raw) as DebateTimerState) : null;
      } catch (err) {
        this.warnFallback(err);
      }
    }
    return this.memoryStore.get(electionId) ?? null;
  }

  private async persist(electionId: string, state: DebateTimerState): Promise<void> {
    const redis = this.getRedis();
    if (redis) {
      try {
        await redis.set(KEY_PREFIX + electionId, JSON.stringify(state));
        await redis.expire(KEY_PREFIX + electionId, SAFETY_TTL_SECONDS);
        this.markRecovered();
        return;
      } catch (err) {
        this.warnFallback(err);
      }
    }
    this.memoryStore.set(electionId, state);
  }

  async start(electionId: string, durationMs: number): Promise<DebateTimerState> {
    const state: DebateTimerState = {
      electionId,
      durationMs,
      startedAt: Date.now(),
      stoppedAt: null,
      status: 'RUNNING'
    };
    await this.persist(electionId, state);
    return state;
  }

  async stop(electionId: string): Promise<DebateTimerState | null> {
    const current = await this.getState(electionId);
    if (!current) return null;

    const state: DebateTimerState = { ...current, status: 'STOPPED', stoppedAt: Date.now() };
    await this.persist(electionId, state);
    return state;
  }
}
