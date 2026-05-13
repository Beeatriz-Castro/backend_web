-- CreateEnum
CREATE TYPE "Material" AS ENUM ('NORMAL', 'UV');

-- AlterTable
ALTER TABLE "ProdutoPersonalizavel" ADD COLUMN     "material" "Material" NOT NULL DEFAULT 'NORMAL';
