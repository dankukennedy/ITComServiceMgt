/*
  Warnings:

  - You are about to drop the column `code` on the `Center` table. All the data in the column will be lost.
  - Added the required column `centerId` to the `Users` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Center_code_key";

-- AlterTable
ALTER TABLE "Center" DROP COLUMN "code";

-- AlterTable
ALTER TABLE "Users" ADD COLUMN     "centerId" UUID NOT NULL;

-- AddForeignKey
ALTER TABLE "Users" ADD CONSTRAINT "Users_centerId_fkey" FOREIGN KEY ("centerId") REFERENCES "Center"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
