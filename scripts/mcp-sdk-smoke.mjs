#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const sdkPackage = path.join(root, 'node_modules/@modelcontextprotocol/sdk/package.json');

if (!fs.existsSync(sdkPackage)) {
  console.log('SKIP MCP SDK smoke: @modelcontextprotocol/sdk is not installed. Run pnpm install for dependency-backed verification.');
  process.exit(0);
}

const result = spawnSync('pnpm', ['--filter', '@just-progress-bar/mcp-server', 'sdk:describe'], {
  cwd: root,
  encoding: 'utf8',
  shell: process.platform === 'win32'
});

if (result.status !== 0) {
  console.error(result.stdout);
  console.error(result.stderr);
  process.exit(result.status ?? 1);
}

if (!result.stdout.includes('generate_progress_bar') || !result.stdout.includes('streamable-http')) {
  console.error('Official MCP SDK smoke output is missing expected tool/transport metadata.');
  console.error(result.stdout);
  process.exit(1);
}

console.log('✓ MCP SDK describe smoke passed.');
