-- CreateEnum
CREATE TYPE "user_statuses" AS ENUM ('ACTIVE', 'INACTIVE');

-- CreateEnum
CREATE TYPE "banner_orientations" AS ENUM ('portrait', 'landscape');

-- AlterTable
ALTER TABLE "candidates" ADD COLUMN     "banner_orientation" "banner_orientations";

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "status" "user_statuses" NOT NULL DEFAULT 'ACTIVE',
ALTER COLUMN "group" DROP NOT NULL;
