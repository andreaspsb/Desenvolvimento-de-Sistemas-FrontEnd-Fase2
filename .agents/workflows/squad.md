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
| **Dev Frontend** | Implementa components React/TSX | `squad-dev.md` |
| **QA** | Abre o browser, valida UI visualmente e grava sessões | `squad-qa.md` |
| **Revisor** | Revisa código, sugere melhorias e documenta | `squad-revisor.md` |

---

## Como usar o Squad

Para acionar o squad completo em uma nova feature, siga os passos abaixo:

### Passo 1 — Planejamento (Arquiteto)
Descreva a feature desejada e ative o agente Arquiteto:
```
/squad-arquiteto [descrição da feature]
```

### Passo 2 — Implementação (Dev Frontend)
Com o plano aprovado, ative o Dev para implementar:
```
/squad-dev [componente ou página a implementar]
```

### Passo 3 — Validação Visual (QA)
Com a implementação pronta, ative o QA para testar no browser:
```
/squad-qa
```

### Passo 4 — Revisão e Documentação (Revisor)
Por último, o Revisor analisa e documenta:
```
/squad-revisor
```

---

## Execução Paralela

Os passos 2, 3 e 4 podem ser executados em paralelo quando os componentes são independentes. O Arquiteto sempre executa primeiro para garantir alinhamento.

## Projeto

- **Stack**: React + TypeScript + Vite + React Router
- **Componentes principais**: NavBar, Footer, SerieForm, SerieList
- **Páginas**: Home, Sobre
- **Roteamento**: `/`, `/home`, `/adicionar`, `/editar/:id`, `/sobre`
