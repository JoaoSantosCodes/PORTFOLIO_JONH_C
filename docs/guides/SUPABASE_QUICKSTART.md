# ⚡ Supabase Quick Start

**Data:** 24 de Janeiro de 2026  
**Status:** ✅ Guia Rápido

---

## 🚀 Setup Rápido (5 minutos)

### 1. Instalar Supabase

```bash
npm install @supabase/supabase-js
```

### 2. Criar `.env.local`

```env
VITE_SUPABASE_URL=https://qbapuboiqfxzarygmxlc.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_JehXueYK9bapaivIHdpwBQ_AVjo-zVu
```

### 3. Executar SQL no Supabase

1. Acesse: https://supabase.com/dashboard/project/qbapuboiqfxzarygmxlc/sql/new
2. Copie e execute: `docs/sql/supabase-setup.sql`

### 4. Criar Storage Bucket

**Opção A: Via Script (Recomendado)**
```bash
# Adicione VITE_SUPABASE_SERVICE_KEY no .env.local primeiro
npm run supabase:create-bucket
```

**Opção B: Via Dashboard**
1. Acesse: https://supabase.com/dashboard/project/qbapuboiqfxzarygmxlc/storage/buckets
2. Crie bucket: `images`
3. Configure como público

### 5. Descomentar Código

Descomente código em:
- `src/lib/supabase/client.ts`
- `src/lib/supabase/auth.ts`
- `src/lib/supabase/blog.ts`
- `src/lib/supabase/storage.ts`

### 6. Testar

```bash
npm run dev
```

---

## ✅ Pronto!

Agora você tem:
- ✅ Backend completo
- ✅ Autenticação real
- ✅ Storage de imagens
- ✅ Banco de dados

---

**Ver documentação completa:** `docs/guides/SUPABASE_SETUP.md`
