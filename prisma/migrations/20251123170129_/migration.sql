/*
  Warnings:

  - You are about to drop the column `text` on the `Bahan` table. All the data in the column will be lost.
  - Added the required column `caption` to the `Bahan` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Bahan" DROP COLUMN "text",
ADD COLUMN     "caption" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "Filter" (
    "id" SERIAL NOT NULL,
    "text" TEXT NOT NULL,

    CONSTRAINT "Filter_pkey" PRIMARY KEY ("id")
);
