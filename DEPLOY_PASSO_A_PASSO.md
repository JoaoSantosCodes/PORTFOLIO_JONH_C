# 🚀 Deploy da Edge Function - Passo a Passo Visual

## 📍 Você está na página certa!

Você está na seção **Edge Functions** do Supabase Dashboard. Siga estes passos:

---

## ✅ Opção 1: Via Editor (Mais Rápido - Recomendado)

### Passo 1: Abrir o Editor

1. Na tela que você está vendo, clique no card **"<> Via Editor"**
2. Ou clique no botão verde **"Deploy a new function"** (canto superior direito)
3. No dropdown, selecione **"<> Via Editor"**

### Passo 2: Criar a Função

1. **Nome da função:** Digite `create-post`
2. **Região:** Selecione a mais próxima (ex: `us-east-1`)
3. Clique em **"Create"** ou **"Continue"**

### Passo 3: Colar o Código

1. Abra o arquivo: `scripts/COPIAR_CODIGO_FUNCAO.txt`
2. **Selecione TODO o código** (do primeiro `import` até o último `});`)
3. **Delete o código de exemplo** que vem no editor
4. **Cole o código** que você copiou
5. O código deve começar com:
   ```typescript
   import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
   ```

### Passo 4: Fazer Deploy

1. Clique no botão **"Deploy"** (geralmente no canto superior direito)
2. Aguarde alguns segundos
3. Você verá uma mensagem de sucesso: **"Function deployed successfully"**

---

## ✅ Opção 2: Via AI Assistant (Alternativa)

Se preferir usar o AI Assistant:

1. Clique no card **"◇ AI Assistant"**
2. Ou no dropdown **"Deploy a new function"** → **"◇ Via AI Assistant"**
3. Digite algo como:
   ```
   Create a function called create-post that accepts POST requests with title and content, validates them, generates a slug, and inserts a new blog post into the blog_posts table in Supabase.
   ```
4. Depois, substitua o código gerado pelo código de `scripts/COPIAR_CODIGO_FUNCAO.txt`

---

## ✅ Opção 3: Via CLI (Para Desenvolvimento Local)

Se preferir usar CLI:

1. Clique em **">_ Via CLI"** ou **"View CLI Instructions"**
2. Siga as instruções que aparecerem
3. Ou use os comandos que já configuramos:
   ```bash
   npm run supabase:deploy
   ```

---

## 🔍 Verificação Após o Deploy

Após o deploy bem-sucedido:

1. Você verá a função `create-post` listada na página de Edge Functions
2. Status deve mostrar: **"Active"** ou **"Deployed"**
3. Clique na função para ver detalhes, logs e configurações

---

## 🧪 Testar a API

Após o deploy, teste imediatamente:

```bash
npm run test:api
```

Ou teste manualmente:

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

## 📝 Onde Está o Código?

O código completo está em:
- **`scripts/COPIAR_CODIGO_FUNCAO.txt`** ← **Use este arquivo!**
- Ou em: `supabase/functions/create-post/index.ts`

---

## ⚠️ Importante

- **Copie TODO o código** do arquivo `COPIAR_CODIGO_FUNCAO.txt`
- Não esqueça de **deletar o código de exemplo** antes de colar
- O código deve começar com `import { serve }...`
- O código deve terminar com `});`

---

## 🎯 Próximo Passo

Após o deploy e teste bem-sucedido:

1. ✅ Função deployada
2. ✅ API testada
3. 📚 Configure no Make/n8n: `docs/guides/INTEGRACAO_MAKE_N8N.md`

---

## 🆘 Precisa de Ajuda?

- **Guia detalhado:** `docs/guides/DEPLOY_EDGE_FUNCTION.md`
- **Guia rápido:** `DEPLOY_AGORA.md`
- **Código para copiar:** `scripts/COPIAR_CODIGO_FUNCAO.txt`
