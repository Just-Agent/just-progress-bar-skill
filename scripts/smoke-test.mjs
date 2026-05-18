#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const requiredFiles = [
  'README.md',
  'README.zh-CN.md',
  'ROADMAP.md',
  'docs/roadmap.md',
  'CHANGELOG.md',
  'RELEASE_NOTES.md',
  'VERSION',
  'packages/core/src/catalog.json',
  'packages/core/src/registry.ts',
  'packages/react/src/JustProgressBar.tsx',
  'packages/react/src/patterns.tsx',
  'packages/skill/SKILL.md',
  'packages/mcp-server/src/server.ts',
  'packages/mcp-server/src/transport.ts',
  'packages/mcp-server/src/sdk-server.ts',
  'packages/mcp-server/src/cli.ts',
  'packages/mcp-server/src/official-sdk.ts',
  'packages/cli/src/index.mjs',
  'recipes/recipe.schema.json',
  'scripts/recipe-runner.mjs',
  'scripts/validate-roadmap.mjs',
  'scripts/generate-all-html-css.mjs',
  'scripts/run-recipes.mjs',
  'scripts/validate-catalog.mjs',
  'scripts/html-css-snippet-smoke.mjs',
  'scripts/browser-smoke.mjs',
  'scripts/visual-regression.mjs',
  'scripts/runtime-verify.mjs',
  'scripts/release-readiness.mjs',
  'tests/pattern-wrappers.test.mjs',
  'tests/indeterminate-generation.test.mjs',
  'tests/prompt-suggestion.test.mjs',
  'tests/a11y-audit.test.mjs',
  'examples/html-css/generated/index.html',
  'examples/generated-recipes/upload-progress/ProgressBar.tsx',
  'logs/iteration-log.md',
  'logs/roadmap-progress.md',
  'logs/task-completion.md',
  '.github/workflows/ci.yml',
  '.github/workflows/pages.yml',
  '.github/workflows/release.yml',
  'playwright.config.ts',
  'docs/release-checklist.md',
  'docs/runtime-verification.md',
  'docs/visual-regression.md',
  'docs/readme-assets/showcase.html',
  'docs/readme-assets/desktop-showcase.png',
  'docs/readme-assets/thumbnail/og.png'
];

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function run(args, options = {}) {
  const result = spawnSync(process.execPath, args, { cwd: root, encoding: 'utf8', ...options });
  assert(result.status === 0, `${args.join(' ')} failed:\nSTDOUT:\n${result.stdout}\nSTDERR:\n${result.stderr}`);
  return result;
}

for (const file of requiredFiles) {
  assert(fs.existsSync(path.join(root, file)), `Missing required file: ${file}`);
}

const version = fs.readFileSync(path.join(root, 'VERSION'), 'utf8').trim();
assert(version === '0.5.0', `Expected VERSION 0.5.0, got ${version}`);

const rootPackage = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
assert(rootPackage.version === version, `package.json version should match VERSION ${version}`);
assert(rootPackage.scripts['validate:roadmap'], 'Root package should expose validate:roadmap script.');
assert(rootPackage.scripts['validate:catalog'], 'Root package should expose validate:catalog script.');

const catalog = JSON.parse(fs.readFileSync(path.join(root, 'packages/core/src/catalog.json'), 'utf8'));
assert(catalog.length >= 24, `Expected at least 24 catalog items, got ${catalog.length}`);

const ids = new Set();
for (const item of catalog) {
  assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id), `Catalog id is not kebab-case: ${item.id}`);
  assert(!ids.has(item.id), `Duplicate catalog id: ${item.id}`);
  ids.add(item.id);
  assert(item.source?.react, `Missing React source for ${item.id}`);
  assert(item.source?.htmlCss, `Missing HTML/CSS source for ${item.id}`);
  assert(Array.isArray(item.accessibility) && item.accessibility.length >= 3, `Missing accessibility notes for ${item.id}`);
  assert(item.reducedMotion, `Missing reducedMotion note for ${item.id}`);
}

const skill = fs.readFileSync(path.join(root, 'packages/skill/SKILL.md'), 'utf8');
assert(/^---\n[\s\S]*name: just-progress-bar-skill/m.test(skill), 'SKILL.md missing YAML frontmatter name');
assert(skill.includes('prefers-reduced-motion'), 'SKILL.md should mention reduced motion');
assert(skill.includes('recipe'), 'SKILL.md should describe recipe-aware generation');

const roadmap = fs.readFileSync(path.join(root, 'ROADMAP.md'), 'utf8');
assert(roadmap.includes('Roadmap Policy'), 'ROADMAP.md missing Roadmap Policy.');
assert(/^- \[x\].*v0\.5\.0/m.test(roadmap), 'ROADMAP.md should include v0.5.0 completed checkboxes.');
assert(roadmap.includes('- [ ]'), 'ROADMAP.md should preserve future unchecked tasks.');

const cli = run(['packages/cli/src/index.mjs', 'list', '--limit', '1']);
assert(cli.stdout.includes('gradient-loading'), 'CLI list did not print gradient-loading');

const gen = run(['packages/cli/src/index.mjs', 'generate', '--id', 'neon-ring', '--target', 'react']);
assert(gen.stdout.includes('CircularProgress'), 'CLI generate did not emit CircularProgress source');

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'jpb-smoke-'));
const recipe = run(['packages/cli/src/index.mjs', 'recipe', './recipes/upload-progress.json', '--out', tempDir]);
assert(recipe.stdout.includes('Wrote'), 'CLI recipe did not write output.');
assert(fs.existsSync(path.join(tempDir, 'ProgressBar.tsx')), 'CLI recipe did not materialize ProgressBar.tsx.');

const doctor = run(['packages/cli/src/index.mjs', 'doctor']);
assert(doctor.stdout.includes('root roadmap'), 'CLI doctor did not check roadmap.');

const roadmapCmd = run(['packages/cli/src/index.mjs', 'roadmap']);
assert(roadmapCmd.stdout.includes('Roadmap:'), 'CLI roadmap did not print a summary.');

const mcp = run(['packages/cli/src/index.mjs', 'mcp', '--describe']);
assert(mcp.stdout.includes('json-lines-stdio'), 'MCP manifest missing stdio transport.');
assert(mcp.stdout.includes('official-sdk-stdio'), 'MCP manifest missing official SDK stdio transport.');
assert(mcp.stdout.includes('generate_progress_bar_from_recipe'), 'MCP manifest missing recipe generation tool.');

const mcpStdio = run(['packages/cli/src/index.mjs', 'mcp', '--stdio'], { input: '{\"tool\":\"list_progress_bars\",\"input\":{\"category\":\"circular\"}}\n' });
assert(mcpStdio.stdout.includes('circular-basic'), 'MCP stdio adapter did not return circular catalog data.');

run(['scripts/validate-roadmap.mjs']);
run(['scripts/validate-catalog.mjs']);
run(['scripts/html-css-snippet-smoke.mjs']);

console.log('✓ smoke test passed');
