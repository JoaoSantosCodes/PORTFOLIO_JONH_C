import { test, expect } from '@playwright/test';

/**
 * Navigation E2E Tests
 * 
 * Tests for navigation functionality including:
 * - Main navigation
 * - Mobile navigation
 * - Skip to content
 * - Breadcrumbs
 */

test.describe('Navigation', () => {
  test('should have working main navigation', async ({ page }) => {
    await page.goto('/');
    
    // Check for navigation links
    const homeLink = page.getByRole('link', { name: /início|home/i });
    const blogLink = page.getByRole('link', { name: /blog/i });
    
    // At least one should be visible
    const hasHome = await homeLink.isVisible().catch(() => false);
    const hasBlog = await blogLink.isVisible().catch(() => false);
    
    expect(hasHome || hasBlog).toBeTruthy();
  });

  test('should navigate between pages', async ({ page }) => {
    await page.goto('/');
    
    // Try to navigate to blog
    const blogLink = page.getByRole('link', { name: /blog/i });
    if (await blogLink.isVisible().catch(() => false)) {
      await blogLink.click();
      await expect(page).toHaveURL(/\/blog/);
    }
  });

  test('should have skip to content link', async ({ page }) => {
    await page.goto('/');
    
    // Check for skip link
    const skipLink = page.getByRole('link', { name: /pular para o conteúdo|skip to content/i });
    await expect(skipLink).toBeVisible();
    
    // Click skip link
    await skipLink.click();
    
    // Check if focus moved to main content
    const main = page.locator('main, [role="main"], #main-content');
    await expect(main.first()).toBeFocused();
  });

  test('should have accessible navigation', async ({ page }) => {
    await page.goto('/');
    
    // Check for nav landmark
    const nav = page.locator('nav, [role="navigation"]');
    await expect(nav.first()).toBeVisible();
    
    // Check for ARIA labels
    const navLinks = page.locator('nav a, [role="navigation"] a');
    const count = await navLinks.count();
    
    if (count > 0) {
      // At least one link should have accessible name
      const firstLink = navLinks.first();
      const ariaLabel = await firstLink.getAttribute('aria-label');
      const text = await firstLink.textContent();
      
      expect(ariaLabel || text).toBeTruthy();
    }
  });
});
