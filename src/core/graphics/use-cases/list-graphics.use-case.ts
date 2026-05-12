import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';
import { ListGraphicsQueryDto } from '../dtos/list-graphics-query.dto';

@Injectable()
export class ListGraphicsUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(params?: ListGraphicsQueryDto) {
    const { search, estiloIds } = params || {};

    return this.prisma.estampa.findMany({
      where: {
        ...(search && {
          nome: {
            contains: search,
            mode: 'insensitive',
          },
        }),
        ...(estiloIds &&
          estiloIds.length > 0 && {
          estilos: {
            some: {
              id_estilo: { in: estiloIds },
            },
          },
        }),
      },
      include: {
        imagens: true,
        estilos: { include: { estilo: true } },
      },
      orderBy: { criado_em: 'desc' },
    });
  }
}
