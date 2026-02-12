export type Unidade = "kg" | "g" | "l" | "ml" | "un";

export interface Ingrediente {
  produto: string;
  qtdUsada: number;
  unidadeUsada: Unidade;
  qtdComprada: number;
  unidadeComprada: Unidade;
  valorProduto: number;
  valorGasto: number;
}
