#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'packages/core/src/catalog.json'), 'utf8'));
const source = fs.readFileSync(path.join(root, 'packages/react/src/patterns.tsx'), 'utf8');

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

for (const item of catalog) {
  assert(source.includes(`'${item.id}'`), `patternComponentMap missing ${item.id}`);
}

const exportedFunctions = source.match(/export function [A-Za-z0-9]+/g) ?? [];
assert(exportedFunctions.length >= catalog.length, `Expected at least ${catalog.length} exported pattern wrapper functions, got ${exportedFunctions.length}`);
assert(fs.readFileSync(path.join(root, 'packages/react/src/index.ts'), 'utf8').includes("export * from './patterns';"), 'React index must export pattern wrappers.');

console.log('✓ pattern wrapper test passed');
