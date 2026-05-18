import { CircularProgress, type CircularProgressProps } from './CircularProgress';
import { JustProgressBar, type JustProgressBarProps } from './JustProgressBar';
import { StepProgress, type StepProgressProps } from './StepProgress';

export type LinearPatternProgressProps = Omit<JustProgressBarProps, 'label' | 'variant'> & {
  label?: string;
};

export type CircularPatternProgressProps = Omit<CircularProgressProps, 'label' | 'variant'> & {
  label?: string;
};

export type StepPatternProgressProps = Omit<StepProgressProps, 'steps' | 'currentStep' | 'variant' | 'label'> & {
  label?: string;
  steps?: string[];
  currentStep?: number;
  value?: number;
  max?: number;
};

function stepIndexFromValue(value = 50, max = 100, stepsLength = 4) {
  if (stepsLength <= 1) return 0;
  if (!Number.isFinite(value) || !Number.isFinite(max) || max <= 0) return 0;
  return Math.max(0, Math.min(stepsLength - 1, Math.round((value / max) * (stepsLength - 1))));
}

function withLinearDefaults(
  props: LinearPatternProgressProps,
  defaults: Pick<JustProgressBarProps, 'label' | 'variant'> & Partial<JustProgressBarProps>
) {
  const { label = defaults.label, value = defaults.value ?? 72, showValue = defaults.showValue ?? true, ...rest } = props;
  return <JustProgressBar {...defaults} {...rest} label={label} value={value} showValue={showValue} />;
}

export function GradientLoadingProgress(props: LinearPatternProgressProps) {
  return withLinearDefaults(props, { label: 'Gradient Loading', variant: 'gradient', value: 72, showValue: true });
}

export function IconProgress(props: LinearPatternProgressProps) {
  return withLinearDefaults(props, { label: 'Icon Progress', variant: 'icon', value: 64, marker: '⚙', markerLabel: 'processing' });
}

export function DotLineMinimalProgress(props: LinearPatternProgressProps) {
  return withLinearDefaults(props, { label: 'Dot Line Minimal', variant: 'minimal', value: 48, showValue: false });
}

export function LineNumberProgress(props: LinearPatternProgressProps) {
  return withLinearDefaults(props, { label: 'Line Number Progress', variant: 'line-number', value: 86, markerLabel: '86%' });
}

export function DownloadButtonProgress(props: LinearPatternProgressProps) {
  return withLinearDefaults(props, { label: 'Download Button', variant: 'download', value: 80, statusText: 'Downloading' });
}

export function StatusFeedbackProgress(props: LinearPatternProgressProps) {
  const { status = 'success', statusText = 'Success', ...rest } = props;
  return withLinearDefaults(rest, { label: 'Status Feedback', variant: 'feedback', value: 100, status, statusText });
}

export function VerticalProgress(props: LinearPatternProgressProps) {
  return withLinearDefaults(props, { label: 'Vertical Progress', variant: 'vertical', value: 58, orientation: 'vertical' });
}

export function CircularBasicProgress({ label = 'Circular Basic', value = 68, showValue = true, ...props }: CircularPatternProgressProps) {
  return <CircularProgress {...props} label={label} value={value} variant="circular" showValue={showValue} />;
}

export function CircularDashboardProgress({ label = 'Circular Dashboard', value = 74, showValue = true, ...props }: CircularPatternProgressProps) {
  return <CircularProgress {...props} label={label} value={value} variant="dashboard" showValue={showValue} />;
}

export function NeonRingProgress({ label = 'Neon Ring', value = 82, showValue = true, ...props }: CircularPatternProgressProps) {
  return <CircularProgress {...props} label={label} value={value} variant="neon" showValue={showValue} />;
}

export function EmojiScheduleProgress({ label = 'Emoji Schedule', steps = ['Plan', 'Build', 'Review', 'Ship'], currentStep, value = 66, max = 100 }: StepPatternProgressProps) {
  return <StepProgress label={label} steps={steps} currentStep={currentStep ?? stepIndexFromValue(value, max, steps.length)} variant="emoji" />;
}

export function AppleWatchRingsProgress({ label = 'Apple Watch Rings', value = 52, showValue = true, ...props }: CircularPatternProgressProps) {
  return <CircularProgress {...props} label={label} value={value} variant="watch" showValue={showValue} />;
}

