#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const recipeFile = process.argv[2];
const outFlagIndex = process.argv.indexOf('--out');
const out = outFlagIndex >= 0 ? process.argv[outFlagIndex + 1] : undefined;

function usage() {
  console.log('Usage: node scripts/recipe-runner.mjs ./recipes/upload-progress.json --out ./tmp/upload');
}

if (!recipeFile || recipeFile === '--help') {
  usage();
  process.exit(recipeFile ? 0 : 1);
}

const resolved = path.resolve(root, recipeFile);
if (!fs.existsSync(resolved)) {
  console.error(`Recipe not found: ${recipeFile}`);
  process.exit(1);
}

const args = ['packages/cli/src/index.mjs', 'recipe', recipeFile];
if (out) args.push('--out', out);
const run = spawnSync(process.execPath, args, { cwd: root, stdio: 'inherit' });
process.exit(run.status ?? 1);
