/*
  Warnings:

  - A unique constraint covering the columns `[ID_PRODUTO,ID_LOCALESTOQUE]` on the table `ESTOQUE` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `ESTOQUE_ID_PRODUTO_ID_LOCALESTOQUE_key` ON `ESTOQUE`(`ID_PRODUTO`, `ID_LOCALESTOQUE`);
