import {
  auditProgressBarAccessibility,
  findProgressBar,
  generateProgressBar,
  generateProgressBarFromRecipe,
  getDesignTokens,
  getProgressBarSource,
  listProgressBars,
  loadCatalog,
  suggestProgressBarIdByPrompt,
  validateProgressBarRecipe
} from './runtime-core.mjs';

const SERVER_NAME = 'just-progress-bar-skill';
const SERVER_VERSION = '0.5.0';

function asTextContent(value) {
  if (value && Array.isArray(value.content)) return value;
  return {
    content: [
      {
        type: 'text',
        text: typeof value === 'string' ? value : JSON.stringify(value, null, 2)
      }
    ]
  };
}

async function loadZod() {
  try {
    const module = await import('zod/v4');
    return module.z ?? module.default ?? module;
  } catch {
    const module = await import('zod');
    return module.z ?? module.default ?? module;
  }
}

async function loadMcpSdk() {
  try {
    const serverModule = await import('@modelcontextprotocol/sdk/server/mcp.js');
    const stdioModule = await import('@modelcontextprotocol/sdk/server/stdio.js');
    return {
      generation: 'v1-sdk',
      McpServer: serverModule.McpServer,
      StdioServerTransport: stdioModule.StdioServerTransport
    };
  } catch (firstError) {
    try {
      const serverModule = await import('@modelcontextprotocol/server');
      const stdioModule = await import('@modelcontextprotocol/server/stdio');
      return {
        generation: 'v2-server-package',
        McpServer: serverModule.McpServer,
        StdioServerTransport: stdioModule.StdioServerTransport
      };
    } catch {
      throw firstError;
    }
  }
}

function buildToolHandlers() {
  return {
    list_progress_bars: (input = {}) => listProgressBars(input),
    get_progress_bar: (input = {}) => {
      const item = findProgressBar(input.id);
      if (!item) throw new Error(`Unknown progress bar id: ${input.id}`);
      return item;
    },
    get_progress_bar_source: (input = {}) => getProgressBarSource(input.id, input.target ?? 'react'),
    generate_progress_bar: (input = {}) => generateProgressBar(input),
    validate_progress_bar_recipe: (input = {}) => validateProgressBarRecipe(input),
    generate_progress_bar_from_recipe: (input = {}) => generateProgressBarFromRecipe(input),
    audit_progress_bar_accessibility: (input = {}) => auditProgressBarAccessibility(input.source ?? ''),
    create_gallery_demo: (input = {}) => {
      const item = input.id ? findProgressBar(input.id) : findProgressBar(suggestProgressBarIdByPrompt(input.prompt ?? '').id);
      if (!item) throw new Error('Could not resolve a progress bar for the demo.');
      return {
        id: item.id,
        name: item.name,
        category: item.category,
        preview: item.preview,
        react: generateProgressBar({ ...input, id: item.id, target: 'react' }),
        htmlCss: generateProgressBar({ ...input, id: item.id, target: 'html-css' })
      };
    },
    get_design_tokens: () => getDesignTokens(),
    suggest_progress_bar_by_prompt: (input = {}) => suggestProgressBarIdByPrompt(input.prompt ?? '')
  };
}

async function buildSchemas() {
  const z = await loadZod();
  const optionalString = () => z.string().optional();
  const optionalNumber = () => z.number().optional();
  // The v1 @modelcontextprotocol/sdk registerTool API accepts a Zod raw shape.
  // The TypeScript source mirrors this, while the fallback describe path remains
  // dependency-light for local release checks without installed packages.
  return {
    list_progress_bars: { category: optionalString(), tag: optionalString(), q: optionalString() },
    get_progress_bar: { id: z.string() },
    get_progress_bar_source: { id: z.string(), target: optionalString() },
    generate_progress_bar: { id: optionalString(), prompt: optionalString(), target: optionalString(), label: optionalString(), value: optionalNumber(), indeterminate: z.boolean().optional(), theme: optionalString(), status: optionalString() },
    validate_progress_bar_recipe: { recipe: z.object({}).passthrough() },
    generate_progress_bar_from_recipe: { recipe: z.object({}).passthrough() },
    audit_progress_bar_accessibility: { source: z.string() },
    create_gallery_demo: { id: optionalString(), prompt: optionalString(), label: optionalString(), value: optionalNumber(), indeterminate: z.boolean().optional() },
    get_design_tokens: {},
    suggest_progress_bar_by_prompt: { prompt: z.string() }
  };
}

