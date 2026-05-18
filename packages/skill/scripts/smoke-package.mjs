#!/usr/bin/env node
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

assert(fs.existsSync('SKILL.md'), 'SKILL.md must exist.');

const result = spawnSync(process.execPath, ['scripts/generate-progressbar.mjs', 'neon-ring', 'react'], {
  encoding: 'utf8'
});

assert(result.status === 0, result.stderr || 'generate-progressbar.mjs failed.');
assert(result.stdout.includes('CircularProgress'), 'Expected neon-ring generation to include CircularProgress.');

console.log('Skill package smoke passed.');
