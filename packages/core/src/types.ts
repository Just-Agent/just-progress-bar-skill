export type ProgressCategory =
  | 'bar'
  | 'circular'
  | 'steps'
  | 'button'
  | 'media'
  | 'game'
  | 'neon'
  | 'emotional'
  | 'vertical'
  | 'experimental';

export type ProgressVariant =
  | 'gradient'
  | 'icon'
  | 'minimal'
  | 'line-number'
  | 'download'
  | 'feedback'
  | 'vertical'
  | 'circular'
  | 'dashboard'
  | 'neon'
  | 'emoji'
  | 'watch'
  | 'heart'
  | 'game'
  | 'music'
  | 'bubble'
  | 'capsule3d'
  | 'steps'
  | 'lightsaber'
  | 'order'
  | 'color-ball'
  | 'player'
  | 'helix'
  | 'thai-pattern';

export type ProgressTarget = 'react' | 'html-css' | 'vue' | 'svelte' | 'web-component';
export type ImplementedProgressTarget = 'react' | 'html-css';
export type ProgressStatus = 'default' | 'success' | 'warning' | 'error' | 'paused';

export type ProgressBarSource = {
  react: string;
  htmlCss: string;
};

export type ProgressBarPreview = {
  value: number;
  status?: ProgressStatus;
  component: 'JustProgressBar' | 'CircularProgress' | 'StepProgress';
};

export type ProgressBarRegistryItem = {
  id: string;
  name: string;
  category: ProgressCategory;
  variant: ProgressVariant;
  description: string;
  tags: string[];
  defaultValue: number;
  props: Record<string, string>;
  tokens: Record<string, string>;
  accessibility: string[];
  reducedMotion: string;
  source: ProgressBarSource;
  preview: ProgressBarPreview;
  originality: string;
};

export type ProgressBarSpec = {
  id?: string;
  prompt?: string;
  label?: string;
  value?: number;
  max?: number;
  indeterminate?: boolean;
  variant?: ProgressVariant;
  category?: ProgressCategory;
  target?: ProgressTarget;
  status?: ProgressStatus;
  theme?: 'default' | 'neon' | 'cute' | 'enterprise' | 'game';
  showValue?: boolean;
  output?: string;
};

export type ProgressBarRecipe = {
  id: string;
  description?: string;
  category?: ProgressCategory;
  target?: ImplementedProgressTarget;
  framework?: 'react' | 'html-css';
  progressBar?: string;
  progressBarId?: string;
  prompt?: string;
  value?: number;
  max?: number;
  label?: string;
  indeterminate?: boolean;
  status?: ProgressStatus;
  theme?: ProgressBarSpec['theme'];
  tokens?: Record<string, string>;
  animation?: {
    reducedMotion?: boolean | string;
    durationMs?: number;
    easing?: string;
  };
  accessibility?: {
    label?: string;
    valueText?: string;
    determinate?: boolean;
    ariaValueNow?: number;
    omitAriaValueNow?: boolean;
    reducedMotion?: boolean | string;
    avoidColorOnly?: boolean;
  };
  output?: string;
};

export type ProgressBarRecipeValidation = {
  pass: boolean;
  warnings: string[];
  errors: string[];
};

export type ProgressBarAuditCheck = {
  id: string;
  title: string;
  pass: boolean;
  message: string;
};

export type ProgressBarAuditResult = {
  pass: boolean;
  checks: ProgressBarAuditCheck[];
};

export type PromptSuggestion = {
  id: string;
  confidence: number;
  reason: string;
  keywords: string[];
};
