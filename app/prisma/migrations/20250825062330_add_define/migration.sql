/*
  Warnings:

  - Made the column `latitude` on table `items` required. This step will fail if there are existing NULL values in that column.
  - Made the column `longitude` on table `items` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "items" ALTER COLUMN "latitude" SET NOT NULL,
ALTER COLUMN "latitude" SET DEFAULT 43.06206372951715,
ALTER COLUMN "longitude" SET NOT NULL,
ALTER COLUMN "longitude" SET DEFAULT 141.3547558850882;
