-- AlterTable
ALTER TABLE "elections" ADD COLUMN     "wa_blast_template" TEXT;

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "phone" TEXT;

-- CreateTable
CREATE TABLE "wa_blast_settings" (
    "id" TEXT NOT NULL DEFAULT 'singleton',
    "fonnte_token" TEXT NOT NULL,
    "default_template" TEXT,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "updated_by" TEXT,

    CONSTRAINT "wa_blast_settings_pkey" PRIMARY KEY ("id")
);
