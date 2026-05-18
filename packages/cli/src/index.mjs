#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../../..');
const catalogPath = path.join(repoRoot, 'packages/core/src/catalog.json');
const versionPath = path.join(repoRoot, 'VERSION');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
const version = fs.existsSync(versionPath) ? fs.readFileSync(versionPath, 'utf8').trim() : '0.0.0';
const supportedTargets = ['react', 'html-css'];
const knownCategories = Array.from(new Set(catalog.map((item) => item.category))).sort();

const args = process.argv.slice(2);
const command = args[0];

function flag(name, fallback) {
  const index = args.indexOf(name);
  if (index === -1) return fallback;
  const value = args[index + 1];
  if (!value || value.startsWith('--')) return true;
  return value;
}

function hasFlag(name) {
  return args.includes(name);
}

function positional(index, fallback) {
  return args[index] ?? fallback;
}

function help() {
  console.log(`just-progress-bar v${version}\n\nProgress bars your Agent can design, generate, and ship.\n\nCommands:\n  just-progress-bar list [--category circular] [--tag neon] [--q upload] [--limit 8] [--json]\n  just-progress-bar generate --id gradient-loading --target react --out ./ProgressBar.tsx\n  just-progress-bar generate --prompt "做一个上传文件时使用的霓虹环形进度条" --target react --out ./UploadProgress.tsx\n  just-progress-bar recipe ./recipes/upload-progress.json --out ./tmp/upload\n  just-progress-bar audit ./src/MyProgressBar.tsx\n  just-progress-bar doctor\n  just-progress-bar roadmap\n  just-progress-bar gallery\n  just-progress-bar skill export --out ./dist/just-progress-bar-skill\n  just-progress-bar mcp [--describe | --stdio | --official | --sdk-stdio | --official-stdio | --streamable-http]\n\nTargets: ${supportedTargets.join(', ')}\nCategories: ${knownCategories.join(', ')}\n\nExamples:\n  node packages/cli/src/index.mjs list --category circular\n  node packages/cli/src/index.mjs generate --id neon-ring --target react --out ./NeonRing.tsx\n  node packages/cli/src/index.mjs recipe ./recipes/neon-loader.json --out ./tmp/neon-loader\n  printf '{"tool":"list_progress_bars","input":{"category":"circular"}}\\n' | node packages/cli/src/index.mjs mcp --stdio`);
}

function printError(message, examples = []) {
  console.error(`\n✖ ${message}\n`);
  const scopedExamples = examples.length ? examples : [
    'just-progress-bar list',
    'just-progress-bar generate --id gradient-loading --target react --out ./ProgressBar.tsx',
    'just-progress-bar --help'
  ];
  console.error('Try:');
  for (const example of scopedExamples) console.error(`  ${example}`);
  process.exitCode = 1;
}

function findItem(id) {
  return catalog.find((item) => item.id === id);
}

const suggestionRules = [
  [['neon', 'sci-fi', 'cyber', '霓虹', '科幻', '环形'], 'neon-ring', 'neon/cyber circular visual language'],
  [['upload', '上传', 'file', 'asset', '素材'], 'gradient-loading', 'upload flows need a clear determinate linear bar'],
  [['download', '下载'], 'download-button', 'download actions benefit from button-integrated progress'],
  [['order', 'checkout', 'cart', '下单', '订单', '结账'], 'order-steps', 'checkout/order flows are best represented as steps'],
  [['game', 'cute', '游戏', '可爱'], 'cute-game-loading', 'game loading screens need playful visual feedback'],
  [['music', 'audio', 'player', '音乐', '播放'], 'music-player', 'audio playback maps to a media progress pattern'],
  [['video', 'scrubber', 'timeline', '视频'], 'player-progress', 'video playback maps to a scrubber timeline'],
  [['heart', 'love', '情感', '心形'], 'happy-heart', 'emotional waiting states benefit from a heart motif'],
  [['dashboard', 'metric', 'analytics', '仪表盘', '指标'], 'circular-dashboard', 'dashboards often use circular KPI indicators'],
  [['vertical', '竖向', '垂直'], 'vertical-progress', 'vertical layouts need vertical progress semantics'],
  [['unknown', 'indeterminate', '不知道', '等待', 'loading'], 'gradient-loading', 'indeterminate loading can start from a resilient linear default'],
  [['step', 'onboarding', '流程', '步骤'], 'step-progress', 'multi-step user journeys need step progress']
];

