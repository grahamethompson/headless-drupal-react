import { test, expect, Page } from '@playwright/test';

async function waitForShell(page: Page) {
  await expect(page.locator('#root .shell')).toBeVisible();
  await expect(page.locator('.topbar')).toBeVisible();
}

test.describe('visual regression', () => {
  test('home page', async ({ page }) => {
    await page.goto('/');
    await waitForShell(page);
    await expect(
      page.getByRole('heading', { name: 'Drupal-backed homepage' })
    ).toBeVisible();

    await expect(page).toHaveScreenshot('home.png', {
      fullPage: true,
    });
  });

  test('home hero only', async ({ page }) => {
    await page.goto('/');
    await waitForShell(page);

    await expect(page.locator('.hero')).toHaveScreenshot('home-hero.png');
  });

  test('about page', async ({ page }) => {
    await page.goto('/about');
    await waitForShell(page);

    await expect(page).toHaveScreenshot('about.png', {
      fullPage: true,
    });
  });

  test('articles index', async ({ page }) => {
    await page.goto('/articles');
    await waitForShell(page);
    await expect(page.locator('main')).toBeVisible();

    await expect(page).toHaveScreenshot('articles.png', {
      fullPage: true,
    });
  });

  test('basic content page', async ({ page }) => {
    await page.goto('/basic');
    await waitForShell(page);

    await expect(page).toHaveScreenshot('basic.png', {
      fullPage: true,
    });
  });

  test('seed article page', async ({ page }) => {
    await page.goto('/article/hello-drupal-11');
    await waitForShell(page);

    await expect(page).toHaveScreenshot('article-hello-drupal-11.png', {
      fullPage: true,
    });
  });
});
