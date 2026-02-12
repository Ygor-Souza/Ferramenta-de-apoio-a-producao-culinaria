import React from "react";
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { styles } from "../styles/styles";
import { Ingrediente, Unidade } from "../models/Ingredientes";

interface CalculatorScreenProps {
  nomeReceita: string;
  setNomeReceita: React.Dispatch<React.SetStateAction<string>>;
  produto: string;
  setProduto: React.Dispatch<React.SetStateAction<string>>;
  qtdUsada: string;
  setQtdUsada: React.Dispatch<React.SetStateAction<string>>;
  qtdComprada: string;
  setQtdComprada: React.Dispatch<React.SetStateAction<string>>;
  valorProduto: string;
  setValorProduto: React.Dispatch<React.SetStateAction<string>>;
  tipoQtdUsada: Unidade;
  setTipoQtdUsada: React.Dispatch<React.SetStateAction<Unidade>>;
  tipoQtdComprada: Unidade;
  setTipoQtdComprada: React.Dispatch<React.SetStateAction<Unidade>>;
  valorGasto: string;
  setValorGasto: React.Dispatch<React.SetStateAction<string>>;
  total: number;
  calcularValorGasto: () => void;
  salvarIngrediente: () => void;
  ingredientes: Ingrediente[];
  removerIngrediente: (index: number) => void;
  criarPDF: (
    nomeReceita: string,
    ingredientes: Ingrediente[],
    total: number,
  ) => void;
}

export default function CalculatorScreen({
  nomeReceita,
  setNomeReceita,
  produto,
  setProduto,
  qtdUsada,
  setQtdUsada,
  qtdComprada,
  setQtdComprada,
  valorProduto,
  setValorProduto,
  tipoQtdUsada,
  setTipoQtdUsada,
  tipoQtdComprada,
  setTipoQtdComprada,
  valorGasto,
  setValorGasto,
  total,
  calcularValorGasto,
  salvarIngrediente,
  ingredientes,
  removerIngrediente,
  criarPDF,
}: CalculatorScreenProps) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.quadrado}>
        {/* Cabeçalho */}
        <View style={styles.logo}>
          <Image
            source={require("../assets/image.png")}
            style={styles.logoImg}
          />
          <View style={styles.textoCabecalho}>
            <Text style={styles.titulo}>
              Calculadora Culinária
            </Text>
          </View>
        </View>

        {/* Inputs */}
        <View style={styles.row}>
          <Text style={styles.nomeReceitaLabel}>Nome da Receita:</Text>
          <TextInput
            style={styles.input}
            placeholder="Bolo de morango"
            value={nomeReceita}
            onChangeText={setNomeReceita}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.nomeReceitaLabel}>Produto:</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Farinha"
            value={produto}
            onChangeText={setProduto}
          />

          <Text style={styles.nomeReceitaLabel}>Quantidade usada:</Text>
          <View style={styles.group}>
            <TextInput
              style={styles.inputQtd}
              placeholder="Qtd usada"
              keyboardType="numeric"
              value={qtdUsada}
              onChangeText={setQtdUsada}
            />
            <Picker
              selectedValue={tipoQtdUsada}
              onValueChange={setTipoQtdUsada}
              style={styles.picker}
            >
              <Picker.Item label="Kg" value="kg" />
              <Picker.Item label="g" value="g" />
              <Picker.Item label="L" value="l" />
              <Picker.Item label="ml" value="ml" />
              <Picker.Item label="Unidade" value="un" />
            </Picker>
          </View>

          <Text style={styles.nomeReceitaLabel}>Quantidade total do produto:</Text>
          <View style={styles.group}>
            <TextInput
              style={styles.inputQtd}
              placeholder="Qtd comprada"
              keyboardType="numeric"
              value={qtdComprada}
              onChangeText={setQtdComprada}
            />
            <Picker
              selectedValue={tipoQtdComprada}
              onValueChange={setTipoQtdComprada}
              style={styles.picker}
            >
              <Picker.Item label="Kg" value="kg" />
              <Picker.Item label="g" value="g" />
              <Picker.Item label="L" value="l" />
              <Picker.Item label="ml" value="ml" />
              <Picker.Item label="Unidade" value="un" />
            </Picker>
          </View>

          <Text style={styles.nomeReceitaLabel}>Preço total do produto usado:</Text>
          <TextInput
            style={styles.input}
            placeholder="R$"
            keyboardType="numeric"
            value={valorProduto}
            onChangeText={setValorProduto}
          />

          <Text style={styles.nomeReceitaLabel}>Valor gasto de produto:</Text>
          <TextInput
            style={styles.input}
            editable={false}
            value={`R$ ${valorGasto}`}
          />
        </View>

        {/* Botões */}
        <View style={styles.botoes}>
          <TouchableOpacity
            style={[styles.btn, styles.btnCalcular]}
            onPress={calcularValorGasto}
          >
            <Text style={styles.btnText}>Calcular</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, styles.btnClear]}
            onPress={() => {
              setProduto("");
              setQtdUsada("");
              setQtdComprada("");
              setValorProduto("");
              setValorGasto("0.00");
            }}
          >
            <Text style={styles.btnText}>Limpar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, styles.btnSave]}
            onPress={salvarIngrediente}
          >
            <Text style={styles.btnText}>Salvar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, styles.btnSave]}
            onPress={() => criarPDF("Minha Receita", ingredientes, 1)}
          >
            <Text style={styles.btnText}>Criar PDF</Text>
          </TouchableOpacity>
        </View>

        {/* Lista de ingredientes */}
        <View style={styles.card}>
          <Text style={styles.tituloReceita}>Ingredientes salvos</Text>
          <View style={styles.cabecalho}>
            <Text
              style={[
                styles.coluna,
                { flex: 1.5, fontWeight: "bold", textAlign: "center" },
              ]}
            >
              Nome
            </Text>
            <Text
              style={[
                styles.coluna,
                { flex: 2, fontWeight: "bold", textAlign: "center" },
              ]}
            >
              Medida
            </Text>
            <Text
              style={[
                styles.coluna,
                { flex: 2, fontWeight: "bold", textAlign: "center" },
              ]}
            >
              Preço
            </Text>
            <Text
              style={[
                styles.coluna,
                { flex: 2, fontWeight: "bold", textAlign: "center" },
              ]}
            >
              Ação
            </Text>
          </View>

          <ScrollView style={styles.scroll} nestedScrollEnabled={true}>
            {ingredientes.map((item: Ingrediente, index: number) => (
              <View key={index} style={styles.item}>
                {/* Nome do ingrediente */}
                <Text style={[styles.coluna, { flex: 2 }]}>{item.produto}</Text>

                {/* Quantidade e unidade */}
                <Text style={[styles.coluna, { flex: 2 }]}>
                  {item.qtdUsada} {item.unidadeUsada}
                </Text>

                {/* Valor gasto */}
                <Text style={[styles.coluna, { flex: 2 }]}>
                  R$ {item.valorGasto.toFixed(2)}
                </Text>

                {/* Botão de excluir */}
                <TouchableOpacity
                  style={[
                    styles.botaoExcluir,
                    { flex: 2, alignItems: "center" },
                  ]}
                  onPress={() => removerIngrediente(index)}
                >
                  <Text style={styles.botaoTexto}>Excluir</Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Total */}
        <View style={styles.total}>
          <Text style={styles.totalText}>
            Total: R$ {total ? total.toFixed(2) : "0.00"}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
