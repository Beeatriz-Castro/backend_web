import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';
import { ListCustomizablesQueryDto } from '../dtos/list-customizables-query.dto';

@Injectable()
export class ListCustomizablesUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(params?: ListCustomizablesQueryDto) {
    const { search, categoriaId, ativo, precoMin, precoMax, tamanhoSiglas } =
      params || {};

    const where: Record<string, unknown> = {};

    if (search) {
      where.nome = { contains: search, mode: 'insensitive' };
    }

    if (categoriaId) {
      where.categorias = { some: { id_categoria: categoriaId } };
    }

    if (typeof ativo === 'boolean') {
      where.ativo = ativo;
    }

    if (precoMin !== undefined || precoMax !== undefined) {
      const precoFilter: Record<string, number> = {};
      if (precoMin !== undefined) precoFilter.gte = precoMin;
      if (precoMax !== undefined) precoFilter.lte = precoMax;
      where.preco = precoFilter;
    }

    if (tamanhoSiglas && tamanhoSiglas.length > 0) {
      where.variacoes = {
        some: {
          estoque: { gt: 0 },
          tamanho: { sigla: { in: tamanhoSiglas } },
        },
      };
    }

    return this.prisma.produtoPersonalizavel.findMany({
      where,
      include: {
        categorias: {
          include: { categoria: true },
        },
        imagens: {
          include: {
            cor: true,
          },
          orderBy: {
            id: 'asc',
          },
        },
        variacoes: {
          include: {
            cor: true,
            tamanho: true,
          },
          orderBy: {
            id: 'asc',
          },
        },
      },
      orderBy: { criado_em: 'desc' },
    });
  }
}