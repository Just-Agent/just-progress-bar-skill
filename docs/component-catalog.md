# Component Catalog

The v0.4.0 catalog includes 24 original progress bar patterns. Each catalog item includes:

- `id`
- `name`
- `category`
- `variant`
- `description`
- `tags`
- `defaultValue`
- `props`
- `tokens`
- `accessibility`
- `reducedMotion`
- `source.react`
- `source.htmlCss`
- `preview`
- `originality`

## Categories

```txt
bar, circular, steps, button, media, game, neon, emotional, vertical, experimental
```

## Built-in IDs

```txt
gradient-loading
icon-progress
dot-line-minimal
line-number-progress
download-button
status-feedback
vertical-progress
circular-basic
circular-dashboard
neon-ring
emoji-schedule
apple-watch-rings
happy-heart
cute-game-loading
music-player
bubble-slider
three-d-capsule
step-progress
lightsaber
order-steps
color-ball
player-progress
helix-bar
thai-pattern-progress
```

## React wrapper exports

v0.4.0 adds dedicated wrapper exports for all 24 catalog IDs in `packages/react/src/patterns.tsx`.

```tsx
import { NeonRingProgress, OrderStepsProgress, patternComponentMap } from '@just-progress-bar/react';

export function Demo() {
  return <NeonRingProgress label="Agent is generating" value={82} />;
}
```

The `patternComponentMap` lets Gallery or an Agent-selected renderer map a catalog ID to a wrapper component.

## Generated HTML/CSS examples

Run:

```bash
node scripts/generate-all-html-css.mjs
node scripts/html-css-snippet-smoke.mjs
```

The generated examples under `examples/html-css/generated/` are standalone HTML pages with progress/list semantics, accessible labels, and `prefers-reduced-motion` CSS.

## Adding a new pattern

1. Add the item to `packages/core/src/catalog.json`.
2. Add a matching `variant` style in `packages/core/src/styles.css`.
3. Add or reuse a React component in `packages/react`.
4. Add a wrapper export in `packages/react/src/patterns.tsx` when the pattern is public.
5. Add at least one recipe when the pattern maps to a common use case.
6. Update Gallery copy if the new pattern belongs in a featured group.
7. Run `node scripts/smoke-test.mjs` and `node scripts/validate-catalog.mjs`.

## Naming rules

- IDs: kebab-case, stable, descriptive.
- Categories: use the predefined category list.
- Variants: correspond to CSS class suffixes.
- Do not copy third-party visual assets, images, or code.
