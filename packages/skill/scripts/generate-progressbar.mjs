#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRootCatalog = path.resolve(__dirname, '../../../packages/core/src/catalog.json');
const exportedSkillCatalog = path.resolve(__dirname, '../resources/catalog.json');
const catalogPath = fs.existsSync(repoRootCatalog) ? repoRootCatalog : exportedSkillCatalog;

if (!fs.existsSync(catalogPath)) {
  console.error('Catalog not found. Expected packages/core/src/catalog.json or resources/catalog.json.');
  process.exit(1);
}

const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
const idOrRecipe = process.argv[2] ?? 'gradient-loading';
const targetArg = process.argv[3] ?? 'react';

function readRecipe(file) {
  const resolved = path.resolve(process.cwd(), file);
  if (!fs.existsSync(resolved)) throw new Error(`Recipe not found: ${file}`);
  return JSON.parse(fs.readFileSync(resolved, 'utf8'));
}

function resolveItem(id) {
  return catalog.find((entry) => entry.id === id);
}

function sourceFor(item, target, recipe = {}) {
  const key = target === 'html-css' ? 'htmlCss' : 'react';
  let source = item.source[key];
  const value = recipe.value ?? item.defaultValue;
  const label = recipe.label ?? recipe.accessibility?.label ?? item.name;
  return source
    .replaceAll(item.name, label)
    .replaceAll(`value={${item.defaultValue}}`, `value={${value}}`)
    .replaceAll(`aria-valuenow="${item.defaultValue}"`, `aria-valuenow="${value}"`)
    .replaceAll(`--value:${item.defaultValue}`, `--value:${value}`);
}

try {
  let item;
  let target = targetArg;
  let recipe = {};

  if (idOrRecipe.endsWith('.json')) {
    recipe = readRecipe(idOrRecipe);
    target = recipe.target ?? recipe.framework ?? targetArg;
    item = resolveItem(recipe.progressBar ?? recipe.progressBarId ?? recipe.id);
  } else {
    item = resolveItem(idOrRecipe);
  }

  if (!item) throw new Error(`Unknown progress bar id: ${idOrRecipe}`);
  console.log(sourceFor(item, target, recipe));
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
