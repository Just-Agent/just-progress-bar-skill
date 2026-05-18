import { CircularProgress } from '@just-progress-bar/react';
import '@just-progress-bar/core/styles.css';

export function Demo() {
  return (
    <CircularProgress
      value={82}
      label="Generating preview"
      variant="neon"
      showValue
    />
  );
}