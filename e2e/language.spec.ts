import { expect, test } from '@playwright/test';

test('language switch keeps the current page, query, and section', async ({ page }) => {
  await page.goto('/experience/?view=timeline#research');
  const languageSwitch = page.locator('[data-language-switch]');
  await expect(languageSwitch).toHaveText('En/中');
  await languageSwitch.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/zh\/experience\/\?view=timeline#research$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-Hans');
  await expect(page.getByRole('heading', { name: /研究经历/ })).toBeVisible();
  await expect(page.locator('.wordmark')).toHaveText('董轩瑾');
  await expect(page).toHaveTitle('经历 | 董轩瑾');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('.nav-link[aria-current="page"]')).toHaveText('经历');
  await languageSwitch.click();
  await expect(page).toHaveURL(/\/experience\/\?view=timeline#research$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('Chinese navigation, project links and remembered homepage language', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-language-switch]').click();
  await expect(page.getByRole('heading', { name: '董轩瑾', exact: true })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('navigation').getByRole('link', { name: '项目', exact: true }).click();
  await page.locator('article a.card-title-link').first().click();
  await expect(page).toHaveURL(/\/zh\/projects\/llm-interpretability\/$/);
  await page.goto('/');
  await expect(page).toHaveURL(/\/zh\/$/);
  await page.locator('[data-language-switch]').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.goto('/');
  await expect(page).toHaveURL('/');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('both languages render and link to each other', async ({ page }) => {
    await page.goto('/zh/projects/llm-interpretability/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-Hans');
    await expect(page.locator('h1')).toContainText('可解释性');
    await page.locator('[data-language-switch]').click();
    await expect(page).toHaveURL('/projects/llm-interpretability/');
    await expect(page.locator('h1')).toContainText('Language model interpretability');
  });
});
