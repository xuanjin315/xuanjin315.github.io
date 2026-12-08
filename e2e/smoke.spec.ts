import { expect, test } from '@playwright/test';

// ── Page load smoke tests ─────────────────────────────────────────────────────

test('homepage loads with author name in title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Xuanjin Dong/);
  await expect(page.locator('main')).toBeVisible();
});

test('blog listing page loads', async ({ page }) => {
  await page.goto('/blog/');
  await expect(page.locator('main')).toBeVisible();
  await expect(page).toHaveTitle(/blog/i);
});

test('publications page loads', async ({ page }) => {
  await page.goto('/publications/');
  await expect(page.locator('main')).toBeVisible();
  await expect(page).toHaveTitle(/publications/i);
});

test('projects page loads', async ({ page }) => {
  await page.goto('/projects/');
  await expect(page.locator('main')).toBeVisible();
  await expect(page).toHaveTitle(/projects/i);
});

test('legacy cv URL leads to experience', async ({ page }) => {
  await page.goto('/cv/');
  await expect(page.locator('main')).toBeVisible();
  await expect(page).toHaveURL(/\/experience\/$/);
  await expect(page.getByRole('heading', { level: 1, name: 'EXPERIENCE' })).toBeVisible();
});

// ── Route themes ──────────────────────────────────────────────────────────────

test('route defaults follow navigation and browser history', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('theme', 'light'));
  await page.goto('/');
  const root = page.locator('html');
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await expect(root).toHaveCSS('background-color', 'rgb(0, 0, 0)');

  await page.locator('nav').getByRole('link', { name: 'Experience', exact: true }).click();
  await expect(root).toHaveAttribute('data-theme', 'light');
  await expect(root).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await page.goBack();
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await page.goForward();
  await expect(root).toHaveAttribute('data-theme', 'light');
});

test('theme overrides persist independently for home and inner pages', async ({ page }) => {
  await page.goto('/');
  const root = page.locator('html');
  const toggle = page.getByRole('button', { name: 'Toggle theme' });
  const nav = page.locator('nav');
  await toggle.click();
  await expect(root).toHaveAttribute('data-theme', 'light');

  await nav.getByRole('link', { name: 'Projects', exact: true }).click();
  await expect(page).toHaveURL(/\/projects\/$/);
  await expect(root).toHaveAttribute('data-theme', 'light');
  await toggle.click();
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await nav.getByRole('link', { name: 'Publications', exact: true }).click();
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(root).toHaveAttribute('data-theme', 'dark');

  await nav.getByRole('link', { name: 'About', exact: true }).click();
  await expect(root).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(root).toHaveAttribute('data-theme', 'light');
});

test('a theme choice survives a soft navigation when storage is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Storage is blocked', 'SecurityError');
      },
    });
  });
  await page.goto('/publications/');
  const root = page.locator('html');
  await expect(root).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: 'Toggle theme' }).click();
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await page.locator('nav').getByRole('link', { name: 'Experience', exact: true }).click();
  await expect(page).toHaveURL(/\/experience\/$/);
  await expect(root).toHaveAttribute('data-theme', 'dark');
});

// ── Navigation ────────────────────────────────────────────────────────────────

test('navbar links are present on homepage', async ({ page }) => {
  await page.goto('/');
  const nav = page.locator('nav');
  await expect(nav).toBeVisible();
});

test('404 page returns not-found response', async ({ page }) => {
  const response = await page.goto('/this-page-does-not-exist/');
  expect(response?.status()).toBe(404);
});
