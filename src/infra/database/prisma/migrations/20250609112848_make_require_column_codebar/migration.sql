/*
  Warnings:

  - Made the column `CODIGOBARRA` on table `PRODUTO` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `PRODUTO` MODIFY `CODIGOBARRA` VARCHAR(191) NOT NULL;
