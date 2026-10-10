import { test, expect } from '@playwright/test';

test.describe('Trailing-slash marketing links', () => {
  test('homepage footer and chrome use slash-form product/local/events hrefs', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    const footer = page.locator('footer');
    await expect(footer.locator('a[href="/en/products/image-resizer/"]')).toBeVisible();
    await expect(footer.locator('a[href="/en/products/legal/"]')).toBeVisible();
    await expect(footer.locator('a[href="/en/uzhhorod/"]')).toBeVisible();

    await expect(page.locator('a[href="/en/events/"]')).toBeVisible();

    const serviceHrefs = await page.locator('a[href^="/en/services/"]').evaluateAll((anchors) =>
      anchors.map((a) => (a as HTMLAnchorElement).getAttribute('href') || '')
    );
    expect(serviceHrefs.length).toBeGreaterThan(0);
    for (const href of serviceHrefs) {
      expect(href.endsWith('/')).toBeTruthy();
      expect(href).not.toMatch(/^\/en\/services\/[^/]+$/);
    }
  });

  test('unprefixed product path serves redirect stub; assets remain 200', async ({ request }) => {
    const legal = await request.get('/products/legal/');
    expect(legal.ok()).toBeTruthy();
    const legalHtml = await legal.text();
    expect(legalHtml).toContain('/en/products/legal/');
    expect(legalHtml).toContain('location.replace');

    const resizer = await request.get('/products/image-resizer/');
    expect(resizer.ok()).toBeTruthy();
    const resizerHtml = await resizer.text();
    expect(resizerHtml).toContain('/en/products/image-resizer/');

    const legalIcon = await request.get('/products/legal/app-icon.png');
    expect(legalIcon.status()).toBe(200);

    const resizerIcon = await request.get('/products/image-resizer/app-icon-512.png');
    expect(resizerIcon.status()).toBe(200);
  });

  test('sitemap English home is apex, not /en/', async ({ request }) => {
    const res = await request.get('/sitemap.xml');
    expect(res.ok()).toBeTruthy();
    const xml = await res.text();
    expect(xml).toContain('<loc>https://mission101.ai/</loc>');
    expect(xml).toContain('hreflang="en" href="https://mission101.ai/"');
    expect(xml).toContain('hreflang="x-default" href="https://mission101.ai/"');
    expect(xml).not.toMatch(/<loc>https:\/\/mission101\.ai\/en\/<\/loc>/);
  });
});
