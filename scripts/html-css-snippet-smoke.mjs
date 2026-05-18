#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'packages/core/src/catalog.json'), 'utf8'));
const base = path.join(root, 'examples/html-css/generated');

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

assert(fs.existsSync(path.join(base, 'index.html')), 'Missing generated snippet index. Run node scripts/generate-all-html-css.mjs.');

for (const item of catalog) {
  const file = path.join(base, item.id, 'index.html');
  assert(fs.existsSync(file), `Missing generated HTML/CSS snippet for ${item.id}`);
  const html = fs.readFileSync(file, 'utf8');
  assert(html.includes('<!doctype html>'), `Snippet should be standalone HTML for ${item.id}`);
  assert(/role="progressbar"|<progress\b|role="list"|<ol\b|<ul\b/i.test(html), `Snippet should expose progress/list semantics for ${item.id}`);
  assert(/aria-label|aria-labelledby|<label\b/i.test(html), `Snippet should include accessible label for ${item.id}`);
  assert(html.includes('prefers-reduced-motion'), `Snippet should include reduced-motion fallback for ${item.id}`);
}

console.log(`✓ generated HTML/CSS snippet smoke passed for ${catalog.length} files`);
