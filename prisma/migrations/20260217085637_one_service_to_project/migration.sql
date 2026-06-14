/*
  Warnings:

  - You are about to drop the `_ProjectToService` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `project_id` to the `Service` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "_ProjectToService" DROP CONSTRAINT "_ProjectToService_A_fkey";

-- DropForeignKey
ALTER TABLE "_ProjectToService" DROP CONSTRAINT "_ProjectToService_B_fkey";

-- AlterTable
ALTER TABLE "Service" ADD COLUMN     "project_id" INTEGER NOT NULL;

-- DropTable
DROP TABLE "_ProjectToService";

-- AddForeignKey
ALTER TABLE "Service" ADD CONSTRAINT "Service_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;
