#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'jpb-a11y-'));
const good = path.join(tmp, 'Good.tsx');
const bad = path.join(tmp, 'Bad.html');

fs.writeFileSync(good, `import { JustProgressBar } from '@just-progress-bar/react';
import '@just-progress-bar/core/styles.css';
export function Good() { return <JustProgressBar value={70} label="Upload" showValue />; }
`);

fs.writeFileSync(bad, `<div style="width: 70%; background: red"></div>`);

const pass = spawnSync(process.execPath, ['packages/cli/src/index.mjs', 'audit', good], { encoding: 'utf8' });
if (pass.status !== 0) {
  console.error(pass.stdout);
  console.error(pass.stderr);
  process.exit(1);
}

const fail = spawnSync(process.execPath, ['packages/cli/src/index.mjs', 'audit', bad], { encoding: 'utf8' });
if (fail.status === 0) {
  console.error('Expected bad example to fail accessibility audit.');
  console.error(fail.stdout);
  process.exit(1);
}

console.log('✓ a11y audit tests passed');
