#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const version = fs.readFileSync(path.join(root, 'VERSION'), 'utf8').trim();
const requiredFiles = [
  'README.md',
  'README.zh-CN.md',
  'ROADMAP.md',
  'CHANGELOG.md',
  'RELEASE_NOTES.md',
  'docs/release-checklist.md',
  'docs/runtime-verification.md',
  'docs/visual-regression.md',
  'docs/mcp-integration.md',
  'logs/iteration-log.md',
  'logs/roadmap-progress.md',
  'logs/task-completion.md',
  '.github/workflows/ci.yml',
  '.github/workflows/pages.yml',
  '.github/workflows/release.yml',
  'packages/mcp-server/src/sdk-server.ts',
  'scripts/browser-smoke.mjs',
  'scripts/visual-regression.mjs',
  'scripts/runtime-verify.mjs'
];

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

for (const file of requiredFiles) assert(fs.existsSync(path.join(root, file)), `Missing release-readiness file: ${file}`);
assert(version === '0.5.0', `Expected VERSION 0.5.0, got ${version}`);

const rootPackage = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
assert(rootPackage.version === version, 'Root package.json version must match VERSION.');
for (const script of ['test:browser:static', 'test:visual', 'test:runtime', 'release:check', 'pages:build']) {
  assert(rootPackage.scripts?.[script], `Missing root package script: ${script}`);
}

const workspacePackages = [
  'packages/core/package.json',
  'packages/react/package.json',
  'packages/cli/package.json',
  'packages/skill/package.json',
  'packages/mcp-server/package.json',
  'apps/gallery/package.json'
];
for (const file of workspacePackages) {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
  assert(pkg.version === version, `${file} version should be ${version}.`);
  if (!pkg.private) {
    assert(pkg.repository, `${file} should include repository metadata before publish.`);
    assert(pkg.publishConfig?.access === 'public' || pkg.name === '@just-progress-bar/skill', `${file} should include publishConfig access public.`);
  }
}

const changelog = fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8');
const releaseNotes = fs.readFileSync(path.join(root, 'RELEASE_NOTES.md'), 'utf8');
const roadmap = fs.readFileSync(path.join(root, 'ROADMAP.md'), 'utf8');
assert(changelog.includes('## v0.5.0'), 'CHANGELOG must include v0.5.0.');
assert(releaseNotes.includes('## v0.5.0'), 'RELEASE_NOTES must include v0.5.0.');
assert(roadmap.includes('T08-023 v0.5.0'), 'ROADMAP should mark official MCP SDK transport in v0.5.0.');
assert(roadmap.includes('T11-016 v0.5.0'), 'ROADMAP should mark release workflow in v0.5.0.');
assert(roadmap.includes('- [ ]'), 'ROADMAP should keep remaining future tasks unchecked.');

console.log('✓ release readiness check passed for v0.5.0');
