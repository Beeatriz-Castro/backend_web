import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';

@Injectable()
export class CreateColorUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(nome: string, hexCode: string) {
    const existing = await this.prisma.cor.findFirst({
      where: {
        OR: [
          { nome: { equals: nome, mode: 'insensitive' } },
          { hex_code: { equals: hexCode, mode: 'insensitive' } },
        ],
      },
    });

    if (existing) {
      throw new ConflictException('Já existe uma cor com este nome ou código hex.');
    }

    return this.prisma.cor.create({
      data: { nome, hex_code: hexCode },
    });
  }
}
