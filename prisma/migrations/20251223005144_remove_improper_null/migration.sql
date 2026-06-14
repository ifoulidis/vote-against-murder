/*
  Warnings:

  - Made the column `run_status` on table `Run` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Run" ALTER COLUMN "run_status" SET NOT NULL;
