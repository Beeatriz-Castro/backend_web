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

    const updateData: any = {
      nome: data.nome || undefined,
    };

    if (data.estilosNomes) {
      await this.prisma.estampaEstilo.deleteMany({
        where: { id_estampa: id },
      });

      updateData.estilos = {
        create: data.estilosNomes.map((nomeEstilo) => ({
          estilo: {
            connectOrCreate: {
              where: { nome: nomeEstilo },
              create: { nome: nomeEstilo },
            },
          },
        })),
      };
    }

    if (data.idExternoStorage) {
      updateData.imagens = {
        deleteMany: {},
        create: {
          id_externo_storage: data.idExternoStorage,
        },
      };
    }

    return this.prisma.estampa.update({
      where: { id },
      data: updateData,
      include: {
        imagens: true,
        estilos: { include: { estilo: true } },
      },
    });
  }
}
