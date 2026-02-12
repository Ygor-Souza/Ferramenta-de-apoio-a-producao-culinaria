import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "./colors";

const { width } = Dimensions.get("window");
const isMobile = width <= 480;

export const styles = StyleSheet.create({
  screen: {
  flex: 1,
    paddingTop: 20,
  },

  container: {
    marginTop: 20,
    backgroundColor: COLORS.primaria,
  },

  quadrado: {
    margin: 16,
    padding: 16,
    backgroundColor: COLORS.fundo,
    borderRadius: 16,
  },

  /* ===== Cabeçalho ===== */
  logo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  logoImg: {
    width: 60,
    height: 60,
    borderRadius: 12,
    marginRight: 12,
  },

  textoCabecalho: {
    flex: 1,
  },

  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.texto,
  },

  subtitulo: {
    fontSize: 13,
    color: COLORS.textoSecundario,
  },

  /* ===== Nome da Receita ===== */
  nomeReceita: {
    marginBottom: 16,
  },

  nomeReceitaLabel: {
    fontSize: 14,
    color: COLORS.texto,
    marginBottom: 6,
  },

  /* ===== Inputs ===== */
  input: {
    backgroundColor: COLORS.branco,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: COLORS.texto,
    borderWidth: 1,
    borderColor: COLORS.textoSecundario,
    marginBottom: 10,
  },

  /* ===== Linha de Produto ===== */
  row: {
    marginBottom: 16,
  },

  group: {
    flexDirection: "row",
    width: "100%",
  },

  valorGastoGroup: {
    opacity: 0.7,
  },

  /* ===== Botões ===== */
  botoes: {
    marginTop: 8,
    marginBottom: 16,
  },

  btn: {
    backgroundColor: "#6FBFB5",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginVertical: 6,
    alignItems: "center",
  },
  btnText: {
    color: COLORS.branco,
    fontSize: 16,
    fontWeight: "bold",
  },

  btnCalcular: {
    backgroundColor: COLORS.primaria,
  },

  btnClear: {
    backgroundColor: COLORS.destaque,
  },

  btnSave: {
    backgroundColor: COLORS.secundaria,
  },

  /* ===== Total ===== */
  total: {
    backgroundColor: COLORS.secundaria,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  totalText: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.branco,
  },
  cardIngrediente: {
    backgroundColor: COLORS.branco,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.textoSecundario,
  },
  inputQtd: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 8,
    marginRight: 8,
  },

  picker: {
    flex: 1,
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    paddingHorizontal: 8,
    color: "#000",
    backgroundColor: "#fff",
  },
  card: {
    marginTop: 20,
    padding: 15,
    borderRadius: 10,
    backgroundColor: "#f8f8f8",
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 20,
  },
  tituloReceita: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  coluna: {
    fontSize: 14,
    paddingHorizontal: 5, // espaço interno entre colunas
  },
  botaoExcluir: {
    backgroundColor: "#e74c3c",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 5,
  },
  botaoTexto: {
    color: "#fff",
  },
  cabecalho: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 2,
    borderBottomColor: "#333",
    marginBottom: 5,
  },
   scroll: {
    maxHeight: 200,
  },
});
