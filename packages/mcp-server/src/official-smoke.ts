import { createOfficialMcpServer } from './official-sdk';
import { describeMcpServer } from './server';

const server = createOfficialMcpServer();
const description = describeMcpServer();
if (!description.tools.includes('generate_progress_bar')) {
  throw new Error('MCP description is missing generate_progress_bar.');
}
await server.close?.();
console.log(`✓ official MCP SDK server created for ${description.name} ${description.version}`);
