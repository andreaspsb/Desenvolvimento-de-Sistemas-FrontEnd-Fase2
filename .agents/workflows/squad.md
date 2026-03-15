---
description: Orquestrador principal do squad de agentes para o projeto site-de-series
---

# 🤖 Squad de Agentes — site-de-series

Este workflow orquestra um squad de agentes especializados para desenvolver, testar e revisar o projeto `site-de-series` de forma colaborativa e paralela.

**Dica:** Os agentes deste squad são configurados para utilizar ativamente as ferramentas avançadas do pacote `antigravity-awesome-skills` (como `@architecture`, `@frontend-design` e `@doc-coauthoring`) para maximizar a qualidade das entregas.

## Agentes do Squad

| Agente | Responsabilidade | Workflow |
|---|---|---|
| **Arquiteto** | Planeja features, revisa estrutura de tipos e rotas | `squad-arquiteto.md` |
| **Backend Dev** | Constrói a API, regras de negócio e integra banco de dados | `squad-backend.md` |
| **Dev Frontend** | Implementa components React/TSX | `squad-frontend.md` |
| **QA** | Abre o browser, valida UI visualmente e grava sessões | `squad-qa.md` |
| **DevOps** | Prepara o deploy, CI/CD, containers e observabilidade da aplicação | `squad-devops.md` |
| **Revisor** | Revisa código, sugere melhorias e documenta | `squad-revisor.md` |

---

## Como usar o Squad

Para acionar o squad completo em uma nova feature, siga os passos abaixo:

### Passo 1 — Planejamento (Arquiteto)
Descreva a feature desejada e ative o agente Arquiteto:
```
/squad-arquiteto [descrição da feature]
```

### Passo 2 — Construção Backend (Backend Dev)
Se a feature necessitar de API ou banco de dados, ative o Backend Dev:
```
/squad-backend
```

### Passo 3 — Implementação Visual (Dev Frontend)
Com a fundação/API prontas, ative o Dev Frontend para implementar as telas:
```
/squad-frontend [componente ou página a implementar]
```

### Passo 4 — Validação Visual (QA)
Com a implementação pronta, ative o QA para testar no browser:
```
/squad-qa
```

### Passo 5 — Rotinas de Deploy (DevOps)
Para levar ao ambiente de testes ou produção, acione o DevOps:
```
/squad-devops
```

### Passo 6 — Revisão e Documentação (Revisor)
Por último, o Revisor analisa o código e documenta o PR ou entrega:
```
/squad-revisor
```

---

## Execução Paralela

- O **Arquiteto** sempre executa primeiro para garantir o alinhamento de projeto e criar o plano.
- **Backend Dev** e **Dev Frontend** podem trabalhar em paralelo se os contratos (tipos/rotas) estiverem firmados.
- **QA** segue a implementação.
- **DevOps** e **Revisor** podem atuar em paralelo no fechamento da feature ou final de sprint.

## Projeto

- **Stack**: React + TypeScript + Vite + React Router
- **Componentes principais**: NavBar, Footer, SerieForm, SerieList
- **Páginas**: Home, Sobre
- **Roteamento**: `/`, `/home`, `/adicionar`, `/editar/:id`, `/sobre`
