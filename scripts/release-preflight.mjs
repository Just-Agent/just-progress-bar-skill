#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const version = fs.readFileSync(path.join(repoRoot, 'VERSION'), 'utf8').trim();
const required = [
  'README.md', 'README.zh-CN.md', 'ROADMAP.md', 'CHANGELOG.md', 'RELEASE_NOTES.md',
  'LICENSE', 'CONTRIBUTING.md', 'CODE_OF_CONDUCT.md', 'SECURITY.md',
  'docs/release-checklist.md', 'docs/runtime-verification.md', 'docs/visual-regression.md',
  'packages/mcp-server/src/run-stdio.mjs', 'playwright.config.ts',
  '.github/workflows/ci.yml', '.github/workflows/pages.yml', '.github/workflows/release.yml'
];
const missing = required.filter((file) => !fs.existsSync(path.join(repoRoot, file)));
if (missing.length) {
  console.error(`Release preflight missing files: ${missing.join(', ')}`);
  process.exit(1);
}

for (const file of ['package.json', 'packages/core/package.json', 'packages/react/package.json', 'packages/cli/package.json', 'packages/skill/package.json', 'packages/mcp-server/package.json', 'apps/gallery/package.json']) {
  const pkg = JSON.parse(fs.readFileSync(path.join(repoRoot, file), 'utf8'));
  if (pkg.version !== version) {
    console.error(`Version mismatch in ${file}: ${pkg.version} != ${version}`);
    process.exit(1);
  }
}

const checks = [
  ['validate roadmap', ['scripts/validate-roadmap.mjs']],
  ['validate catalog', ['scripts/validate-catalog.mjs']],
  ['skill runtime smoke', ['scripts/skill-runtime-smoke.mjs']],
  ['agent runtime smoke', ['scripts/agent-runtime-smoke.mjs']]
];

for (const [name, args] of checks) {
  const result = spawnSync(process.execPath, args, { cwd: repoRoot, encoding: 'utf8' });
  if (result.status !== 0) {
    console.error(`Release preflight failed: ${name}`);
    console.error(result.stderr || result.stdout);
    process.exit(1);
  }
}

console.log(`✓ Release preflight passed for v${version}.`);
console.log('Next dependency-backed checks: pnpm install && pnpm build && pnpm typecheck && pnpm test:browser && pnpm test:visual && pnpm smoke:mcp:runtime');
