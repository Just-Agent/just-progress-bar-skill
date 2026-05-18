import { JustProgressBar } from '@just-progress-bar/react';
import '@just-progress-bar/core/styles.css';

export function Demo() {
  return (
    <JustProgressBar
      value={80}
      label="Downloading package"
      variant="download"
      status="default"
      showValue
    />
  );
}