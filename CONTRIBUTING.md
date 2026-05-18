# Contributing

Thanks for improving `just-progress-bar-skill`.

## Rules

- Keep this repository as a monorepo.
- Use kebab-case IDs for catalog items.
- Do not copy third-party assets, Dribbble shots, PSDs, PNGs, trademarked designs, or code.
- Every pattern should include React source, HTML/CSS source, accessibility notes, and reduced-motion behavior.
- Run `node scripts/smoke-test.mjs` before opening a PR.

## Add a new progress bar

1. Update `packages/core/src/catalog.json`.
2. Add CSS under `packages/core/src/styles.css`.
3. Add or update React support under `packages/react`.
4. Add a recipe if it maps to a common user scenario.
5. Update docs and logs.
