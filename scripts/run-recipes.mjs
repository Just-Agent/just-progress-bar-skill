#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const recipeDir = path.join(root, 'recipes');
const outRoot = path.resolve(root, process.argv[2] ?? 'examples/generated-recipes');
const recipes = fs.readdirSync(recipeDir).filter((file) => file.endsWith('.json') && file !== 'recipe.schema.json').sort();
fs.rmSync(outRoot, { recursive: true, force: true });
fs.mkdirSync(outRoot, { recursive: true });

for (const file of recipes) {
  const id = path.basename(file, '.json');
  const out = path.join(outRoot, id);
  const result = spawnSync(process.execPath, ['packages/cli/src/index.mjs', 'recipe', `./recipes/${file}`, '--out', out], { cwd: root, encoding: 'utf8' });
  if (result.status !== 0) {
    console.error(result.stdout);
    console.error(result.stderr);
    process.exit(result.status ?? 1);
  }
  process.stdout.write(result.stdout);
}

console.log(`✓ Ran ${recipes.length} recipes into ${path.relative(root, outRoot)}`);
