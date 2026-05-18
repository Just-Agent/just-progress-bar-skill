# Accessibility

Progress bars are status indicators. They must be understandable to assistive technologies and to users who cannot rely on animation or color alone.

## Determinate progress

Use `role="progressbar"` or native `<progress>` and expose the current value.

```html
<div
  role="progressbar"
  aria-label="Uploading assets"
  aria-valuemin="0"
  aria-valuemax="100"
  aria-valuenow="72"
>
  <span style="width:72%"></span>
</div>
```

## Indeterminate progress

When the actual value is unknown, omit `aria-valuenow`.

```html
<div role="progressbar" aria-label="Waiting for server response"></div>
```

## Labeling

Use one of:

- visible `<label>` with native `<progress>`;
- `aria-label`;
- `aria-labelledby` pointing to visible text.

## Status feedback

Do not rely on color alone. A green bar should also have text like `Success`, an icon with a label, or `aria-valuetext`.

## Reduced motion

All animated patterns should include:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

## CLI audit

```bash
just-progress-bar audit ./src/MyProgressBar.tsx
```

The audit checks progress semantics, labels, determinate values, reduced motion, and color-only status risks.

## Generation behavior in v0.4.0

`just-progress-bar generate --indeterminate` and recipes with `indeterminate: true`, `accessibility.determinate: false`, or `accessibility.omitAriaValueNow: true` now generate indeterminate React source. The generated React source removes the determinate `value` prop and adds `indeterminate` plus `ariaValueText="Loading"`.

```bash
just-progress-bar generate --id gradient-loading --target react --indeterminate --out ./Indeterminate.tsx
```

For HTML/CSS output, indeterminate generation omits `aria-valuenow` and uses `aria-valuetext` instead.
