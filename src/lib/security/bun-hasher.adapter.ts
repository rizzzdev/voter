import bcrypt from 'bcrypt';
import { logger } from '$lib/server/logger';
import type { PasswordHasherPort } from './hasher.port';

const BCRYPT_COST_FACTOR = 12;

export class BunPasswordHasherAdapter implements PasswordHasherPort {
  async hash(password: string): Promise<string> {
    return await bcrypt.hash(password, BCRYPT_COST_FACTOR);
  }

  /**
   * Recognizes exactly one hash format: bcrypt (`$2a$`/`$2b$`/`$2y$` — every hash written by
   * `hash()` above is `$2b$...`, used identically in dev and production; there is no separate
   * Bun.password/Argon2id path and no legacy hash format left to support). Anything else —
   * including no hash at all — fails closed and is logged, since a `passwordHash` column that
   * doesn't match bcrypt signals data corruption, not a valid credential to compare against.
   *
   * Deliberately removed (2026-09-12 security fix): a `sha256:` branch and a catch-all
   * `password === hash` plaintext fallback, neither ever written by any code path in this app —
   * pure dead attack surface (the plaintext one would have authenticated ANY password equal to
   * whatever raw string happened to be sitting in `passwordHash`). Also removed: the legacy
   * `$argon2...`/`Bun.password.verify()` branch — all accounts, dev and production alike, are
   * bcrypt-only now, so that branch was dead weight, not an active migration path.
   */
  async verify(password: string, hash: string): Promise<boolean> {
    if (hash.startsWith('$2a$') || hash.startsWith('$2b$') || hash.startsWith('$2y$')) {
      return await bcrypt.compare(password, hash);
    }

    logger.warn('Password hash in unrecognized format — refusing to authenticate', {
      hashPrefix: hash.slice(0, 7)
    });
    return false;
  }
}

export const bunPasswordHasher = new BunPasswordHasherAdapter();
