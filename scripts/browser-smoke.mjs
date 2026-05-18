#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const requireBrowser = process.env.JPB_REQUIRE_BROWSER === '1';
const outDir = path.join(root, 'reports/browser-smoke');
const reportFile = path.join(outDir, 'browser-smoke.json');
const pages = [
  { id: 'gradient-loading', file: 'examples/html-css/generated/gradient-loading/index.html', locator: '[role="progressbar"], progress' },
  { id: 'neon-ring', file: 'examples/html-css/generated/neon-ring/index.html', locator: '[role="progressbar"], progress' },
  { id: 'order-steps', file: 'examples/html-css/generated/order-steps/index.html', locator: '[role="progressbar"], progress, [aria-current="step"]' },
  { id: 'cute-game-loading', file: 'examples/html-css/generated/cute-game-loading/index.html', locator: '[role="progressbar"], progress' }
];

async function loadChromium() {
  try {
    const mod = await import('@playwright/test');
    return mod.chromium;
  } catch (error) {
    if (requireBrowser) {
      throw new Error(`@playwright/test is required for browser smoke when JPB_REQUIRE_BROWSER=1. Run pnpm install && pnpm exec playwright install --with-deps chromium. Original error: ${error.message}`);
    }
    console.log('! browser smoke skipped: @playwright/test is not installed. CI/release runs this with JPB_REQUIRE_BROWSER=1.');
    return null;
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

fs.mkdirSync(outDir, { recursive: true });
const chromium = await loadChromium();
if (!chromium) {
  fs.writeFileSync(reportFile, JSON.stringify({ generatedAt: new Date().toISOString(), skipped: true, reason: '@playwright/test is not installed' }, null, 2));
  process.exit(0);
}

const browser = await chromium.launch();
const results = [];
try {
  for (const item of pages) {
    const absolute = path.join(root, item.file);
    assert(fs.existsSync(absolute), `Missing browser smoke page: ${item.file}. Run pnpm generate:html-css.`);
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(pathToFileURL(absolute).href, { waitUntil: 'load' });
    const count = await page.locator(item.locator).count();
    assert(count > 0, `${item.file} does not expose a progressbar/progress element or current step marker.`);
    const screenshot = path.join(outDir, `${item.id}.png`);
    await page.screenshot({ path: screenshot, fullPage: true });
    const title = await page.title();
    const size = fs.statSync(screenshot).size;
    assert(size > 10_000, `Screenshot for ${item.id} appears too small (${size} bytes).`);
    results.push({ id: item.id, file: item.file, title, progressbarCount: count, screenshot: path.relative(root, screenshot), bytes: size, pass: true });
    await page.close();
  }
} finally {
  await browser.close();
}

fs.writeFileSync(reportFile, JSON.stringify({ generatedAt: new Date().toISOString(), requireBrowser, results }, null, 2));
console.log(`✓ Browser smoke rendered ${results.length} pages. Report: ${path.relative(root, reportFile)}`);
