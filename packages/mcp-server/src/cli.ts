#!/usr/bin/env node
import {
  describeOfficialMcpSdkRuntime,
  runOfficialStdioServer,
  runOfficialStreamableHttpServer
} from './sdk-server';

const args = process.argv.slice(2);

function flag(name: string, fallback?: string) {
  const index = args.indexOf(name);
  if (index === -1) return fallback;
  const value = args[index + 1];
  if (!value || value.startsWith('--')) return 'true';
  return value;
}

async function main() {
  if (args.includes('--stdio')) {
    await runOfficialStdioServer();
    return;
  }

  if (args.includes('--http') || args.includes('--streamable-http')) {
    await runOfficialStreamableHttpServer({
      host: flag('--host', process.env.JPB_MCP_HOST ?? '127.0.0.1'),
      port: Number(flag('--port', process.env.JPB_MCP_PORT ?? '3333')),
      path: flag('--path', process.env.JPB_MCP_PATH ?? '/mcp')
    });
    return;
  }

  console.log(JSON.stringify(describeOfficialMcpSdkRuntime(), null, 2));
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
