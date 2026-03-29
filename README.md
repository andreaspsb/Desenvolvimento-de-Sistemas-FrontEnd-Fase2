# 📺 Site de Séries — CRUD em React (Fase 2)

Projeto desenvolvido para a disciplina **Desenvolvimento de Sistemas Front-End (Fase 2)**.

**Aluno:** Andreas Paulus Scherdien Berwaldt
**Curso:** Curso Superior de Tecnologia em Análise e Desenvolvimento de Sistemas

---

## 📋 Sobre o Projeto

Aplicação web desenvolvida com **React, TypeScript e Vite** para simular um catálogo de gerenciamento de séries. 

Nesta **Fase 2**, a aplicação agora consome a API REST externa (`serieJournal-api`) integrando as rotas da interface do usuário de forma assíncrona. Toda a estrutura e manipulação visual foi atualizada utilizando a biblioteca de componentização e estilos **Bootstrap**.

🔗 **Demo Estático (Apenas Visual da Fase 1):** [andreaspsb.github.io/Desenvolvimento-de-Sistemas-FrontEnd](https://andreaspsb.github.io/Desenvolvimento-de-Sistemas-FrontEnd/)

---

## 🚀 Como executar o projeto

Para rodar plenamente o projeto da Fase 2, é obrigatório executar simultaneamente a API REST (backend) e esta aplicação React (frontend).

### Parte 1: Iniciar a API REST (`serieJournal-api`)
A API deve estar rodando na porta `5000` para que o React consiga buscar os dados.

**1. Clone o repositório da disciplina** (Em qualquer pasta do seu computador):
```bash
git clone https://github.com/adsPucrsOnline/DesenvolvimentoFrontend.git
```

**2. Acesse a pasta da API:**
```bash
cd DesenvolvimentoFrontend/serieJournal-api/
```

**3. Instale as dependências e inicie a API:**
```bash
npm install
npm start
```

*A API estará rodando em `http://localhost:5000`.*

### Parte 2: Iniciar este Projeto FrontEnd (React)
Abra um **novo terminal** para rodar o frontend:

**1. Clone e acesse este repositório:**
```bash
git clone https://github.com/andreaspsb/Desenvolvimento-de-Sistemas-FrontEnd-Fase2.git
cd Desenvolvimento-de-Sistemas-FrontEnd-Fase2/site-de-series
```

**2. Instale as dependências:**
```bash
npm install
```

**3. Inicie o servidor de desenvolvimento Vite:**
```bash
npm run dev
```

**4. Acesse no navegador:**
👉 **`http://localhost:5173`**

---

## 🧪 Como executar os Testes Inclusos (Recurso Adicional)

Para validar a integridade das requisições REST e a montagem das interfaces na tela, o sistema dispõe de **Testes Unitários e de Componentes** estruturados utilizando a biblioteca **Vitest**.

Com o seu terminal aberto na pasta do projeto React (`site-de-series`), rode o comando:
```bash
npx vitest run
```
*(Nota: O comando executa os testes uma única vez. Caso queira rodar em modo contínuo de escuta "watch mode", utilize `npm run test`).*

Esse comando passará automaticamente pela aprovação de todos os **4 arquivos e frentes de teste** desenvolvidas:
- **`api.test.ts`**: Validações da URL base e instanciamento do Axios.
- **`serieService.test.ts`**: Testes das requisições isoladas, fazendo chamadas simuladas (*mocks*) para provar que a aplicação repassa estritamente os verbos HTTP esperados (GET, POST, PUT, DELETE).
- **`SerieForm.test.tsx`** e **`SerieList.test.tsx`**: Validações utilizando a `@testing-library`, garantindo que os componentes visuais injetem estados corretos em tela.

---

## 🧱 Arquitetura e Descrição dos Componentes

A estrutura foi modularizada para manter um código limpo e permitir que o SPA (Single Page Application) opere via bibliotecas de navegação.

### 📁 Estrutura de Pastas

```
src/
├── hooks/                    ← Custom hooks
│   └── useSeries.ts         ← Hook centralizado para operações CRUD
├── components/               ← Componentes React
│   ├── SerieForm/           ← Formulário de adição/edição
│   ├── SerieList/           ← Lista de séries
│   ├── NavBar/              ← Navegação
│   └── Footer/              ← Rodapé
├── pages/                    ← Páginas estáticas
│   ├── Home.tsx
│   └── Sobre.tsx
├── services/                 ← Comunicação com API
│   ├── api.ts               ← Instância Axios
│   └── serieService.ts      ← Funções CRUD
├── types/                    ← Definições TypeScript
│   └── index.ts             ← Interface Serie
├── App.tsx                   ← Roteamento principal
└── main.tsx                  ← Entry point
```

### Componentes Globais / Roteamento
- **`App.tsx`**: O cérebro que encapsula as rotas com `React Router`, servindo a `<NavBar />`, inserindo as `<Routes>` centrais e repousando tudo acima do `<Footer />`.
- **`components/NavBar`**: Barra de navegação baseada no Bootstrap (`navbar`) presente no cabeçalho em todas as páginas, contendo os links com `NavLink` para navegação entre as telas interativas ("Página Inicial", "Sobre", "Cadastrar", "Séries").
- **`components/Footer`**: Rodapé estático com informações do desenvolvedor e sobre o repositório.

### Páginas Estáticas ("Recepcionar o usuário")
- **`pages/Home`**: Tela Inicial contendo uma mensagem calorosa de boas-vindas com tipografia customizada introduzindo o acesso do usuário.
- **`pages/Sobre`**: Página informativa detalhando o escopo do desenvolvimento e o contexto da aplicação.

### Páginas Funcionais ("Validação de Interações REST")
Esses módulos agora encapsulam solicitações `Axios` controladas pelas features do `TanStack Query`.

- **`components/SerieList`**: Componente da interface listando as séries por meio de uma requisição assíncrona `GET` sob os endpoints (`/series`).
  - Utiliza hook customizado `useSeries()` para queries e mutations.
  - Feedback visual (`isPending`) durante operações assíncronas.
  - Utiliza estado de *Loading...* (spinners) para tratar demora externa da API e desenha dinamicamente toda a exibição da lista em uma formatação responsiva de `Table` nativa do Bootstrap.
  - Oferece botões rápidos para a deleção (`DELETE` com confirmação) e atalho de redirecionamento de edição para as séries.
- **`components/SerieForm`**: Atende as demandas de requisições de Inserção de dados ou Edição.
  - Utiliza `useSeries()` para mutations e `useSerieById()` para edição. 
  - Possui os campos de texto estritamente obrigatórios pelo enunciado (Título, Número de Temporadas, Data de Lançamento da Temporada, Diretor, Produtora, Categoria e Data em que assistiu).
  - Trata o endpoint assíncrono para novos inserts através de `POST` originando novos blocos, invalidando o cache e renderizando a lista completa de volta.
  - Identifica URLs de edição do tipo `/editar/:id` buscando antecipadamente a série em específico (`GET /:id`) e injetando as re-submissões de edição pelo protocolo adequado da API (`PUT`). Traz a validação nativa de `<form>` no HTML (`required` e `min`).

### Hooks Customizados ("Lógica de Estado Centralizada")
- **`hooks/useSeries`**: Hook customizado que encapsula toda lógica do TanStack Query.
  - `useSeries()`: Gerencia listagem, adição, edição e exclusão de séries.
  - `useSerieById(id)`: Busca série específica para modo edição.
  - Centraliza tratamento de erros (`onError`), cache (`staleTime`) e invalidação de queries.

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Finalidade no Projeto (Fase 2) |
|---|---|
| **React** (v19) | Criação de interface estática dinâmica e base orientada do projeto. |
| **Vite** (v7) | Bundler para rodar servidor de desenvolvimento de forma veloz e eficaz. |
| **TypeScript** (v5) | Suporte de validações com Tipagem Estática mitigando riscos de sintaxe (via interface `Serie`). |
| **Bootstrap** (v5.3) | Biblioteca de Estilização (*Material-Design Like UI*) escolhida para modernizar responsividade em layout com navbar, cartões, inputs visuais e tabelas. |
| **React Router** (v7) | Tratamento e gerenciamento da biblioteca de roteamento de páginas estáticas ou rotas lógicas da API com *Page Reloading* de forma ágil em modelo SPA. |
| **TanStack Query** (v5)| Hook wrapper avançado de dados de rede com custom hooks (`useSeries`, `useSerieById`) para encapsular lógica de cache, mutations e tratamento de erros. |
| **Axios** (v1.13) | Integrador especializado em rotinas de *fetching* para as requisições nativas de HTTP REST orientou toda nossa listagem CRUD. |
| **Vitest** (v4) | Framework de Testes integrados para o recurso adicional do projeto. |

---

## 🖼️ Screenshots da Aplicação na Fase 2

### 1. Página Inicial / Recepção
![Página Inicial](./site-de-series/docs/screenshot-home.png)

### 2. Tela "Sobre" / Informação do Projeto
![Sobre](./site-de-series/docs/screenshot-sobre.png)

### 3. Listagem com todas as Séries (Consumo API)
![Lista de Séries](./site-de-series/docs/screenshot-lista.png)

### 4. Formulário de Cadastro e Edição (Consumo API)
![Formulário de Cadastro](./site-de-series/docs/screenshot-formulario.png)
