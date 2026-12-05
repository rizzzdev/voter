import { describe, test, expect } from 'bun:test';
import { bunPasswordHasher } from '$lib/security';

/**
 * Regression tests for the 2026-09-12 security fix to BunPasswordHasherAdapter.verify():
 * two dangerous fallback branches were removed — a never-written `sha256:` prefix branch, and a
 * catch-all `password === hash` plaintext comparison that would authenticate ANY password equal
 * to whatever raw string happened to be sitting in an unrecognized `passwordHash` value. This
 * file exists specifically so nobody re-introduces either fallback later without noticing.
 */
describe('BunPasswordHasherAdapter', () => {
  test('hash() then verify() with the correct password succeeds', async () => {
    const hash = await bunPasswordHasher.hash('Correct-Password-1!');
    expect(await bunPasswordHasher.verify('Correct-Password-1!', hash)).toBe(true);
  });

  test('verify() rejects a wrong password against a real bcrypt hash', async () => {
    const hash = await bunPasswordHasher.hash('Correct-Password-1!');
    expect(await bunPasswordHasher.verify('Wrong-Password-1!', hash)).toBe(false);
  });

  test('hash() always produces a bcrypt-format hash ($2a$/$2b$/$2y$)', async () => {
    const hash = await bunPasswordHasher.hash('AnyPassword123!');
    expect(hash).toMatch(/^\$2[aby]\$/);
  });

  test('verify() fails closed when passwordHash equals the plaintext password itself', async () => {
    // Regression guard: this used to authenticate via the removed `password === hash` fallback.
    const plaintextStoredAsHash = 'Admin123!';
    expect(await bunPasswordHasher.verify('Admin123!', plaintextStoredAsHash)).toBe(false);
  });

  test('verify() fails closed on a legacy sha256: prefixed value', async () => {
    // Regression guard: this used to authenticate via the removed `sha256:` fallback branch.
    const { createHash } = await import('node:crypto');
    const sha = `sha256:${createHash('sha256').update('Admin123!').digest('hex')}`;
    expect(await bunPasswordHasher.verify('Admin123!', sha)).toBe(false);
  });

  test('verify() fails closed on a legacy argon2 hash (no longer supported)', async () => {
    // All accounts, dev and production, are bcrypt-only now — this is not a valid format anymore.
    expect(await bunPasswordHasher.verify('Admin123!', '$argon2id$v=19$m=65536,t=2,p=1$fakesaltfakesalt$fakehashfakehash')).toBe(false);
  });

  test('verify() fails closed on an empty or garbage hash', async () => {
    expect(await bunPasswordHasher.verify('anything', '')).toBe(false);
    expect(await bunPasswordHasher.verify('anything', 'not-a-real-hash')).toBe(false);
  });
});
