import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../persistence/database/prisma.service';
import { CreateCustomizableDto } from '../dtos/create-customizable.dto';

@Injectable()
export class CreateCustomizableUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(data: CreateCustomizableDto) {
    const categoriaExiste = await this.prisma.categoria.findUnique({
      where: { id: data.idCategoria }
    });

    if (!categoriaExiste) {
      throw new NotFoundException('A categoria informada não existe.');
    }

    const produtoCriado = await this.prisma.produtoPersonalizavel.create({
      data: {
        nome: data.nome,
        descricao: data.descricao,
        id_categoria: data.idCategoria,
        
        imagens: {
          create: data.imagens.map((imagem) => ({
             id_cor: imagem.idCor,
             id_externo_storage: imagem.idExternoStorage,
             tipo_visualizacao: imagem.tipoVisualizacao
          }))
        },
        variacoes: {
          create: data.variacoes.map((variacao) => ({
            id_cor: variacao.idCor,
            id_tamanho: variacao.idTamanho,
            estoque: variacao.estoque ?? 0
          }))
        }
      }
    });

    return produtoCriado;
  }
}