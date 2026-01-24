# 🔧 Guia de Configuração do Sentry

**Data:** 24 de Janeiro de 2026  
**Status:** ✅ Estrutura Preparada

---

## 📋 Visão Geral

O projeto está preparado para integração com Sentry para error tracking em produção. A estrutura está pronta e pode ser ativada facilmente quando necessário.

---

## 🎯 O que está Preparado

### ✅ Estrutura Criada

1. **`src/lib/sentry-config.ts`**
   - ✅ Funções de configuração do Sentry
   - ✅ Verificação de disponibilidade
   - ✅ Funções para capturar erros
   - ✅ Código comentado pronto para uso

2. **`src/lib/error-tracking.ts`**
   - ✅ Integração com `sentry-config.ts`
   - ✅ Fallback quando Sentry não está disponível
   - ✅ Compatível com código atual

3. **ErrorBoundary**
   - ✅ Já usa `logError` que pode enviar para Sentry
   - ✅ Contexto completo de erros

---

## 🚀 Como Ativar o Sentry

### Passo 1: Instalar o Pacote

```bash
npm install @sentry/react
```

### Passo 2: Configurar Variável de Ambiente

Crie ou atualize `.env`:

```env
VITE_SENTRY_DSN=https://your-sentry-dsn@sentry.io/project-id
VITE_APP_VERSION=1.0.0
```

### Passo 3: Descomentar Código

**Arquivo:** `src/lib/sentry-config.ts`

Descomente as funções:

```tsx
import * as Sentry from '@sentry/react';

export const initSentry = () => {
  if (!isSentryAvailable()) return;

  const dsn = import.meta.env.VITE_SENTRY_DSN;
  const environment = import.meta.env.MODE || 'production';
  const release = import.meta.env.VITE_APP_VERSION || '1.0.0';

  Sentry.init({
    dsn,
    environment,
    release,
    // ... configuração
  });
};
```

E também em `captureException`, `captureMessage`, etc.

### Passo 4: Inicializar no main.tsx

**Arquivo:** `src/main.tsx`

Adicione antes de `initErrorTracking()`:

```tsx
import { initSentry } from './lib/sentry-config';

// Initialize Sentry first
initSentry();

// Then initialize error tracking
initErrorTracking();
```

---

## 📊 Funcionalidades Disponíveis

### Error Tracking

- ✅ Captura de exceções automática
- ✅ Contexto completo de erros
- ✅ Stack traces
- ✅ User context
- ✅ Custom context

### Performance Monitoring

- ✅ Browser tracing
- ✅ Transaction monitoring
- ✅ Performance metrics

### Session Replay

- ✅ Replay de sessões com erros
- ✅ Replay de 10% das sessões
- ✅ Máscara de dados sensíveis

---

## 🔧 Configuração Avançada

### Filtrar Erros

No `sentry-config.ts`, você pode filtrar erros específicos:

```tsx
beforeSend(event, hint) {
  const error = hint.originalException;
  if (error instanceof Error) {
    // Ignorar erros específicos
    if (error.message.includes('ResizeObserver')) {
      return null; // Não enviar para Sentry
    }
  }
  return event;
}
```

### Sampling Rate

Ajuste a taxa de amostragem baseado no tráfego:

```tsx
tracesSampleRate: 1.0, // 100% em desenvolvimento, 0.1 em produção
replaysSessionSampleRate: 0.1, // 10% das sessões
replaysOnErrorSampleRate: 1.0, // 100% das sessões com erros
```

### User Context

Adicione contexto do usuário:

```tsx
import { setUser } from '@/lib/sentry-config';

// Quando usuário faz login
setUser({
  id: user.id,
  email: user.email,
  username: user.username,
});
```

---

## 🧪 Testando

### Teste Manual

Para testar se o Sentry está funcionando:

```tsx
// Em qualquer componente
import { captureException } from '@/lib/sentry-config';

const testSentry = () => {
  try {
    throw new Error('Test error for Sentry');
  } catch (error) {
    captureException(error as Error, { test: true });
  }
};
```

### Verificar no Dashboard

1. Acesse o dashboard do Sentry
2. Verifique se o erro aparece
3. Confirme que o contexto está completo

---

## 📝 Notas Importantes

### Desenvolvimento vs Produção

- **Desenvolvimento:** Erros apenas no console
- **Produção:** Erros enviados para Sentry (se configurado)

### Privacidade

- ✅ Dados sensíveis são mascarados no replay
- ✅ Configure filtros para não enviar dados sensíveis
- ✅ Revise `beforeSend` para garantir privacidade

### Performance

- ✅ Sentry é carregado assincronamente
- ✅ Não bloqueia o carregamento da aplicação
- ✅ Sampling rate reduz overhead

---

## 🔄 Alternativas

Se não quiser usar Sentry, você pode:

1. **Custom Service:** Implementar seu próprio serviço de error tracking
2. **LogRocket:** Usar LogRocket como alternativa
3. **Custom API:** Criar endpoint próprio para receber erros

---

## 📚 Referências

- [Sentry React Documentation](https://docs.sentry.io/platforms/javascript/guides/react/)
- [Sentry Configuration](https://docs.sentry.io/platforms/javascript/configuration/)
- [Error Tracking Best Practices](https://docs.sentry.io/product/issues/)

---

**Última Atualização:** 24/01/2026
