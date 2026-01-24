# Integração Make/n8n - API de Postagem

**Data:** 24 de Janeiro de 2026  
**Status:** ✅ Disponível

---

## 📋 Visão Geral

Esta documentação explica como integrar o sistema de blog com **Make** (antigo Integromat) ou **n8n** para criar postagens automaticamente via API REST.

A integração utiliza uma **Supabase Edge Function** que recebe requisições HTTP POST e cria postagens no banco de dados.

---

## 🔧 Pré-requisitos

1. ✅ Supabase configurado e ativo
2. ✅ Tabela `blog_posts` criada no Supabase
3. ✅ Edge Function `create-post` deployada
4. ✅ Credenciais do Supabase (URL e Anon Key)

---

## 🚀 Configuração da Edge Function

### 1. Deploy da Edge Function

A Edge Function está localizada em `supabase/functions/create-post/index.ts`.

Para fazer o deploy:

```bash
# Instalar Supabase CLI (se ainda não tiver)
npm install -g supabase

# Login no Supabase
supabase login

# Link ao projeto
supabase link --project-ref qbapuboiqfxzarygmxlc

# Deploy da função
supabase functions deploy create-post
```

### 2. Configurar Variáveis de Ambiente

No Supabase Dashboard, vá em **Edge Functions** → **Settings** e configure:

- `SUPABASE_URL`: URL do seu projeto (já configurado automaticamente)
- `SUPABASE_ANON_KEY`: Anon Key (já configurado automaticamente)
- `API_KEY` (opcional): Chave personalizada para autenticação adicional

**Para criar uma API Key personalizada:**

```bash
# Gere uma chave segura
openssl rand -hex 32
```

Ou use um gerador online: https://randomkeygen.com/

---

## 📡 Endpoint da API

### URL Base

```
https://qbapuboiqfxzarygmxlc.supabase.co/functions/v1/create-post
```

### Método

`POST`

### Headers Obrigatórios

```
Authorization: Bearer sb_publishable_JehXueYK9bapaivIHdpwBQ_AVjo-zVu
Content-Type: application/json
```

### Headers Opcionais (Segurança Adicional)

```
x-api-key: <SUA_API_KEY_PERSONALIZADA>
```

---

## 📦 Estrutura do Payload

### Payload Mínimo

```json
{
  "title": "Título do Post",
  "content": "<p>Conteúdo do post em HTML</p>"
}
```

### Payload Completo

```json
{
  "title": "Título do Post",
  "content": "<p>Conteúdo completo do post em HTML ou Markdown.</p><p>Pode incluir múltiplos parágrafos.</p>",
  "excerpt": "Resumo curto do post que aparece na listagem",
  "category": "Tecnologia",
  "published": true,
  "slug": "url-amigavel-do-post",
  "date": "2026-01-24T10:00:00Z",
  "seo": {
    "metaDescription": "Descrição otimizada para SEO (150-160 caracteres)",
    "keywords": "palavra-chave-1, palavra-chave-2, palavra-chave-3",
    "ogImage": "https://exemplo.com/imagem-og.jpg",
    "twitterCard": "summary_large_image"
  }
}
```

### Campos

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| `title` | string | ✅ Sim | Título do post |
| `content` | string | ✅ Sim | Conteúdo em HTML ou texto |
| `excerpt` | string | ❌ Não | Resumo (gerado automaticamente se não fornecido) |
| `category` | string | ❌ Não | Categoria do post |
| `published` | boolean | ❌ Não | Publicar imediatamente (padrão: `true`) |
| `slug` | string | ❌ Não | URL amigável (gerado automaticamente do título) |
| `date` | string (ISO 8601) | ❌ Não | Data de publicação (padrão: data atual) |
| `seo.metaDescription` | string | ❌ Não | Meta description para SEO |
| `seo.keywords` | string | ❌ Não | Palavras-chave separadas por vírgula |
| `seo.ogImage` | string | ❌ Não | URL da imagem Open Graph |
| `seo.twitterCard` | string | ❌ Não | Tipo de card Twitter (`summary` ou `summary_large_image`) |

---

## 🔗 Configuração no Make

### Passo 1: Criar Cenário

