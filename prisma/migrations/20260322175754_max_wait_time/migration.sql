/*
  Warnings:

  - You are about to drop the column `wait_between_runs` on the `services` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "services" DROP COLUMN "wait_between_runs",
ADD COLUMN     "max_wait_time" INTEGER;
