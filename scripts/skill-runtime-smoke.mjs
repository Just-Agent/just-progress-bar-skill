#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const skillDir = path.join(repoRoot, 'packages/skill');
const required = [
  'SKILL.md',
  'resources/catalog.md',
  'resources/catalog.json',
  'resources/prompt-recipes.md',
  'resources/accessibility-checklist.md',
  'resources/component-selection-guide.md',
  'resources/mcp-tooling.md',
  'scripts/generate-progressbar.mjs',
  'scripts/audit-progressbar.mjs'
];

const missing = required.filter((file) => !fs.existsSync(path.join(skillDir, file)));
if (missing.length) {
  console.error(`Skill runtime smoke failed. Missing files: ${missing.join(', ')}`);
  process.exit(1);
}

const skill = fs.readFileSync(path.join(skillDir, 'SKILL.md'), 'utf8').toLowerCase();
const semanticRequirements = [
  ['frontmatter', ['---', 'name:', 'description:']],
  ['when to use', ['when to use']],
  ['selection guidance', ['pattern selection', 'selects a suitable']],
  ['generation guidance', ['how to generate', 'generate react']],
  ['audit guidance', ['how to audit', 'audit accessibility']],
  ['output format', ['output format']]
];

for (const [name, alternatives] of semanticRequirements) {
  if (!alternatives.some((token) => skill.includes(token))) {
    console.error(`Skill runtime smoke failed. SKILL.md missing ${name}: expected one of ${alternatives.join(', ')}`);
    process.exit(1);
  }
}

const generate = spawnSync(process.execPath, [path.join(skillDir, 'scripts/generate-progressbar.mjs'), 'neon-ring', 'react'], { cwd: repoRoot, encoding: 'utf8' });
if (generate.status !== 0 || !generate.stdout.includes('Neon')) {
  console.error('Skill generate script failed.');
  console.error(generate.stderr || generate.stdout);
  process.exit(1);
}

const tmpDir = path.join(repoRoot, 'tmp');
fs.mkdirSync(tmpDir, { recursive: true });
const generatedFile = path.join(tmpDir, 'skill-runtime-neon-ring.tsx');
fs.writeFileSync(generatedFile, generate.stdout);

const audit = spawnSync(process.execPath, [path.join(skillDir, 'scripts/audit-progressbar.mjs'), generatedFile], { cwd: repoRoot, encoding: 'utf8' });
if (audit.status !== 0 || !audit.stdout.includes('reduced-motion')) {
  console.error('Skill audit script failed.');
  console.error(audit.stderr || audit.stdout);
  process.exit(1);
}

console.log('✓ Skill runtime smoke passed.');
