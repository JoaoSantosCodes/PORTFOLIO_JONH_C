# Renomear ou Criar Função create-post

## 📋 Situação Atual

Você criou a função `swift-service`, mas para a integração Make/n8n precisamos da função `create-post`.

---

## ✅ Opção 1: Criar Nova Função (Recomendado)

### Passo 1: Criar Nova Função

1. No Supabase Dashboard, vá em **Edge Functions**
2. Clique em **"Deploy a new function"** → **"Via Editor"**
3. **Nome:** `create-post`
4. **Região:** Escolha a mais próxima

### Passo 2: Colar o Código

1. Abra: `scripts/COPIAR_CODIGO_FUNCAO.txt`
2. Copie **TODO o conteúdo**
3. Cole no editor da função `create-post`
4. Clique em **"Deploy"**

### Passo 3: Testar

```bash
npm run test:api
```

---

## ✅ Opção 2: Renomear Função Existente

### No Supabase Dashboard:

1. Vá em **Edge Functions** → **swift-service**
2. Na aba **"Details"**, encontre o campo **"Name"**
3. Altere de `swift-service` para `create-post`
4. Clique em **"Save changes"**

### Ou deletar e recriar:

1. Delete a função `swift-service`
2. Crie uma nova função chamada `create-post`
3. Cole o código de `scripts/COPIAR_CODIGO_FUNCAO.txt`

---

## ✅ Opção 3: Usar Função Existente (Temporário)

Se quiser testar com a função `swift-service` primeiro:

```bash
# No PowerShell
$env:FUNCTION_NAME="swift-service"; npm run test:api
```

Mas lembre-se: para a integração Make/n8n funcionar corretamente, você precisa da função `create-post`.

---

## 🎯 Recomendação

**Crie uma nova função chamada `create-post`** seguindo a Opção 1. Isso mantém tudo organizado e seguindo o padrão da documentação.

---

## 📝 Endpoint Correto

Após criar/renomear, o endpoint deve ser:

```
https://qbapuboiqfxzarygmxlc.supabase.co/functions/v1/create-post
```
