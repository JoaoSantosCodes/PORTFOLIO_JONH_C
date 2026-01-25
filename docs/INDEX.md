# Índice da documentação

**Entrada principal:** [docs/README.md](./README.md)

Este índice lista onde está cada tipo de documento após a reorganização (26/01/2026).

---

## Estrutura atual

### Começar aqui (ver [README.md](./README.md))

| Documento | Uso |
|-----------|-----|
| [CONCLUIR_PENDENCIAS.md](./CONCLUIR_PENDENCIAS.md) | Pendências, configuração e checklist antes de deploy |
| [status/README.md](./status/README.md) | O que ler em status e comandos úteis |
| [status/PENDENCIAS_STATUS_ATUAL.md](./status/PENDENCIAS_STATUS_ATUAL.md) | Visão geral, prioridades e melhorias opcionais |

---

### Guias (`docs/guides/`)

| Guia | Conteúdo |
|------|----------|
| [PAINEL_ADMINISTRATIVO.md](./guides/PAINEL_ADMINISTRATIVO.md) | Uso do `/admin`, configurações do site, blog |
| [CONFIGURAR_VARIAVEIS_AMBIENTE.md](./guides/CONFIGURAR_VARIAVEIS_AMBIENTE.md) | GA4, Sentry, Supabase, YouTube |
| [DEPLOY.md](./guides/DEPLOY.md) | Deploy em produção |
| [COMO_CRIAR_POSTAGEM.md](./guides/COMO_CRIAR_POSTAGEM.md) | Como criar posts no blog |
| [CONTRIBUTING.md](./guides/CONTRIBUTING.md) | Como contribuir |
| [MODULARIZACAO.md](./guides/MODULARIZACAO.md) | Estrutura, hooks e convenções do código |
| [ATALHOS_TECLADO.md](./guides/ATALHOS_TECLADO.md) | Atalhos de teclado |
| [BLOG_E_REDES_SOCIAIS.md](./guides/BLOG_E_REDES_SOCIAIS.md) | Blog e redes sociais |
| [CONFIGURAR_GA4.md](./guides/CONFIGURAR_GA4.md) | Configuração do GA4 |
| [CORRIGIR_401.md](./guides/CORRIGIR_401.md) | Correção de 401 |
| [DEPLOY_EDGE_FUNCTION.md](./guides/DEPLOY_EDGE_FUNCTION.md) | Deploy da Edge Function |
| [INTEGRACAO_MAKE_N8N.md](./guides/INTEGRACAO_MAKE_N8N.md) | Integração Make/n8n |
| [PLAYWRIGHT_SETUP.md](./guides/PLAYWRIGHT_SETUP.md) | Setup do Playwright |
| [SENTRY_SETUP.md](./guides/SENTRY_SETUP.md) | Setup do Sentry |
| [SUPABASE_QUICKSTART.md](./guides/SUPABASE_QUICKSTART.md) | Quickstart Supabase |
| [SUPABASE_SETUP.md](./guides/SUPABASE_SETUP.md) | Setup completo Supabase |
| [SISTEMA_TAGS.md](./guides/SISTEMA_TAGS.md) | Sistema de tags do blog |
| [VERIFICAR_LOGS.md](./guides/VERIFICAR_LOGS.md) | Verificação de logs |

Outros arquivos em `docs/guides/`: README_BLOG, RENOMEAR_FUNCAO, MELHORIAS_IMPLEMENTADAS_FINAL.

---

### Status e melhorias (`docs/status/`)

Documentos **ativos** (ler estes):

