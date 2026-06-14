/*
  Warnings:

  - You are about to drop the column `company_name` on the `clients` table. All the data in the column will be lost.
  - You are about to drop the column `industry` on the `clients` table. All the data in the column will be lost.
  - You are about to drop the column `location` on the `clients` table. All the data in the column will be lost.
  - You are about to drop the column `run_status` on the `runs` table. All the data in the column will be lost.
  - You are about to drop the column `service_type` on the `services` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[name]` on the table `clients` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `name` to the `clients` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `runs` table without a default value. This is not possible if the table is not empty.
  - Added the required column `type` to the `services` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "clients_company_name_key";

-- AlterTable
ALTER TABLE "clients" DROP COLUMN "company_name",
DROP COLUMN "industry",
DROP COLUMN "location",
ADD COLUMN     "name" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "runs" DROP COLUMN "run_status",
ADD COLUMN     "status" "RunStatus" NOT NULL;

-- AlterTable
ALTER TABLE "services" DROP COLUMN "service_type",
ADD COLUMN     "type" "ServiceType" NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "clients_name_key" ON "clients"("name");
