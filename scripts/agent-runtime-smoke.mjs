#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const cli = path.join(repoRoot, 'packages/cli/src/index.mjs');

function run(args, input) {
  const result = spawnSync(process.execPath, [cli, ...args], { cwd: repoRoot, encoding: 'utf8', input });
  if (result.status !== 0) {
    console.error(`Agent runtime smoke failed: node ${path.relative(repoRoot, cli)} ${args.join(' ')}`);
    console.error(result.stderr || result.stdout);
    process.exit(1);
  }
  return result.stdout;
}

const list = run(['list', '--category', 'circular', '--limit', '2']);
if (!list.includes('circular-basic')) throw new Error('Expected circular-basic in circular list output.');

const generated = run(['generate', '--prompt', '做一个上传文件时使用的霓虹环形进度条', '--target', 'react', '--label', 'Agent upload']);
if (!generated.includes('Agent upload') || !generated.includes('Progress')) throw new Error('Prompt generation did not return expected React source.');

const tmpDir = path.join(repoRoot, 'tmp');
fs.mkdirSync(tmpDir, { recursive: true });
const generatedFile = path.join(tmpDir, 'agent-runtime-smoke.tsx');
fs.writeFileSync(generatedFile, generated);
const audit = run(['audit', generatedFile]);
if (!audit.includes('semantics') || !audit.includes('reduced-motion')) throw new Error('Audit output missing required checks.');

console.log('✓ Agent runtime smoke passed.');
