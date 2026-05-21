export type ListCustomizablesQueryDto = {
  search?: string;
  categoriaId?: number;
  ativo?: boolean;
  precoMin?: number;
  precoMax?: number;
  tamanhoSiglas?: string[];
};
