# 🔧 Corrigir Função - Passo a Passo

## 📋 Situação Atual

- ✅ Função `swift-service` existe no Supabase
- ❌ Mas o código dentro dela não é o correto
- ❌ Retorna erro 401 (Invalid JWT)

---

## ✅ Solução: Substituir o Código

### Opção 1: Editar `swift-service` e depois renomear (Recomendado)

1. **No Supabase Dashboard:**
   - Vá em **Edge Functions** → **swift-service**
   - Clique na aba **"Code"**

2. **Substituir o código:**
   - Delete TODO o código atual
   - Abra: `scripts/COPIAR_CODIGO_FUNCAO.txt`
   - Copie TODO o conteúdo
   - Cole no editor

3. **Fazer Deploy:**
   - Clique em **"Deploy"** ou **"Save"**
   - Aguarde o deploy completar

4. **Renomear a função:**
   - Vá na aba **"Details"**
   - No campo **"Name"**, altere de `swift-service` para `create-post`
   - Clique em **"Save changes"**

5. **Testar:**
   ```bash
   npm run test:api
   ```

---

### Opção 2: Criar Nova Função `create-post`

1. **Criar nova função:**
   - No Supabase Dashboard, clique em **"Deploy a new function"** → **"Via Editor"**
   - Nome: `create-post`
   - Região: Escolha a mais próxima

2. **Colar o código:**
   - Abra: `scripts/COPIAR_CODIGO_FUNCAO.txt`
   - Copie TODO o conteúdo
   - Cole no editor

3. **Fazer Deploy:**
   - Clique em **"Deploy"**
   - Aguarde o deploy completar

4. **Testar:**
   ```bash
   npm run test:api
   ```

5. **Opcional - Deletar `swift-service`:**
   - Se não precisar mais, pode deletar a função `swift-service`

---

## 📝 Código Necessário

O código completo está em: **`scripts/COPIAR_CODIGO_FUNCAO.txt`**

Copie desde o primeiro `import` até o último `});`

---

## ✅ Após Corrigir

O endpoint correto será:
```
https://qbapuboiqfxzarygmxlc.supabase.co/functions/v1/create-post
```

E os testes devem passar:
```bash
npm run test:api
```

---

## 🎯 Recomendação

**Use a Opção 1** - é mais rápida, você já tem a função criada, só precisa substituir o código e renomear.
