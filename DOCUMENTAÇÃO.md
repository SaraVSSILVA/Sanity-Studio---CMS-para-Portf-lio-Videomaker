# Documentação Técnica - Sanity Studio

## Visão Geral

Este documento descreve a arquitetura, estrutura, integração e boas práticas do Sanity Studio utilizado para gerenciar o conteúdo dinâmico do site Portfólio Videomaker - Gabriele Masci.

---

## 1. Arquitetura

- **Sanity Studio**: Interface administrativa para criação e edição de conteúdo.
- **Sanity Backend**: Armazena os dados estruturados e fornece API para consumo externo.
- **Frontend (Site)**: Consome os dados via API do Sanity, exibindo conteúdo dinâmico.

Fluxo:

1. Usuário edita conteúdo no Studio
2. Dados são salvos no backend Sanity
3. O site consome os dados via API (REST ou GROQ)

---

## 2. Estrutura de Pastas

- `schemaTypes/` — Schemas dos tipos de conteúdo
  - `home.js` — Dados da página inicial
  - `sobre.js` — Informações sobre o profissional
  - `portfolio.js` — Trabalhos, vídeos e imagens
  - `service.js` — Serviços oferecidos
  - `contact.js` — Dados de contato
  - `index.js` — Exporta todos os schemas
- `static/` — Arquivos estáticos
- `sanity.config.js` — Configuração principal do Studio
- `sanity.cli.js` — Configuração CLI
- `package.json` — Dependências e scripts

---

## 3. Schemas e Modelagem

Cada schema define um tipo de conteúdo, seus campos, validações e relacionamentos. Exemplo simplificado:

```js
// Exemplo: portfolio.js
export default {
  name: 'portfolio',
  title: 'Portfólio',
  type: 'document',
  fields: [
    {name: 'titulo', type: 'string', title: 'Título'},
    {name: 'descricao', type: 'text', title: 'Descrição'},
    {name: 'midia', type: 'array', of: [{type: 'image'}, {type: 'file'}]},
    {name: 'destaque', type: 'boolean', title: 'Destaque'},
  ],
}
```

- Use tipos apropriados: `string`, `text`, `image`, `file`, `boolean`, `array`, `reference`.
- Valide campos obrigatórios e formatos.
- Relacione documentos usando `reference` para reutilização de dados.

---

## 4. Comandos Principais

- Instalar dependências:
  ```bash
  npm install
  ```
- Rodar localmente:
  ```bash
  npm run dev
  ```
- Deploy:
  ```bash
  sanity deploy
  ```
- Atualizar schemas:
  - Edite arquivos em `schemaTypes/` e reinicie o Studio.

---

## 5. Integração com o Site

- O frontend consome dados via API do Sanity:
  - REST: https://<project-id>.api.sanity.io/v1/data/query/<dataset>
  - GROQ: Consultas customizadas para buscar dados estruturados
- Recomenda-se criar funções utilitárias para buscar dados e tratar erros.
- Exemplo de consulta GROQ:
  ```js
  *[_type == "portfolio" && destaque == true]{titulo, descricao, midia}
  ```

---

## 6. Boas Práticas

- Mantenha schemas organizados e documentados
- Use nomes claros para campos e documentos
- Valide dados sempre que possível
- Faça backup regular do dataset
- Controle permissões de acesso ao Studio
- Documente processos de atualização e deploy

---

## 7. Manutenção

- Atualize dependências periodicamente
- Revise schemas conforme novas necessidades do site
- Teste integrações após alterações
- Consulte a [documentação oficial do Sanity](https://www.sanity.io/docs) para recursos avançados

---

## 8. Contato e Autoria

- Configuração e manutenção: Sara Silva
- Projeto: Portfólio Videomaker - Gabriele Masci

---

## 9. Referências

- [Sanity Docs](https://www.sanity.io/docs)
- [GROQ Language](https://www.sanity.io/docs/query-cheat-sheet)
- [Exemplos de Integração](https://www.sanity.io/guides)
