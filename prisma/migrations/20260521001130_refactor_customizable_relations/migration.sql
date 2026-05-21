/*
  Warnings:

  - You are about to drop the column `id_categoria` on the `ProdutoPersonalizavel` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."ProdutoPersonalizavel" DROP CONSTRAINT "ProdutoPersonalizavel_id_categoria_fkey";

-- AlterTable
ALTER TABLE "public"."ProdutoPersonalizavel" DROP COLUMN "id_categoria",
ADD COLUMN     "preco" DOUBLE PRECISION NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "public"."CategoriaProduto" (
    "id_categoria" INTEGER NOT NULL,
    "id_produto" INTEGER NOT NULL,

    CONSTRAINT "CategoriaProduto_pkey" PRIMARY KEY ("id_categoria","id_produto")
);

-- AddForeignKey
ALTER TABLE "public"."CategoriaProduto" ADD CONSTRAINT "CategoriaProduto_id_categoria_fkey" FOREIGN KEY ("id_categoria") REFERENCES "public"."Categoria"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."CategoriaProduto" ADD CONSTRAINT "CategoriaProduto_id_produto_fkey" FOREIGN KEY ("id_produto") REFERENCES "public"."ProdutoPersonalizavel"("id") ON DELETE CASCADE ON UPDATE CASCADE;
