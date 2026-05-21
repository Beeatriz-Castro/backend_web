import { TipoVisualizacao } from '@prisma/client';

export type UpdateProductImageDto = {
    idCor: number;
    idExternoStorage: string;
    tipoVisualizacao: TipoVisualizacao;
}

export type UpdateProductVariationDto = {
    idCor: number;
    idTamanho?: number;
    estoque?: number;
}

export type UpdateCustomizableDto = {
    nome?: string;
    descricao?: string;
    preco?: number;
    categorias?: number[];
    imagens?: UpdateProductImageDto[];
    variacoes?: UpdateProductVariationDto[];
}