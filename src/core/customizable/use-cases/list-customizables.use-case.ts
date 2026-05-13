import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';

@Injectable()
export class ListCustomizablesUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute() {

    return this.prisma.produtoPersonalizavel.findMany({
      include: {
        categoria: true,
        imagens: true,
        variacoes: true,
      },
      orderBy: { criado_em: 'desc' },
    });
  }
}
