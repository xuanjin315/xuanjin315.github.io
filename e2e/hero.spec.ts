import { expect, test } from '@playwright/test';

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
]) {
  test(`homepage typography and particle sculpture at ${viewport.width}px`, async ({
    page,
  }, testInfo) => {
    await page.setViewportSize(viewport);
    const errors: string[] = [];
    const fontRequests: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('request', (request) => {
      if (request.resourceType() === 'font') fontRequests.push(request.url());
    });

    await page.goto('/');
    const field = page.locator('.hero-band [data-hero-field]');
    const supportsWebGL = await page.evaluate(() => {
      const context = document.createElement('canvas').getContext('webgl2');
      context?.getExtension('WEBGL_lose_context')?.loseContext();
      return Boolean(context);
    });
    await expect(field).toHaveAttribute('data-renderer', supportsWebGL ? 'webgl' : 'static');
    await page.evaluate(() => document.fonts.ready);

    for (const [selector, family, weight] of [
      ['h1.hero-title', 'Outfit', '400'],
      ['.statement p', 'Inter', '400'],
      ['.wordmark', 'Outfit', '500'],
      ['nav .nav-link', 'Inter', '500'],
      ['.hero-actions .action', 'Inter', '500'],
    ]) {
      const element = page.locator(selector).first();
      await expect(element).toHaveCSS('font-family', new RegExp(family));
      await expect(element).toHaveCSS('font-weight', weight);
      expect(
        await page.evaluate(
          ([family, weight]) =>
            [...document.fonts].some(
              (face) =>
                face.family.replace(/['"]/g, '') === family &&
                face.weight === weight &&
                face.status === 'loaded',
            ),
          [family, weight],
        ),
      ).toBe(true);
    }

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('.hero-actions .action').first()).toHaveCSS('text-transform', 'none');
    await expect(page.locator('.hero-band .section-eyebrow')).toHaveCount(0);
    await expect(page.locator('.hero-band img:not([data-hero-field] img)')).toHaveCount(0);
    await expect(page.locator('.hero-scroll-cue')).toBeVisible();
    expect(fontRequests.length).toBeGreaterThan(0);
    expect(fontRequests.every((url) => new URL(url).origin === new URL(page.url()).origin)).toBe(
      true,
    );
    expect(await page.locator('html').evaluate((html) => html.scrollWidth)).toBe(viewport.width);
    await expect(page.locator('main .section-index')).toHaveText(['01', '02', '03', '04']);
    const screenshot = testInfo.outputPath(`homepage-${viewport.width}x${viewport.height}.png`);
    await page.screenshot({ path: screenshot, animations: 'disabled' });
    await testInfo.attach('Homepage', {
      path: screenshot,
      contentType: 'image/png',
    });

    await page.locator('nav').getByRole('link', { name: 'Experience', exact: true }).click();
    await expect(page).toHaveURL(/\/experience\/$/);
    await expect(page.locator('canvas, [data-hero-field]')).toHaveCount(0);
    await page.locator('nav').getByRole('link', { name: 'About', exact: true }).click();
    await expect(field).toHaveAttribute('data-renderer', supportsWebGL ? 'webgl' : 'static');
    expect(errors).toEqual([]);
  });
}
