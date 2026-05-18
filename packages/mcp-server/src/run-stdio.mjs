#!/usr/bin/env node
import { describeOfficialSdkServer, runOfficialStdioTransport } from './sdk-server.mjs';

const staticDescribeFallback = (error) => ({
  name: 'just-progress-bar-skill',
  version: '0.5.0',
  sdk: 'not-installed',
  transport: 'official-sdk-stdio',
  transports: ['official-sdk-stdio', 'official-sdk-streamable-http'],
  command: 'just-progress-bar-mcp',
  dependencyStatus: 'Install dependencies with pnpm install to run the official MCP SDK transport.',
  error: error instanceof Error ? error.message : String(error),
  tools: [
    'list_progress_bars',
    'get_progress_bar',
    'get_progress_bar_source',
    'generate_progress_bar',
    'validate_progress_bar_recipe',
    'generate_progress_bar_from_recipe',
    'audit_progress_bar_accessibility',
    'create_gallery_demo',
    'get_design_tokens',
    'suggest_progress_bar_by_prompt'
  ],
  resources: ['progressbar://catalog', 'progressbar://tokens/default', 'progressbar://a11y/checklist'],
  prompts: ['generate-react-progress-bar', 'generate-html-css-progress-bar', 'audit-progressbar', 'choose-progressbar-pattern']
});

try {
  if (process.argv.includes('--describe')) {
    let manifest;
    try {
      manifest = await describeOfficialSdkServer();
    } catch (error) {
      manifest = staticDescribeFallback(error);
    }
    console.log(JSON.stringify({
      ...manifest,
      transport: 'official-sdk-stdio',
      transports: ['official-sdk-stdio', 'official-sdk-streamable-http'],
      command: 'just-progress-bar-mcp'
    }, null, 2));
  } else {
    await runOfficialStdioTransport();
  }
} catch (error) {
  console.error('Failed to start official MCP stdio transport.');
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
