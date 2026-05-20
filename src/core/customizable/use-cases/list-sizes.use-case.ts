import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';

@Injectable()
export class ListSizesUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute() {
    return this.prisma.tamanho.findMany({
      orderBy: { id: 'asc' },
    });
  }
}
