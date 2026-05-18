import { describeMcpServer, mcpTools } from './server';

export type JsonLineMcpRequest = {
  id?: string | number | null;
  tool?: keyof typeof mcpTools;
  input?: unknown;
};

export type JsonLineMcpResponse = {
  id?: string | number | null;
  ok: boolean;
  result?: unknown;
  error?: string;
};

export function handleJsonLineMcpRequest(line: string): JsonLineMcpResponse {
  try {
    const request = JSON.parse(line) as JsonLineMcpRequest;
    if (!request.tool) {
      return { id: request.id ?? null, ok: true, result: describeMcpServer() };
    }

    const tool = mcpTools[request.tool];
    if (!tool) throw new Error(`Unknown MCP tool: ${String(request.tool)}`);
    return { id: request.id ?? null, ok: true, result: tool(request.input as never) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : String(error) };
  }
}

export function getJsonLineStdioUsage() {
  return {
    command: 'just-progress-bar mcp --stdio',
    request: { tool: 'list_progress_bars', input: { category: 'circular' } },
    note: 'The CLI adapter accepts one JSON object per line and returns one JSON object per line. It is intended as a dependency-light smoke adapter before wiring the selected MCP SDK transport.'
  };
}
