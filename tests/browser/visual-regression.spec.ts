import { expect, test } from '@playwright/test';

test('gallery hero visual baseline', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero')).toHaveScreenshot('gallery-hero.png');
});

test('first catalog card visual baseline', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.card').first()).toHaveScreenshot('first-catalog-card.png');
});
