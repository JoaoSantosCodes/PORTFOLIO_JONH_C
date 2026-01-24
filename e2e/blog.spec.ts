import { test, expect } from '@playwright/test';

/**
 * Blog E2E Tests
 * 
 * Tests for blog functionality including:
 * - Blog listing
 * - Search functionality
 * - Post navigation
 * - Category filtering
 */

test.describe('Blog Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/blog');
  });

  test('should display blog posts list', async ({ page }) => {
    // Wait for posts to load
    await page.waitForSelector('article, [role="article"]', { timeout: 5000 });
    
    // Check if at least one post is visible
    const posts = page.locator('article, [role="article"]');
    const count = await posts.count();
    
    expect(count).toBeGreaterThan(0);
  });

  test('should filter posts by category', async ({ page }) => {
    // Wait for category buttons
    await page.waitForSelector('button:has-text("Tecnologia"), button:has-text("Criatividade")', { timeout: 5000 });
    
    // Click on a category filter
    const categoryButton = page.getByRole('button', { name: /tecnologia|tecnologia/i }).first();
    if (await categoryButton.isVisible()) {
      await categoryButton.click();
      
      // Wait for filtered results
      await page.waitForTimeout(500);
      
      // Check if results are shown
      const results = page.locator('[role="status"], [aria-live]');
      await expect(results.first()).toBeVisible();
    }
  });

  test('should navigate to blog post', async ({ page }) => {
    // Wait for posts to load
    await page.waitForSelector('article a, [role="article"] a', { timeout: 5000 });
    
    // Click on first post link
    const firstPostLink = page.locator('article a, [role="article"] a').first();
    if (await firstPostLink.isVisible()) {
      await firstPostLink.click();
      
      // Wait for navigation
      await expect(page).toHaveURL(/\/blog\/.+/);
      
      // Check if post content is visible
      await expect(page.locator('article, main')).toBeVisible();
    }
  });

  test('should have working search', async ({ page }) => {
    // Find search input
    const searchInput = page.getByPlaceholder(/buscar artigos/i);
    await expect(searchInput).toBeVisible();
    
    // Type search query
    await searchInput.fill('test');
    
    // Wait for debounce
    await page.waitForTimeout(600);
    
    // Check if search results are shown
    const results = page.locator('[role="status"], [aria-live]');
    await expect(results.first()).toBeVisible();
  });

  test('should clear search', async ({ page }) => {
    // Type in search
    const searchInput = page.getByPlaceholder(/buscar artigos/i);
    await searchInput.fill('test');
    await page.waitForTimeout(600);
    
    // Find and click clear button
    const clearButton = page.getByRole('button', { name: /limpar|clear/i });
    if (await clearButton.isVisible()) {
      await clearButton.click();
      
      // Check if search is cleared
      await expect(searchInput).toHaveValue('');
    }
  });
});