function suggest(prompt = '') {
  const normalized = prompt.toLowerCase();
  for (const [keywords, id, reason] of suggestionRules) {
    const matched = keywords.filter((keyword) => normalized.includes(keyword));
    if (matched.length > 0) {
      return { item: findItem(id), confidence: Math.min(0.98, 0.72 + matched.length * 0.08), reason, keywords: matched };
    }
  }
  return { item: catalog[0], confidence: 0.45, reason: 'fallback to the most general progress pattern', keywords: [] };
}

function filterCatalog(filters = {}) {
  const query = filters.q ? String(filters.q).trim().toLowerCase() : '';
  return catalog
    .filter((item) => !filters.category || item.category === filters.category)
    .filter((item) => !filters.tag || item.tags.includes(filters.tag))
    .filter((item) => {
      if (!query) return true;
      return [item.id, item.name, item.category, item.variant, item.description, ...item.tags]
        .join(' ')
        .toLowerCase()
        .includes(query);
    });
}

function list() {
  const category = flag('--category');
  const tag = flag('--tag');
  const q = flag('--q');
  const limit = Number(flag('--limit', catalog.length));

  if (category && !knownCategories.includes(String(category))) {
    printError(`Unknown category: ${category}. Known categories: ${knownCategories.join(', ')}.`, [
      'just-progress-bar list --category circular',
      'just-progress-bar list --category neon',
      'just-progress-bar list --json'
    ]);
    return;
  }

  const rows = filterCatalog({ category, tag, q }).slice(0, Number.isFinite(limit) ? limit : catalog.length);

  if (!rows.length) {
    printError(`No progress bars matched category=${category ?? '*'} tag=${tag ?? '*'} q=${q ?? '*'}.`, [
      'just-progress-bar list',
      'just-progress-bar list --q upload',
      'just-progress-bar list --category circular'
    ]);
    return;
  }

  if (hasFlag('--json')) {
    console.log(JSON.stringify(rows, null, 2));
    return;
  }

  console.log('id                         category       variant        tags                         name');
  console.log('─'.repeat(112));
  for (const item of rows) {
    const tags = item.tags.slice(0, 4).join(',');
    console.log(`${item.id.padEnd(26)} ${item.category.padEnd(14)} ${item.variant.padEnd(14)} ${tags.padEnd(28)} ${item.name}`);
  }
}

