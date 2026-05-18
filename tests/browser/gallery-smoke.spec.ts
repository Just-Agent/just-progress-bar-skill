import { expect, test } from '@playwright/test';

test('gallery renders hero, filters, and catalog cards', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Progress bars your Agent can design/i })).toBeVisible();
  await expect(page.getByLabel(/Progress bar gallery/i)).toBeVisible();
  await expect(page.locator('.card')).toHaveCount(24);

  await page.getByPlaceholder(/neon, upload, media/i).fill('neon');
  await expect(page.locator('.card').first()).toContainText(/neon/i);

  await page.getByRole('button', { name: /^All$/ }).click();
  await page.getByRole('button', { name: /^circular$/ }).click();
  await expect(page.locator('.card').first()).toContainText(/circular/i);
});

test('gallery exposes source, tokens, and accessibility notes', async ({ page }) => {
  await page.goto('/');
  const firstCard = page.locator('.card').first();
  await expect(firstCard).toContainText(/React source|HTML\/CSS source/i);
  await expect(firstCard).toContainText(/Accessibility/i);
  await expect(firstCard).toContainText(/Tokens/i);
});
