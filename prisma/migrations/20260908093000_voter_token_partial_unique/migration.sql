-- Drop the unconditional unique constraint on VoterEligibility.token...
DROP INDEX "voter_eligibilities_token_key";

-- ...and replace it with a partial unique index scoped to active, not-yet-voted rows.
-- Once a voter casts their vote, their token digit combination is released back into the
-- pool and can be reused for a different voter (4-digit space is only 10,000 combinations).
-- The value itself is kept on the old row for the audit trail — only the uniqueness
-- constraint stops applying to it.
CREATE UNIQUE INDEX "idx_voter_eligibilities_token_active" ON "voter_eligibilities"("token") WHERE "has_voted" = false AND "deleted_at" IS NULL;
