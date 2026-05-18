import type { CSSProperties, ReactNode } from 'react';
import { useId } from 'react';
import type { ProgressStatus, ProgressVariant } from '@just-progress-bar/core';

export type JustProgressBarProps = {
  value?: number;
  max?: number;
  label: string;
  variant?: ProgressVariant;
  status?: ProgressStatus;
  showValue?: boolean;
  indeterminate?: boolean;
  orientation?: 'horizontal' | 'vertical';
  marker?: ReactNode;
  markerLabel?: string;
  statusText?: string;
  ariaValueText?: string;
  className?: string;
  style?: CSSProperties;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function toPercent(value = 0, max = 100) {
  if (!Number.isFinite(value) || !Number.isFinite(max) || max <= 0) return 0;
  return clamp((value / max) * 100, 0, 100);
}

function statusCopy(status: ProgressStatus) {
  if (status === 'success') return 'Success';
  if (status === 'warning') return 'Warning';
  if (status === 'error') return 'Error';
  if (status === 'paused') return 'Paused';
  return undefined;
}

export function JustProgressBar({
  value = 0,
  max = 100,
  label,
  variant = 'gradient',
  status = 'default',
  showValue = false,
  indeterminate = false,
  orientation = variant === 'vertical' ? 'vertical' : 'horizontal',
  marker,
  markerLabel,
  statusText,
  ariaValueText,
  className,
  style
}: JustProgressBarProps) {
  const reactId = useId();
  const percent = toPercent(value, max);
  const safeValue = clamp(value, 0, max);
  const labelId = `${reactId}-label`;
  const isVertical = orientation === 'vertical' || variant === 'vertical';
  const visibleStatus = statusText ?? statusCopy(status);

  const progressStyle = {
    '--jpb-percent': `${percent}%`,
    ...style
  } as CSSProperties;

  const ariaProps = indeterminate
    ? { 'aria-valuetext': ariaValueText ?? 'Loading' }
    : {
        'aria-valuemin': 0,
        'aria-valuemax': max,
        'aria-valuenow': safeValue,
        'aria-valuetext': ariaValueText
      };

  const shouldRenderMarker = Boolean(marker) || ['bubble', 'player', 'color-ball', 'heart', 'icon'].includes(variant);

  return (
    <div className={["jpb-field", className].filter(Boolean).join(' ')}>
      <div className="jpb-label-row">
        <span id={labelId}>{label}</span>
        {showValue && !indeterminate ? <span className="jpb-value-text">{Math.round(percent)}%</span> : null}
        {visibleStatus ? (
          <span className="jpb-status-text" data-status={status}>
            {visibleStatus}
          </span>
        ) : null}
      </div>
      <div
        className={[
          'jpb',
          `jpb--${variant}`,
          isVertical ? 'jpb--vertical' : '',
          indeterminate ? 'jpb--indeterminate' : ''
        ].filter(Boolean).join(' ')}
        role="progressbar"
        aria-labelledby={labelId}
        aria-orientation={isVertical ? 'vertical' : 'horizontal'}
        data-status={status}
        style={progressStyle}
        {...ariaProps}
      >
        <span className="jpb__fill" />
        {shouldRenderMarker ? (
          <span className="jpb__marker" data-label={markerLabel ?? `${Math.round(percent)}%`} aria-hidden="true">
            {marker}
          </span>
        ) : null}
      </div>
    </div>
  );
}
