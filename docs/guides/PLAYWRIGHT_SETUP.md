# 🧪 Guia de Configuração do Playwright

**Data:** 24 de Janeiro de 2026  
**Status:** ✅ Configurado

---

## 📋 Visão Geral

Playwright está configurado para testes E2E (End-to-End) do projeto. A estrutura está pronta e pode ser usada para testar fluxos completos da aplicação.

---

## 🎯 O que está Configurado

### ✅ Estrutura Criada

1. **`playwright.config.ts`**
   - ✅ Configuração completa do Playwright
   - ✅ Suporte para múltiplos navegadores
   - ✅ Suporte para mobile
   - ✅ Web server automático
   - ✅ Screenshots e vídeos em falhas

2. **`e2e/` Directory**
   - ✅ `example.spec.ts` - Testes de exemplo
   - ✅ `blog.spec.ts` - Testes do blog
   - ✅ `navigation.spec.ts` - Testes de navegação

3. **Scripts no package.json**
   - ✅ `test:e2e` - Executar testes
   - ✅ `test:e2e:ui` - Executar com UI
   - ✅ `test:e2e:debug` - Modo debug
   - ✅ `test:e2e:headed` - Com navegador visível
   - ✅ `test:e2e:report` - Ver relatório

---

## 🚀 Como Usar

### Passo 1: Instalar Playwright

```bash
npm install -D @playwright/test
npx playwright install
```

### Passo 2: Executar Testes

```bash
# Executar todos os testes
npm run test:e2e

# Executar com UI interativa
npm run test:e2e:ui

# Executar em modo debug
npm run test:e2e:debug

# Executar com navegador visível
npm run test:e2e:headed
```

### Passo 3: Ver Relatórios

```bash
# Ver relatório HTML
npm run test:e2e:report
```

---

## 📊 Testes Disponíveis

### 1. **example.spec.ts**

Testes básicos da aplicação:
- ✅ Carregamento da página inicial
- ✅ Navegação para blog
- ✅ Busca de posts
- ✅ Página 404
- ✅ Acessibilidade

### 2. **blog.spec.ts**

Testes do blog:
- ✅ Listagem de posts
- ✅ Filtro por categoria
- ✅ Navegação para post
- ✅ Busca funcionando
- ✅ Limpar busca

### 3. **navigation.spec.ts**

Testes de navegação:
- ✅ Navegação principal
- ✅ Navegação entre páginas
- ✅ Skip to content
- ✅ Acessibilidade

---

## 🔧 Configuração

### Navegadores Suportados

- ✅ Chromium (Desktop)
- ✅ Firefox (Desktop)
- ✅ WebKit (Safari Desktop)
- ✅ Mobile Chrome
- ✅ Mobile Safari

### Configurações

- **Base URL:** `http://localhost:8080` (configurável via `PLAYWRIGHT_TEST_BASE_URL`)
- **Retries:** 2 em CI, 0 localmente
- **Workers:** Paralelo localmente, sequencial em CI
- **Screenshots:** Apenas em falhas
- **Videos:** Apenas em falhas
- **Traces:** Em retries

---

## 📝 Escrevendo Testes

### Estrutura Básica

```tsx
import { test, expect } from '@playwright/test';

test.describe('Feature Name', () => {
  test('should do something', async ({ page }) => {
    await page.goto('/');
    
    // Interagir com a página
    await page.click('button');
    
    // Verificar resultado
    await expect(page.locator('.result')).toBeVisible();
  });
});
```

### Boas Práticas

1. **Usar seletores acessíveis:**
   ```tsx
   // ✅ Bom
   page.getByRole('button', { name: 'Submit' });
   
   // ❌ Evitar
   page.locator('.submit-button');
   ```

2. **Aguardar elementos:**
   ```tsx
   await page.waitForSelector('article');
   await expect(page.locator('article')).toBeVisible();
   ```

3. **Usar timeouts apropriados:**
   ```tsx
   await page.waitForSelector('article', { timeout: 5000 });
   ```

4. **Testar acessibilidade:**
   ```tsx
   await expect(page.locator('main')).toBeVisible();
   await expect(page.getByRole('link', { name: /skip/i })).toBeVisible();
   ```

---

## 🧪 Exemplos de Testes

### Teste de Formulário

```tsx
test('should submit form', async ({ page }) => {
  await page.goto('/admin/posts/new');
  
  // Preencher formulário
  await page.fill('input[name="title"]', 'Test Post');
  await page.fill('textarea[name="excerpt"]', 'Test excerpt');
  
  // Submeter
  await page.click('button[type="submit"]');
  
  // Verificar resultado
  await expect(page.locator('.success-message')).toBeVisible();
});
```

### Teste de Busca

```tsx
test('should search and filter', async ({ page }) => {
  await page.goto('/blog');
  
  // Buscar
  await page.fill('input[placeholder*="buscar"]', 'tecnologia');
  await page.waitForTimeout(600); // Debounce
  
  // Verificar resultados
  const results = page.locator('[role="status"]');
  await expect(results).toBeVisible();
});
```

---

## 🔄 CI/CD Integration

### GitHub Actions

O Playwright pode ser integrado ao CI/CD:

```yaml
- name: Install Playwright
  run: npx playwright install --with-deps

- name: Run E2E tests
  run: npm run test:e2e
```

---

## 📊 Relatórios

### HTML Report

Após executar testes, um relatório HTML é gerado:

```bash
npm run test:e2e:report
```

O relatório inclui:
- ✅ Screenshots de falhas
- ✅ Vídeos de falhas
- ✅ Traces de execução
- ✅ Timeline de ações

---

## 🐛 Debugging

### Modo Debug

```bash
npm run test:e2e:debug
```

Isso abre o Playwright Inspector onde você pode:
- Ver cada ação executada
- Pausar e inspecionar estado
- Modificar código e continuar
- Ver seletores sugeridos

### Modo Headed

```bash
npm run test:e2e:headed
```

Executa testes com navegador visível para ver o que está acontecendo.

---

## 📝 Notas Importantes

### Desenvolvimento vs CI

- **Local:** Testes paralelos, sem retries
- **CI:** Testes sequenciais, 2 retries

### Performance

- Testes são executados em paralelo localmente
- Web server é iniciado automaticamente
- Screenshots/vídeos apenas em falhas

### Acessibilidade

- Testes verificam ARIA labels
- Testes verificam landmarks
- Testes verificam navegação por teclado

---

## 🔄 Próximas Melhorias

1. **Mais Testes:**
   - Testes do painel admin
   - Testes de formulários
   - Testes de autenticação

2. **CI/CD:**
   - Integrar com GitHub Actions
   - Executar em cada PR
   - Relatórios automáticos

3. **Cobertura:**
   - Aumentar cobertura E2E
   - Testes de regressão
   - Testes de performance

---

## 📚 Referências

- [Playwright Documentation](https://playwright.dev/)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [CI/CD Integration](https://playwright.dev/docs/ci)

---

**Última Atualização:** 24/01/2026
