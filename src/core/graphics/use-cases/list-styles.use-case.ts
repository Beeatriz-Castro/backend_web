import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';

@Injectable()
export class ListStylesUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute() {
    return this.prisma.estilo.findMany({
      orderBy: { nome: 'asc' },
    });
  }
}
