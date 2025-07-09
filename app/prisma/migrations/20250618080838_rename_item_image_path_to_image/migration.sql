/*
  Warnings:

  - You are about to drop the column `image_path` on the `items` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "items" DROP COLUMN "image_path",
ADD COLUMN     "image" TEXT;
