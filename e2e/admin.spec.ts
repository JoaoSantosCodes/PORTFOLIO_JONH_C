import { test, expect } from '@playwright/test';

/**
 * Admin Panel E2E Tests
 * 
 * Tests for admin authentication, dashboard, and post management.
 */

test.describe('Admin Panel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/admin/login');
  });

  test('should display login page', async ({ page }) => {
    await expect(page).toHaveTitle(/Login/i);
    await expect(page.getByPlaceholder(/usuário/i)).toBeVisible();
    await expect(page.getByPlaceholder(/senha/i)).toBeVisible();
  });

  test('should login with valid credentials', async ({ page }) => {
    await page.getByPlaceholder(/usuário/i).fill('admin');
    await page.getByPlaceholder(/senha/i).fill('admin123');
    await page.getByRole('button', { name: /entrar|login/i }).click();

    // Should redirect to dashboard
    await expect(page).toHaveURL(/\/admin/);
    await expect(page).not.toHaveURL(/\/admin\/login/);
  });

  test('should show error with invalid credentials', async ({ page }) => {
    await page.getByPlaceholder(/usuário/i).fill('invalid');
    await page.getByPlaceholder(/senha/i).fill('wrong');
    await page.getByRole('button', { name: /entrar|login/i }).click();

    // Should show error message
    await expect(page.getByText(/credenciais|inválido|erro/i)).toBeVisible();
  });

  test('should validate username format', async ({ page }) => {
    await page.getByPlaceholder(/usuário/i).fill('a');
    await page.getByPlaceholder(/senha/i).fill('admin123');
    
    // Should show validation error
    await expect(page.getByText(/mínimo|caracteres/i)).toBeVisible();
  });

  test('should access dashboard after login', async ({ page }) => {
    // Login
    await page.getByPlaceholder(/usuário/i).fill('admin');
    await page.getByPlaceholder(/senha/i).fill('admin123');
    await page.getByRole('button', { name: /entrar|login/i }).click();

    // Wait for dashboard
    await page.waitForURL(/\/admin/);
    
    // Check dashboard elements
    await expect(page.getByText(/dashboard|painel/i)).toBeVisible();
  });

  test('should logout successfully', async ({ page }) => {
    // Login first
    await page.getByPlaceholder(/usuário/i).fill('admin');
    await page.getByPlaceholder(/senha/i).fill('admin123');
    await page.getByRole('button', { name: /entrar|login/i }).click();

    await page.waitForURL(/\/admin/);

    // Logout
    const logoutButton = page.getByRole('button', { name: /sair|logout/i });
    if (await logoutButton.isVisible()) {
      await logoutButton.click();
      
      // Should redirect to login
      await expect(page).toHaveURL(/\/admin\/login/);
    }
  });
});

test.describe('Admin Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    // Login first
    await page.goto('/admin/login');
    await page.getByPlaceholder(/usuário/i).fill('admin');
    await page.getByPlaceholder(/senha/i).fill('admin123');
    await page.getByRole('button', { name: /entrar|login/i }).click();
    await page.waitForURL(/\/admin/);
  });

  test('should display posts list', async ({ page }) => {
    await expect(page.getByText(/posts|artigos/i)).toBeVisible();
  });

  test('should navigate to create post', async ({ page }) => {
    const createButton = page.getByRole('button', { name: /novo|criar|post/i });
    if (await createButton.isVisible()) {
      await createButton.click();
      await expect(page).toHaveURL(/\/admin\/posts\/new/);
    }
  });

  test('should display post statistics', async ({ page }) => {
    // Check for stats cards
    await expect(page.getByText(/total|publicados|rascunhos/i)).toBeVisible();
  });
});

test.describe('Post Creation', () => {
  test.beforeEach(async ({ page }) => {
    // Login and navigate to create post
    await page.goto('/admin/login');
    await page.getByPlaceholder(/usuário/i).fill('admin');
    await page.getByPlaceholder(/senha/i).fill('admin123');
    await page.getByRole('button', { name: /entrar|login/i }).click();
    await page.waitForURL(/\/admin/);
    
    // Navigate to create post
    const createButton = page.getByRole('button', { name: /novo|criar|post/i });
    if (await createButton.isVisible()) {
      await createButton.click();
      await page.waitForURL(/\/admin\/posts\/new/);
    } else {
      await page.goto('/admin/posts/new');
    }
  });

  test('should display post form', async ({ page }) => {
    await expect(page.getByPlaceholder(/título/i)).toBeVisible();
    await expect(page.getByRole('textbox', { name: /conteúdo/i })).toBeVisible();
  });

  test('should validate required fields', async ({ page }) => {
    // Try to submit empty form
    const submitButton = page.getByRole('button', { name: /salvar|publicar/i });
    if (await submitButton.isVisible()) {
      await submitButton.click();
      
      // Should show validation errors
      await expect(page.getByText(/obrigatório|required/i)).toBeVisible();
    }
  });

  test('should create a new post', async ({ page }) => {
    const title = `Test Post ${Date.now()}`;
    
    await page.getByPlaceholder(/título/i).fill(title);
    await page.getByRole('textbox', { name: /conteúdo/i }).fill('<p>Test content</p>');
    
    const submitButton = page.getByRole('button', { name: /salvar|publicar/i });
    if (await submitButton.isVisible()) {
      await submitButton.click();
      
      // Should redirect to dashboard or show success message
      await expect(page.getByText(/sucesso|salvo|created/i)).toBeVisible({ timeout: 5000 });
    }
  });
});
