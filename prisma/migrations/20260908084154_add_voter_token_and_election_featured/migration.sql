-- AlterTable: Election.isFeatured (sorotan utama landing page)
ALTER TABLE "elections" ADD COLUMN "is_featured" BOOLEAN NOT NULL DEFAULT false;

-- Backfill: kalau sudah ada election, jadikan yang paling baru sebagai featured
-- supaya invariant "tepat 1 featured" langsung terpenuhi begitu migrasi ini jalan
-- (satu-satunya kondisi 0 baris featured yang sah adalah tabel election kosong).
UPDATE "elections"
SET "is_featured" = true
WHERE "id" = (
  SELECT "id" FROM "elections"
  WHERE "deleted_at" IS NULL
  ORDER BY "created_at" DESC
  LIMIT 1
);

-- Partial unique index: menjamin tidak pernah lebih dari 1 baris "is_featured" = true
-- di level database (invarian "at most 1"; "at least 1" dijaga di ElectionService).
CREATE UNIQUE INDEX "idx_elections_featured_unique" ON "elections"("is_featured") WHERE "is_featured" = true;

-- AlterTable: VoterEligibility.token (login pencoblosan via token, /auth/token)
-- Nullable untuk backward compatibility — DPT lama tanpa token tetap valid.
ALTER TABLE "voter_eligibilities" ADD COLUMN "token" TEXT;

-- CreateIndex (unique; Postgres mengizinkan banyak NULL pada unique index biasa)
CREATE UNIQUE INDEX "voter_eligibilities_token_key" ON "voter_eligibilities"("token");
