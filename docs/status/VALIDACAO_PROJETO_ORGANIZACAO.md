# Validação do Projeto — Melhorias, Pendências e Organização

**Data:** 24/01/2026  
**Última atualização:** 24/01/2026 (build OK, hero com foto 3D/P&B→cor, docs e checklist revisados)  
**Escopo:** Estrutura, código, dependências, docs e CI.

---

## 1. Resumo executivo

| Aspecto              | Status    | Nota |
|----------------------|----------|------|
| Estrutura de pastas  | ✅ Bom   | Clara separação pages / components / lib / hooks |
| Dependências         | ✅ Ajustado | Playwright acrescentado às devDependencies |
| Testes               | ✅ Bom   | Unitários (Vitest) + E2E (Playwright) |
| Configuração         | ✅ Bom   | TypeScript, Vite, Tailwind, ESLint |
| Documentação         | ✅ Rica  | Muitos docs; possível consolidar arquivo |
| CI/CD                | ✅ Bom   | Lint, build, test, test-e2e no GitHub Actions |
| Código               | ✅ Bom   | Padrões consistentes; poucos TODOs |

**Conclusão:** Projeto em bom estado, pronto para produção. Abaixo estão melhorias recomendadas e pendências leves.

---

## 2. O que está bem aplicado

### 2.1 Estrutura e organização

- **`src/components/`**: Separação clara entre `ui/` (shadcn), `admin/`, `blog/` e componentes de página (Hero, Footer, etc.).
- **`src/components/admin/SiteConfig/`**: Formulários por domínio (Hero, Discography, Courses, etc.) com padrão pills + formulário único, reutilizado em Projects e Courses.
- **`src/lib/supabase/`**: Centralização de client, auth, blog, site-config, storage, etc.
- **`src/data/`**: Dados estáticos (fallbacks) como educação, discografia, literary, navegação; uso consistente com `useSiteConfig` para dados editáveis.
- **`src/hooks/`**: Hooks bem nomeados e com testes onde faz sentido (`use-blog-search`, `use-reduced-motion`, etc.).

### 2.2 Configuração

- **TypeScript**: `tsconfig.app.json` com `strict`, `strictNullChecks`, paths `@/*`; `tsconfig.json` raiz mais permissivo para referência.
- **Vite**: Build e dev ok; scripts de Supabase e config-check presentes.
- **Tailwind**: Uso de design tokens (primary, muted, etc.) e classes utilitárias consistentes.
- **ESLint**: Configuração moderna (flat config) e integrada ao CI.

### 2.3 Funcionalidades e padrões

- **Site config**: `site_config` no Supabase como fonte de verdade; `defaultSiteConfig` + `useSiteConfig` para fallbacks e cache.
- **Carrosséis**: Padrão unificado (Projects 3 por página, Education 1 por página, Últimas Atualizações 3 por página) com setas e “N de Total”.
- **Admin**: Dirty state, `beforeunload`, `markDirty` por seção e salvamento por key evitam perda de dados.
- **Acessibilidade**: ARIA, `prefers-reduced-motion`, SkipToContent, foco em formulários.
- **SEO**: Meta dinâmicas, Open Graph, structured data, sitemap.

### 2.4 Testes e CI

- **Unitários**: Vitest + Testing Library; testes para componentes principais e libs (SEO, sitemap, validation, etc.).
- **E2E**: Playwright com múltiplos projetos (Chrome, Firefox, WebKit, mobile); `webServer` apontando para `npm run dev`.
- **CI**: Jobs de lint, build, test e test-e2e; uso de `npm ci` e cache de npm.

---

## 3. Melhorias aplicadas nesta validação

### 3.1 Playwright em `package.json`

- **Problema:** `playwright.config.ts` e os scripts `test:e2e*` usam `@playwright/test`, mas o pacote não estava listado em `devDependencies`.
- **Ajuste:** Inclusão de `"@playwright/test": "^1.49.0"` em `devDependencies`.
- **Motivo:** Garante que `npm ci` e `npm run test:e2e` funcionem em qualquer ambiente (local e CI).

---

## 4. Melhorias recomendadas (não bloqueantes)

### 4.1 TypeScript

- **tsconfig.json raiz:** Hoje tem `noImplicitAny: false`, `strictNullChecks: false`. O app real usa `tsconfig.app.json` (mais restrito). Manter assim é aceitável; a médio prazo, alinhar a raiz ao app ou remover opções duplicadas para evitar confusão.

### 4.2 Código e convenções

- **TODOs em `src/lib/social-apis.ts`:** Existem 3 TODOs (YouTube, Twitter, Instagram) para integração com APIs reais. Mantê-los documentados é bom; quando houver keys/backend, implementar em arquivos dedicados (ex.: `youtube-api.ts`) para não inflar um único módulo.
- **Duplicação de lockfiles:** Presença de `package-lock.json` e `bun.lockb`. Definir um único gerenciador (npm ou bun) e ignorar o outro lock no `.gitignore` ou removê-lo evita divergência entre ambientes.

### 4.3 Documentação

