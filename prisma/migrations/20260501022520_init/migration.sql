-- CreateEnum
CREATE TYPE "TipoVisualizacao" AS ENUM ('APRESENTACAO', 'FRENTE', 'COSTAS');

-- CreateTable
CREATE TABLE "Categoria" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,

    CONSTRAINT "Categoria_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProdutoPersonalizavel" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "descricao" TEXT,
    "id_categoria" INTEGER NOT NULL,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ProdutoPersonalizavel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Tamanho" (
    "id" SERIAL NOT NULL,
    "sigla" TEXT NOT NULL,

    CONSTRAINT "Tamanho_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Cor" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "hex_code" TEXT NOT NULL,

    CONSTRAINT "Cor_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ImagemProduto" (
    "id" SERIAL NOT NULL,
    "id_produto" INTEGER NOT NULL,
    "id_cor" INTEGER NOT NULL,
    "id_externo_storage" TEXT NOT NULL,
    "tipo_visualizacao" "TipoVisualizacao" NOT NULL,

    CONSTRAINT "ImagemProduto_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProdutoVariacao" (
    "id" SERIAL NOT NULL,
    "id_produto" INTEGER NOT NULL,
    "id_tamanho" INTEGER,
    "id_cor" INTEGER NOT NULL,
    "preco_variavel" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "ProdutoVariacao_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Estampa" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Estampa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ImagemEstampa" (
    "id" SERIAL NOT NULL,
    "id_estampa" INTEGER NOT NULL,
    "id_externo_storage" TEXT NOT NULL,

    CONSTRAINT "ImagemEstampa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Estilo" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,

    CONSTRAINT "Estilo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EstampaEstilo" (
    "id_estampa" INTEGER NOT NULL,
    "id_estilo" INTEGER NOT NULL,

    CONSTRAINT "EstampaEstilo_pkey" PRIMARY KEY ("id_estampa","id_estilo")
);

-- CreateTable
CREATE TABLE "Usuario" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "cpf" TEXT NOT NULL,
    "senha_hash" TEXT NOT NULL,
    "tipo_perfil" TEXT NOT NULL,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pedido" (
    "id" SERIAL NOT NULL,
    "id_usuario" INTEGER NOT NULL,
    "data_pedido" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status_pedido" TEXT NOT NULL,
    "valor_total" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "Pedido_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ItemPedido" (
    "id" SERIAL NOT NULL,
    "id_pedido" INTEGER NOT NULL,
    "id_produto_variacao" INTEGER NOT NULL,
    "id_estampa" INTEGER,
    "quantidade" INTEGER NOT NULL,
    "preco_unitario" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "ItemPedido_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Tamanho_sigla_key" ON "Tamanho"("sigla");

-- CreateIndex
CREATE UNIQUE INDEX "Estilo_nome_key" ON "Estilo"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_email_key" ON "Usuario"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_cpf_key" ON "Usuario"("cpf");

-- AddForeignKey
ALTER TABLE "ProdutoPersonalizavel" ADD CONSTRAINT "ProdutoPersonalizavel_id_categoria_fkey" FOREIGN KEY ("id_categoria") REFERENCES "Categoria"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ImagemProduto" ADD CONSTRAINT "ImagemProduto_id_produto_fkey" FOREIGN KEY ("id_produto") REFERENCES "ProdutoPersonalizavel"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ImagemProduto" ADD CONSTRAINT "ImagemProduto_id_cor_fkey" FOREIGN KEY ("id_cor") REFERENCES "Cor"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProdutoVariacao" ADD CONSTRAINT "ProdutoVariacao_id_produto_fkey" FOREIGN KEY ("id_produto") REFERENCES "ProdutoPersonalizavel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProdutoVariacao" ADD CONSTRAINT "ProdutoVariacao_id_tamanho_fkey" FOREIGN KEY ("id_tamanho") REFERENCES "Tamanho"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProdutoVariacao" ADD CONSTRAINT "ProdutoVariacao_id_cor_fkey" FOREIGN KEY ("id_cor") REFERENCES "Cor"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ImagemEstampa" ADD CONSTRAINT "ImagemEstampa_id_estampa_fkey" FOREIGN KEY ("id_estampa") REFERENCES "Estampa"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EstampaEstilo" ADD CONSTRAINT "EstampaEstilo_id_estampa_fkey" FOREIGN KEY ("id_estampa") REFERENCES "Estampa"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EstampaEstilo" ADD CONSTRAINT "EstampaEstilo_id_estilo_fkey" FOREIGN KEY ("id_estilo") REFERENCES "Estilo"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pedido" ADD CONSTRAINT "Pedido_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "Usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ItemPedido" ADD CONSTRAINT "ItemPedido_id_pedido_fkey" FOREIGN KEY ("id_pedido") REFERENCES "Pedido"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ItemPedido" ADD CONSTRAINT "ItemPedido_id_produto_variacao_fkey" FOREIGN KEY ("id_produto_variacao") REFERENCES "ProdutoVariacao"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ItemPedido" ADD CONSTRAINT "ItemPedido_id_estampa_fkey" FOREIGN KEY ("id_estampa") REFERENCES "Estampa"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
