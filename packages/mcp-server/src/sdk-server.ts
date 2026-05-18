import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { McpServer, ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import * as z from 'zod/v4';
import {
  auditProgressBarAccessibility,
  findProgressBar,
  generateProgressBar,
  generateProgressBarFromRecipe,
  getDesignTokens,
  getProgressBarSource,
  listProgressBars,
  progressBarRegistry,
  suggestProgressBarIdByPrompt,
  validateProgressBarRecipe
} from '@just-progress-bar/core';
import type { ProgressBarRecipe, ProgressBarSpec } from '@just-progress-bar/core';

export type OfficialMcpServerOptions = {
  name?: string;
  version?: string;
};

export type StreamableHttpOptions = OfficialMcpServerOptions & {
  host?: string;
  port?: number;
  path?: string;
};

const packageVersion = '0.5.0';
const jsonMime = 'application/json';
const textMime = 'text/plain';

function text(text: string) {
  return { content: [{ type: 'text' as const, text }] };
}

function json(value: unknown) {
  return text(typeof value === 'string' ? value : JSON.stringify(value, null, 2));
}

function resourceJson(uri: URL, value: unknown) {
  return {
    contents: [
      {
        uri: uri.href,
        mimeType: jsonMime,
        text: JSON.stringify(value, null, 2)
      }
    ]
  };
}

function resourceText(uri: URL, value: string) {
  return {
    contents: [
      {
        uri: uri.href,
        mimeType: textMime,
        text: value
      }
    ]
  };
}

function specFromInput(input: Record<string, unknown>): ProgressBarSpec {
  return input as ProgressBarSpec;
}

function recipeFromInput(input: Record<string, unknown>): ProgressBarRecipe {
  return input as ProgressBarRecipe;
}

function registerTools(server: McpServer) {
  server.registerTool(
    'list_progress_bars',
    {
      title: 'List progress bars',
      description: 'List catalog entries, optionally filtered by category, tag, or search query.',
      inputSchema: {
        category: z.string().optional(),
        tag: z.string().optional(),
        q: z.string().optional()
      },
      annotations: { readOnlyHint: true, openWorldHint: false }
    },
    async (input) => json(listProgressBars(input))
  );

  server.registerTool(
    'get_progress_bar',
    {
      title: 'Get progress bar metadata',
      description: 'Return a single progress bar catalog item by ID.',
      inputSchema: { id: z.string() },
      annotations: { readOnlyHint: true, openWorldHint: false }
    },
    async ({ id }) => {
      const item = findProgressBar(id);
      if (!item) throw new Error(`Unknown progress bar id: ${id}`);
      return json(item);
    }
  );

  server.registerTool(
    'get_progress_bar_source',
    {
      title: 'Get progress bar source',
      description: 'Return React or standalone HTML/CSS source for a catalog item.',
      inputSchema: {
        id: z.string(),
        target: z.enum(['react', 'html-css']).default('react')
      },
      annotations: { readOnlyHint: true, openWorldHint: false }
    },
    async ({ id, target }) => json(getProgressBarSource(id, target))
  );

  server.registerTool(
    'generate_progress_bar',
    {
      title: 'Generate progress bar source',
      description: 'Generate React or HTML/CSS source by catalog ID or natural-language prompt.',
      inputSchema: {
        id: z.string().optional(),
        prompt: z.string().optional(),
        target: z.enum(['react', 'html-css']).default('react'),
        label: z.string().optional(),
        value: z.number().optional(),
        max: z.number().optional(),
        indeterminate: z.boolean().optional(),
        status: z.enum(['default', 'success', 'warning', 'error', 'paused']).optional(),
        theme: z.string().optional()
      },
      annotations: { readOnlyHint: true, openWorldHint: false }
    },
    async (input) => json(generateProgressBar(specFromInput(input)))
  );

  server.registerTool(
    'validate_progress_bar_recipe',
    {
      title: 'Validate progress bar recipe',
      description: 'Validate a recipe JSON object before generation.',
      inputSchema: { recipe: z.object({}).passthrough() },
      annotations: { readOnlyHint: true, openWorldHint: false }
    },
    async ({ recipe }) => json(validateProgressBarRecipe(recipeFromInput(recipe)))
  );

  server.registerTool(
    'generate_progress_bar_from_recipe',
    {
      title: 'Generate progress bar from recipe',
      description: 'Generate progress bar source from a recipe JSON object.',
      inputSchema: { recipe: z.object({}).passthrough() },
      annotations: { readOnlyHint: true, openWorldHint: false }
    },
    async ({ recipe }) => json(generateProgressBarFromRecipe(recipeFromInput(recipe)))
  );

  server.registerTool(
    'audit_progress_bar_accessibility',
    {
      title: 'Audit progressbar accessibility',
      description: 'Check source for progress semantics, label, determinate value rules, reduced motion, and color-only status risk.',
      inputSchema: { source: z.string() },
      annotations: { readOnlyHint: true, openWorldHint: false }
    },
    async ({ source }) => json(auditProgressBarAccessibility(source))
  );

  server.registerTool(
    'create_gallery_demo',
    {
      title: 'Create gallery demo payload',
      description: 'Create a compact preview payload with metadata, React source, and HTML/CSS source.',
      inputSchema: {
        id: z.string().optional(),
        prompt: z.string().optional(),
        label: z.string().optional(),
        value: z.number().optional(),
        indeterminate: z.boolean().optional()
      },
      annotations: { readOnlyHint: true, openWorldHint: false }
    },
    async (input) => {
      const spec = specFromInput(input);
      const item = spec.id ? findProgressBar(spec.id) : findProgressBar(suggestProgressBarIdByPrompt(spec.prompt ?? '').id);
      if (!item) throw new Error('Could not resolve a progress bar for the demo.');
      return json({
        id: item.id,
        name: item.name,
        category: item.category,
        preview: item.preview,
        react: generateProgressBar({ ...spec, id: item.id, target: 'react' }),
        htmlCss: generateProgressBar({ ...spec, id: item.id, target: 'html-css' })
      });
    }
  );

  server.registerTool(
    'get_design_tokens',
    {
      title: 'Get design tokens',
      description: 'Return default just-progress-bar CSS design token names.',
      inputSchema: {},
      annotations: { readOnlyHint: true, openWorldHint: false }
    },
    async () => json(getDesignTokens())
  );

  server.registerTool(
    'suggest_progress_bar_by_prompt',
    {
      title: 'Suggest progress bar by prompt',
      description: 'Map a user request to the best catalog ID.',
      inputSchema: { prompt: z.string() },
      annotations: { readOnlyHint: true, openWorldHint: false }
    },
    async ({ prompt }) => json(suggestProgressBarIdByPrompt(prompt))
  );
}

function registerResources(server: McpServer) {
  server.registerResource(
    'progressbar-catalog',
    'progressbar://catalog',
    {
      title: 'Progress Bar Catalog',
      description: 'All creative progress bar patterns in the registry.',
      mimeType: jsonMime
    },
    async (uri) => resourceJson(uri, progressBarRegistry)
  );

  server.registerResource(
    'progressbar-tokens',
    'progressbar://tokens/default',
    {
      title: 'Default Design Tokens',
      description: 'CSS custom properties used by generated progress bars.',
      mimeType: jsonMime
    },
    async (uri) => resourceJson(uri, getDesignTokens())
  );

  server.registerResource(
    'progressbar-a11y-checklist',
    'progressbar://a11y/checklist',
    {
      title: 'Accessibility Checklist',
      description: 'Progressbar accessibility checks used by the CLI, Skill, and MCP tools.',
      mimeType: jsonMime
    },
    async (uri) =>
      resourceJson(uri, [
        'Use role="progressbar" or native <progress>.',
        'Provide an accessible label.',
        'Set aria-valuenow only for determinate progress.',
        'Omit aria-valuenow for indeterminate progress.',
        'Do not rely on color alone for status feedback.',
        'Support prefers-reduced-motion.'
      ])
  );

  server.registerResource(
    'progressbar-component',
    new ResourceTemplate('progressbar://component/{id}', {
      list: async () => ({
        resources: progressBarRegistry.map((item) => ({
          uri: `progressbar://component/${item.id}`,
          name: item.name,
          description: item.description,
          mimeType: jsonMime
        }))
      })
    }),
    {
      title: 'Progress Bar Component',
      description: 'Read a single catalog item by ID.',
      mimeType: jsonMime
    },
    async (uri, variables) => {
      const id = Array.isArray(variables.id) ? variables.id[0] : String(variables.id);
      const item = findProgressBar(id);
      if (!item) throw new Error(`Unknown progress bar id: ${id}`);
      return resourceJson(uri, item);
    }
  );

  server.registerResource(
    'progressbar-recipe-help',
    new ResourceTemplate('progressbar://recipes/{id}', { list: undefined }),
    {
      title: 'Recipe Help',
      description: 'Explain how to call recipe generation for a recipe ID.',
      mimeType: textMime
    },
    async (uri, variables) => {
      const id = Array.isArray(variables.id) ? variables.id[0] : String(variables.id);
      return resourceText(uri, `Read recipes/${id}.json from the repository and pass it as { "recipe": <json> } to generate_progress_bar_from_recipe.`);
    }
  );
}

function registerPrompts(server: McpServer) {
  server.registerPrompt(
    'generate-react-progress-bar',
    {
      title: 'Generate React Progress Bar',
      description: 'Choose a pattern and generate accessible React source.',
      argsSchema: { prompt: z.string().optional(), id: z.string().optional() }
    },
    async ({ prompt, id }) => ({
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: `Generate an accessible React progress bar using ${id ? `catalog id ${id}` : `this request: ${prompt ?? 'the most suitable catalog pattern'}`}. Include reduced-motion notes.`
          }
        }
      ]
    })
  );

  server.registerPrompt(
    'generate-html-css-progress-bar',
    {
      title: 'Generate HTML/CSS Progress Bar',
      description: 'Choose a pattern and generate standalone HTML/CSS source.',
      argsSchema: { prompt: z.string().optional(), id: z.string().optional() }
    },
    async ({ prompt, id }) => ({
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: `Generate a standalone HTML/CSS progress bar using ${id ? `catalog id ${id}` : `this request: ${prompt ?? 'the best matching pattern'}`}. Keep ARIA and reduced-motion behavior.`
          }
        }
      ]
    })
  );

  server.registerPrompt(
    'audit-progressbar',
    {
      title: 'Audit Progressbar',
      description: 'Audit supplied source for progressbar accessibility.',
      argsSchema: { source: z.string() }
    },
    async ({ source }) => ({
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: `Audit this progressbar source for semantics, label, aria-valuenow rules, reduced motion, and color-only status issues:\n\n${source}`
          }
        }
      ]
    })
  );
}