- **docs/status/** e **docs/status/archive/:** Grande volume de arquivos (vários “RESUMO_*”, “MELHORIAS_*”, “PENDENCIAS_*”). Vale criar um **ÍNDICE_STATUS.md** que:
  - Indique o “documento de status atual” (ex.: `PENDENCIAS_STATUS_ATUAL.md` ou este arquivo).
  - Explique em uma linha o propósito dos outros (ex.: archive = histórico).
- **README.md na raiz:** Já referencia `docs/README.md`, `CONCLUIR_PENDENCIAS.md` e status. Incluir um link para este arquivo (`docs/status/VALIDACAO_PROJETO_ORGANIZACAO.md`) na seção “Documentação rápida” ajuda na navegação.

### 4.4 Scripts e ambiente

- **`release-check`:** Hoje faz `config:check`, `test` e `build`. Incluir `test:e2e` em pipeline de release pode ser pesado; uma alternativa é um script `release-check:full` que também rode E2E, e manter `release-check` como está para validação rápida.
- **Porta do dev:** README cita `localhost:8080`; Playwright usa `http://localhost:8080`. Confirmar se o Vite está de fato configurado para 8080 (ou documentar a porta real) evita surpresas em onboarding.

### 4.5 Segurança e deploy

- **Supabase project-ref em scripts:** `supabase:deploy` e `supabase:link` têm o project-ref fixo. Para outros devs ou ambientes, pode ser útil usar variável de ambiente ou `supabase link` sem valor no repositório.
- **`.env.example`:** Já cobre Supabase, GA4, Sentry e YouTube. Está adequado; manter em dia conforme forem surgindo novas env vars.

---

## 5. Pendências e opcionais

### 5.1 Já cobertas pela documentação

- **Contact form / GA4 / Sentry:** Considerados concluídos em `CONCLUIR_PENDENCIAS.md`.
- **site_config, newsletter, comentários:** Documentados como opcionais, com referência aos SQLs em `docs/sql/`.
- **APIs sociais (YouTube/Twitter/Instagram):** Mock em `social-apis.ts`; integração real tratada como melhoria futura (TODOs no código).

### 5.2 Sugestões de “próximos passos”

| Item                         | Prioridade | Esforço | Onde está |
|-----------------------------|-----------|---------|-----------|
| Integrar APIs reais (YouTube/Twitter/IG) | Baixa     | Alto    | `src/lib/social-apis.ts` |
| Unificar lockfile (npm ou bun) | Baixa    | Pequeno | Raiz do repo |
| Índice em `docs/status/`    | Baixa     | Pequeno | `docs/status/` |
| Release-check com E2E opcional | Baixa   | Pequeno | `package.json` |
| Externalizar project-ref do Supabase | Baixa | Pequeno | Scripts + docs |

Nenhum deles é bloqueante para uso em produção.

---

## 6. Organização sugerida (visão de alto nível)

```
src/
├── components/        # ✅ Ok
│   ├── ui/           # shadcn, estável
│   ├── admin/        # dashboard + SiteConfig (forms por domínio)
│   ├── blog/         # lista, card, busca, comentários, feed
│   └── [feature]     # Hero, Footer, Discography, etc.
├── pages/            # ✅ Ok (rotas espelhadas)
├── hooks/            # ✅ Ok
├── lib/              # ✅ Ok
│   ├── supabase/     # cliente, auth, blog, site-config, storage
│   ├── forms/        # validação/helpers
│   └── [util].ts     # analytics, logger, sitemap, etc.
├── data/             # ✅ Ok (fallbacks estáticos)
├── contexts/         # ✅ Ok
└── test/             # setup e helpers de teste

docs/
├── README.md         # índice geral ✅
├── CONCLUIR_PENDENCIAS.md  # o que falta para “fechar” ✅
├── guides/           # painel, env, etc. ✅
├── sql/              # scripts de tabelas ✅
└── status/           # estado atual + histórico
    ├── VALIDACAO_PROJETO_ORGANIZACAO.md  # este arquivo
    ├── PENDENCIAS_STATUS_ATUAL.md
    └── archive/      # histórico
```

Nenhuma mudança obrigatória; é uma referência para manter coerência em novos arquivos.

---

## 7. Checklist rápida

### Build e release
- [x] Build de produção OK (`npm run build`)
- [x] Playwright em `devDependencies`
- [x] Testes unitários e E2E no CI
- [x] README e docs principais atualizados
- [x] CHANGELOG atualizado (v1.2.0)

### Funcionalidades
- [x] Estrutura de pastas coerente
- [x] Site config e admin com dirty/save por seção
- [x] Carrosséis unificados (Projects, Education, Últimas Atualizações)
- [x] Hero com foto (URL ou upload), layout duas colunas, texto centralizado
- [x] Efeito 3D + P&B→cor na foto do hero no hover

### Recomendados (não bloqueantes)
- [ ] Unificar lockfile (npm ou bun)
- [ ] Índice em `docs/status/`
- [ ] Integrar APIs sociais reais (opcional)

---

## 8. Como atualizar o GitHub

Após alterações locais, build e testes ok:

```bash
git status
git add .
git commit -m "feat: hero com foto, 3D e P&B→cor; admin Cursos/Últimas Atualizações; validação e docs (v1.2.0)"
git push origin main
```

Se usar branch `develop`: troque `main` por `develop` e faça merge para `main` quando for release.

---

**Arquitetando o futuro, uma linha de código e uma nota musical por vez.**
