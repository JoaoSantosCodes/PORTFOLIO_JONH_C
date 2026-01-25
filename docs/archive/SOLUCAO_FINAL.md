# 🔧 Solução Final - Corrigir swift-service

## 📋 Situação

- ✅ Função `swift-service` existe e está ativa
- ✅ Endpoint: `https://qbapuboiqfxzarygmxlc.supabase.co/functions/v1/swift-service`
- ❌ Mas o código dentro dela não é o correto (retorna 401)

---

## ✅ Solução: Atualizar o Código

### Opção 1: Atualizar swift-service (Mais Rápido)

1. **No Supabase Dashboard:**
   - Vá em **Edge Functions** → **swift-service** → aba **"Code"**

2. **Substituir TODO o código:**
   - Delete TODO o código atual
   - Abra: `scripts/COPIAR_CODIGO_FUNCAO.txt`
   - Copie TODO o conteúdo (do primeiro `import` até o último `});`)
   - Cole no editor

3. **Fazer Deploy:**
   - Clique em **"Deploy updates"** (canto inferior direito)
   - Aguarde a confirmação

4. **Testar:**
   ```bash
   # Atualizar o teste para usar swift-service
   $env:FUNCTION_NAME="swift-service"; npm run test:api
   ```

---

### Opção 2: Renomear para create-post (Recomendado)

1. **Atualizar o código** (mesmo processo da Opção 1)

2. **Renomear o serviço:**
   - Vá em **Edge Functions** → **swift-service** → aba **"Details"**
   - No campo **"Name"**, altere de `swift-service` para `create-post`
   - Clique em **"Save changes"**

3. **Testar:**
   ```bash
   npm run test:api
   ```

---

## 📝 Código Necessário

O código completo está em: **`scripts/COPIAR_CODIGO_FUNCAO.txt`**

**Importante:** Copie desde o primeiro `import` até o último `});`

---

## 🧪 Após Corrigir

### Se mantiver `swift-service`:

Endpoint: `https://qbapuboiqfxzarygmxlc.supabase.co/functions/v1/swift-service`

Configure no Make/n8n usando este endpoint.

### Se renomear para `create-post`:

Endpoint: `https://qbapuboiqfxzarygmxlc.supabase.co/functions/v1/create-post`

Configure no Make/n8n usando este endpoint (recomendado, pois está na documentação).

---

## ✅ Checklist

- [ ] Código atualizado em `swift-service`
- [ ] Deploy realizado
- [ ] Teste executado com sucesso
- [ ] (Opcional) Serviço renomeado para `create-post`

---

## 🎯 Recomendação

**Renomeie para `create-post`** (Opção 2) para manter tudo consistente com a documentação e facilitar manutenção futura.
