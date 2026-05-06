import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';

@Injectable()
export class ListEstampasUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute() {
    return this.prisma.estampa.findMany({
      include: {
        imagens: true,
        estilos: { include: { estilo: true } },
      },
      orderBy: { criado_em: 'desc' },
    });
  }
}
