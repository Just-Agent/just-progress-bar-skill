#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'jpb-runtime-'));

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function run(args, options = {}) {
  const result = spawnSync(process.execPath, args, { cwd: root, encoding: 'utf8', ...options });
  assert(result.status === 0, `${args.join(' ')} failed\nSTDOUT:\n${result.stdout}\nSTDERR:\n${result.stderr}`);
  return result;
}

const generated = path.join(tmp, 'AgentUploadProgress.tsx');
run(['packages/cli/src/index.mjs', 'generate', '--prompt', '做一个上传文件时使用的霓虹环形进度条', '--target', 'react', '--out', generated]);
assert(fs.existsSync(generated), 'Agent prompt generation did not create a React file.');
run(['packages/cli/src/index.mjs', 'audit', generated]);

const skillOut = path.join(tmp, 'just-progress-bar-skill');
run(['packages/cli/src/index.mjs', 'skill', 'export', '--out', skillOut]);
assert(fs.existsSync(path.join(skillOut, 'SKILL.md')), 'Skill export missing SKILL.md.');
assert(fs.existsSync(path.join(skillOut, 'resources/catalog.md')), 'Skill export missing catalog resource.');

const mcpRequest = JSON.stringify({ id: 'runtime-1', tool: 'generate_progress_bar', input: { prompt: 'download button progress', target: 'html-css', label: 'Runtime download' } }) + '\n';
const mcp = run(['packages/cli/src/index.mjs', 'mcp', '--stdio'], { input: mcpRequest });
assert(mcp.stdout.includes('Runtime download'), 'MCP JSON-lines runtime did not generate the expected label.');
assert(mcp.stdout.includes('ok'), 'MCP JSON-lines runtime did not return an ok response.');

const officialSdkFile = path.join(root, 'packages/mcp-server/src/sdk-server.ts');
assert(fs.existsSync(officialSdkFile), 'Official MCP SDK transport source is missing.');
const officialSdkSource = fs.readFileSync(officialSdkFile, 'utf8');
assert(officialSdkSource.includes('@modelcontextprotocol/sdk/server/mcp.js'), 'Official SDK adapter should import McpServer from @modelcontextprotocol/sdk.');
assert(officialSdkSource.includes('StdioServerTransport'), 'Official SDK adapter should wire StdioServerTransport.');

console.log('✓ Agent prompt generation, Skill export, MCP JSON-lines runtime, and official SDK source verification passed');
console.log(`✓ Runtime temp output: ${tmp}`);
