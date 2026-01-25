# 🚀 DEPLOY DA EDGE FUNCTION - PASSO A PASSO

## ⚡ Método Rápido (5 minutos)

### 1️⃣ Acesse o Dashboard

👉 **Clique aqui:** https://supabase.com/dashboard/project/qbapuboiqfxzarygmxlc/functions

### 2️⃣ Criar Nova Função

1. Clique no botão **"Create a new function"** ou **"New Function"**
2. **Nome da função:** `create-post`
3. Selecione a **região** mais próxima (ex: `us-east-1`)

### 3️⃣ Copiar o Código

1. Abra o arquivo: `scripts/COPIAR_CODIGO_FUNCAO.txt`
2. **Copie TODO o conteúdo** (do primeiro `import` até o último `});`)
3. **Cole no editor** da função no dashboard

### 4️⃣ Fazer Deploy

1. Clique em **"Deploy"** ou **"Deploy function"**
2. Aguarde alguns segundos até aparecer "Deployed successfully"

### 5️⃣ Testar

Após o deploy, execute:

```bash
npm run test:api
```

---

## ✅ Verificação

Após o deploy, você deve ver:

- ✅ Função listada em: https://supabase.com/dashboard/project/qbapuboiqfxzarygmxlc/functions
- ✅ Status: "Active" ou "Deployed"
- ✅ Teste bem-sucedido com `npm run test:api`

---

## 📝 Notas

- O código já está pronto em: `supabase/functions/create-post/index.ts`
- Ou copie de: `scripts/COPIAR_CODIGO_FUNCAO.txt`
- As variáveis `SUPABASE_URL` e `SUPABASE_ANON_KEY` são configuradas automaticamente pelo Supabase

---

## 🎯 Próximo Passo

Após o deploy bem-sucedido, configure no Make/n8n:
- Guia completo: `docs/guides/INTEGRACAO_MAKE_N8N.md`
