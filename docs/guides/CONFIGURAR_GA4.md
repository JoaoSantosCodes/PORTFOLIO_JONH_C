# Configurar Google Analytics 4 (GA4)

**Data:** 25 de Janeiro de 2026  
**Status:** ✅ Código Pronto, Falta Configuração

---

## 📋 Visão Geral

O código de analytics já está implementado e funcionando. Você só precisa configurar o **GA4 Measurement ID** para ativar o tracking completo.

---

## ✅ O que já está implementado

- ✅ Código de inicialização do GA4
- ✅ Funções de tracking de eventos
- ✅ Tracking de page views
- ✅ Tracking de blog posts
- ✅ Tracking de buscas
- ✅ Tracking de formulários
- ✅ Tracking de downloads
- ✅ Tracking de cliques em botões
- ✅ Tracking de erros 404

---

## 🚀 Como Configurar

### Passo 1: Criar Conta GA4

1. Acesse: https://analytics.google.com/
2. Crie uma conta (se não tiver)
3. Crie uma propriedade (se não tiver)
4. Configure como **"Web"**

### Passo 2: Obter Measurement ID

1. No GA4, vá em **Admin** → **Data Streams**
2. Clique no stream do seu site
3. Copie o **Measurement ID** (formato: `G-XXXXXXXXXX`)

### Passo 3: Configurar no Projeto

1. Abra o arquivo `.env.local`
2. Adicione:

```env
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

Substitua `G-XXXXXXXXXX` pelo seu Measurement ID real.

### Passo 4: Reiniciar o Servidor

```bash
npm run dev
```

---

## ✅ Verificação

Após configurar, você pode verificar:

1. Abra o DevTools (F12)
2. Vá na aba **Network**
3. Filtre por `gtag` ou `google-analytics`
4. Navegue pelo site
5. Você deve ver requisições sendo enviadas para o GA4

---

## 📊 Eventos Rastreados

O sistema já rastreia automaticamente:

- ✅ **Page Views** - Visualizações de página
- ✅ **Blog Post Views** - Visualizações de posts
- ✅ **Blog Post Shares** - Compartilhamentos
- ✅ **Search** - Buscas no blog
- ✅ **Button Clicks** - Cliques em botões
- ✅ **Form Submissions** - Envios de formulários
- ✅ **File Downloads** - Downloads de arquivos
- ✅ **404 Errors** - Erros 404
- ✅ **Time on Page** - Tempo na página

---

## 🔧 Uso Manual

Você também pode rastrear eventos manualmente:

```typescript
import { trackEvent } from '@/lib/analytics';

// Rastrear evento customizado
trackEvent('custom_event', {
  category: 'engagement',
  label: 'Custom Action',
  value: 1,
});
```

---

## 📝 Notas Importantes

- O tracking só funciona em **produção** ou quando `VITE_GA_MEASUREMENT_ID` estiver configurado
- Em desenvolvimento, os eventos são logados no console (não enviados)
- O tracking respeita a privacidade (não coleta dados pessoais)

---

## 🔒 Privacidade e LGPD

Se necessário, adicione um banner de consentimento para LGPD:

```typescript
// Exemplo de implementação futura
const [consent, setConsent] = useState(false);

if (consent) {
  initAnalytics();
}
```

---

## 📚 Documentação

- [Google Analytics 4](https://developers.google.com/analytics/devguides/collection/ga4)
- [GA4 Events](https://developers.google.com/analytics/devguides/collection/ga4/events)

---

**Última Atualização:** 25/01/2026
