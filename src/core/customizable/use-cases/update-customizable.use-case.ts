import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';
import { UpdateCustomizableDto } from '../dtos/update-customizable.dto';

@Injectable()
export class UpdateCustomizableUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(id: number, data: UpdateCustomizableDto) {
    const produtoExiste = await this.prisma.produtoPersonalizavel.findUnique({
      where: { id },
    });

    if (!produtoExiste) {
      throw new NotFoundException('Produto não encontrado.');
    }

    if (data.categorias && data.categorias.length > 0) {
      const found = await this.prisma.categoria.findMany({
        where: { id: { in: data.categorias } },
        select: { id: true },
      });
      if (found.length !== data.categorias.length) {
        throw new NotFoundException('Uma ou mais categorias informadas não existem.');
      }
    }

    const updateData: any = {
      nome: data.nome,
      descricao: data.descricao,
      preco: data.preco,
    };

    if (data.categorias) {
      updateData.categorias = {
        deleteMany: {},
        create: data.categorias.map((idCat) => ({
          id_categoria: idCat,
        })),
      };
    }

    if (data.imagens) {
      updateData.imagens = {
        deleteMany: {},
        create: data.imagens.map((img) => ({
          id_cor: img.idCor,
          id_externo_storage: img.idExternoStorage,
          tipo_visualizacao: img.tipoVisualizacao,
        })),
      };
    }

    if (data.variacoes) {
      updateData.variacoes = {
        deleteMany: {},
        create: data.variacoes.map((variacao) => ({
          id_cor: variacao.idCor,
          id_tamanho: variacao.idTamanho,
          estoque: variacao.estoque ?? 0,
        })),
      };
    }

    return this.prisma.produtoPersonalizavel.update({
      where: { id },
      data: updateData,
      include: {
        categorias: { include: { categoria: true } },
        imagens: { include: { cor: true } },
        variacoes: { include: { cor: true, tamanho: true } },
      },
    });
  }
}