#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function run(args) {
  const result = spawnSync(process.execPath, args, { cwd: root, encoding: 'utf8' });
  assert(result.status === 0, `${args.join(' ')} failed\n${result.stdout}\n${result.stderr}`);
  return result;
}

const generated = run(['packages/cli/src/index.mjs', 'generate', '--id', 'gradient-loading', '--target', 'react', '--indeterminate']).stdout;
assert(generated.includes('indeterminate'), 'Indeterminate React generation should include indeterminate prop.');
assert(!generated.includes('value={72}'), 'Indeterminate React generation should remove determinate value prop.');

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'jpb-indeterminate-'));
run(['packages/cli/src/index.mjs', 'recipe', './recipes/indeterminate-loading.json', '--out', tempDir]);
const recipeOutput = fs.readFileSync(path.join(tempDir, 'ProgressBar.tsx'), 'utf8');
assert(recipeOutput.includes('indeterminate'), 'Indeterminate recipe should generate indeterminate React source.');
assert(!recipeOutput.includes('value={72}'), 'Indeterminate recipe should not preserve default determinate value.');

console.log('✓ indeterminate generation test passed');
