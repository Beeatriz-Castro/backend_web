import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { CreateEstampaDto } from './create-estampa.dto.js';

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
          create: data.estilosIds.map((idEstilo) => ({
            estilo: { connect: { id: idEstilo } },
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