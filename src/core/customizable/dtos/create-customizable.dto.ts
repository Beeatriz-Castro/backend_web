import { TipoVisualizacao } from '@prisma/client';

export type CreateProductImageDto = {
    idCor: number,
    idExternoStorage: string,
    tipoVisualizacao: TipoVisualizacao
}

export type createProductVariationDto = {
    idCor: number,
    idTamanho?: number,
    estoque?: number
}

export type CreateCustomizableDto = {
    nome: string;
    descricao?: string;
    preco: number;
    categorias: number[];
    imagens: CreateProductImageDto[];
    variacoes: createProductVariationDto[];
}