1. Acesse https://www.make.com
2. Clique em **Create a new scenario**
3. Adicione um módulo de trigger (ex: **Webhook**, **RSS Feed**, **Google Sheets**)

### Passo 2: Adicionar Módulo HTTP

1. Clique em **+** para adicionar um novo módulo
2. Procure por **HTTP - Make a Request**
3. Configure:

**URL:**
```
https://qbapuboiqfxzarygmxlc.supabase.co/functions/v1/create-post
```

**Method:** `POST`

**Headers:**
```
Authorization: Bearer sb_publishable_JehXueYK9bapaivIHdpwBQ_AVjo-zVu
Content-Type: application/json
x-api-key: <SUA_API_KEY> (opcional)
```

**Body Type:** `Raw`

**Body Content:**
```json
{
  "title": "{{1.title}}",
  "content": "{{1.content}}",
  "excerpt": "{{1.excerpt}}",
  "category": "{{1.category}}",
  "published": true,
  "seo": {
    "metaDescription": "{{1.metaDescription}}",
    "keywords": "{{1.keywords}}"
  }
}
```

> **Nota:** Os campos `{{1.xxx}}` são variáveis do módulo anterior. Ajuste conforme sua fonte de dados.

### Passo 3: Mapear Dados

Use os campos do módulo anterior (trigger) para preencher o payload:

- `{{1.title}}` → Título do post
- `{{1.content}}` → Conteúdo
- `{{1.excerpt}}` → Resumo (opcional)
- etc.

### Passo 4: Testar e Ativar

1. Clique em **Run once** para testar
2. Verifique a resposta (deve retornar `201 Created`)
3. Se tudo estiver OK, ative o cenário

---

## 🔗 Configuração no n8n

### Passo 1: Criar Workflow

1. Acesse seu n8n (self-hosted ou cloud)
2. Clique em **+ Add workflow**
3. Adicione um nó de trigger (ex: **Webhook**, **RSS Feed**, **Google Sheets**)

### Passo 2: Adicionar Nó HTTP Request

1. Clique em **+** para adicionar um nó
2. Procure por **HTTP Request**
3. Configure:

**Method:** `POST`

**URL:**
```
https://qbapuboiqfxzarygmxlc.supabase.co/functions/v1/create-post
```

**Authentication:** `Generic Credential Type`

**Credential Name:** `Supabase API`

**Headers:**
```json
{
  "Authorization": "Bearer sb_publishable_JehXueYK9bapaivIHdpwBQ_AVjo-zVu",
  "Content-Type": "application/json",
  "x-api-key": "<SUA_API_KEY>"
}
```

**Body Content:**
```json
{
  "title": "{{ $json.title }}",
  "content": "{{ $json.content }}",
  "excerpt": "{{ $json.excerpt }}",
  "category": "{{ $json.category }}",
  "published": true,
  "seo": {
    "metaDescription": "{{ $json.metaDescription }}",
    "keywords": "{{ $json.keywords }}"
  }
}
```

> **Nota:** Os campos `{{ $json.xxx }}` são variáveis do nó anterior. Ajuste conforme sua fonte de dados.

### Passo 3: Mapear Dados

Use **Expression Editor** para mapear os dados:

- `{{ $json.title }}` → Título do post
- `{{ $json.content }}` → Conteúdo
- `{{ $json.excerpt }}` → Resumo (opcional)
- etc.

### Passo 4: Testar e Ativar

1. Clique em **Execute Workflow** para testar
2. Verifique a resposta (deve retornar `201 Created`)
3. Se tudo estiver OK, ative o workflow

---

## 📝 Exemplos de Uso

### Exemplo 1: Postagem Simples

```json
{
  "title": "Novo Post via API",
  "content": "<p>Este post foi criado automaticamente via Make/n8n.</p>"
}
```

### Exemplo 2: Postagem com SEO

```json
{
  "title": "Guia Completo de Automação",
  "content": "<h1>Introdução</h1><p>Conteúdo completo...</p>",
  "excerpt": "Aprenda a automatizar processos com Make e n8n",
  "category": "Automação",
  "published": true,
  "seo": {
    "metaDescription": "Guia completo sobre automação de processos usando Make e n8n. Aprenda a criar workflows eficientes.",
    "keywords": "automação, make, n8n, workflow, integração",
    "ogImage": "https://exemplo.com/automacao.jpg",
    "twitterCard": "summary_large_image"
  }
}
```

