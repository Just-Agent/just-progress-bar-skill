import { JustProgressBar } from '@just-progress-bar/react';
import '@just-progress-bar/core/styles.css';

export function Demo() {
  return (
    <JustProgressBar
      label="Waiting for server response"
      indeterminate
      ariaValueText="Loading"
      variant="gradient"
      status="default"
    />
  );
}