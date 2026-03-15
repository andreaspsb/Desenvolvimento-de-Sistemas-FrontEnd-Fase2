# 📺 Site de Séries — CRUD em React

Projeto desenvolvido para a disciplina **Desenvolvimento de Sistemas Front-End**.

**Aluno:** Andreas Paulus Scherdien Berwaldt 
**Curso:** Curso Superior de Tecnologia em Análise e Desenvolvimento de Sistemas  

---

## 📋 Descrição

Aplicação web de gerenciamento de séries assistidas, permitindo cadastrar, visualizar, editar e excluir séries. Desenvolvida com React, TypeScript e Vite.

🔗 **Demo ao vivo:** [andreaspsb.github.io/Desenvolvimento-de-Sistemas-FrontEnd](https://andreaspsb.github.io/Desenvolvimento-de-Sistemas-FrontEnd/)

---

## 🖼️ Screenshots

### Página Inicial
![Página Inicial](./site-de-series/docs/screenshot-home.png)

### Lista de Séries
![Lista de Séries](./site-de-series/docs/screenshot-lista.png)

### Formulário de Cadastro
![Formulário de Cadastro](./site-de-series/docs/screenshot-formulario.png)

### Página Sobre
![Sobre](./site-de-series/docs/screenshot-sobre.png)

---

## 🚀 Como executar o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) v18 ou superior
- npm (já incluso com o Node.js)

### Passo a passo

**1. Clone o repositório**
```bash
git clone https://github.com/andreaspsb/Desenvolvimento-de-Sistemas-FrontEnd.git
cd Desenvolvimento-de-Sistemas-FrontEnd/site-de-series
```

**2. Instale as dependências**
```bash
npm install
```

**3. Inicie o servidor de desenvolvimento**
```bash
npm run dev
```

**4. Acesse no navegador**
```
http://localhost:5173
```

---

## 🧱 Estrutura de Componentes

### `App.tsx`
Componente raiz da aplicação. Responsável por:
- Gerenciar o estado global da lista de séries com `useState`
- Definir todas as rotas da aplicação com React Router
- Fornecer as funções de adicionar, editar e excluir séries para os componentes filhos

---

### `components/NavBar`
Barra de navegação exibida em todas as páginas. Contém os links:
- **Página Inicial** → `/`
- **Sobre** → `/sobre`
- **Cadastrar Séries** → `/adicionar`
- **Lista de Séries** → `/series`

Utiliza o componente `NavLink` do React Router para destacar automaticamente o link da página ativa.

---

### `components/SerieForm`
Formulário utilizado tanto para **cadastrar** quanto para **editar** uma série. Responsável por:
- Exibir os campos: Título, Número de Temporadas, Data de Lançamento, Diretor, Produtora, Categoria e Data em que assistiu
- Validar todos os campos obrigatoriamente com o atributo HTML5 `required`, apontando visualmente o campo inválido
- Garantir que o número de temporadas seja ao menos 1 com `min="1"`
- Ao salvar, redirecionar o usuário para a lista de séries (`/series`)
- Detectar automaticamente se está no modo de adição ou edição com base no parâmetro de rota `:id`

---

### `components/SerieList`
Lista todas as séries cadastradas. Responsável por:
- Exibir uma mensagem amigável caso nenhuma série tenha sido cadastrada
- Listar as séries com todas as suas informações em cards
- Oferecer botões de **Editar** (redireciona para o formulário de edição) e **Excluir** (com confirmação) em cada item
- Exibir um botão "Cadastrar nova série" para acesso rápido ao formulário

---

### `components/Footer`
Rodapé exibido em todas as páginas com a identificação do desenvolvedor.

---

### `pages/Home`
Página inicial da aplicação. Exibe uma mensagem de boas-vindas e apresenta o propósito do projeto.

---

### `pages/Sobre`
Página com a descrição do projeto, explicando o que é a aplicação e o contexto em que foi desenvolvida.

---

## 🛠️ Tecnologias utilizadas

| Tecnologia | Versão | Uso |
|---|---|---|
| React | 19 | Biblioteca de UI |
| TypeScript | 5 | Tipagem estática |
| Vite | 7 | Bundler e dev server |
| React Router DOM | 7 | Roteamento client-side |

---

## 📁 Estrutura de Pastas

```
site-de-series/
├── public/
├── src/
│   ├── components/
│   │   ├── Footer/
│   │   ├── NavBar/
│   │   ├── SerieForm/
│   │   └── SerieList/
│   ├── pages/
│   │   ├── Home.tsx
│   │   └── Sobre.tsx
│   ├── types/
│   │   └── index.ts       ← Tipo Serie
│   ├── App.tsx
│   └── main.tsx
├── docs/                  ← Screenshots do projeto
└── package.json
```
