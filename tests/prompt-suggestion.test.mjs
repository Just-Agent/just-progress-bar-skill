#!/usr/bin/env node
import { spawnSync } from 'node:child_process';

const cases = [
  ['做一个上传文件时使用的霓虹环形进度条', 'CircularProgress'],
  ['checkout order flow steps', 'StepProgress'],
  ['music player progress', 'JustProgressBar']
];

for (const [prompt, expected] of cases) {
  const result = spawnSync(process.execPath, ['packages/cli/src/index.mjs', 'generate', '--prompt', prompt, '--target', 'react'], {
    encoding: 'utf8'
  });
  if (result.status !== 0) {
    console.error(result.stderr);
    process.exit(result.status ?? 1);
  }
  if (!result.stdout.includes(expected)) {
    console.error(`Expected prompt ${prompt} to generate ${expected}.`);
    process.exit(1);
  }
}

console.log('✓ prompt suggestion tests passed');
