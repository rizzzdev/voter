import { describe, test, expect } from 'bun:test';
import { isElectionVotingOpen, getElectionVotingBlockReason } from '$lib/modules/common/election-voting-window';

/**
 * The Auto-Lock guard (SPEC.md §7) — every caller (loginWithToken, /voter/vote's load, and
 * castVote) is required to re-derive this from a freshly-fetched election, never a cache, so a
 * stale ACTIVE status or an expired window can't leak through. These tests pin down the exact
 * boundary behavior so a future refactor of the three call sites can't silently change it.
 */
describe('isElectionVotingOpen', () => {
  const base = { startDate: new Date('2026-01-01T00:00:00Z'), endDate: new Date('2026-01-02T00:00:00Z') };
  const mid = new Date('2026-01-01T12:00:00Z');

  test('open when status is ACTIVE and now is strictly between start and end', () => {
    expect(isElectionVotingOpen({ ...base, status: 'ACTIVE' }, mid)).toBe(true);
  });

  test('closed when status is DRAFT even if within the time window', () => {
    expect(isElectionVotingOpen({ ...base, status: 'DRAFT' }, mid)).toBe(false);
  });

  test('closed when status is PAUSED even if within the time window', () => {
    expect(isElectionVotingOpen({ ...base, status: 'PAUSED' }, mid)).toBe(false);
  });

  test('closed when status is CLOSED even if within the time window', () => {
    expect(isElectionVotingOpen({ ...base, status: 'CLOSED' }, mid)).toBe(false);
  });

  test('closed exactly at startDate (boundary is exclusive, not inclusive)', () => {
    expect(isElectionVotingOpen({ ...base, status: 'ACTIVE' }, base.startDate)).toBe(false);
  });

  test('closed exactly at endDate (boundary is exclusive, not inclusive)', () => {
    expect(isElectionVotingOpen({ ...base, status: 'ACTIVE' }, base.endDate)).toBe(false);
  });

  test('closed before startDate', () => {
    expect(isElectionVotingOpen({ ...base, status: 'ACTIVE' }, new Date('2025-12-31T00:00:00Z'))).toBe(false);
  });

  test('closed after endDate (this is the Auto-Lock case)', () => {
    expect(isElectionVotingOpen({ ...base, status: 'ACTIVE' }, new Date('2026-01-03T00:00:00Z'))).toBe(false);
  });

  test('getElectionVotingBlockReason reports the specific failing condition', () => {
    expect(getElectionVotingBlockReason({ ...base, status: 'DRAFT' }, mid)).toMatch(/belum diaktifkan/i);
    expect(
      getElectionVotingBlockReason({ ...base, status: 'ACTIVE' }, new Date('2025-12-31T00:00:00Z'))
    ).toMatch(/belum dimulai/i);
    expect(
      getElectionVotingBlockReason({ ...base, status: 'ACTIVE' }, new Date('2026-01-03T00:00:00Z'))
    ).toMatch(/berakhir/i);
  });
});
