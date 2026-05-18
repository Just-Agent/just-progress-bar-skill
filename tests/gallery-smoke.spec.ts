import { expect, test } from '@playwright/test';

test('gallery loads catalog, filters, and source panels', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: /Progress bars your Agent/i })).toBeVisible();
  await expect(page.getByLabel('Gallery filters and controls')).toBeVisible();
  await expect(page.locator('.card')).toHaveCount(24);

  await page.getByPlaceholder('neon, upload, media...').fill('neon');
  await expect(page.locator('.card')).toHaveCount(1);
  await expect(page.getByRole('heading', { name: /Neon/i })).toBeVisible();

  await page.getByRole('button', { name: 'Reset filters' }).click();
  await expect(page.locator('.card')).toHaveCount(24);

  await page.getByRole('button', { name: 'circular' }).click();
  await expect(page.locator('.card').first()).toBeVisible();
  await expect(page.getByText(/category circular/i)).toBeVisible();
});