export function HappyHeartProgress(props: LinearPatternProgressProps) {
  return withLinearDefaults(props, { label: 'Happy Heart', variant: 'heart', value: 70, marker: '♥', markerLabel: 'heart progress' });
}

export function CuteGameLoadingProgress(props: LinearPatternProgressProps) {
  return withLinearDefaults(props, { label: 'Cute Game Loading', variant: 'game', value: 58, marker: '★', markerLabel: 'level loading' });
}

export function MusicPlayerProgress(props: LinearPatternProgressProps) {
  return withLinearDefaults(props, { label: 'Music Player', variant: 'music', value: 35, markerLabel: '1:24 / 4:00' });
}

export function BubbleSliderProgress(props: LinearPatternProgressProps) {
  return withLinearDefaults(props, { label: 'Bubble Slider', variant: 'bubble', value: 44, markerLabel: '44%' });
}

export function ThreeDCapsuleProgress(props: LinearPatternProgressProps) {
  return withLinearDefaults(props, { label: '3D Capsule', variant: 'capsule3d', value: 76 });
}

export function StepProgressPattern({ label = 'Step Progress', steps = ['Start', 'Upload', 'Review', 'Done'], currentStep, value = 66, max = 100 }: StepPatternProgressProps) {
  return <StepProgress label={label} steps={steps} currentStep={currentStep ?? stepIndexFromValue(value, max, steps.length)} variant="steps" />;
}

export function LightsaberProgress(props: LinearPatternProgressProps) {
  return withLinearDefaults(props, { label: 'Lightsaber', variant: 'lightsaber', value: 90, markerLabel: 'force charge' });
}

export function OrderStepsProgress({ label = 'Order Steps', steps = ['Cart', 'Pay', 'Pack', 'Ship', 'Done'], currentStep, value = 60, max = 100 }: StepPatternProgressProps) {
  return <StepProgress label={label} steps={steps} currentStep={currentStep ?? stepIndexFromValue(value, max, steps.length)} variant="order" />;
}

export function ColorBallProgress(props: LinearPatternProgressProps) {
  return withLinearDefaults(props, { label: 'Color Ball', variant: 'color-ball', value: 67, marker: '●', markerLabel: 'color marker' });
}

export function PlayerProgress(props: LinearPatternProgressProps) {
  return withLinearDefaults(props, { label: 'Player Progress', variant: 'player', value: 41, markerLabel: '00:41' });
}

export function HelixBarProgress(props: LinearPatternProgressProps) {
  return withLinearDefaults(props, { label: 'Helix Bar', variant: 'helix', value: 63 });
}

export function ThaiPatternProgress(props: LinearPatternProgressProps) {
  return withLinearDefaults(props, { label: 'Thai Pattern Progress', variant: 'thai-pattern', value: 55 });
}

export const patternComponentMap = {
  'gradient-loading': GradientLoadingProgress,
  'icon-progress': IconProgress,
  'dot-line-minimal': DotLineMinimalProgress,
  'line-number-progress': LineNumberProgress,
  'download-button': DownloadButtonProgress,
  'status-feedback': StatusFeedbackProgress,
  'vertical-progress': VerticalProgress,
  'circular-basic': CircularBasicProgress,
  'circular-dashboard': CircularDashboardProgress,
  'neon-ring': NeonRingProgress,
  'emoji-schedule': EmojiScheduleProgress,
  'apple-watch-rings': AppleWatchRingsProgress,
  'happy-heart': HappyHeartProgress,
  'cute-game-loading': CuteGameLoadingProgress,
  'music-player': MusicPlayerProgress,
  'bubble-slider': BubbleSliderProgress,
  'three-d-capsule': ThreeDCapsuleProgress,
  'step-progress': StepProgressPattern,
  lightsaber: LightsaberProgress,
  'order-steps': OrderStepsProgress,
  'color-ball': ColorBallProgress,
  'player-progress': PlayerProgress,
  'helix-bar': HelixBarProgress,
  'thai-pattern-progress': ThaiPatternProgress
} as const;

export type PatternComponentId = keyof typeof patternComponentMap;
