# Accessibility Checklist

- Has native `<progress>` or `role="progressbar"`.
- Has accessible label via visible text, `aria-label`, or `aria-labelledby`.
- Determinate progress has `aria-valuenow`.
- Indeterminate progress omits `aria-valuenow`.
- Uses `aria-valuemin` and `aria-valuemax` when helpful.
- Does not rely on color alone for status feedback.
- Includes text/icon status when success, warning, or error is shown.
- Supports `prefers-reduced-motion`.
- Avoids fast flashing or disorienting motion.
