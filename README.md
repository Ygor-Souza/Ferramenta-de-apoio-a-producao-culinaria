# Calculadora de Custos de Receitas

Uma aplicação mobile desenvolvida em **React Native** com **Expo**, para calcular o custo de receitas de forma prática e rápida. O app permite registrar ingredientes, quantidades, preços e gerar relatórios em PDF.

---

## Tecnologias Utilizadas

- **React Native** (0.81.4)
- **Expo** (~54.0.12)
- **TypeScript** (~5.9.2)
- **React Navigation** (Drawer & Native)
- **AsyncStorage** para persistência local
- **Expo Print & Expo Sharing** para gerar e compartilhar PDFs
- **Picker** para seleção de unidades e medidas
- **SQLite** para armazenamento local opcional

---

## Funcionalidades

- Cadastro de ingredientes com:
  - Nome do produto
  - Quantidade usada e comprada
  - Unidade de medida (g, kg, ml, l, un)
  - Valor do produto
- Cálculo automático do custo gasto por ingrediente
- Geração de relatórios em PDF
- Armazenamento local usando AsyncStorage
- Navegação intuitiva com menu lateral (Drawer)

---

## Instalação

1. Clone o repositório:

```bash
git clone <URL_DO_REPOSITORIO>
cd calculadora
```
2. Instale as dependências:
```bash
npm install
# ou
yarn install
```
3. Execute o Projeto
```bash
npm start
# ou
yarn start
```