const toolDescriptions = {
  list_progress_bars: 'List catalog entries, optionally filtered by category, tag, or query.',
  get_progress_bar: 'Return one catalog entry by id.',
  get_progress_bar_source: 'Return React or HTML/CSS source for a catalog id.',
  generate_progress_bar: 'Generate a progress bar from id or prompt.',
  validate_progress_bar_recipe: 'Validate a recipe JSON object.',
  generate_progress_bar_from_recipe: 'Generate source from a recipe JSON object.',
  audit_progress_bar_accessibility: 'Audit source for progressbar semantics, labels, values, reduced motion, and color-only status.',
  create_gallery_demo: 'Create a Gallery-ready demo payload with React and HTML/CSS source.',
  get_design_tokens: 'Return default just-progress-bar design tokens.',
  suggest_progress_bar_by_prompt: 'Map a natural-language prompt to the best catalog id.'
};

async function registerToolCompat(server, name, schema, description, handler) {
  const wrapped = async (input = {}) => asTextContent(await handler(input));
  if (typeof server.registerTool === 'function') {
    server.registerTool(name, { description, inputSchema: schema }, wrapped);
    return;
  }
  if (typeof server.tool === 'function') {
    server.tool(name, schema, wrapped);
    return;
  }
  throw new Error('Unsupported MCP server instance: no registerTool/tool method found.');
}

function registerResourcesCompat(server) {
  const resources = {
    'progressbar://catalog': () => loadCatalog(),
    'progressbar://tokens/default': () => getDesignTokens(),
    'progressbar://a11y/checklist': () => [
      'Use role="progressbar" or native <progress>.',
      'Provide an accessible label.',
      'Set aria-valuenow only for determinate progress.',
      'Omit aria-valuenow for indeterminate progress.',
      'Do not rely on color alone for status feedback.',
      'Support prefers-reduced-motion.'
    ]
  };

  for (const [uri, loader] of Object.entries(resources)) {
    const name = uri.replace('progressbar://', '').replace(/[^a-z0-9]+/gi, '-');
    const read = async () => ({ contents: [{ uri, mimeType: 'application/json', text: JSON.stringify(loader(), null, 2) }] });
    if (typeof server.registerResource === 'function') {
      server.registerResource(name, uri, { title: name, description: `just-progress-bar ${name}` }, read);
    } else if (typeof server.resource === 'function') {
      server.resource(name, uri, read);
    }
  }
}

async function registerPromptsCompat(server) {
  const z = await loadZod();
  const prompts = {
    'generate-react-progress-bar': 'Choose a catalog pattern and generate an accessible React component.',
    'generate-html-css-progress-bar': 'Choose a catalog pattern and generate standalone HTML/CSS with reduced-motion fallback.',
    'audit-progressbar': 'Audit supplied source for ARIA, labels, values, reduced motion, and color-only state.',
    'choose-progressbar-pattern': 'Map the user request to the best catalog ID and explain the choice.'
  };
  for (const [name, text] of Object.entries(prompts)) {
    const handler = async (input = {}) => ({ messages: [{ role: 'user', content: { type: 'text', text: `${text}\n\nRequest: ${input.request ?? ''}` } }] });
    if (typeof server.registerPrompt === 'function') {
      server.registerPrompt(name, { description: text, argsSchema: { request: z.string().optional() } }, handler);
    } else if (typeof server.prompt === 'function') {
      server.prompt(name, { request: z.string().optional() }, handler);
    }
  }
}

export async function createOfficialSdkServer() {
  const { McpServer, generation } = await loadMcpSdk();
  const server = new McpServer({ name: SERVER_NAME, version: SERVER_VERSION });
  const schemas = await buildSchemas();
  const handlers = buildToolHandlers();

  for (const [name, handler] of Object.entries(handlers)) {
    await registerToolCompat(server, name, schemas[name], toolDescriptions[name], handler);
  }
  registerResourcesCompat(server);
  await registerPromptsCompat(server);

  return { server, generation, name: SERVER_NAME, version: SERVER_VERSION, tools: Object.keys(handlers) };
}

export async function runOfficialStdioTransport() {
  const { StdioServerTransport, generation } = await loadMcpSdk();
  const { server } = await createOfficialSdkServer();
  process.stderr.write(`just-progress-bar-skill official MCP ${generation} stdio transport ready.\n`);
  await server.connect(new StdioServerTransport());
}

export async function describeOfficialSdkServer() {
  const sdk = await loadMcpSdk();
  return {
    name: SERVER_NAME,
    version: SERVER_VERSION,
    sdk: sdk.generation,
    transport: 'stdio',
    tools: Object.keys(buildToolHandlers()),
    resources: ['progressbar://catalog', 'progressbar://tokens/default', 'progressbar://a11y/checklist'],
    prompts: ['generate-react-progress-bar', 'generate-html-css-progress-bar', 'audit-progressbar', 'choose-progressbar-pattern']
  };
}
