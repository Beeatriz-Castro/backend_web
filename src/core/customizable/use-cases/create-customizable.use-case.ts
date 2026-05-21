import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';
import { CreateCustomizableDto } from '../dtos/create-customizable.dto';

@Injectable()
export class CreateCustomizableUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(data: CreateCustomizableDto) {
    if (data.categorias.length > 0) {
      const found = await this.prisma.categoria.findMany({
        where: { id: { in: data.categorias } },
        select: { id: true },
      });
      if (found.length !== data.categorias.length) {
        throw new NotFoundException('Uma ou mais categorias informadas não existem.');
      }
    }

    return this.prisma.produtoPersonalizavel.create({
      data: {
        nome: data.nome,
        descricao: data.descricao,
        preco: data.preco,

        categorias: {
          create: data.categorias.map((idCat) => ({
            id_categoria: idCat,
          })),
        },
        imagens: {
          create: data.imagens.map((imagem) => ({
            id_cor: imagem.idCor,
            id_externo_storage: imagem.idExternoStorage,
            tipo_visualizacao: imagem.tipoVisualizacao,
          })),
        },
        variacoes: {
          create: data.variacoes.map((variacao) => ({
            id_cor: variacao.idCor,
            id_tamanho: variacao.idTamanho,
            estoque: variacao.estoque ?? 0,
          })),
        },
      },
      include: {
        categorias: { include: { categoria: true } },
        imagens: { include: { cor: true } },
        variacoes: { include: { cor: true, tamanho: true } },
      },
    });
  }
}