export function createOfficialMcpServer(options: OfficialMcpServerOptions = {}) {
  const server = new McpServer(
    {
      name: options.name ?? 'just-progress-bar-skill',
      version: options.version ?? packageVersion
    },
    {
      capabilities: {
        tools: {},
        resources: {},
        prompts: {},
        logging: {}
      }
    }
  );

  registerTools(server);
  registerResources(server);
  registerPrompts(server);
  return server;
}

export async function runOfficialStdioServer(options: OfficialMcpServerOptions = {}) {
  const server = createOfficialMcpServer(options);
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('just-progress-bar-skill MCP stdio server connected with official @modelcontextprotocol/sdk transport.');
}

async function readJsonBody(req: IncomingMessage) {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  const raw = Buffer.concat(chunks).toString('utf8');
  if (!raw.trim()) return undefined;
  return JSON.parse(raw);
}

export async function runOfficialStreamableHttpServer(options: StreamableHttpOptions = {}) {
  const host = options.host ?? process.env.JPB_MCP_HOST ?? '127.0.0.1';
  const port = Number(options.port ?? process.env.JPB_MCP_PORT ?? 3333);
  const endpoint = options.path ?? process.env.JPB_MCP_PATH ?? '/mcp';

  const httpServer = createServer(async (req: IncomingMessage, res: ServerResponse) => {
    try {
      const url = new URL(req.url ?? '/', `http://${req.headers.host ?? `${host}:${port}`}`);
      if (url.pathname !== endpoint) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: `Not found. MCP endpoint is ${endpoint}.` }));
        return;
      }

      if (req.method !== 'POST' && req.method !== 'GET' && req.method !== 'DELETE') {
        res.writeHead(405, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Method not allowed. Use POST, GET, or DELETE for MCP Streamable HTTP.' }));
        return;
      }

      const body = req.method === 'POST' ? await readJsonBody(req) : undefined;
      const server = createOfficialMcpServer(options);
      const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
      await server.connect(transport);
      await transport.handleRequest(req, res, body);
      res.on('close', () => {
        transport.close();
        server.close();
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
      }
      res.end(JSON.stringify({ jsonrpc: '2.0', error: { code: -32603, message }, id: null }));
    }
  });

  await new Promise<void>((resolve, reject) => {
    httpServer.once('error', reject);
    httpServer.listen(port, host, () => resolve());
  });

  console.error(`just-progress-bar-skill MCP Streamable HTTP server listening at http://${host}:${port}${endpoint}`);
  return httpServer;
}

export function describeOfficialMcpSdkRuntime() {
  return {
    name: 'just-progress-bar-skill',
    version: packageVersion,
    sdk: '@modelcontextprotocol/sdk',
    transports: ['stdio', 'streamable-http'],
    defaultHttpEndpoint: 'http://127.0.0.1:3333/mcp',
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
    resources: [
      'progressbar://catalog',
      'progressbar://component/{id}',
      'progressbar://tokens/default',
      'progressbar://a11y/checklist',
      'progressbar://recipes/{id}'
    ],
    prompts: ['generate-react-progress-bar', 'generate-html-css-progress-bar', 'audit-progressbar']
  };
}
