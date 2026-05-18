import { StepProgress } from '@just-progress-bar/react';
import '@just-progress-bar/core/styles.css';

export function Demo() {
  return (
    <StepProgress
      label="Checkout progress"
      steps={["Cart", "Payment", "Packing", "Shipped", "Delivered"]}
      currentStep={2}
      variant="order"
    />
  );
}