# Prompt Recipes

## Upload progress

```txt
Select a progress bar for uploading files. Prefer gradient-loading unless the user asks for a circular or neon style. Generate React code with a visible label and showValue.
```

## Download button

```txt
Select download-button. Generate a CTA-like progress bar with role="progressbar", a clear label, and a visible status text such as Downloading.
```

## Checkout steps

```txt
Select order-steps. Use steps: Cart, Payment, Packing, Shipped, Delivered. Mark the current step with aria-current="step".
```

## Unknown wait time

```txt
Use indeterminate progress. Omit aria-valuenow. Include aria-valuetext="Loading" or a visible label.
```

## Neon AI generation

```txt
Select neon-ring or lightsaber. Keep glow original. Include prefers-reduced-motion fallback.
```


## Recipe generation

```txt
When the user asks for repeatable output, create or read a recipe JSON with id, target, progressBarId, label, value, accessibility, and output. Run the recipe through just-progress-bar recipe or packages/skill/scripts/generate-progressbar.mjs.
```

## Roadmap-driven iteration

```txt
When improving this repository, read ROADMAP.md first, choose high-value unchecked tasks, implement real code/docs, mark completed items with [x], and update CHANGELOG, RELEASE_NOTES, logs/roadmap-progress.md, and logs/task-completion.md.
```
