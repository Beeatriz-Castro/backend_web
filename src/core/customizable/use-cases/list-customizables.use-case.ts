import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';
import { ListCustomizablesQueryDto } from '../dtos/list-customizables-query.dto';

@Injectable()
export class ListCustomizablesUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(params?: ListCustomizablesQueryDto) {
    const { search, categoriaId } = params || {};

    return this.prisma.produtoPersonalizavel.findMany({
      where: {
        ...(search && {
          nome: {
            contains: search,
            mode: 'insensitive',
          },
        }),
        ...(categoriaId && {
          categorias: {
            some: { id_categoria: categoriaId },
          },
        }),
      },
      include: {
        categorias: {
          include: { categoria: true },
        },
        imagens: {
          include: { cor: true },
        },
        variacoes: {
          include: { cor: true, tamanho: true },
        },
      },
      orderBy: { criado_em: 'desc' },
    });
  }
}
