import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import CalculatorScreen from "./screen";
import { Unidade, Ingrediente } from "./models/Ingredientes";
import { converterParaBase } from "./models/utils";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";


export default function App() {
  const [ingredientes, setIngredientes] = useState<Ingrediente[]>([]);
  const [nomeReceita, setNomeReceita] = useState("");
  const [produto, setProduto] = useState("");
  const [qtdUsada, setQtdUsada] = useState("");
  const [qtdComprada, setQtdComprada] = useState("");
  const [valorProduto, setValorProduto] = useState("");
  const [tipoQtdUsada, setTipoQtdUsada] = useState<Unidade>("g");
  const [tipoQtdComprada, setTipoQtdComprada] = useState<Unidade>("g");
  const [valorGasto, setValorGasto] = useState("0.00");
  const [total, setTotal] = useState(0);

  // Calcular valor gasto do ingrediente atual
  function calcularValorGasto() {
    const usadaNum = Number(qtdUsada.replace(",", "."));
    const compradaNum = Number(qtdComprada.replace(",", "."));
    const valorNum = Number(valorProduto.replace(",", "."));

    if (!usadaNum || !compradaNum || !valorNum) {
      setValorGasto("0.00");
      return;
    }

    const usadaBase = converterParaBase(usadaNum, tipoQtdUsada);
    const compradaBase = converterParaBase(compradaNum, tipoQtdComprada);

    const gasto = (valorNum / compradaBase) * usadaBase;
    const gastoFinal = arredondarJusto(gasto,2);
    setValorGasto(gastoFinal.toFixed(2));
  }

  function arredondarJusto(valor: number, casas: number = 2): number {
    const fator = Math.pow(10, casas);
    return Math.round((valor + Number.EPSILON) * fator) / fator;
  }


  // Adicionar ingrediente à lista e salvar no AsyncStorage
  function salvarIngrediente() {
    const gasto = Number(valorGasto);

    if (!produto || !qtdUsada || !qtdComprada || !valorProduto) return;

    const novoIngrediente: Ingrediente = {
      produto,
      qtdUsada: Number(qtdUsada) || 0,
      unidadeUsada: tipoQtdUsada,
      qtdComprada: Number(qtdComprada) || 0,
      unidadeComprada: tipoQtdComprada,
      valorProduto: Number(valorProduto) || 0,
      valorGasto: Number(valorGasto) || 0,
    };

    const novaLista = [...ingredientes, novoIngrediente];
    setIngredientes(novaLista);
    AsyncStorage.setItem("ingredientes", JSON.stringify(novaLista));

    limparCampos();
  }

  // Limpar campos
  function limparCampos() {
    setProduto("");
    setQtdUsada("");
    setQtdComprada("");
    setValorProduto("");
    setValorGasto("0.00");
  }

  // Remover ingrediente
  function removerIngrediente(index: number) {
    const novaLista = ingredientes.filter((_, i) => i !== index);
    setIngredientes(novaLista);
    AsyncStorage.setItem("ingredientes", JSON.stringify(novaLista));
  }

  // Atualizar total automaticamente
  useEffect(() => {
    const soma = ingredientes.reduce((acc, item) => {
      const valor = Number(item.valorGasto);
      return acc + (Number.isFinite(valor) ? valor : 0);
    }, 0);

    setTotal(soma);
  }, [ingredientes]);

  async function criarPDF(
    nomeReceita: string,
    ingredientes: Ingrediente[],
    total: number,
  ) {
    const html = `
    <h1 style="text-align:center;">${nomeReceita || "Minha Receita"}</h1>

    <table border="1" style="width:100%; border-collapse:collapse; margin-bottom:10px;">
      <tr>
        <th>Produto</th>
        <th>Qtd Usada</th>
        <th>Qtd Comprada</th>
        <th>Preço do Produto</th>
        <th>Valor Gasto</th>
      </tr>
      ${ingredientes
        .map(
          (ing) => `
        <tr>
          <td>${ing.produto}</td>
          <td>${ing.qtdUsada}${ing.unidadeUsada}</td>
          <td>${ing.qtdComprada}${ing.unidadeComprada}</td>
          <td>R$ ${ing.valorProduto.toFixed(2)}</td>
          <td>R$ ${ing.valorGasto.toFixed(2)}</td>
        </tr>
      `,
        )
        .join("")}
    </table>

    <div style="display:flex; justify-content:space-between; font-weight:bold; margin-top:10px;">
      <span>Total</span>
      <span>R$ ${total.toFixed(2)}</span>
    </div>
  `;

    const { uri } = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(uri);
  }

  // Carregar lista do AsyncStorage
  useEffect(() => {
    async function carregarIngredientes() {
      const dados = await AsyncStorage.getItem("ingredientes");
      if (dados) setIngredientes(JSON.parse(dados));
    }
    carregarIngredientes();
  }, []);

  return (
    <CalculatorScreen
      nomeReceita={nomeReceita}
      setNomeReceita={setNomeReceita}
      produto={produto}
      setProduto={setProduto}
      qtdUsada={qtdUsada}
      setQtdUsada={setQtdUsada}
      qtdComprada={qtdComprada}
      setQtdComprada={setQtdComprada}
      valorProduto={valorProduto}
      setValorProduto={setValorProduto}
      tipoQtdUsada={tipoQtdUsada}
      setTipoQtdUsada={setTipoQtdUsada}
      tipoQtdComprada={tipoQtdComprada}
      setTipoQtdComprada={setTipoQtdComprada}
      valorGasto={valorGasto}
      setValorGasto={setValorGasto}
      total={total}
      calcularValorGasto={calcularValorGasto}
      salvarIngrediente={salvarIngrediente}
      ingredientes={ingredientes}
      removerIngrediente={removerIngrediente}
      criarPDF={() => criarPDF(nomeReceita, ingredientes, total)}
    />
  );
}
