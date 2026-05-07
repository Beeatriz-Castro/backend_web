import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';
import { ListEstampasQueryDto } from '../dtos/list-estampas-query.dto';

@Injectable()
export class ListEstampasUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(params?: ListEstampasQueryDto) {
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
