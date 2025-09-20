/*
  Warnings:

  - You are about to drop the column `phone` on the `tukang` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `user` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `tukang` DROP COLUMN `phone`;

-- AlterTable
ALTER TABLE `user` DROP COLUMN `phone`;
