#!/usr/bin/env node
import { spawnSync } from 'node:child_process';

const checks = [
  ['skill runtime', ['scripts/skill-runtime-smoke.mjs']],
  ['agent runtime', ['scripts/agent-runtime-smoke.mjs']],
  ['dependency-light runtime', ['scripts/runtime-verify.mjs']],
  ['MCP SDK source/runtime smoke', ['scripts/mcp-sdk-smoke.mjs']]
];

for (const [name, args] of checks) {
  const result = spawnSync(process.execPath, args, { encoding: 'utf8' });
  if (result.status !== 0) {
    console.error(`Runtime verification failed: ${name}`);
    console.error(result.stderr || result.stdout);
    process.exit(result.status ?? 1);
  }
  process.stdout.write(result.stdout);
}
console.log('✓ Runtime verification suite passed.');
