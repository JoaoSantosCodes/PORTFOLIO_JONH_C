import { test, expect } from '@playwright/test';

/**
 * Example E2E Test
 * 
 * This is a template for E2E tests.
 * Replace with actual tests for your application.
 */

test.describe('Portfolio Application', () => {
  test('should load the home page', async ({ page }) => {
    await page.goto('/');
    
    // Check if page loaded
    await expect(page).toHaveTitle(/Jonh C./);
    
    // Check for main content
    await expect(page.locator('h1, h2')).toBeVisible();
  });

  test('should navigate to blog page', async ({ page }) => {
    await page.goto('/');
    
    // Find and click blog link
    const blogLink = page.getByRole('link', { name: /blog/i });
    await blogLink.click();
    
    // Wait for navigation
    await expect(page).toHaveURL(/\/blog/);
    
    // Check if blog content is visible
    await expect(page.locator('h1, h2')).toBeVisible();
  });

  test('should search for blog posts', async ({ page }) => {
    await page.goto('/blog');
    
    // Find search input
    const searchInput = page.getByPlaceholder(/buscar artigos/i);
    await expect(searchInput).toBeVisible();
    
    // Type search query
    await searchInput.fill('tecnologia');
    
    // Wait for results (if any)
    await page.waitForTimeout(500); // Wait for debounce
    
    // Check if results are shown or empty state
    const results = page.locator('[role="status"], [aria-live]');
    await expect(results.first()).toBeVisible();
  });

  test('should handle 404 page', async ({ page }) => {
    await page.goto('/non-existent-page');
    
    // Check if 404 page is shown
    await expect(page.locator('h1, h2')).toContainText(/404|não encontrada/i);
    
    // Check for home link
    const homeLink = page.getByRole('link', { name: /início|home/i });
    await expect(homeLink).toBeVisible();
  });

  test('should be accessible', async ({ page }) => {
    await page.goto('/');
    
    // Check for skip to content link
    const skipLink = page.getByRole('link', { name: /pular para o conteúdo/i });
    await expect(skipLink).toBeVisible();
    
    // Check for main landmark
    const main = page.locator('main, [role="main"]');
    await expect(main.first()).toBeVisible();
  });
});
