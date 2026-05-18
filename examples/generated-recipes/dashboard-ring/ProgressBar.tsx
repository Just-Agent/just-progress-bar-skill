import { CircularProgress } from '@just-progress-bar/react';
import '@just-progress-bar/core/styles.css';

export function Demo() {
  return (
    <CircularProgress
      value={74}
      label="CPU budget"
      variant="dashboard"
      showValue
    />
  );
}