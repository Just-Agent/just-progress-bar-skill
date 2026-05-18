import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const repoRoot = process.cwd();
const requireBrowser = process.env.JPB_REQUIRE_BROWSER === '1';
const manifestPath = path.join(repoRoot, 'tests/visual-baselines/snippet-manifest.json');
const reportDir = path.join(repoRoot, 'reports/visual-regression');
const reportFile = path.join(reportDir, 'visual-regression.json');

async function loadChromium() {
  try {
    const mod = await import('@playwright/test');
    return mod.chromium;
  } catch (error) {
    if (requireBrowser) throw error;
    console.log('! visual regression skipped: @playwright/test is not installed. Set JPB_REQUIRE_BROWSER=1 in CI to require it.');
    return null;
  }
}

const chromium = await loadChromium();
if (!chromium) process.exit(0);

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
fs.mkdirSync(reportDir, { recursive: true });
const browser = await chromium.launch();
const results = [];

try {
  for (const testCase of manifest.cases) {
    const file = path.join(repoRoot, testCase.file);
    if (!fs.existsSync(file)) {
      results.push({ id: testCase.id, pass: false, error: `Missing file ${testCase.file}` });
      continue;
    }

    const page = await browser.newPage({ viewport: manifest.viewport });
    await page.goto(pathToFileURL(file).href, { waitUntil: 'load' });
    if (manifest.disableAnimations) {
      await page.addStyleTag({ content: '*{animation:none!important;transition:none!important;caret-color:transparent!important}' });
    }

    const screenshot = await page.screenshot({ fullPage: true });
    const screenshotFile = path.join(reportDir, `${testCase.id}.png`);
    fs.writeFileSync(screenshotFile, screenshot);

    const signature = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('[role="progressbar"], progress, .jpb-steps-demo')).map((node) => {
        const rect = node.getBoundingClientRect();
        const styles = getComputedStyle(node);
        return {
          tag: node.tagName.toLowerCase(),
          className: node.getAttribute('class') ?? '',
          role: node.getAttribute('role'),
          width: Math.round(rect.width),
          height: Math.round(rect.height),
          borderRadius: styles.borderRadius,
          background: styles.background,
          color: styles.color,
          transform: styles.transform
        };
      });
    });

    const hash = crypto.createHash('sha256').update(JSON.stringify(signature)).digest('hex').slice(0, 16);
    const progressCount = signature.length;
    const minGeometryPass = signature.some((item) => item.width >= testCase.minWidth && item.height >= testCase.minHeight);
    const pass = progressCount >= testCase.minProgressNodes && minGeometryPass;
    results.push({
      id: testCase.id,
      file: testCase.file,
      pass,
      progressCount,
      signatureHash: hash,
      screenshot: path.relative(repoRoot, screenshotFile),
      signature
    });
    await page.close();
  }
} finally {
  await browser.close();
}

fs.writeFileSync(reportFile, JSON.stringify({ generatedAt: new Date().toISOString(), manifest: path.relative(repoRoot, manifestPath), results }, null, 2));
const failed = results.filter((result) => !result.pass);
if (failed.length) {
  console.error(`Visual regression failed for ${failed.length} cases. See ${path.relative(repoRoot, reportFile)}.`);
  for (const result of failed) console.error(`- ${result.id}: ${result.error ?? 'missing/invalid visual signature'}`);
  process.exit(1);
}

console.log(`✓ Visual regression captured ${results.length} representative snippets. Report: ${path.relative(repoRoot, reportFile)}`);
