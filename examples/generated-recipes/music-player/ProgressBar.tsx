import { JustProgressBar } from '@just-progress-bar/react';
import '@just-progress-bar/core/styles.css';

export function Demo() {
  return (
    <JustProgressBar
      value={35}
      label="Song playback"
      variant="music"
      status="default"
      showValue
    />
  );
}