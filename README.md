# Sanity Studio - Gerenciamento de Conteúdo para Portfólio Videomaker

Este repositório contém o Sanity Studio utilizado para gerenciar o conteúdo dinâmico do site Portfólio Videomaker - Gabriele Masci.

## O que é este projeto?

Sanity Studio é um CMS headless que permite criar, editar e organizar conteúdos de forma flexível. Aqui, ele é usado para alimentar as páginas do portfólio, serviços, sobre e contato do site do videomaker Gabriele Masci.

## Estrutura

- `schemaTypes/` — Schemas dos tipos de conteúdo (home, sobre, serviço, portfólio, contato)
- `static/` — Arquivos estáticos
- `sanity.config.js` — Configuração principal do Sanity Studio
- `sanity.cli.js` — Configuração da CLI do Sanity
- `eslint.config.mjs` — Configuração do ESLint
- `package.json` — Dependências e scripts

## Como usar

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o Sanity Studio:
   ```bash
   npm run dev
   ```
3. Acesse o Studio pelo navegador para editar conteúdos.

## Deploy

Para publicar alterações no Sanity Studio:

```bash
sanity deploy
```

## Integração

O conteúdo gerenciado aqui pode ser consumido pelo site do portfólio via API do Sanity, permitindo atualizações dinâmicas sem necessidade de editar o código do site.

## Documentação

- [Sanity Docs](https://www.sanity.io/docs)

## Autoria

Configuração e desenvolvimento por Sara Silva para o projeto de Gabriele Masci.
