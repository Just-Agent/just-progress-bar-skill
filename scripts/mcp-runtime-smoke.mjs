#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const serverPath = path.join(repoRoot, 'packages/mcp-server/src/run-stdio.mjs');
const requireMcp = process.env.JPB_REQUIRE_MCP === '1';

function skip(message) {
  if (requireMcp) {
    console.error(`MCP runtime smoke failed with JPB_REQUIRE_MCP=1: ${message}`);
    process.exit(1);
  }
  console.log(`SKIP MCP runtime smoke: ${message}`);
  process.exit(0);
}

const child = spawn(process.execPath, [serverPath], {
  cwd: repoRoot,
  stdio: ['pipe', 'pipe', 'pipe'],
  env: { ...process.env, JPB_MCP_SMOKE: '1' }
});

let stdout = '';
let stderr = '';
let sawToolsList = false;
let sawCallResult = false;
let importFailure = false;

child.stdout.setEncoding('utf8');
child.stderr.setEncoding('utf8');
child.stdout.on('data', (chunk) => {
  stdout += chunk;
  for (const line of chunk.split(/\r?\n/)) {
    if (!line.trim()) continue;
    try {
      const msg = JSON.parse(line);
      if (msg.id === 2 && msg.result?.tools) sawToolsList = true;
      if (msg.id === 3 && msg.result?.content?.[0]?.text?.includes('circular-basic')) sawCallResult = true;
    } catch {
      // MCP writes JSON-RPC lines; partial chunks are handled by final stdout dump.
    }
  }
});
child.stderr.on('data', (chunk) => {
  stderr += chunk;
  if (/Cannot find package|ERR_MODULE_NOT_FOUND|Cannot find module/.test(stderr)) importFailure = true;
});

const requests = [
  { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'just-progress-bar-smoke', version: '0.5.0' } } },
  { jsonrpc: '2.0', method: 'notifications/initialized', params: {} },
  { jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} },
  { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'list_progress_bars', arguments: { category: 'circular' } } }
];

setTimeout(() => {
  if (child.exitCode !== null) return;
  for (const request of requests) child.stdin.write(`${JSON.stringify(request)}\n`);
}, 200);

const timeout = setTimeout(() => {
  child.kill('SIGTERM');
  if (importFailure) skip('official @modelcontextprotocol/sdk dependency is not installed in this environment. Run pnpm install, then pnpm smoke:mcp:runtime.');
  console.error('MCP runtime smoke timed out.');
  console.error(stderr);
  console.error(stdout);
  process.exit(1);
}, 6000);

const interval = setInterval(() => {
  if (sawToolsList && sawCallResult) {
    clearTimeout(timeout);
    clearInterval(interval);
    child.kill('SIGTERM');
    console.log('✓ MCP official SDK stdio runtime smoke passed.');
    process.exit(0);
  }
  if (child.exitCode !== null && importFailure) {
    clearTimeout(timeout);
    clearInterval(interval);
    skip('official @modelcontextprotocol/sdk dependency is not installed in this environment. Run pnpm install, then pnpm smoke:mcp:runtime.');
  }
}, 250);

child.on('exit', (code) => {
  if (sawToolsList && sawCallResult) return;
  if (importFailure) skip('official @modelcontextprotocol/sdk dependency is not installed in this environment. Run pnpm install, then pnpm smoke:mcp:runtime.');
  clearTimeout(timeout);
  clearInterval(interval);
  console.error(`MCP runtime smoke exited before success: ${code}`);
  console.error(stderr);
  console.error(stdout);
  process.exit(1);
});
