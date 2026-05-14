/*
  Warnings:

  - You are about to drop the column `material` on the `ProdutoPersonalizavel` table. All the data in the column will be lost.
  - You are about to drop the column `preco_variavel` on the `ProdutoVariacao` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Estampa" ADD COLUMN     "material" "Material" NOT NULL DEFAULT 'NORMAL';

-- AlterTable
ALTER TABLE "ImagemProduto" ALTER COLUMN "tipo_visualizacao" SET DEFAULT 'APRESENTACAO';

-- AlterTable
ALTER TABLE "ProdutoPersonalizavel" DROP COLUMN "material";

-- AlterTable
ALTER TABLE "ProdutoVariacao" DROP COLUMN "preco_variavel";
