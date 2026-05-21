import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';

@Injectable()
export class ListColorsUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute() {
    return this.prisma.cor.findMany({
      orderBy: { nome: 'asc' },
    });
  }
}
