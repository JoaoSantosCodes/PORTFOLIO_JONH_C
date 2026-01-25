# ⚙️ Guia de Configuração de Variáveis de Ambiente

**Data:** 26 de Janeiro de 2026  
**Status:** ✅ Guia Completo

---

## 📋 Visão Geral

Este guia explica como configurar todas as variáveis de ambiente opcionais do projeto.

**Arquivo:** `.env.local` (criar se não existir)

**Verificar configuração:** `npm run config:check`

---

## 🔧 Variáveis Disponíveis

### 1. Supabase (Obrigatório para funcionalidades completas)

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anon-key
```

**Como obter:**
1. Acesse [Supabase Dashboard](https://supabase.com/dashboard)
2. Selecione seu projeto
3. Vá em **Settings** → **API**
4. Copie a **URL** e **anon/public key**

**Status:** ✅ Já configurado no projeto

---

### 2. Google Analytics 4 (Opcional)

```env
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

**Como obter:**
1. Acesse [Google Analytics](https://analytics.google.com/)
2. Crie uma propriedade GA4 (se ainda não tiver)
3. Vá em **Admin** → **Data Streams** → Selecione seu stream
4. Copie o **Measurement ID** (formato: `G-XXXXXXXXXX`)

**Como configurar:**
1. Abra `.env.local`
2. Na linha `VITE_GA_MEASUREMENT_ID=`, coloque seu ID após o `=` (ex: `VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX`)
3. Reinicie o servidor de desenvolvimento (`npm run dev`)

**Status:** 🟡 Código pronto, falta adicionar o ID

---

### 3. Sentry Error Tracking (Opcional)

```env
VITE_SENTRY_DSN=https://seu-dsn@sentry.io/project-id
```

**Como obter:**
1. Acesse [Sentry](https://sentry.io/)
2. Crie um projeto (se ainda não tiver)
3. Vá em **Settings** → **Projects** → Selecione seu projeto
4. Vá em **Client Keys (DSN)**
5. Copie o **DSN**

**Como configurar:**
1. Abra `.env.local`
2. Na linha `VITE_SENTRY_DSN=`, coloque seu DSN após o `=` (ex: `VITE_SENTRY_DSN=https://xxx@sentry.io/123`)
3. Reinicie o servidor de desenvolvimento (`npm run dev`)

**Status:** ✅ Variável já disponível no `.env.local` — basta colar seu DSN e reiniciar o app.

---

### 4. YouTube API (Opcional - para SocialFeed)

```env
VITE_YOUTUBE_API_KEY=sua-api-key
VITE_YOUTUBE_CHANNEL_ID=seu-channel-id
```

**Como obter:**
1. Acesse [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um projeto (se ainda não tiver)
3. Ative a **YouTube Data API v3**
4. Crie credenciais (API Key)
5. Para Channel ID: acesse seu canal no YouTube → Sobre → Copie o ID

**Status:** ⚪ Opcional (atualmente usa dados mock)

---

## 📝 Exemplo Completo de `.env.local`

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anon-key

# Sentry (Optional)
VITE_SENTRY_DSN=https://seu-dsn@sentry.io/project-id

# Google Analytics (Optional)
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# YouTube API (Optional)
VITE_YOUTUBE_API_KEY=sua-api-key
VITE_YOUTUBE_CHANNEL_ID=seu-channel-id
```

---

## ✅ Checklist de Configuração

### Obrigatórias (para funcionalidades completas)
- [x] `VITE_SUPABASE_URL` - ✅ Já configurado
- [x] `VITE_SUPABASE_ANON_KEY` - ✅ Já configurado

### Opcionais (recomendadas)
- [ ] `VITE_GA_MEASUREMENT_ID` - Analytics funcionando
- [ ] `VITE_SENTRY_DSN` - Error tracking funcionando

### Opcionais (futuras)
- [ ] `VITE_YOUTUBE_API_KEY` - SocialFeed com dados reais
- [ ] `VITE_YOUTUBE_CHANNEL_ID` - SocialFeed com dados reais

---

## 🔄 Após Configurar

1. **Salve o arquivo** `.env.local`
2. **Reinicie o servidor de desenvolvimento:**
   ```bash
   # Pare o servidor (Ctrl+C)
   # Inicie novamente
   npm run dev
   ```
3. **Verifique se está funcionando:**
   - Analytics: Abra DevTools → Network → Procure por `gtag`
   - Sentry: Gere um erro e verifique no dashboard do Sentry

---

## ⚠️ Importante

- **Nunca commite** `.env.local` no Git (já está no `.gitignore`)
- **Use `.env`** para valores de exemplo (pode ser commitado)
- **Use `.env.local`** para valores reais (não commitado)

---

## 📚 Documentação Relacionada

- [Supabase Setup](./SUPABASE_SETUP.md)
- [Configurar GA4](./CONFIGURAR_GA4.md) (se existir)
- [Sentry Setup](./SENTRY_SETUP.md) (se existir)

---

**Última Atualização:** 26/01/2026
