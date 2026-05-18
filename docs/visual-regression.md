# Browser Smoke and Visual Regression

The project includes two browser-oriented validation layers for release candidates.

## Browser smoke

```bash
node scripts/browser-smoke.mjs
```

The script loads representative standalone HTML/CSS snippets with Playwright Chromium, verifies that a `progressbar` or native `progress` element is present, and writes screenshots plus `reports/browser-smoke/browser-smoke.json`.

When dependencies are not installed, the script exits in explicit skip mode so zero-install repository checks can still run. In CI or release workflows, require real browser execution:

```bash
JPB_REQUIRE_BROWSER=1 pnpm test:browser:static
```

## Visual regression guard

```bash
node scripts/visual-regression.mjs
```

The guard reads `tests/visual-baselines/snippet-manifest.json`, captures screenshots with Playwright, and validates structural visual signatures such as progressbar count and geometry. It writes screenshots plus `reports/visual-regression/visual-regression.json`.

When dependencies are not installed, the script exits in explicit skip mode. In CI or release workflows, require real browser execution:

```bash
JPB_REQUIRE_BROWSER=1 pnpm test:visual
```

## Playwright snapshot suite

Dependency-backed Playwright tests are also prepared for Gallery smoke and screenshot baselines:

```bash
pnpm test:browser
pnpm test:visual:playwright
```

The Playwright screenshot API uses `toHaveScreenshot`, which produces snapshot files that should be committed once the Gallery is stable.

## Release expectation

For GitHub release, the workflow installs Playwright Chromium and runs browser smoke / visual regression in strict mode. Local zero-install runs may skip browser checks, but the skip is recorded in logs and release notes.
