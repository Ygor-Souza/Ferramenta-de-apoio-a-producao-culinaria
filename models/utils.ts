import { Unidade } from "./Ingredientes";

export function converterParaBase(valor: number, unidade: Unidade): number {
  switch (unidade) {
    case "kg":
      return valor * 1000;
    case "g":
      return valor;
    case "l":
      return valor * 1000;
    case "ml":
      return valor;
    case "un":
      return valor;
  }
}
