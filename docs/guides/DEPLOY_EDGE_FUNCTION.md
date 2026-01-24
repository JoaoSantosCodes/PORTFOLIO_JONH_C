# Deploy da Edge Function - Guia Completo

**Data:** 24 de Janeiro de 2026  
**Status:** ✅ Disponível

---

## 📋 Visão Geral

Este guia explica como fazer o deploy da Edge Function `create-post` que permite criar postagens via API para integração com Make/n8n.

---

## 🚀 Método 1: Via Supabase Dashboard (Recomendado - Mais Simples)

### Passo 1: Acessar o Dashboard

1. Acesse: https://supabase.com/dashboard/project/qbapuboiqfxzarygmxlc/functions
2. Faça login se necessário

### Passo 2: Criar Nova Função

1. Clique em **"Create a new function"** ou **"New Function"**
2. Nome da função: `create-post`
3. Selecione a região mais próxima (ex: `us-east-1`)

### Passo 3: Copiar o Código

1. Abra o arquivo: `supabase/functions/create-post/index.ts`
2. Copie **TODO** o conteúdo do arquivo
3. Cole no editor da função no dashboard

### Passo 4: Configurar Variáveis de Ambiente (Opcional)

No dashboard da função, vá em **Settings** → **Secrets** e adicione:

- `API_KEY` (opcional): Uma chave personalizada para autenticação adicional

**Para gerar uma API Key:**

```bash
# No PowerShell
[Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes([System.Guid]::NewGuid().ToString()))
```

Ou use um gerador online: https://randomkeygen.com/

### Passo 5: Fazer Deploy

1. Clique em **"Deploy"** ou **"Deploy function"**
2. Aguarde o deploy completar (pode levar alguns segundos)

### Passo 6: Testar

Após o deploy, teste a API:

```bash
npm run test:api
```

Ou manualmente:

```bash
curl -X POST \
  https://qbapuboiqfxzarygmxlc.supabase.co/functions/v1/create-post \
  -H "Authorization: Bearer sb_publishable_JehXueYK9bapaivIHdpwBQ_AVjo-zVu" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Teste via API",
    "content": "<p>Este é um teste</p>"
  }'
```

---

## 🛠️ Método 2: Via Supabase CLI (Avançado)

### Pré-requisitos

1. Node.js instalado
2. Acesso ao projeto Supabase

### Passo 1: Instalar Supabase CLI

```bash
npm install --save-dev supabase
```

### Passo 2: Fazer Login

```bash
npx supabase login
```

Siga as instruções para autenticar no navegador.

### Passo 3: Linkar ao Projeto

```bash
npx supabase link --project-ref qbapuboiqfxzarygmxlc
```

### Passo 4: Fazer Deploy

```bash
npm run supabase:deploy
```

Ou diretamente:

```bash
npx supabase functions deploy create-post --project-ref qbapuboiqfxzarygmxlc
```

### Passo 5: Configurar Variáveis de Ambiente

No Supabase Dashboard:
1. Vá em **Edge Functions** → **Settings**
2. Adicione as variáveis:
   - `API_KEY` (opcional): Chave personalizada

---

## 📝 Verificação do Deploy

Após o deploy, você deve ver:

1. ✅ Função listada em: https://supabase.com/dashboard/project/qbapuboiqfxzarygmxlc/functions
2. ✅ Endpoint disponível em: `https://qbapuboiqfxzarygmxlc.supabase.co/functions/v1/create-post`
3. ✅ Teste bem-sucedido com `npm run test:api`

---

## 🔧 Configuração Adicional

### Habilitar Logs

No dashboard da função, você pode ver logs em tempo real:
- **Edge Functions** → **create-post** → **Logs**

### Configurar Rate Limiting (Opcional)

No Supabase Dashboard:
- **Edge Functions** → **Settings** → **Rate Limiting**

---

## 🐛 Troubleshooting

### Erro: "Access token not provided"

**Solução:** Faça login primeiro:
```bash
npx supabase login
```

### Erro: "Function not found"

**Solução:** Verifique se o nome da função está correto: `create-post`

### Erro: "Supabase configuration missing"

**Solução:** As variáveis `SUPABASE_URL` e `SUPABASE_ANON_KEY` são configuradas automaticamente. Se o erro persistir, verifique se a função foi deployada corretamente.

### Erro: "Invalid API key"

**Solução:** Se você configurou uma `API_KEY` personalizada, certifique-se de enviá-la no header `x-api-key` nas requisições.

---

## 📚 Próximos Passos

Após o deploy bem-sucedido:

1. ✅ Teste a API: `npm run test:api`
2. ✅ Configure no Make/n8n: Consulte `docs/guides/INTEGRACAO_MAKE_N8N.md`
3. ✅ Monitore os logs no dashboard

---

## 🔗 Links Úteis

- [Documentação Supabase Edge Functions](https://supabase.com/docs/guides/functions)
- [Dashboard do Projeto](https://supabase.com/dashboard/project/qbapuboiqfxzarygmxlc)
- [Guia de Integração Make/n8n](./INTEGRACAO_MAKE_N8N.md)
