import type { CSSProperties } from 'react';
import { useId } from 'react';

export type CircularProgressProps = {
  value?: number;
  max?: number;
  label: string;
  size?: number;
  variant?: 'circular' | 'neon' | 'dashboard' | 'watch';
  showValue?: boolean;
  indeterminate?: boolean;
  ariaValueText?: string;
  className?: string;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function CircularProgress({
  value = 0,
  max = 100,
  label,
  size = 120,
  variant = 'circular',
  showValue = true,
  indeterminate = false,
  ariaValueText,
  className
}: CircularProgressProps) {
  const reactId = useId();
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const safeValue = clamp(value, 0, max);
  const percent = max > 0 ? clamp((safeValue / max) * 100, 0, 100) : 0;
  const dashOffset = circumference - (percent / 100) * circumference;
  const labelId = `${reactId}-circle-label`;
  const gradientId = `${reactId}-circle-gradient`;

  const style = {
    '--jpb-size': `${size}px`,
    '--jpb-percent': percent
  } as CSSProperties;

  const ariaProps = indeterminate
    ? { 'aria-valuetext': ariaValueText ?? 'Loading' }
    : {
        'aria-valuemin': 0,
        'aria-valuemax': max,
        'aria-valuenow': safeValue,
        'aria-valuetext': ariaValueText
      };

  return (
    <div
      className={["jpb-circle", `jpb-circle--${variant}`, indeterminate ? 'jpb-circle--indeterminate' : '', className]
        .filter(Boolean)
        .join(' ')}
      role="progressbar"
      aria-labelledby={labelId}
      style={style}
      {...ariaProps}
    >
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--jpb-fill-start)" />
            <stop offset="100%" stopColor="var(--jpb-fill-end)" />
          </linearGradient>
        </defs>
        <circle className="jpb-circle__track" cx="60" cy="60" r={radius} />
        <circle
          className="jpb-circle__value"
          cx="60"
          cy="60"
          r={radius}
          stroke={`url(#${gradientId})`}
          strokeDasharray={circumference}
          strokeDashoffset={indeterminate ? circumference * 0.25 : dashOffset}
        />
      </svg>
      <span className="jpb-circle__content">
        <span id={labelId}>{label}</span>
        {showValue && !indeterminate ? <span>{Math.round(percent)}%</span> : null}
      </span>
    </div>
  );
}
