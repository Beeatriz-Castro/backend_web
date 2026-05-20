import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';

@Injectable()
export class ListCategoriesUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute() {
    return this.prisma.categoria.findMany({
      orderBy: { nome: 'asc' },
    });
  }
}
