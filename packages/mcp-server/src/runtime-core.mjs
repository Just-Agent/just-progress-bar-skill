import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../../..');
const catalogPath = path.join(repoRoot, 'packages/core/src/catalog.json');

export function loadCatalog() {
  return JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
}

const promptRules = [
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

export function listProgressBars(filters = {}) {
  const catalog = loadCatalog();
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

export function findProgressBar(id) {
  return loadCatalog().find((item) => item.id === id);
}

export function getProgressBarSource(id, target = 'react') {
  const item = findProgressBar(id);
  if (!item) throw new Error(`Unknown progress bar id: ${id}`);
  const key = target === 'html-css' ? 'htmlCss' : target;
  if (!item.source?.[key]) throw new Error(`Target ${target} is not implemented. Supported targets: react, html-css.`);
  return item.source[key];
}

export function suggestProgressBarIdByPrompt(prompt = '') {
  const normalized = String(prompt).toLowerCase();
  for (const [keywords, id, reason] of promptRules) {
    const matched = keywords.filter((keyword) => normalized.includes(keyword));
    if (matched.length) {
      return { id, confidence: Math.min(0.98, 0.72 + matched.length * 0.08), reason, keywords: matched };
    }
  }
  return { id: 'gradient-loading', confidence: 0.45, reason: 'fallback to the most general determinate progress pattern', keywords: [] };
}

export function suggestProgressBarByPrompt(prompt = '') {
  return findProgressBar(suggestProgressBarIdByPrompt(prompt).id) ?? loadCatalog()[0];
}

function applyGenerationOptions(source, item, spec = {}) {
  const value = spec.value ?? item.defaultValue;
  const label = spec.label ?? item.name;
  const target = spec.target ?? 'react';
  let generated = source
    .replaceAll(`value={${item.defaultValue}}`, `value={${value}}`)
    .replaceAll(`aria-valuenow="${item.defaultValue}"`, `aria-valuenow="${value}"`)
    .replaceAll(`--value:${item.defaultValue}`, `--value:${value}`)
    .replaceAll(item.name, label);

  if (!spec.indeterminate) return generated;

  if (target === 'react') {
    generated = generated.replace(/\n\s*value=\{[^}]+\}/, '');
    generated = generated.replace(/\n\s*showValue/, '');
    if (!generated.includes('indeterminate')) {
      generated = generated.replace(/(label="[^"]+")/, '$1\n      indeterminate\n      ariaValueText="Loading"');
    }
    return generated;
  }

  if (target === 'html-css') {
    generated = generated.replace(/\saria-valuenow="[^"]+"/g, ' aria-valuetext="Loading"');
    generated = generated.replace(/--value:[^%"]+%?/g, '--value:100%');
    generated = generated.replace(/(class="[^"]+)/, '$1 jpb-demo-indeterminate');
  }
  return generated;
}

export function generateProgressBar(spec = {}) {
  const item = spec.id ? findProgressBar(spec.id) : suggestProgressBarByPrompt(spec.prompt ?? '');
  if (!item) throw new Error(`Cannot generate progress bar. Unknown id: ${spec.id}`);
  const target = spec.target ?? 'react';
  return applyGenerationOptions(getProgressBarSource(item.id, target), item, spec);
}

export function validateProgressBarRecipe(recipe = {}) {
  const errors = [];
  const warnings = [];
  const target = recipe.target ?? recipe.framework ?? 'react';
  const progressBarId = recipe.progressBar ?? recipe.progressBarId ?? recipe.id;
  if (!recipe.id) errors.push('Recipe must include an id.');
  if (!['react', 'html-css'].includes(target)) errors.push('Recipe target must be one of: react, html-css.');
  if (progressBarId && !findProgressBar(progressBarId) && progressBarId !== recipe.id) errors.push(`Unknown progressBar id: ${progressBarId}.`);
  if (!recipe.label && !recipe.accessibility?.label) warnings.push('Add label or accessibility.label so generated progress has an accessible name.');
  if (!recipe.animation?.reducedMotion && !recipe.accessibility?.reducedMotion) warnings.push('Document reduced motion with animation.reducedMotion or accessibility.reducedMotion.');
  return { pass: errors.length === 0, errors, warnings };
}

export function generateProgressBarFromRecipe(recipe = {}) {
  const validation = validateProgressBarRecipe(recipe);
  if (!validation.pass) throw new Error(`Invalid progress bar recipe:\n${validation.errors.map((error) => `- ${error}`).join('\n')}`);
  const id = recipe.progressBar ?? recipe.progressBarId ?? (findProgressBar(recipe.id) ? recipe.id : undefined);
  return generateProgressBar({
    id,
    prompt: recipe.prompt,
    target: recipe.target ?? recipe.framework ?? 'react',
    label: recipe.label ?? recipe.accessibility?.label,
    value: recipe.value,
    indeterminate: recipe.indeterminate ?? (recipe.accessibility?.determinate === false || recipe.accessibility?.omitAriaValueNow === true),
    status: recipe.status,
    theme: recipe.theme
  });
}

export function getDesignTokens() {
  return {
    track: 'var(--jpb-track)',
    fillStart: 'var(--jpb-fill-start)',
    fillEnd: 'var(--jpb-fill-end)',
    text: 'var(--jpb-text)',
    muted: 'var(--jpb-muted)',
    success: 'var(--jpb-success)',
    warning: 'var(--jpb-warning)',
    error: 'var(--jpb-error)',
    radius: 'var(--jpb-radius)',
    height: 'var(--jpb-height)',
    speed: 'var(--jpb-speed)',
    shadow: 'var(--jpb-shadow)'
  };
}

export function auditProgressBarAccessibility(source = '') {
  const usesLibraryComponent = /<JustProgressBar\b|<CircularProgress\b|<StepProgress\b/i.test(source);
  const hasProgressSemantics = usesLibraryComponent || /role=["']progressbar["']|<progress\b/i.test(source);
  const hasLabel = /\blabel=|aria-label|aria-labelledby|<label\b|id=["'][^"']*label/i.test(source);
  const hasIndeterminate = /indeterminate|aria-valuetext=["'][^"']*(loading|pending|waiting)/i.test(source);
  const hasDeterminateSignal = usesLibraryComponent || /aria-valuemin|aria-valuemax|role=["']progressbar["']|<progress\b/i.test(source);
  const hasDeterminateValue = hasIndeterminate || !hasDeterminateSignal || /\bvalue=|aria-valuenow/i.test(source);
  const hasReducedMotion = /prefers-reduced-motion|@just-progress-bar\/core\/styles\.css/i.test(source);
  const avoidsColorOnly = usesLibraryComponent || /status|aria-valuetext|success|error|warning|label|icon|aria-live/i.test(source);
  const checks = [
    ['semantics', hasProgressSemantics, 'Use role="progressbar", native <progress>, or a just-progress-bar component.'],
    ['label', hasLabel, 'Provide label prop, aria-label, aria-labelledby, or visible <label>.'],
    ['value', hasDeterminateValue, 'Determinate progress should expose value/aria-valuenow; indeterminate progress should omit it.'],
    ['reduced-motion', hasReducedMotion, 'Add prefers-reduced-motion fallback or import @just-progress-bar/core/styles.css.'],
    ['color-only', avoidsColorOnly, 'Do not rely on color alone for status feedback.']
  ];
  return { pass: checks.every(([, pass]) => pass), checks: checks.map(([id, pass, message]) => ({ id, pass, message })) };
}

export function describeRuntimeCore() {
  return {
    name: 'just-progress-bar-skill-runtime-core',
    catalog: loadCatalog().length,
    tools: ['list_progress_bars', 'get_progress_bar', 'get_progress_bar_source', 'generate_progress_bar', 'validate_progress_bar_recipe', 'generate_progress_bar_from_recipe', 'audit_progress_bar_accessibility', 'create_gallery_demo', 'get_design_tokens', 'suggest_progress_bar_by_prompt']
  };
}
