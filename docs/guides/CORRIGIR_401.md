# Corrigir Erro 401 - Invalid JWT

## 📋 Problema

A função está retornando `401 Unauthorized - Invalid JWT`, mesmo com o código correto.

---

## ✅ Solução 1: Desabilitar Verificação JWT (Recomendado)

### No Supabase Dashboard:

1. Vá em **Edge Functions** → **swift-service** → aba **"Details"**
2. Encontre a seção **"Function Configuration"**
3. Localize **"Verify JWT with legacy secret"**
4. **Desative o toggle** (mude para OFF)
5. Clique em **"Save changes"**

### Por quê?

O código da função já faz sua própria validação e criação do cliente Supabase. A verificação automática de JWT do Supabase pode estar conflitando.

---

## ✅ Solução 2: Usar Variáveis de Ambiente Corretas

O código usa `Deno.env.get('SUPABASE_URL')` e `Deno.env.get('SUPABASE_ANON_KEY')`, mas no Supabase Edge Functions, essas variáveis podem ter nomes diferentes.

### Verificar Variáveis Disponíveis:

No Supabase Dashboard:
1. Vá em **Edge Functions** → **swift-service** → aba **"Details"**
2. Role até **"Secrets"** ou **"Environment Variables"**
3. Verifique quais variáveis estão disponíveis

### Variáveis Padrão do Supabase:

O Supabase fornece automaticamente:
- `SUPABASE_URL` - URL do projeto
- `SUPABASE_ANON_KEY` - Chave anônima

Mas pode ser que precisem ser configuradas manualmente.

---

## ✅ Solução 3: Usar Contexto da Requisição

O Supabase Edge Functions pode fornecer essas informações através do contexto da requisição. Mas o código atual já está correto para isso.

---

## 🧪 Testar Após Corrigir

Após desabilitar a verificação JWT:

```bash
npm run test:api
```

Deve retornar `201 Created` em vez de `401 Unauthorized`.

---

## 📝 Nota Importante

Se você desabilitar a verificação JWT, certifique-se de que:
1. O código da função valida os dados corretamente
2. Você pode adicionar uma API key personalizada para segurança adicional (já implementado no código)

---

## 🎯 Recomendação

**Use a Solução 1** - Desabilite a verificação JWT automática, pois o código já faz sua própria validação e criação do cliente Supabase.
