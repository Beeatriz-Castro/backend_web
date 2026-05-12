import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';
import { CreateGraphicDto } from '../dtos/create-graphic.dto';

@Injectable()
export class CreateGraphicUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(data: CreateGraphicDto) {
    if (!data.nome || data.nome.trim() === '') {
      throw new BadRequestException(
        'O campo "nome" é obrigatório e não pode estar vazio.',
      );
    }

    if (!data.idExternoStorage || data.idExternoStorage.trim() === '') {
      throw new BadRequestException('A imagem da estampa é obrigatória.');
    }

    if (!data.estilosNomes || data.estilosNomes.length === 0) {
      throw new BadRequestException(
        'A estampa deve estar vinculada a pelo menos um estilo.',
      );
    }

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
