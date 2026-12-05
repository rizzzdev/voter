-- AlterTable: Session.electionId (menandai election spesifik untuk sesi hasil login token)
ALTER TABLE "sessions" ADD COLUMN "election_id" TEXT;

-- AddForeignKey
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_election_id_fkey" FOREIGN KEY ("election_id") REFERENCES "elections"("id") ON DELETE SET NULL ON UPDATE CASCADE;
