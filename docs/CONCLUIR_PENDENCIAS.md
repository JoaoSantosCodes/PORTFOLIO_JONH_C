# ✅ O que falta para concluir as pendências

Lista objetiva do que **você** precisa fazer para fechar todas as pendências.

---

## ✅ 1. Formulário de contato salvar no banco — **CONCLUÍDO**

**Status:** Tabela `contact_messages` criada no Supabase.

O formulário da página `/contact` está salvando as mensagens na tabela `contact_messages` (7 colunas, descrição "Contact form submissions").

---

## ✅ 2. Google Analytics 4 — **CONCLUÍDO**

**Status:** `VITE_GA_MEASUREMENT_ID` configurado no `.env.local` (ex.: G-WXM4LT944P).

---

## ✅ 3. Sentry — **CONCLUÍDO**

**Status:** `VITE_SENTRY_DSN` configurado no `.env.local`. Erros são enviados ao projeto no Sentry.

---

## 📋 Resumo

| # | Pendência              | Status        |
|---|------------------------|---------------|
| 1 | Tabela `contact_messages` | ✅ Concluído |
| 2 | Google Analytics 4     | ✅ Concluído   |
| 3 | Sentry                 | ✅ Concluído   |

**Todas as pendências foram concluídas.** O projeto está 100% configurado nas partes que dependem de você.

---

## 📌 Opcional: Configurações do site (`/admin/site`)

Se você usa a página **Configurações do site** para editar textos da home, livro, discografia, projetos, cursos, rodapé e últimas atualizações, é preciso criar a tabela **`site_config`** no Supabase.

**Erro comum:** *"Could not find the table 'public.site_config' in the schema cache"* → significa que a tabela ainda não existe. Crie-a assim:

1. Abra o [SQL Editor do seu projeto](https://supabase.com/dashboard/project/qbapuboiqfxzarygmxlc/sql/new).
2. Cole e execute o conteúdo do arquivo **`docs/sql/create-site-config-table.sql`** (ou o bloco abaixo):

```sql
CREATE TABLE IF NOT EXISTS site_config (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT UNIQUE NOT NULL,
  value JSONB NOT NULL DEFAULT '{}',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_site_config_key ON site_config(key);
ALTER TABLE site_config ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow anon read site_config" ON site_config FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Allow authenticated write site_config" ON site_config FOR ALL TO authenticated USING (true) WITH CHECK (true);
```

Detalhes: **`docs/guides/PAINEL_ADMINISTRATIVO.md`** → seção "Configurações do site".

---

## 📌 Opcional: Newsletter (rodapé)

A UI de **newsletter** no rodapé já está implementada. Para passar a salvar inscrições no Supabase:

1. No SQL Editor do Supabase, execute **`docs/sql/create-newsletter-table.sql`**.
2. As inscrições irão para a tabela `newsletter_subscribers`. Sem a tabela, o formulário ainda aparece; em desenvolvimento as tentativas são apenas logadas.

---

## 📌 Opcional: Comentários nos posts

A seção de **comentários** em cada post do blog já está implementada. Para persistir no Supabase:

1. No SQL Editor do Supabase, execute **`docs/sql/create-post-comments-table.sql`**.
2. Os comentários vão para a tabela `post_comments` (aprovados por padrão). Sem a tabela, a UI aparece mas não grava.

---

## ✔ Conferir configuração

No terminal, na raiz do projeto:

```bash
npm run config:check
```

- Supabase já aparece como configurado.
- Se GA4 e Sentry estiverem corretos no `.env.local`, eles aparecerão com ✅ no `config:check`.

---

## 📋 Checklist antes de deploy

- [ ] `npm run release-check` passou (config + testes + build)
- [ ] `.env` ou variáveis de produção configuradas no host (Vercel, Netlify, etc.)
- [ ] Tabelas no Supabase criadas, se usa: `contact_messages`, `site_config`
- [ ] Em GitHub Pages: atualizar `sitemap.xml` e `robots.txt` em `public/` se o domínio mudar

---

## 🚀 Próximos passos (quando quiser continuar)

| O que fazer | Comando / link |
|-------------|-----------------|
| **Rodar o site** | `npm run dev` |
| **Build de produção** | `npm run build` |
| **Rodar todos os testes** | `npm run test` |
| **Validar antes de deploy** | `npm run release-check` (config + testes + build) |
| **Ver status da aplicação** | `npm run config:check` |
| **Editar conteúdo da home** | Acessar `/admin` → "Configurações do site" (requer tabela `site_config`) |
| **Melhorias opcionais** | Ver `docs/status/PENDENCIAS_STATUS_ATUAL.md` (i18n, temas, app mobile; newsletter, comentários e notificações locais já implementados) |

---

**Última atualização:** 26/01/2026
