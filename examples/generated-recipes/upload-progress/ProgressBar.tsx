import { JustProgressBar } from '@just-progress-bar/react';
import '@just-progress-bar/core/styles.css';

export function Demo() {
  return (
    <JustProgressBar
      value={72}
      label="Uploading design assets"
      variant="gradient"
      status="default"
      showValue
    />
  );
}