import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';
import { CreateEstampaDto } from '../dtos/create-estampa.dto';

@Injectable()
export class CreateEstampaUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(data: CreateEstampaDto) {
    return this.prisma.estampa.create({
      data: {
        nome: data.nome,
        imagens: {
          create: {
            id_externo_storage: data.idExternoStorage,
          },
        },
        estilos: {
          create: data.estilosNomes.map((nome) => ({
            estilo: {
              connectOrCreate: {
                where: { nome },
                create: { nome },
              },
            },
          })),
        },
      },
      include: {
        imagens: true,
        estilos: { include: { estilo: true } },
      },
    });
  }
}
