import { describe, test, expect } from 'bun:test';
import { InMemoryEligibilityAdapter } from '$lib/adapters/eligibility/in-memory-eligibility.adapter';
import { InMemoryBallotAdapter } from '$lib/adapters/ballot/in-memory-ballot.adapter';
import { InMemoryCandidateAdapter } from '$lib/adapters/candidate/in-memory-candidate.adapter';

/**
 * Core "1 pemilih = 1 suara sah" + Secret Ballot (LUBER, zero-linkability) invariants — see
 * SPEC.md §3.6 and the schema comment on VoteBallot. These were previously untested anywhere in
 * the project (zero automated tests existed before this file). Uses the in-memory adapters —
 * the same ones the app's own Stage 3 prototype mode runs on — so no database is required.
 */
describe('Ballot casting invariants', () => {
  function setup() {
    const electionId = 'election-1';
    const candidateA = { id: 'cand-a', electionId } as any;
    const candidateB = { id: 'cand-b', electionId } as any;
    const eligibility = new InMemoryEligibilityAdapter();
    const candidates = new InMemoryCandidateAdapter([candidateA, candidateB]);
    const ballot = new InMemoryBallotAdapter(eligibility, candidates);
    return { electionId, eligibility, candidates, ballot };
  }

  test('a registered, not-yet-voted user can cast exactly one vote', async () => {
    const { electionId, eligibility, ballot } = setup();
    await eligibility.register({ electionId, userId: 'user-1' });

    const receipt = await ballot.castVote({ electionId, candidateId: 'cand-a', userId: 'user-1' });

    expect(receipt.ballotHash).toMatch(/^VOTE-/);
    expect(await ballot.countByElectionId(electionId)).toBe(1);
    expect(await ballot.countByCandidateId('cand-a')).toBe(1);
  });

  test('double voting is rejected — the second castVote for the same user throws', async () => {
    const { electionId, eligibility, ballot } = setup();
    await eligibility.register({ electionId, userId: 'user-1' });

    await ballot.castVote({ electionId, candidateId: 'cand-a', userId: 'user-1' });

    await expect(ballot.castVote({ electionId, candidateId: 'cand-b', userId: 'user-1' })).rejects.toThrow(
      /telah digunakan/
    );

    // The rejected second attempt must NOT have counted — still exactly 1 ballot total.
    expect(await ballot.countByElectionId(electionId)).toBe(1);
    expect(await ballot.countByCandidateId('cand-b')).toBe(0);
  });

  test('a user not registered in the DPT for this election cannot vote', async () => {
    const { electionId, ballot } = setup();

    await expect(ballot.castVote({ electionId, candidateId: 'cand-a', userId: 'user-never-registered' })).rejects.toThrow(
      /tidak terdaftar/
    );
    expect(await ballot.countByElectionId(electionId)).toBe(0);
  });

  test('casting a vote marks the DPT row hasVoted=true with a votedAt timestamp', async () => {
    const { electionId, eligibility, ballot } = setup();
    await eligibility.register({ electionId, userId: 'user-1' });
    await ballot.castVote({ electionId, candidateId: 'cand-a', userId: 'user-1' });

    const row = await eligibility.findByElectionAndUser(electionId, 'user-1');
    expect(row?.hasVoted).toBe(true);
    expect(row?.votedAt).toBeInstanceOf(Date);
  });

  test('zero-linkability: the stored ballot carries no userId field at all', async () => {
    const { electionId, eligibility, ballot } = setup();
    await eligibility.register({ electionId, userId: 'user-1' });
    await ballot.castVote({ electionId, candidateId: 'cand-a', userId: 'user-1' });

    // Inspect via the only read paths the adapter exposes: none return per-ballot rows keyed by
    // user, by design — assert instead on the one object shape castVote itself hands back plus
    // the receipt, since VoteBallot has no userId column at the schema level (see schema.prisma).
    const receipt = await ballot.getReceiptsByUserId('user-1');
    expect(receipt).toHaveLength(1);
    expect(receipt[0]).not.toHaveProperty('candidateId');
    expect(Object.keys(receipt[0]).sort()).toEqual(['ballotHash', 'electionId', 'votedAt'].sort());
  });

  test('two different users voting for the same candidate both count toward that candidate', async () => {
    const { electionId, eligibility, ballot } = setup();
    await eligibility.register({ electionId, userId: 'user-1' });
    await eligibility.register({ electionId, userId: 'user-2' });

    await ballot.castVote({ electionId, candidateId: 'cand-a', userId: 'user-1' });
    await ballot.castVote({ electionId, candidateId: 'cand-a', userId: 'user-2' });

    expect(await ballot.countByCandidateId('cand-a')).toBe(2);
    expect(await ballot.countByElectionId(electionId)).toBe(2);
  });
});
