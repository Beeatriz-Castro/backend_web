import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';

@Injectable()
export class ToggleCustomizableStatusUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(id: number, ativo: boolean) {
    const produtoExiste = await this.prisma.produtoPersonalizavel.findUnique({
      where: { id }
    });

    if (!produtoExiste) {
      throw new NotFoundException('Produto personalizável não encontrado.');
    }

    return this.prisma.produtoPersonalizavel.update({
      where: { id },
      data: { ativo },
    });
  }
}