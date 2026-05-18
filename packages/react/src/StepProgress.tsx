export type StepProgressProps = {
  steps: string[];
  currentStep: number;
  label?: string;
  variant?: 'steps' | 'emoji' | 'order';
};

const emojiFallback = ['✨', '📦', '🔍', '✅', '🚀'];
const orderFallback = ['Cart', 'Pay', 'Pack', 'Ship', 'Done'];

export function StepProgress({ steps, currentStep, label = 'Progress steps', variant = 'steps' }: StepProgressProps) {
  const normalizedSteps = steps.length > 0 ? steps : variant === 'order' ? orderFallback : ['Start', 'Progress', 'Done'];
  const currentIndex = Math.min(Math.max(currentStep, 0), Math.max(normalizedSteps.length - 1, 0));

  return (
    <div aria-label={label} className={["jpb-steps", `jpb-steps--${variant}`].join(' ')} role="list">
      {normalizedSteps.map((step, index) => {
        const state = index < currentIndex ? 'complete' : index === currentIndex ? 'current' : 'upcoming';
        return (
          <FragmentStep
            key={`${step}-${index}`}
            index={index}
            step={step}
            state={state}
            isLast={index === normalizedSteps.length - 1}
            variant={variant}
          />
        );
      })}
    </div>
  );
}

function FragmentStep({
  index,
  step,
  state,
  isLast,
  variant
}: {
  index: number;
  step: string;
  state: 'complete' | 'current' | 'upcoming';
  isLast: boolean;
  variant: 'steps' | 'emoji' | 'order';
}) {
  const text = variant === 'emoji' ? emojiFallback[index % emojiFallback.length] : state === 'complete' ? '✓' : index + 1;

  return (
    <>
      <div
        className="jpb-step"
        data-state={state}
        role="listitem"
        aria-current={state === 'current' ? 'step' : undefined}
        aria-label={`${step}: ${state}`}
        title={step}
      >
        {variant === 'order' ? step : text}
      </div>
      {!isLast ? <div className="jpb-step-line" data-state={state === 'complete' ? 'complete' : 'upcoming'} aria-hidden="true" /> : null}
    </>
  );
}
