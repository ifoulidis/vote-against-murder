/*
  Warnings:

  - Made the column `runToken` on table `Run` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Run" ALTER COLUMN "runToken" SET NOT NULL;
