import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';
import { UpdateGraphicDto } from '../dtos/update-graphic.dto';

@Injectable()
export class UpdateGraphicUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(id: number, data: UpdateGraphicDto) {
    const estampaExiste = await this.prisma.estampa.findUnique({
      where: { id },
    });

    if (!estampaExiste) {
      throw new NotFoundException('Estampa não encontrada.');
    }

    return this.prisma.estampa.update({
      where: { id },
      data: {
        nome: data.nome || undefined,
        estilos: {
          set: (data.estilosIds ?? []).map(idEstilo => ({
            id_estampa_id_estilo: {
              id_estampa: id,
              id_estilo: idEstilo
            }
          }))
        }
      },
      include: {
        imagens: true,
        estilos: { include: { estilo: true } },
      },
    });
  }
}