### Exemplo 3: Postagem Agendada

```json
{
  "title": "Post Agendado",
  "content": "<p>Este post será publicado em uma data futura.</p>",
  "published": false,
  "date": "2026-02-01T10:00:00Z"
}
```

---

## 🔒 Segurança

### Opção 1: Usar apenas Anon Key (Básico)

A Anon Key já está protegida pelas políticas RLS do Supabase. Apenas posts podem ser criados, não deletados ou modificados sem autenticação adicional.

### Opção 2: Adicionar API Key Personalizada (Recomendado)

1. Configure a variável `API_KEY` na Edge Function
2. Adicione o header `x-api-key` nas requisições do Make/n8n
3. Isso adiciona uma camada extra de segurança

---

## ✅ Respostas da API

### Sucesso (201 Created)

```json
{
  "success": true,
  "message": "Post created successfully",
  "post": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Título do Post",
    "slug": "titulo-do-post",
    "published": true,
    "date": "2026-01-24T10:00:00Z"
  }
}
```

### Erro - Campos Obrigatórios (400 Bad Request)

```json
{
  "error": "Title and content are required"
}
```

### Erro - Slug Duplicado (409 Conflict)

```json
{
  "error": "Slug \"url-existente\" already exists"
}
```

### Erro - API Key Inválida (401 Unauthorized)

```json
{
  "error": "Invalid API key"
}
```

### Erro - Servidor (500 Internal Server Error)

```json
{
  "error": "Internal server error",
  "details": "Mensagem de erro detalhada"
}
```

---

## 🧪 Testando a API

### Usando cURL

```bash
curl -X POST \
  https://qbapuboiqfxzarygmxlc.supabase.co/functions/v1/create-post \
  -H "Authorization: Bearer sb_publishable_JehXueYK9bapaivIHdpwBQ_AVjo-zVu" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Teste via API",
    "content": "<p>Este é um teste de criação de post via API.</p>",
    "category": "Teste",
    "published": true
  }'
```

### Usando Postman

1. **Method:** `POST`
2. **URL:** `https://qbapuboiqfxzarygmxlc.supabase.co/functions/v1/create-post`
3. **Headers:**
   - `Authorization`: `Bearer sb_publishable_JehXueYK9bapaivIHdpwBQ_AVjo-zVu`
   - `Content-Type`: `application/json`
4. **Body (raw JSON):**
   ```json
   {
     "title": "Teste via Postman",
     "content": "<p>Conteúdo do teste</p>"
   }
   ```

---

## 🔄 Fluxos Comuns

### 1. RSS Feed → Blog

- **Trigger:** RSS Feed (Make/n8n)
- **Ação:** Criar post no blog automaticamente quando um novo item aparece no feed

### 2. Google Sheets → Blog

- **Trigger:** Nova linha no Google Sheets
- **Ação:** Criar post a partir dos dados da linha

### 3. Webhook → Blog

- **Trigger:** Webhook recebido
- **Ação:** Criar post a partir dos dados do webhook

### 4. Email → Blog

- **Trigger:** Novo email recebido
- **Ação:** Criar post a partir do conteúdo do email

---

## 📚 Recursos Adicionais

- [Documentação Supabase Edge Functions](https://supabase.com/docs/guides/functions)
- [Documentação Make](https://www.make.com/en/help)
- [Documentação n8n](https://docs.n8n.io/)

---

## 🐛 Troubleshooting

### Erro: "Supabase configuration missing"

- Verifique se as variáveis de ambiente estão configuradas na Edge Function

### Erro: "Invalid API key"

- Verifique se o header `x-api-key` está correto (se configurado)

### Erro: "Slug already exists"

- O slug gerado já existe. Forneça um `slug` personalizado no payload

### Erro: CORS

- A Edge Function já inclui headers CORS. Se ainda houver problemas, verifique a configuração do Make/n8n

---

## 📞 Suporte

Para dúvidas ou problemas, consulte:
- Documentação do projeto: `docs/guides/`
- Issues no GitHub: https://github.com/JoaoSantosCodes/PORTFOLIO_JONH_C/issues
