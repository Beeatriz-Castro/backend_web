import { TipoVisualizacao } from '@prisma/client';

export type CreateProductImageDto = {
    idCor: number,
    idExternoStorage: string,
    tipoVisualizacao: TipoVisualizacao
}