#!/usr/bin/env tsx
import { runOfficialMcpStdioServer } from './official-sdk';

runOfficialMcpStdioServer().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
