# 🔧 Desativar Verificação JWT - Passo a Passo

## 📋 Problema

O toggle **"Verify JWT with legacy secret"** está **ATIVADO (ON)** na aba "Details", causando erro 401.

---

## ✅ Solução Rápida

### Passo 1: Localizar o Toggle

Na aba **"Details"** que você está vendo:

1. Role até a seção **"Function Configuration"** (canto superior direito)
2. Encontre **"Verify JWT with legacy secret"**
3. Você verá um toggle **verde (ON)**

### Passo 2: Desativar

1. **Clique no toggle** para desativar
2. O toggle deve ficar **cinza (OFF)**
3. Clique no botão **"Save changes"** (abaixo do toggle)

### Passo 3: Testar

Após salvar, teste novamente:

```bash
npm run test:api
```

---

## ✅ Resultado Esperado

Após desativar:
- ✅ Toggle ficará cinza (OFF)
- ✅ Testes devem retornar `201 Created` em vez de `401 Unauthorized`
- ✅ A função funcionará corretamente

---

## 📝 Por que desativar?

O código da função já faz sua própria validação e criação do cliente Supabase. A verificação automática de JWT do Supabase está conflitando com isso.

---

## 🎯 Próximo Passo

Após desativar e testar com sucesso, você pode:
1. ✅ Usar a API no Make/n8n
2. ✅ Endpoint: `https://qbapuboiqfxzarygmxlc.supabase.co/functions/v1/swift-service`
3. ✅ Ou renomear para `create-post` se preferir