| Documento | Uso |
|-----------|-----|
| [PENDENCIAS_STATUS_ATUAL.md](./status/PENDENCIAS_STATUS_ATUAL.md) | Pendências atuais e prioridades |
| [VALIDACAO_PENDENCIAS_26_01.md](./status/VALIDACAO_PENDENCIAS_26_01.md) | Validação 26/01: contato, tags, GA4, Sentry |
| [VALIDACAO_PROJETO_24_01_2026.md](./status/VALIDACAO_PROJETO_24_01_2026.md) | Validação de organização e melhorias |
| [MELHORIAS_26_01.md](./status/MELHORIAS_26_01.md) | Melhorias 26/01: PostForm, code splitting, logging |
| [PENDENCIAS_TRATADAS_26_01.md](./status/PENDENCIAS_TRATADAS_26_01.md) | Resumo do que foi tratado em 26/01 |

**Histórico** (referência): em [docs/status/archive/](./status/archive/) estão os relatórios antigos (MELHORIAS_24_01_PARTE2–38, RESUMO_*, VALIDACAO_*, PENDENCIAS antigos, etc.). Use quando precisar de detalhes de implementação passada (modularização, performance, acessibilidade por parte).

---

### Melhorias (`docs/improvements/`)

- [MELHORIAS_E_PENDENCIAS.md](./improvements/MELHORIAS_E_PENDENCIAS.md)
- [MELHORIAS_APLICADAS.md](./improvements/MELHORIAS_APLICADAS.md)
- [MELHORIAS_ADICIONAIS.md](./improvements/MELHORIAS_ADICIONAIS.md)
- [MELHORIAS_FINAIS.md](./improvements/MELHORIAS_FINAIS.md)
- [MELHORIAS_IMPLEMENTADAS.md](./improvements/MELHORIAS_IMPLEMENTADAS.md)
- [MELHORIAS_BLOG.md](./improvements/MELHORIAS_BLOG.md)

---

### Outros em `docs/`

- [CHANGELOG.md](./CHANGELOG.md) — Histórico de mudanças
- [SECURITY.md](./SECURITY.md) — Política de segurança
- [ORGANIZACAO_PROJETO.md](./ORGANIZACAO_PROJETO.md) — Estrutura e organização do projeto
- [NAVEGACAO.md](./NAVEGACAO.md) — Navegação do site

---

### SQL e scripts

- **`docs/sql/`** — Scripts SQL: contact, site_config, tags, newsletter, post_comments, setup.
- **`scripts/`** (raiz do projeto) — Executáveis: `config-check.mjs`, `test-supabase.ts`, etc.
- Documentação que ficava em `scripts/` foi movida para **[docs/archive/scripts/](./archive/scripts/)**.

---

### Arquivo (histórico)

| Pasta | Conteúdo |
|-------|----------|
| [docs/archive/](./archive/) | .md que estavam na raiz (DEPLOY_*, ESTRUTURA_*, etc.) |
| [docs/archive/scripts/](./archive/scripts/) | Documentação que estava em `scripts/` |
| [docs/status/archive/](./status/archive/) | Relatórios antigos de status e melhorias (PARTE2–38, resumos, validações antigas) |

---

## Como navegar

**Para configurar e fazer deploy:**

1. [CONCLUIR_PENDENCIAS.md](./CONCLUIR_PENDENCIAS.md) — checklist e pendências
2. [guides/CONFIGURAR_VARIAVEIS_AMBIENTE.md](./guides/CONFIGURAR_VARIAVEIS_AMBIENTE.md) — variáveis de ambiente
3. [guides/DEPLOY.md](./guides/DEPLOY.md) — deploy

**Para entender o status do projeto:**

1. [status/README.md](./status/README.md) — o que ler primeiro
2. [status/PENDENCIAS_STATUS_ATUAL.md](./status/PENDENCIAS_STATUS_ATUAL.md) — pendências e prioridades

**Para desenvolver (estrutura e convenções):**

1. [guides/MODULARIZACAO.md](./guides/MODULARIZACAO.md) — hooks, componentes, padrões
2. [guides/CONTRIBUTING.md](./guides/CONTRIBUTING.md) — como contribuir

**Para referência rápida:** [README.md](./README.md) — entrada única da documentação.

---

**Última atualização:** 26/01/2026
