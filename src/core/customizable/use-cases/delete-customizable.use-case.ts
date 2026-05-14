import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';

@Injectable()
export class DeleteCustomizableUseCase {
  constructor(private readonly prisma: PrismaService) {}

  // todo: change to soft delete to avoid impacting existing orders
  // todo: delete from storage
  async execute(id: number) {
    try {
      return await this.prisma.produtoPersonalizavel.delete({
        where: { id },
      });
    } catch (error) {
      const err = error;

      if (!!err && typeof err === 'object' && 'code' in err) {
        if (err.code === 'P2003') {
          throw new BadRequestException(
            'Este produto personalizável não pode ser excluído pois já foi vendido e está atrelado a um pedido.',
          );
        }

        if (err.code === 'P2025') {
          throw new NotFoundException('Produto personalizável não encontrado.');
        }
      }

      throw error;
    }
  }
}
