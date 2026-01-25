# 📋 Plano de Trabalho - Concluir Pendências

**Data:** 25 de Janeiro de 2026  
**Objetivo:** Concluir todas as pendências do projeto

---

## ✅ Progresso

### Concluído
- [x] **Integrar autenticação Supabase com AdminContext** ✅

### Em Andamento
- [ ] Ativar Sentry para error tracking completo
- [ ] Configurar GA4 para analytics
- [ ] Adicionar WebP com fallback para imagens
- [ ] Expandir testes E2E e integrar CI/CD
- [ ] Adicionar filtros avançados na busca
- [ ] Aumentar cobertura de testes para 80%+

---

## 🎯 Ordem de Prioridade

### 1. Ativar Sentry (Média Prioridade)
**Status:** 🟡 Estrutura pronta, falta ativação
- [ ] Instalar @sentry/react
- [ ] Configurar DSN no .env
- [ ] Descomentar código em sentry-config.ts
- [ ] Inicializar no main.tsx
- [ ] Testar captura de erros

### 2. Configurar GA4 (Média Prioridade)
**Status:** 🟡 Código pronto, falta configuração
- [ ] Obter GA4 Measurement ID
- [ ] Adicionar ao .env
- [ ] Verificar inicialização
- [ ] Testar eventos

### 3. WebP com Fallback (Média Prioridade)
**Status:** 🟡 Falta implementação
- [ ] Criar função de conversão WebP
- [ ] Adicionar fallback para PNG/JPG
- [ ] Integrar no ImageOptimized
- [ ] Testar em diferentes navegadores

### 4. Filtros Avançados na Busca (Média Prioridade)
**Status:** 🟡 Full-text search pronto, falta filtros
- [ ] Adicionar filtro por data
- [ ] Adicionar filtro por categoria
- [ ] Adicionar filtro por tempo de leitura
- [ ] Adicionar sistema de tags
- [ ] Melhorar UI dos filtros

### 5. Expandir Testes E2E (Média Prioridade)
**Status:** 🟡 Playwright configurado, falta expandir
- [ ] Adicionar testes de admin
- [ ] Adicionar testes de formulários
- [ ] Integrar com CI/CD (GitHub Actions)
- [ ] Adicionar testes de regressão

### 6. Cobertura de Testes 80%+ (Média Prioridade)
**Status:** ⚪ Não iniciado
- [ ] Adicionar testes unitários para hooks
- [ ] Adicionar testes de integração
- [ ] Adicionar testes de performance
- [ ] Adicionar testes de acessibilidade
- [ ] Configurar coverage report

---

## 📝 Detalhamento

### Sentry
- Estrutura: ✅ Pronta
- Instalação: ⏳ Pendente
- Configuração: ⏳ Pendente
- Testes: ⏳ Pendente

### GA4
- Código: ✅ Pronto
- Configuração: ⏳ Pendente (precisa Measurement ID)
- Testes: ⏳ Pendente

### WebP
- Estrutura: ✅ Pronta (ImageOptimized criado)
- Conversão: ⏳ Pendente
- Fallback: ⏳ Pendente
- Testes: ⏳ Pendente

### Filtros Busca
- Full-text: ✅ Implementado
- Filtros: ⏳ Pendente
- UI: ⏳ Pendente
- Testes: ⏳ Pendente

### Testes E2E
- Playwright: ✅ Configurado
- Testes básicos: ✅ Criados
- Testes admin: ⏳ Pendente
- CI/CD: ⏳ Pendente

### Cobertura
- Testes atuais: ✅ 8 testes
- Meta: ⏳ 80%+
- Expansão: ⏳ Pendente

---

## 🚀 Próximos Passos

1. **Sentry** - Mais rápido (estrutura pronta)
2. **GA4** - Rápido (código pronto, só configurar)
3. **Filtros Busca** - Médio (lógica + UI)
4. **WebP** - Médio (conversão + fallback)
5. **Testes E2E** - Médio (expandir + CI/CD)
6. **Cobertura** - Alto (muitos testes novos)

---

**Última Atualização:** 25/01/2026
