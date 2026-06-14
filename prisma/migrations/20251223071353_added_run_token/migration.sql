/*
  Warnings:

  - A unique constraint covering the columns `[company_name]` on the table `Client` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[runToken]` on the table `Run` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Run" ADD COLUMN     "runToken" UUID;

-- CreateIndex
CREATE UNIQUE INDEX "Client_company_name_key" ON "Client"("company_name");

-- CreateIndex
CREATE UNIQUE INDEX "Run_runToken_key" ON "Run"("runToken");
