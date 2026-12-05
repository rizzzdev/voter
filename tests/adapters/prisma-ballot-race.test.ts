import { describe, test, expect, beforeAll, afterAll } from 'bun:test';
import { prisma } from '$lib/db';
import { PrismaBallotAdapter } from '$lib/adapters/ballot/prisma-ballot.adapter';

/**
 * Regression test for SECURITY_AUDIT.md #5 (double-voting race condition). Unlike
 * tests/adapters/ballot.test.ts (which only tests sequential double-voting against the
 * InMemoryBallotAdapter — the prototype-mode adapter, NOT the one production actually uses),
 * this exercises PrismaBallotAdapter.castVote() against a real Postgres with two genuinely
 * concurrent requests for the same voter, the exact scenario the old code was vulnerable to.
 *
 * Requires a reachable DATABASE_URL (see .env) — skips itself if Postgres isn't available,
 * so it never breaks `bun test` in an environment without a local dev database.
 */
let dbAvailable = false;

beforeAll(async () => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    dbAvailable = true;
  } catch {
    dbAvailable = false;
  }
});

describe('PrismaBallotAdapter — concurrent castVote race condition', () => {
  const suffix = `race-${Date.now()}`;
  const electionId = `test-election-${suffix}`;
  const candidateAId = `test-cand-a-${suffix}`;
  const candidateBId = `test-cand-b-${suffix}`;
  const userId = `test-user-${suffix}`;
  let eligibilityId = '';

  beforeAll(async () => {
    if (!dbAvailable) return;

    await prisma.election.create({
      data: {
        id: electionId,
        title: `[TEST] ${suffix}`,
        startDate: new Date(Date.now() - 60_000),
        endDate: new Date(Date.now() + 60_000),
        status: 'ACTIVE'
      }
    });

    await prisma.candidate.createMany({
      data: [
        { id: candidateAId, electionId, candidateNumber: 1, name: 'A', vision: 'v', mission: 'm', workPrograms: 'w' },
        { id: candidateBId, electionId, candidateNumber: 2, name: 'B', vision: 'v', mission: 'm', workPrograms: 'w' }
      ]
    });

    await prisma.user.create({
      data: {
        id: userId,
        username: `test-voter-${suffix}`,
        passwordHash: 'x',
        fullName: 'Test Voter',
        userType: 'STUDENT'
      }
    });

    const eligibility = await prisma.voterEligibility.create({
      data: { electionId, userId, hasVoted: false }
    });
    eligibilityId = eligibility.id;
  });

  afterAll(async () => {
    if (!dbAvailable) return;
    await prisma.voteBallot.deleteMany({ where: { electionId } });
    await prisma.voterEligibility.deleteMany({ where: { id: eligibilityId } });
    await prisma.candidate.deleteMany({ where: { electionId } });
    await prisma.user.deleteMany({ where: { id: userId } });
    await prisma.election.deleteMany({ where: { id: electionId } });
  });

  test('two simultaneous castVote() calls for the same voter — exactly one succeeds', async () => {
    if (!dbAvailable) {
      console.warn('Skipping: Postgres not reachable at DATABASE_URL — see .env');
      return;
    }

    const adapter = new PrismaBallotAdapter();

    const results = await Promise.allSettled([
      adapter.castVote({ electionId, candidateId: candidateAId, userId }),
      adapter.castVote({ electionId, candidateId: candidateBId, userId })
    ]);

    const fulfilled = results.filter((r) => r.status === 'fulfilled');
    const rejected = results.filter((r) => r.status === 'rejected');

    // The old code (unconditional `update` outside the hasVoted check) let BOTH of these
    // through — this is the assertion that would have failed before the fix.
    expect(fulfilled).toHaveLength(1);
    expect(rejected).toHaveLength(1);
    expect((rejected[0] as PromiseRejectedResult).reason?.message).toMatch(/telah digunakan/);

    const ballotCount = await prisma.voteBallot.count({ where: { electionId } });
    expect(ballotCount).toBe(1);

    const row = await prisma.voterEligibility.findUniqueOrThrow({ where: { id: eligibilityId } });
    expect(row.hasVoted).toBe(true);
  });
});
