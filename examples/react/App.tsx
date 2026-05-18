import { CircularProgress, JustProgressBar, NeonRingProgress, OrderStepsProgress, StepProgress } from '@just-progress-bar/react';
import '@just-progress-bar/core/styles.css';

export function App() {
  return (
    <main style={{ display: 'grid', gap: 24, maxWidth: 720, margin: '40px auto', fontFamily: 'system-ui' }}>
      <h1>just-progress-bar-skill React example</h1>
      <JustProgressBar value={72} label="Uploading design assets" variant="gradient" showValue />
      <CircularProgress value={82} label="AI generation" variant="neon" showValue />
      <StepProgress steps={['Cart', 'Payment', 'Packing', 'Delivered']} currentStep={2} variant="order" />
      <NeonRingProgress label="Agent selected wrapper" value={82} />
      <OrderStepsProgress label="Order wrapper" value={60} />
    </main>
  );
}
