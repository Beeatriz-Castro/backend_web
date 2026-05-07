import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';

@Injectable()
export class DeleteEstampaUseCase {
  constructor(private readonly prisma: PrismaService) {}

  // todo: change to soft delete to avoid impacting existing orders
  // todo: delete from storage
  async execute(id: number) {
    try {
      return await this.prisma.estampa.delete({
        where: { id },
      });
    } catch (error) {
      const err = error;

      if (!!err && typeof err === 'object' && 'code' in err) {
        if (err.code === 'P2003') {
          throw new BadRequestException(
            'Esta estampa não pode ser excluída pois já foi vendida e está atrelada a um pedido.',
          );
        }

        if (err.code === 'P2025') {
          throw new NotFoundException('Estampa não encontrada.');
        }
      }

      throw error;
    }
  }
}
