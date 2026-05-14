-- DropForeignKey
ALTER TABLE "ProdutoVariacao" DROP CONSTRAINT "ProdutoVariacao_id_produto_fkey";

-- AddForeignKey
ALTER TABLE "ProdutoVariacao" ADD CONSTRAINT "ProdutoVariacao_id_produto_fkey" FOREIGN KEY ("id_produto") REFERENCES "ProdutoPersonalizavel"("id") ON DELETE CASCADE ON UPDATE CASCADE;
