import catalog from './catalog.json';
import type {
  ImplementedProgressTarget,
  ProgressBarAuditResult,
  ProgressBarRecipe,
  ProgressBarRecipeValidation,
  ProgressBarRegistryItem,
  ProgressBarSpec,
  ProgressCategory,
  ProgressTarget,
  PromptSuggestion
} from './types';

export const progressBarRegistry = catalog as ProgressBarRegistryItem[];

export const progressBarCategories: ProgressCategory[] = [
  'bar',
  'circular',
  'steps',
  'button',
  'media',
  'game',
  'neon',
  'emotional',
  'vertical',
  'experimental'
];

export const implementedTargets: ImplementedProgressTarget[] = ['react', 'html-css'];

export function listProgressBars(filters: { category?: ProgressCategory | string; tag?: string; q?: string } = {}) {
  const query = filters.q?.trim().toLowerCase();

  return progressBarRegistry.filter((item) => {
    if (filters.category && item.category !== filters.category) return false;
    if (filters.tag && !item.tags.includes(filters.tag)) return false;
    if (!query) return true;

    const haystack = [item.id, item.name, item.category, item.variant, item.description, ...item.tags]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });
}

export function findProgressBar(id: string) {
  return progressBarRegistry.find((item) => item.id === id);
}

export function getProgressBarSource(id: string, target: ProgressTarget = 'react') {
  const item = findProgressBar(id);
  if (!item) {
    throw new Error(`Unknown progress bar id: ${id}. Run just-progress-bar list to see available ids.`);
  }

  if (target === 'react') return item.source.react;
  if (target === 'html-css') return item.source.htmlCss;

  throw new Error(`Target ${target} is not implemented yet. Supported targets: react, html-css.`);
}

const promptRules: Array<{ keywords: string[]; id: string; reason: string }> = [
  { keywords: ['neon', 'sci-fi', 'cyber', '霓虹', '科幻', '环形'], id: 'neon-ring', reason: 'neon/cyber circular visual language' },
  { keywords: ['upload', '上传', 'file', 'asset', '素材'], id: 'gradient-loading', reason: 'upload flows need a clear determinate linear bar' },
  { keywords: ['download', '下载'], id: 'download-button', reason: 'download actions benefit from button-integrated progress' },
  { keywords: ['order', 'checkout', 'cart', '下单', '订单', '结账'], id: 'order-steps', reason: 'checkout/order flows are best represented as steps' },
  { keywords: ['game', 'cute', '游戏', '可爱'], id: 'cute-game-loading', reason: 'game loading screens need playful visual feedback' },
  { keywords: ['music', 'audio', 'player', '音乐', '播放'], id: 'music-player', reason: 'audio playback maps to a media progress pattern' },
  { keywords: ['video', 'scrubber', 'timeline', '视频'], id: 'player-progress', reason: 'video playback maps to a scrubber timeline' },
  { keywords: ['heart', 'love', '情感', '心形'], id: 'happy-heart', reason: 'emotional waiting states benefit from a heart motif' },
  { keywords: ['dashboard', 'metric', 'analytics', '仪表盘', '指标'], id: 'circular-dashboard', reason: 'dashboards often use circular KPI indicators' },
  { keywords: ['vertical', '竖向', '垂直'], id: 'vertical-progress', reason: 'vertical layouts need vertical progress semantics' },
  { keywords: ['unknown', 'indeterminate', '不知道', '等待', 'loading'], id: 'gradient-loading', reason: 'indeterminate loading can start from a resilient linear default' },
  { keywords: ['step', 'onboarding', '流程', '步骤'], id: 'step-progress', reason: 'multi-step user journeys need step progress' }
];

export function suggestProgressBarByPrompt(prompt: string): ProgressBarRegistryItem {
  return findProgressBar(suggestProgressBarIdByPrompt(prompt).id) ?? progressBarRegistry[0];
}

export function suggestProgressBarIdByPrompt(prompt: string): PromptSuggestion {
  const normalized = prompt.toLowerCase();

  for (const rule of promptRules) {
    const matched = rule.keywords.filter((keyword) => normalized.includes(keyword));
    if (matched.length > 0) {
      return {
        id: rule.id,
        confidence: Math.min(0.98, 0.72 + matched.length * 0.08),
        reason: rule.reason,
        keywords: matched
      };
    }
  }

  return {
    id: progressBarRegistry[0]?.id ?? 'gradient-loading',
    confidence: 0.45,
    reason: 'fallback to the most general determinate progress pattern',
    keywords: []
  };
}

