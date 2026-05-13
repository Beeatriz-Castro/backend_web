import { TipoVisualizacao, Material } from '@prisma/client';
import { CreateProductImageDto } from "./create-product-image.dto";
import { createProductVariationDto } from "./create-product-variation.dto";

export type CreateCustomizableDto = {
    nome: string;
    descricao?: string;
    idCategoria: number;
    preco: number;
    material: Material;
    imagens: CreateProductImageDto[];
    variacoes: createProductVariationDto[];
}