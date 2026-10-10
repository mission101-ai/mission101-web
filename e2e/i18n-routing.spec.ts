import { test, expect } from '@playwright/test';

test.describe('i18n Routing', () => {
  test('root route should be accessible without 404', async ({ page }) => {
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
    
    // Check that the page loaded properly
    await expect(page.locator('#root')).toBeVisible();
  });

  test('/en route redirects to preferred English home `/`', async ({ page }) => {
    await page.goto('/en', { waitUntil: 'networkidle' });
    await expect(page).toHaveURL(/\/(?:\?.*)?(?:#.*)?$/);
    expect(new URL(page.url()).pathname).toBe('/');
    await expect(page.locator('#root')).toBeAttached();
  });

  test('/en/ route redirects to preferred English home `/`', async ({ page }) => {
    await page.goto('/en/', { waitUntil: 'networkidle' });
    expect(new URL(page.url()).pathname).toBe('/');
    await expect(page.locator('#root')).toBeAttached();
  });

  test('/ua route should be accessible without 404', async ({ page }) => {
    const response = await page.goto('/ua', { waitUntil: 'networkidle' });
    expect([200, 301]).toContain(response?.status() || 0);
    
    // Check that the page loaded properly
    await expect(page.locator('#root')).toBeAttached();
    await page.waitForLoadState('domcontentloaded');
  });

  test('/ua/ route with trailing slash should be accessible', async ({ page }) => {
    const response = await page.goto('/ua/', { waitUntil: 'networkidle' });
    expect(response?.status()).toBe(200);
    
    // Check that the page loaded properly
    await expect(page.locator('#root')).toBeAttached();
    await page.waitForLoadState('domcontentloaded');
  });

  test('invalid route should return 404 status', async ({ page }) => {
    const response = await page.goto('/this-page-does-not-exist');
    
    // Python HTTP server returns 404 for non-existent files
    expect(response?.status()).toBe(404);
  });

  test('different language routes serve different HTML', async ({ page }) => {
    // Preferred English home is apex `/`
    await page.goto('/', { waitUntil: 'networkidle' });
    const enTitle = await page.title();

    await page.goto('/ua/', { waitUntil: 'networkidle' });
    const uaTitle = await page.title();

    expect(enTitle).not.toBe(uaTitle);
    expect(enTitle).toContain('AI Automation');
    expect(uaTitle).toContain('ШІ-автоматизації');
  });

  test('language routes are accessible and distinct', async ({ page }) => {
    const routes = ['/', '/en', '/en/', '/ua', '/ua/'];

    for (const route of routes) {
      await page.goto(route, { waitUntil: 'networkidle' });
      // /en and /en/ must land on preferred English home
      if (route === '/en' || route === '/en/') {
        expect(new URL(page.url()).pathname).toBe('/');
      } else if (route === '/ua' || route === '/ua/') {
        expect(new URL(page.url()).pathname).toMatch(/^\/ua\/?$/);
      } else {
        expect(new URL(page.url()).pathname).toBe('/');
      }
      await expect(page.locator('#root')).toBeAttached();
    }
  });

  test('HTML lang attribute should match route language', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    let htmlLang = await page.locator('html').getAttribute('lang');
    expect(htmlLang).toBe('en');

    await page.goto('/ua/', { waitUntil: 'networkidle' });

    htmlLang = await page.locator('html').getAttribute('lang');
    expect(htmlLang).toBe('uk');
  });

  test('/en and /en/ redirect to apex; /ua redirects to /ua/', async ({ page }) => {
    await page.goto('/en', { waitUntil: 'networkidle' });
    expect(new URL(page.url()).pathname).toBe('/');

    await page.goto('/en/', { waitUntil: 'networkidle' });
    expect(new URL(page.url()).pathname).toBe('/');

    await page.goto('/ua', { waitUntil: 'networkidle' });
    expect(page.url()).toMatch(/\/ua\/?$/);
  });

  test('/en/ redirect lands on homepage content', async ({ page }) => {
    await page.goto('/en/', { waitUntil: 'networkidle' });
    expect(new URL(page.url()).pathname).toBe('/');

    await page.waitForSelector('#root', { state: 'attached' });
    const rootContent = await page.locator('#root').innerHTML();
    expect(rootContent.length).toBeGreaterThan(100);
    await expect(page.locator('body')).toContainText('Mission101.ai');
  });

  test('/ua/ should render actual content, not blank page', async ({ page }) => {
    await page.goto('/ua/', { waitUntil: 'networkidle' });
    
    // Wait for React to mount and render content
    await page.waitForSelector('#root', { state: 'attached' });
    
    // Check that root div has actual content (React has rendered)
    const rootContent = await page.locator('#root').innerHTML();
    expect(rootContent.length).toBeGreaterThan(100); // Should have substantial content
    
    // Verify specific content is visible (from HeroSection)
    await expect(page.locator('body')).toContainText('Mission101.ai');
  });
});

