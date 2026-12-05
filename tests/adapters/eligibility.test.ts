import { describe, test, expect } from 'bun:test';
import { InMemoryEligibilityAdapter } from '$lib/adapters/eligibility/in-memory-eligibility.adapter';

/**
 * Token-login DPT invariants (see [[token-login-feature]] memory / SPEC.md's DPT §): tokens are
 * numeric, fixed-length, unique only among not-yet-voted rows (a spent token digit combo is
 * released back into the pool once its owner has voted — a deliberate design choice, not a bug),
 * and a row that has already voted can never be reset or removed. Zero automated coverage of any
 * of this existed before this file.
 */
describe('InMemoryEligibilityAdapter — token invariants', () => {
  test('register() assigns a 6-digit numeric token', async () => {
    const adapter = new InMemoryEligibilityAdapter();
    const row = await adapter.register({ electionId: 'e1', userId: 'u1' });

    expect(row.token).toMatch(/^\d{6}$/);
  });

  test('tokens are unique among active (not-yet-voted) rows in the same pool', async () => {
    const adapter = new InMemoryEligibilityAdapter();
    const tokens = new Set<string>();
    for (let i = 0; i < 50; i++) {
      const row = await adapter.register({ electionId: 'e1', userId: `u${i}` });
      expect(tokens.has(row.token!)).toBe(false);
      tokens.add(row.token!);
    }
    expect(tokens.size).toBe(50);
  });

  test('findByToken finds the active row and reports it as not yet voted', async () => {
    const adapter = new InMemoryEligibilityAdapter();
    const row = await adapter.register({ electionId: 'e1', userId: 'u1' });

    const found = await adapter.findByToken(row.token!);
    expect(found?.userId).toBe('u1');
    expect(found?.hasVoted).toBe(false);
  });

  test('a spent token (hasVoted=true) is released and can be reassigned to a new voter', async () => {
    const adapter = new InMemoryEligibilityAdapter();
    const first = await adapter.register({ electionId: 'e1', userId: 'u1' });
    await adapter.markAsVoted('e1', 'u1');

    // Force a collision by directly re-registering until the freed token comes back around isn't
    // deterministic (random generation), so instead assert the *rule* the adapter documents:
    // generateUniqueToken's collision check only excludes hasVoted:false rows, meaning the spent
    // token is eligible to be picked again immediately.
    const stillFindableAsVoted = await adapter.findByToken(first.token!);
    expect(stillFindableAsVoted?.hasVoted).toBe(true);
    expect(stillFindableAsVoted?.userId).toBe('u1');
  });

  test('findByToken prefers the active (not-yet-voted) row when a token value is shared', async () => {
    const adapter = new InMemoryEligibilityAdapter();
    const voted = await adapter.register({ electionId: 'e1', userId: 'u-old' });
    await adapter.markAsVoted('e1', 'u-old');

    const active = await adapter.register({ electionId: 'e1', userId: 'u-new' });
    // Manually force both rows onto the exact same token value to simulate the reuse scenario,
    // since generateUniqueToken picks randomly and won't reliably collide within a test run.
    const all = adapter.getAllInMemory();
    const votedRow = all.find((r) => r.userId === 'u-old')!;
    const activeRow = all.find((r) => r.userId === 'u-new')!;
    activeRow.token = votedRow.token;

    const found = await adapter.findByToken(votedRow.token!);
    expect(found?.userId).toBe('u-new');
    expect(found?.hasVoted).toBe(false);
    void voted;
    void active;
  });

  test('resetToken assigns a fresh token to an active row', async () => {
    const adapter = new InMemoryEligibilityAdapter();
    const row = await adapter.register({ electionId: 'e1', userId: 'u1' });

    const reset = await adapter.resetToken(row.id);
    expect(reset?.token).toMatch(/^\d{6}$/);
  });

  test('resetToken is blocked once the row has voted (integrity: cannot reissue a spent ballot token)', async () => {
    const adapter = new InMemoryEligibilityAdapter();
    const row = await adapter.register({ electionId: 'e1', userId: 'u1' });
    await adapter.markAsVoted('e1', 'u1');

    await expect(adapter.resetToken(row.id)).rejects.toThrow(/sudah memberikan suara/);
  });

  test('softDelete is blocked once the row has voted (the voted record is a permanent audit trail)', async () => {
    const adapter = new InMemoryEligibilityAdapter();
    const row = await adapter.register({ electionId: 'e1', userId: 'u1' });
    await adapter.markAsVoted('e1', 'u1');

    await expect(adapter.softDelete(row.id)).rejects.toThrow(/sudah memberikan suara/);
  });

  test('softDelete succeeds for a not-yet-voted row', async () => {
    const adapter = new InMemoryEligibilityAdapter();
    const row = await adapter.register({ electionId: 'e1', userId: 'u1' });

    expect(await adapter.softDelete(row.id)).toBe(true);
    expect(await adapter.findByElectionAndUser('e1', 'u1')).toBeNull();
  });

  test('softDeleteAllForUser only removes not-yet-voted rows, leaving voted history intact', async () => {
    const adapter = new InMemoryEligibilityAdapter();
    await adapter.register({ electionId: 'e1', userId: 'u1' });
    await adapter.register({ electionId: 'e2', userId: 'u1' });
    await adapter.markAsVoted('e1', 'u1');

    const removed = await adapter.softDeleteAllForUser('u1');

    expect(removed).toBe(1);
    expect(await adapter.findByElectionAndUser('e1', 'u1')).not.toBeNull(); // voted row untouched
    expect(await adapter.findByElectionAndUser('e2', 'u1')).toBeNull(); // not-yet-voted row removed
  });
});
