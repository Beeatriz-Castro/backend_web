import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';
import { UpdateCustomizableDto } from '../dtos/update-customizable.dto';

@Injectable()
export class UpdateCustomizableUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(id: number, data: UpdateCustomizableDto) {
    const produtoExiste = await this.prisma.produtoPersonalizavel.findUnique({
      where: { id }
    });

    if (!produtoExiste) {
      throw new NotFoundException('Produto não encontrado.');
    }

    if (data.idCategoria) {
      const categoriaExiste = await this.prisma.categoria.findUnique({
        where: { id: data.idCategoria }
      });
      if (!categoriaExiste) {
        throw new NotFoundException('A categoria informada não existe.');
      }
    }

    const updateData: any = {
      nome: data.nome,
      descricao: data.descricao,
      id_categoria: data.idCategoria,
    };

    if (data.imagens) {
      updateData.imagens = {
        deleteMany: {}, 
        create: data.imagens.map((img) => ({
          id_cor: img.idCor,
          id_externo_storage: img.idExternoStorage,
          tipo_visualizacao: img.tipoVisualizacao
        }))
      };
    }

    if (data.variacoes) {
      updateData.variacoes = {
        deleteMany: {},
        create: data.variacoes.map((variacao) => ({
          id_cor: variacao.idCor,
          id_tamanho: variacao.idTamanho,
          estoque: variacao.estoque ?? 0
        }))
      };
    }

    return this.prisma.produtoPersonalizavel.update({
      where: { id },
      data: updateData,
    });
  }
}