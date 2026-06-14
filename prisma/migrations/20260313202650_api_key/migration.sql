/*
  Warnings:

  - A unique constraint covering the columns `[apiKey]` on the table `projects` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `apiKey` to the `projects` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "projects" ADD COLUMN     "apiKey" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "projects_apiKey_key" ON "projects"("apiKey");
