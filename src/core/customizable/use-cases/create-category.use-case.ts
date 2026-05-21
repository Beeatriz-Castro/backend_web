import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';

@Injectable()
export class CreateCategoryUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(nome: string) {
    const existing = await this.prisma.categoria.findFirst({
      where: { nome: { equals: nome, mode: 'insensitive' } },
    });

    if (existing) {
      throw new ConflictException('Já existe uma categoria com este nome.');
    }

    return this.prisma.categoria.create({
      data: { nome },
    });
  }
}