function materializeSource(item, target, label, value, options = {}) {
  if (!supportedTargets.includes(target)) {
    throw new Error(`Target ${target} is not implemented. Supported targets: ${supportedTargets.join(', ')}.`);
  }
  const key = target === 'html-css' ? 'htmlCss' : target;
  let source = item.source[key];
  if (!source) throw new Error(`Target ${target} is not implemented. Supported targets: ${supportedTargets.join(', ')}.`);
  source = source.replaceAll(item.name, label ?? item.name);
  source = source.replaceAll(`value={${item.defaultValue}}`, `value={${value ?? item.defaultValue}}`);
  source = source.replaceAll(`aria-valuenow="${item.defaultValue}"`, `aria-valuenow="${value ?? item.defaultValue}"`);
  source = source.replaceAll(`--value:${item.defaultValue}`, `--value:${value ?? item.defaultValue}`);

  if (options.indeterminate) {
    if (target === 'react') {
      source = source.replace(/\n\s*value=\{[^}]+\}/, '');
      source = source.replace(/\n\s*showValue/, '');
      if (!source.includes('indeterminate')) {
        source = source.replace(/(label="[^"]+")/, '$1\n      indeterminate\n      ariaValueText="Loading"');
      }
    } else if (target === 'html-css') {
      source = source.replace(/\saria-valuenow="[^"]+"/g, ' aria-valuetext="Loading"');
      source = source.replace(/--value:[^%"]+%?/g, '--value:100%');
      source = source.replace(/(class="[^"]+)/, '$1 jpb-demo-indeterminate');
    }
  }

  return source;
}

function outputFileName(target) {
  return target === 'html-css' ? 'index.html' : 'ProgressBar.tsx';
}

function writeGenerated(out, target, source) {
  if (!out) {
    console.log(source);
    return;
  }

  const resolved = path.resolve(process.cwd(), out);
  if (!path.extname(resolved)) {
    fs.mkdirSync(resolved, { recursive: true });
    const file = path.join(resolved, outputFileName(target));
    fs.writeFileSync(file, source);
    console.log(`✓ Wrote ${path.relative(process.cwd(), file)}`);
    return;
  }

  fs.mkdirSync(path.dirname(resolved), { recursive: true });
  fs.writeFileSync(resolved, source);
  console.log(`✓ Wrote ${path.relative(process.cwd(), resolved)}`);
}

function generate() {
  const id = flag('--id');
  const prompt = flag('--prompt');
  const target = String(flag('--target', 'react'));
  const out = flag('--out');
  const label = flag('--label');
  const value = flag('--value');

  if (!id && !prompt) {
    printError('Missing --id or --prompt for generate.', [
      'just-progress-bar generate --id gradient-loading --target react --out ./ProgressBar.tsx',
      'just-progress-bar generate --prompt "做一个上传进度条" --target react --out ./UploadProgress.tsx'
    ]);
    return;
  }

  if (!supportedTargets.includes(target)) {
    printError(`Unsupported target: ${target}. Supported targets: ${supportedTargets.join(', ')}.`, [
      'just-progress-bar generate --id gradient-loading --target react',
      'just-progress-bar generate --id neon-ring --target html-css --out ./examples/neon-ring'
    ]);
    return;
  }

  const suggestion = id ? { item: findItem(String(id)) } : suggest(String(prompt ?? ''));
  const item = suggestion.item;

  if (!item) {
    printError(`Unknown progress bar id: ${id}. Run just-progress-bar list to see available ids.`, [
      'just-progress-bar list --limit 24',
      'just-progress-bar list --category circular',
      'just-progress-bar generate --prompt "做一个上传进度条" --target react'
    ]);
    return;
  }

  try {
    const source = materializeSource(item, target, label ? String(label) : undefined, value ? Number(value) : undefined, { indeterminate: hasFlag('--indeterminate') });
    writeGenerated(out ? String(out) : undefined, target, source);
    if (!id && !hasFlag('--quiet')) {
      const message = `Selected ${item.id} (${suggestion.confidence ?? 0.45}) because: ${suggestion.reason ?? 'fallback'}`;
      if (out) console.log(`✓ ${message}`);
      else console.error(`\n# ${message}`);
    }
  } catch (error) {
    printError(error.message);
  }
}

function validateRecipe(recipe) {
  const errors = [];
  const warnings = [];
  const target = recipe.target ?? recipe.framework ?? 'react';
  if (!recipe.id) errors.push('Recipe must include an id.');
  if (!supportedTargets.includes(target)) errors.push(`Recipe target must be one of: ${supportedTargets.join(', ')}.`);
  const progressBarId = recipe.progressBar ?? recipe.progressBarId;
  if (progressBarId && !findItem(progressBarId)) errors.push(`Unknown progressBar id: ${progressBarId}.`);
  if (!progressBarId && recipe.id && !findItem(recipe.id) && !recipe.prompt) warnings.push('Recipe id does not match a catalog item; add progressBar or prompt for deterministic generation.');
  if (!recipe.label && !recipe.accessibility?.label) warnings.push('Add label or accessibility.label for a strong accessible name.');
  if (!recipe.animation?.reducedMotion && !recipe.accessibility?.reducedMotion) warnings.push('Document reduced motion with animation.reducedMotion or accessibility.reducedMotion.');
  return { pass: errors.length === 0, errors, warnings };
}

function recipeCommand() {
  const recipeFile = positional(1);
  const out = flag('--out');
  if (!recipeFile) {
    printError('Missing recipe file.', [
      'just-progress-bar recipe ./recipes/upload-progress.json --out ./tmp/upload',
      'just-progress-bar recipe ./recipes/neon-loader.json --out ./tmp/neon-loader'
    ]);
    return;
  }

  const resolved = path.resolve(process.cwd(), recipeFile);
  if (!fs.existsSync(resolved)) {
    printError(`Recipe file not found: ${recipeFile}`, [
      'just-progress-bar recipe ./recipes/upload-progress.json --out ./tmp/upload',
      'ls recipes'
    ]);
    return;
  }

  try {
    const recipe = JSON.parse(fs.readFileSync(resolved, 'utf8'));
    const validation = validateRecipe(recipe);
    if (!validation.pass) throw new Error(validation.errors.join('\n'));
    const target = String(recipe.target ?? recipe.framework ?? 'react');
    const progressBarId = recipe.progressBar ?? recipe.progressBarId;
    const item = progressBarId ? findItem(progressBarId) : findItem(recipe.id) ?? suggest(recipe.prompt ?? '').item;
    if (!item) throw new Error(`Could not resolve progress bar for recipe ${recipe.id}.`);
    const source = materializeSource(item, target, recipe.label ?? recipe.accessibility?.label, recipe.value, { indeterminate: Boolean(recipe.indeterminate || recipe.accessibility?.determinate === false || recipe.accessibility?.omitAriaValueNow) });
    const output = out ?? recipe.output;
    writeGenerated(output ? String(output) : undefined, target, source);
    if (validation.warnings.length) {
      for (const warning of validation.warnings) console.error(`! ${warning}`);
    }
  } catch (error) {
    printError(`Recipe failed: ${error.message}`);
  }
}

function auditSource(source) {
  const isIndeterminate = /indeterminate|aria-valuetext=["'][^"']*(loading|pending|waiting)/i.test(source);
  const usesLibraryComponent = /<JustProgressBar\b|<CircularProgress\b|<StepProgress\b/i.test(source);
  const hasDeterminateSignal = usesLibraryComponent || /role=["']progressbar["']|<progress\b|aria-valuemax|aria-valuemin/i.test(source);
  return [
    ['semantics', usesLibraryComponent || /role=["']progressbar["']|<progress\b/i.test(source), 'Use role="progressbar", native <progress>, or a just-progress-bar component.'],
    ['label', /\blabel=|aria-label|aria-labelledby|<label\b|id=["'][^"']*label/i.test(source), 'Provide label prop, aria-label, aria-labelledby, or visible <label>.'],
    ['value', isIndeterminate || !hasDeterminateSignal || /\bvalue=|aria-valuenow/i.test(source), 'Determinate progress should expose value/aria-valuenow; indeterminate progress should omit it.'],
    ['reduced-motion', /prefers-reduced-motion|@just-progress-bar\/core\/styles\.css/i.test(source), 'Add prefers-reduced-motion fallback or import @just-progress-bar/core/styles.css.'],
    ['not-color-only', usesLibraryComponent || /status|aria-valuetext|success|error|warning|label|icon|aria-live/i.test(source), 'Do not rely on color alone for status feedback.']
  ];
}

function audit() {
  const file = positional(1);
  if (!file) {
    printError('Missing file path.', ['just-progress-bar audit ./src/MyProgressBar.tsx']);
    return;
  }
  const resolved = path.resolve(process.cwd(), file);
  if (!fs.existsSync(resolved)) {
    printError(`File not found: ${file}`, ['just-progress-bar audit ./src/MyProgressBar.tsx']);
    return;
  }
  const checks = auditSource(fs.readFileSync(resolved, 'utf8'));
  for (const [id, pass, message] of checks) console.log(`${pass ? '✓' : '✖'} ${id} — ${message}`);
  process.exitCode = checks.every(([, pass]) => pass) ? 0 : 1;
}

function gallery() {
  console.log('Run the gallery with: pnpm dev');
  console.log('Local app: apps/gallery');
  console.log('Docs: docs/deployment.md');
  console.log('The Gallery includes search, category/tag filters, value/status controls, source panes, copy feedback, props, tokens, and A11y notes.');
}

function copyDirectory(sourceDir, targetDir) {
  fs.mkdirSync(targetDir, { recursive: true });
  for (const entry of fs.readdirSync(sourceDir, { withFileTypes: true })) {
    const source = path.join(sourceDir, entry.name);
    const target = path.join(targetDir, entry.name);
    if (entry.isDirectory()) {
      copyDirectory(source, target);
      continue;
    }
    if (entry.isFile()) fs.copyFileSync(source, target);
  }
}

function exportSkill() {
  const out = flag('--out');
  if (!out) {
    printError('Missing --out.', ['just-progress-bar skill export --out ./dist/just-progress-bar-skill']);
    return;
  }
  const sourceDir = path.join(repoRoot, 'packages/skill');
  const targetDir = path.resolve(process.cwd(), String(out));
  fs.rmSync(targetDir, { recursive: true, force: true });
  copyDirectory(sourceDir, targetDir);
  console.log(`✓ Exported skill to ${path.relative(process.cwd(), targetDir)}`);
}

function mcpManifest() {
  return {
    name: 'just-progress-bar-skill',
    version,
    transports: ['manifest', 'json-lines-stdio', 'official-sdk-stdio', 'official-sdk-streamable-http'],
    tools: ['list_progress_bars', 'get_progress_bar', 'get_progress_bar_source', 'generate_progress_bar', 'generate_progress_bar_from_recipe', 'validate_progress_bar_recipe', 'audit_progress_bar_accessibility', 'create_gallery_demo', 'get_design_tokens', 'suggest_progress_bar_by_prompt'],
    resources: ['progressbar://catalog', 'progressbar://component/{id}', 'progressbar://tokens/default', 'progressbar://a11y/checklist', 'progressbar://recipes/{id}', 'progressbar://roadmap'],
    prompts: ['generate-react-progress-bar', 'generate-html-css-progress-bar', 'audit-progressbar', 'choose-progressbar-pattern'],
    officialSdk: {
      stdio: 'pnpm --filter @just-progress-bar/mcp-server sdk:stdio',
      streamableHttp: 'pnpm --filter @just-progress-bar/mcp-server sdk:http'
    }
  };
}

function mcpTool(name, input = {}) {
  if (name === 'list_progress_bars') return filterCatalog(input);
  if (name === 'get_progress_bar') return findItem(input.id);
  if (name === 'get_progress_bar_source') {
    const item = findItem(input.id);
    if (!item) throw new Error(`Unknown progress bar id: ${input.id}`);
    return materializeSource(item, input.target ?? 'react', input.label, input.value, { indeterminate: Boolean(input.indeterminate) });
  }
  if (name === 'generate_progress_bar') {
    const item = input.id ? findItem(input.id) : suggest(input.prompt ?? '').item;
    if (!item) throw new Error('Could not resolve a progress bar.');
    return materializeSource(item, input.target ?? 'react', input.label, input.value, { indeterminate: Boolean(input.indeterminate) });
  }
  if (name === 'validate_progress_bar_recipe') return validateRecipe(input);
  if (name === 'generate_progress_bar_from_recipe') {
    const validation = validateRecipe(input);
    if (!validation.pass) throw new Error(validation.errors.join('\n'));
    const item = input.progressBarId || input.progressBar ? findItem(input.progressBarId ?? input.progressBar) : findItem(input.id) ?? suggest(input.prompt ?? '').item;
    return materializeSource(item, input.target ?? input.framework ?? 'react', input.label ?? input.accessibility?.label, input.value, { indeterminate: Boolean(input.indeterminate || input.accessibility?.determinate === false || input.accessibility?.omitAriaValueNow) });
  }
  if (name === 'audit_progress_bar_accessibility') {
    const checks = auditSource(input.source ?? '');
    return { pass: checks.every(([, pass]) => pass), checks: checks.map(([id, pass, message]) => ({ id, pass, message })) };
  }
  if (name === 'create_gallery_demo') {
    const item = input.id ? findItem(input.id) : suggest(input.prompt ?? '').item;
    if (!item) throw new Error('Could not resolve a progress bar for the demo.');
    return { id: item.id, name: item.name, category: item.category, preview: item.preview, react: materializeSource(item, 'react', input.label, input.value, { indeterminate: Boolean(input.indeterminate) }), htmlCss: materializeSource(item, 'html-css', input.label, input.value, { indeterminate: Boolean(input.indeterminate) }) };
  }
  if (name === 'get_design_tokens') {
    return { track: 'var(--jpb-track)', fillStart: 'var(--jpb-fill-start)', fillEnd: 'var(--jpb-fill-end)', text: 'var(--jpb-text)', success: 'var(--jpb-success)', warning: 'var(--jpb-warning)', error: 'var(--jpb-error)', radius: 'var(--jpb-radius)', height: 'var(--jpb-height)', speed: 'var(--jpb-speed)' };
  }
  if (name === 'suggest_progress_bar_by_prompt') return suggest(input.prompt ?? '');
  throw new Error(`Unknown MCP tool: ${name}`);
}

function runMcpStdio() {
  process.stderr.write('just-progress-bar MCP JSON-lines stdio adapter ready. Send {"tool":"list_progress_bars","input":{}} per line.\n');
  let buffer = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (chunk) => {
    buffer += chunk;
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? '';
    for (const line of lines) {
      if (!line.trim()) continue;
      try {
        const request = JSON.parse(line);
        const result = mcpTool(request.tool, request.input ?? {});
        process.stdout.write(JSON.stringify({ id: request.id ?? null, ok: true, result }) + '\n');
      } catch (error) {
        process.stdout.write(JSON.stringify({ ok: false, error: error.message }) + '\n');
      }
    }
  });
}

function runSdkTransport(kind) {
  const script = kind === 'http' ? 'sdk:http' : 'sdk:stdio';
  const result = spawnSync('pnpm', ['--filter', '@just-progress-bar/mcp-server', script], {
    cwd: repoRoot,
    stdio: 'inherit',
    shell: process.platform === 'win32'
  });
  if (result.error) {
    printError(`Could not start official MCP SDK ${kind} transport: ${result.error.message}`, [
      'pnpm install',
      `pnpm --filter @just-progress-bar/mcp-server ${script}`,
      'node packages/cli/src/index.mjs mcp --official'
    ]);
  } else {
    process.exitCode = result.status ?? 0;
  }
}

function mcp() {
  const manifest = mcpManifest();
  if (hasFlag('--stdio')) {
    runMcpStdio();
    return;
  }
  if (hasFlag('--sdk-stdio') || hasFlag('--official-stdio')) {
    runSdkTransport('stdio');
    return;
  }
  if (hasFlag('--streamable-http') || hasFlag('--http')) {
    runSdkTransport('http');
    return;
  }
  if (hasFlag('--official') || hasFlag('--sdk')) {
    console.log(JSON.stringify(manifest, null, 2));
    return;
  }
  if (hasFlag('--describe') || hasFlag('--json')) {
    console.log(JSON.stringify(manifest, null, 2));
    return;
  }
  console.log('MCP package: @just-progress-bar/mcp-server');
  console.log(`Transports: ${manifest.transports.join(', ')}`);
  console.log(`Tools: ${manifest.tools.join(', ')}`);
  console.log(`Resources: ${manifest.resources.join(', ')}`);
  console.log('JSON-lines smoke: printf \'{"tool":"list_progress_bars","input":{"category":"circular"}}\\n\' | just-progress-bar mcp --stdio');
  console.log(`Official SDK stdio: ${manifest.officialSdk.stdio} (or just-progress-bar mcp --official-stdio)`);
  console.log(`Official SDK Streamable HTTP: ${manifest.officialSdk.streamableHttp}`);
}

function doctor() {
  const checks = [
    ['VERSION', fs.existsSync(versionPath), `version ${version}`],
    ['catalog', catalog.length >= 24, `${catalog.length} patterns`],
    ['root roadmap', fs.existsSync(path.join(repoRoot, 'ROADMAP.md')), 'ROADMAP.md exists'],
    ['docs roadmap', fs.existsSync(path.join(repoRoot, 'docs/roadmap.md')), 'docs/roadmap.md exists'],
    ['skill', fs.existsSync(path.join(repoRoot, 'packages/skill/SKILL.md')), 'SKILL.md exists'],
    ['mcp', fs.existsSync(path.join(repoRoot, 'packages/mcp-server/src/server.ts')), 'MCP helper exists'],
    ['gallery', fs.existsSync(path.join(repoRoot, 'apps/gallery/src/App.tsx')), 'Gallery app exists'],
    ['recipes', fs.existsSync(path.join(repoRoot, 'recipes/recipe.schema.json')), 'recipe schema exists'],
    ['pattern wrappers', fs.existsSync(path.join(repoRoot, 'packages/react/src/patterns.tsx')), '24 pattern wrappers exist']
  ];
  for (const [name, pass, message] of checks) console.log(`${pass ? '✓' : '✖'} ${name} — ${message}`);
  process.exitCode = checks.every(([, pass]) => pass) ? 0 : 1;
}

function roadmap() {
  const roadmapPath = path.join(repoRoot, 'ROADMAP.md');
  if (!fs.existsSync(roadmapPath)) {
    printError('ROADMAP.md is missing.');
    return;
  }
  const text = fs.readFileSync(roadmapPath, 'utf8');
  const complete = (text.match(/^- \[x\]/gim) ?? []).length;
  const open = (text.match(/^- \[ \]/gim) ?? []).length;
  const phases = [...text.matchAll(/^## (Phase \d+[^\n]*)/gm)].map((match) => match[1]);
  console.log(`Roadmap: ${complete} complete, ${open} open`);
  console.log(`Phases: ${phases.length}`);
  console.log('See ROADMAP.md and logs/roadmap-progress.md for details.');
}

if (!command || command === '--help' || command === '-h') help();
else if (command === '--version' || command === '-v') console.log(version);
else if (command === 'list') list();
else if (command === 'generate') generate();
else if (command === 'recipe') recipeCommand();
else if (command === 'audit') audit();
else if (command === 'doctor') doctor();
else if (command === 'roadmap') roadmap();
else if (command === 'gallery') gallery();
else if (command === 'skill' && args[1] === 'export') exportSkill();
else if (command === 'mcp') await mcp();
else printError(`Unknown command: ${command}`, ['just-progress-bar --help', 'just-progress-bar list']);