function applyGenerationOptions(source: string, item: ProgressBarRegistryItem, spec: ProgressBarSpec) {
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

export function generateProgressBar(spec: ProgressBarSpec) {
  const item = spec.id ? findProgressBar(spec.id) : suggestProgressBarByPrompt(spec.prompt ?? '');
  if (!item) throw new Error(`Cannot generate progress bar. Unknown id: ${spec.id}`);

  const target = spec.target ?? 'react';
  const source = getProgressBarSource(item.id, target);
  return applyGenerationOptions(source, item, spec);
}

export function validateProgressBarRecipe(recipe: ProgressBarRecipe): ProgressBarRecipeValidation {
  const errors: string[] = [];
  const warnings: string[] = [];
  const target = recipe.target ?? recipe.framework ?? 'react';
  const progressBarId = recipe.progressBar ?? recipe.progressBarId ?? recipe.id;

  if (!recipe.id) errors.push('Recipe must include an id.');
  if (!implementedTargets.includes(target as ImplementedProgressTarget)) {
    errors.push(`Recipe target must be one of: ${implementedTargets.join(', ')}.`);
  }

  if (progressBarId && !findProgressBar(progressBarId) && progressBarId !== recipe.id) {
    errors.push(`Unknown progressBar id: ${progressBarId}.`);
  }

  if (!recipe.progressBar && !recipe.progressBarId && recipe.id && !findProgressBar(recipe.id) && !recipe.prompt) {
    warnings.push('Recipe id does not match a catalog item. Add progressBar or prompt for deterministic generation.');
  }

  if (recipe.value !== undefined && (recipe.value < 0 || recipe.value > (recipe.max ?? 100))) {
    warnings.push('Recipe value is outside the expected range. It will be clamped by runtime components.');
  }

  if (!recipe.accessibility?.label && !recipe.label) {
    warnings.push('Add label or accessibility.label so generated progress has an accessible name.');
  }

  if (recipe.status && !['default', 'success', 'warning', 'error', 'paused'].includes(recipe.status)) {
    errors.push(`Unsupported status: ${recipe.status}.`);
  }

  if (!recipe.animation?.reducedMotion && !recipe.accessibility?.reducedMotion) {
    warnings.push('Set animation.reducedMotion or accessibility.reducedMotion to document reduced-motion behavior.');
  }

  return { pass: errors.length === 0, warnings, errors };
}

export function generateProgressBarFromRecipe(recipe: ProgressBarRecipe) {
  const validation = validateProgressBarRecipe(recipe);
  if (!validation.pass) {
    throw new Error(`Invalid progress bar recipe:\n${validation.errors.map((error) => `- ${error}`).join('\n')}`);
  }

  const id = recipe.progressBar ?? recipe.progressBarId ?? (findProgressBar(recipe.id) ? recipe.id : undefined);
  return generateProgressBar({
    id,
    prompt: recipe.prompt,
    target: recipe.target ?? recipe.framework ?? 'react',
    label: recipe.label ?? recipe.accessibility?.label,
    value: recipe.value,
    max: recipe.max,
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

export function auditProgressBarAccessibility(source: string): ProgressBarAuditResult {
  const usesLibraryComponent = /<JustProgressBar\b|<CircularProgress\b|<StepProgress\b/i.test(source);
  const hasProgressSemantics = usesLibraryComponent || /role=["']progressbar["']|<progress\b/i.test(source);
  const hasLabel = /\blabel=|aria-label|aria-labelledby|<label\b|id=["'][^"']*label/i.test(source);
  const hasIndeterminate = /indeterminate|aria-valuetext=["'][^"']*(loading|pending|waiting)/i.test(source);
  const hasDeterminateSignal = usesLibraryComponent || /aria-valuemin|aria-valuemax|role=["']progressbar["']|<progress\b/i.test(source);
  const hasDeterminateValue = hasIndeterminate || !hasDeterminateSignal || /\bvalue=|aria-valuenow/i.test(source);
  const hasReducedMotion = /prefers-reduced-motion|@just-progress-bar\/core\/styles\.css/i.test(source);
  const avoidsColorOnly = usesLibraryComponent || /status|aria-valuetext|success|error|warning|label|icon|aria-live/i.test(source);

  const checks = [
    {
      id: 'semantics',
      title: 'Progress semantics',
      pass: hasProgressSemantics,
      message: hasProgressSemantics ? 'Uses progressbar role, native <progress>, or a just-progress-bar component.' : 'Add role="progressbar" or use native <progress>.'
    },
    {
      id: 'label',
      title: 'Accessible label',
      pass: hasLabel,
      message: hasLabel ? 'Has a visible, prop-based, or ARIA-linked label.' : 'Add label, aria-label, aria-labelledby, or a visible <label>.'
    },
    {
      id: 'value',
      title: 'Determinate value',
      pass: hasDeterminateValue,
      message: hasDeterminateValue ? 'Determinate progress exposes value/aria-valuenow or is documented as indeterminate.' : 'Set aria-valuenow for determinate progress; omit it for indeterminate progress.'
    },
    {
      id: 'reduced-motion',
      title: 'Reduced motion',
      pass: hasReducedMotion,
      message: hasReducedMotion ? 'Includes prefers-reduced-motion fallback or imports the core stylesheet.' : 'Add @media (prefers-reduced-motion: reduce) fallback for animated progress.'
    },
    {
      id: 'color-only',
      title: 'Not color only',
      pass: avoidsColorOnly,
      message: avoidsColorOnly ? 'Status has a text/icon cue, label, or library-managed status semantics.' : 'Do not rely on color alone for success, warning, or error.'
    }
  ];

  return { pass: checks.every((check) => check.pass), checks };
}
