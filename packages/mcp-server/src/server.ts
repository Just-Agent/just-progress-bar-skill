import {
  auditProgressBarAccessibility,
  findProgressBar,
  generateProgressBar,
  generateProgressBarFromRecipe,
  getDesignTokens,
  getProgressBarSource,
  listProgressBars,
  progressBarRegistry,
  suggestProgressBarByPrompt,
  suggestProgressBarIdByPrompt,
  validateProgressBarRecipe
} from '@just-progress-bar/core';
import type { ProgressBarRecipe, ProgressBarSpec, ProgressCategory, ProgressTarget } from '@just-progress-bar/core';

export type McpToolResult = {
  content: Array<{ type: 'text'; text: string }>;
};

function textResult(value: unknown): McpToolResult {
  return {
    content: [
      {
        type: 'text',
        text: typeof value === 'string' ? value : JSON.stringify(value, null, 2)
      }
    ]
  };
}

export const mcpTools = {
  list_progress_bars(input: { category?: ProgressCategory; tag?: string; q?: string } = {}) {
    return textResult(listProgressBars(input));
  },

  get_progress_bar(input: { id: string }) {
    const item = findProgressBar(input.id);
    if (!item) throw new Error(`Unknown progress bar id: ${input.id}`);
    return textResult(item);
  },

  get_progress_bar_source(input: { id: string; target?: ProgressTarget }) {
    return textResult(getProgressBarSource(input.id, input.target ?? 'react'));
  },

  generate_progress_bar(input: ProgressBarSpec) {
    return textResult(generateProgressBar(input));
  },

  validate_progress_bar_recipe(input: ProgressBarRecipe) {
    return textResult(validateProgressBarRecipe(input));
  },

  generate_progress_bar_from_recipe(input: ProgressBarRecipe) {
    return textResult(generateProgressBarFromRecipe(input));
  },

  audit_progress_bar_accessibility(input: { source: string }) {
    return textResult(auditProgressBarAccessibility(input.source));
  },

  create_gallery_demo(input: ProgressBarSpec) {
    const item = input.id ? findProgressBar(input.id) : suggestProgressBarByPrompt(input.prompt ?? '');
    if (!item) throw new Error('Could not resolve a progress bar for the demo.');
    return textResult({
      id: item.id,
      name: item.name,
      category: item.category,
      preview: item.preview,
      react: generateProgressBar({ ...input, id: item.id, target: 'react' }),
      htmlCss: generateProgressBar({ ...input, id: item.id, target: 'html-css' })
    });
  },

  get_design_tokens() {
    return textResult(getDesignTokens());
  },

  suggest_progress_bar_by_prompt(input: { prompt: string }) {
    return textResult(suggestProgressBarIdByPrompt(input.prompt));
  }
};

export const mcpResources = {
  'progressbar://catalog': () => textResult(progressBarRegistry),
  'progressbar://tokens/default': () => textResult(getDesignTokens()),
  'progressbar://a11y/checklist': () =>
    textResult([
      'Use role="progressbar" or native <progress>.',
      'Provide an accessible label.',
      'Set aria-valuenow only for determinate progress.',
      'Omit aria-valuenow for indeterminate progress.',
      'Do not rely on color alone for status feedback.',
      'Support prefers-reduced-motion.'
    ]),
  'progressbar://component/{id}': (id: string) => textResult(findProgressBar(id)),
  'progressbar://recipes/{id}': (id: string) =>
    textResult({
      message: `Read recipes/${id}.json from the repository and pass it to generate_progress_bar_from_recipe.`,
      expectedShape: ['id', 'target', 'progressBar', 'label', 'value', 'accessibility', 'output']
    }),
  'progressbar://roadmap': () =>
    textResult({
      policy: 'Roadmap-driven iteration. Completed tasks are checked in ROADMAP.md and logs/roadmap-progress.md.',
      files: ['ROADMAP.md', 'docs/roadmap.md', 'logs/roadmap-progress.md', 'logs/task-completion.md']
    })
};

export const mcpTransports = ['manifest', 'json-lines-stdio', 'official-sdk-stdio', 'official-sdk-streamable-http'] as const;

export const mcpPrompts = {
  'generate-react-progress-bar': 'Choose a catalog pattern and generate a React component with accessibility notes.',
  'generate-html-css-progress-bar': 'Choose a catalog pattern and generate standalone HTML/CSS with reduced-motion fallback.',
  'audit-progressbar': 'Audit supplied source for role/native progress, label, determinate value, reduced motion, and color-only status.',
  'choose-progressbar-pattern': 'Map the user request to the best catalog ID and explain the choice briefly.'
};

export function describeMcpServer() {
  return {
    name: 'just-progress-bar-skill',
    version: '0.5.0',
    tools: Object.keys(mcpTools),
    resources: Object.keys(mcpResources),
    prompts: Object.keys(mcpPrompts),
    transports: mcpTransports,
    transport: 'helper exports plus JSON-lines smoke adapter plus official @modelcontextprotocol/sdk stdio and Streamable HTTP runtime in packages/mcp-server/src/sdk-server.ts'
  };
}

export function main(argv: string[] = []) {
  if (argv.includes('--describe')) {
    return JSON.stringify(describeMcpServer(), null, 2);
  }
  return 'just-progress-bar-skill MCP helpers loaded. Use packages/mcp-server/src/sdk-server.ts for official SDK stdio or Streamable HTTP transport.';
}
