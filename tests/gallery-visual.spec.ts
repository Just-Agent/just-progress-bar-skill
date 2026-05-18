import { expect, test } from '@playwright/test';

test('gallery visual surface remains release-ready', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.emulateMedia({ reducedMotion: 'reduce' });

  const hero = page.locator('.hero');
  const toolbar = page.locator('.toolbar');
  const firstCard = page.locator('.card').first();

  await expect(hero).toBeVisible();
  await expect(toolbar).toBeVisible();
  await expect(firstCard).toBeVisible();
  await expect(page.locator('.card')).toHaveCount(24);

  await hero.screenshot({ path: testInfo.outputPath('gallery-hero.png') });
  await firstCard.screenshot({ path: testInfo.outputPath('first-card.png') });

  const heroBox = await hero.boundingBox();
  const cardBox = await firstCard.boundingBox();
  expect(heroBox?.width ?? 0).toBeGreaterThan(640);
  expect(heroBox?.height ?? 0).toBeGreaterThan(260);
  expect(cardBox?.height ?? 0).toBeGreaterThan(420);
});
