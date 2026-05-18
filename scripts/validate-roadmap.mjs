#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const required = [
  'ROADMAP.md',
  'docs/roadmap.md',
  'logs/roadmap-progress.md',
  'logs/task-completion.md',
  'CHANGELOG.md',
  'RELEASE_NOTES.md',
  'logs/version-history.md'
];

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

for (const file of required) {
  assert(fs.existsSync(path.join(root, file)), `Missing roadmap/log file: ${file}`);
}

const roadmap = fs.readFileSync(path.join(root, 'ROADMAP.md'), 'utf8');
assert(roadmap.includes('Roadmap Policy'), 'ROADMAP.md must include Roadmap Policy.');
assert(/^- \[[ x]\]/m.test(roadmap), 'ROADMAP.md must use Markdown checkboxes.');
assert(/T[0-9]{2}-[0-9]{3}/.test(roadmap), 'ROADMAP.md should include task ids such as T06-001.');
assert(roadmap.includes('v0.5.0'), 'ROADMAP.md should record v0.5.0 completion ticks.');

const progress = fs.readFileSync(path.join(root, 'logs/roadmap-progress.md'), 'utf8');
assert(progress.includes('v0.5.0'), 'logs/roadmap-progress.md must mention v0.5.0.');

const completion = fs.readFileSync(path.join(root, 'logs/task-completion.md'), 'utf8');
assert(completion.includes('[x]'), 'logs/task-completion.md must include completed checkbox entries.');

console.log('✓ roadmap validation passed');
