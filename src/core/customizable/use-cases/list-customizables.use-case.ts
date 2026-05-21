import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';
import { ListCustomizablesQueryDto } from '../dtos/list-customizables-query.dto';

@Injectable()
export class ListCustomizablesUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(params?: ListCustomizablesQueryDto) {
    const { search, categoriaId, ativo } = params || {};

    return this.prisma.produtoPersonalizavel.findMany({
      where: {
        ...(typeof ativo === 'boolean' && {
          ativo,
        }),
        ...(search && {
          nome: {
            contains: search,
            mode: 'insensitive',
          },
        }),
        ...(categoriaId && {
          id_categoria: categoriaId,
        }),
      },
      include: {
        categoria: true,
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
