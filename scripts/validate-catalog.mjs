#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'packages/core/src/catalog.json'), 'utf8'));
const requiredIds = [
  'gradient-loading',
  'icon-progress',
  'dot-line-minimal',
  'line-number-progress',
  'download-button',
  'status-feedback',
  'vertical-progress',
  'circular-basic',
  'circular-dashboard',
  'neon-ring',
  'emoji-schedule',
  'apple-watch-rings',
  'happy-heart',
  'cute-game-loading',
  'music-player',
  'bubble-slider',
  'three-d-capsule',
  'step-progress',
  'lightsaber',
  'order-steps',
  'color-ball',
  'player-progress',
  'helix-bar',
  'thai-pattern-progress'
];

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

assert(catalog.length >= 24, `Expected at least 24 catalog items, got ${catalog.length}`);
const ids = new Set(catalog.map((item) => item.id));
for (const id of requiredIds) assert(ids.has(id), `Missing required catalog id: ${id}`);

for (const item of catalog) {
  assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id), `Catalog id is not kebab-case: ${item.id}`);
  assert(item.name && item.category && item.variant && item.description, `Missing display metadata for ${item.id}`);
  assert(Array.isArray(item.tags) && item.tags.length >= 2, `Expected tags for ${item.id}`);
  assert(item.props && Object.keys(item.props).length >= 3, `Expected props metadata for ${item.id}`);
  assert(item.tokens && Object.keys(item.tokens).length >= 3, `Expected design tokens for ${item.id}`);
  assert(Array.isArray(item.accessibility) && item.accessibility.length >= 3, `Expected accessibility notes for ${item.id}`);
  assert(item.reducedMotion?.includes('prefers-reduced-motion'), `Expected reduced-motion note for ${item.id}`);
  assert(item.source?.react?.includes('label='), `React source should include label for ${item.id}`);
  assert(item.source?.htmlCss?.includes('prefers-reduced-motion'), `HTML/CSS source should include reduced-motion fallback for ${item.id}`);
  assert(item.preview?.component, `Preview metadata missing for ${item.id}`);
  assert(item.originality?.includes('Original'), `Originality note missing for ${item.id}`);
}

console.log(`✓ catalog validation passed for ${catalog.length} patterns`);
