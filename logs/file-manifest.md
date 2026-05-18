# File Manifest

## v0.5.0 - 2026-05-18

### Zip file

`just-progress-bar-skill-v0.5.0.zip`

### Purpose

This zip contains the complete release-candidate source tree for uploading to GitHub. It includes Roadmap, changelog, release notes, logs, docs, packages, Gallery, Skill, MCP server, CI workflow, release workflow, examples, recipes, tests, and scripts. It intentionally excludes `node_modules`, `tmp`, `reports`, `.git`, and generated release artifacts.

### Important files and directories

| File or directory | Purpose |
|---|---|
| `README.md` | English product README with release-readiness guidance. |
| `README.zh-CN.md` | Chinese product README with release-readiness guidance. |
| `ROADMAP.md` | Long-term checkbox-based Roadmap with v0.5.0 completed tasks checked. |
| `docs/roadmap.md` | Docs copy of the Roadmap. |
| `docs/runtime-verification.md` | Runtime/browser/visual/MCP SDK verification guide. |
| `docs/release-checklist.md` | GitHub upload and release checklist. |
| `docs/github-release.md` | GitHub release workflow guide. |
| `docs/release.md` | Release workflow and publish guidance. |
| `docs/visual-regression.md` | Visual regression policy and artifact guide. |
| `CHANGELOG.md` | Versioned change history including v0.5.0. |
| `RELEASE_NOTES.md` | User-facing release notes including v0.5.0. |
| `logs/iteration-log.md` | Detailed v0.5.0 execution and validation log. |
| `logs/roadmap-progress.md` | Roadmap progress, completed tasks, partial tasks, and pending tasks. |
| `logs/task-completion.md` | Task-to-file/validation audit table. |
| `logs/version-history.md` | Version and zip history. |
| `packages/core` | Catalog, types, registry, generation, recipes, and a11y audit. |
| `packages/react` | React progress components and 24 pattern wrappers. |
| `packages/cli` | CLI for list/generate/recipe/audit/gallery/skill/MCP. |
| `packages/skill` | Agent Skill instructions, resources, and scripts. |
| `packages/mcp-server` | MCP helper surface plus official SDK stdio / Streamable HTTP runtime. |
| `apps/gallery` | Gallery app source. |
| `scripts/browser-smoke.mjs` | Dependency-light/static fallback and strict Playwright browser rendering smoke for generated snippets. |
| `scripts/visual-regression.mjs` | Structural visual regression and screenshot report harness. |
| `scripts/runtime-verification.mjs` | Runtime verification suite wrapper. |
| `scripts/release-readiness.mjs` | Release readiness check. |
| `scripts/release-preflight.mjs` | Preflight check for GitHub upload. |
| `.github/workflows/ci.yml` | CI with smoke, browser, visual, runtime, SDK, typecheck, and build. |
| `.github/workflows/release.yml` | Manual release candidate workflow with gated npm publishing. |

### v0.5.0 newly added or promoted files

- `packages/mcp-server/src/sdk-server.ts`
- `packages/mcp-server/src/sdk-server.mjs`
- `packages/mcp-server/src/cli.ts`
- `packages/mcp-server/src/run-stdio.mjs`
- `packages/mcp-server/src/official-sdk.ts`
- `packages/mcp-server/src/official-smoke.ts`
- `packages/mcp-server/src/runtime-core.mjs`
- `scripts/browser-smoke.mjs`
- `scripts/visual-regression.mjs`
- `scripts/runtime-verification.mjs`
- `scripts/runtime-verify.mjs`
- `scripts/release-readiness.mjs`
- `scripts/release-preflight.mjs`
- `scripts/release-check.mjs`
- `scripts/mcp-runtime-smoke.mjs`
- `scripts/mcp-sdk-smoke.mjs`
- `scripts/skill-runtime-smoke.mjs`
- `scripts/agent-runtime-smoke.mjs`
- `tests/browser/gallery-smoke.spec.ts`
- `tests/browser/visual-regression.spec.ts`
- `tests/visual-baselines/snippet-manifest.json`
- `docs/runtime-verification.md`
- `docs/release-checklist.md`
- `docs/github-release.md`
- `docs/visual-regression.md`
- `.github/workflows/release.yml`
- `playwright.config.ts`

### v0.5.0 modified files

- `README.md`
- `README.zh-CN.md`
- `ROADMAP.md`
- `docs/roadmap.md`
- `docs/mcp-integration.md`
- `docs/cli.md`
- `docs/deployment.md`
- `CHANGELOG.md`
- `RELEASE_NOTES.md`
- `VERSION`
- `package.json`
- `workspace package files`
- `.github/workflows/ci.yml`
- `.github/workflows/release.yml`
- `.gitignore`
- `packages/cli/src/index.mjs`
- `packages/mcp-server/README.md`
- `packages/mcp-server/package.json`
- `packages/mcp-server/src/server.ts`
- `logs/*`

### v0.5.0 deleted files

None.

## Full file list

- `.github/workflows/ci.yml`
- `.github/workflows/release.yml`
- `.gitignore`
- `.npmrc`
- `.vscode/settings.json`
- `CHANGELOG.md`
- `CODE_OF_CONDUCT.md`
- `CONTRIBUTING.md`
- `LICENSE`
- `README.md`
- `README.zh-CN.md`
- `RELEASE_NOTES.md`
- `ROADMAP.md`
- `SECURITY.md`
- `VERSION`
- `apps/gallery/index.html`
- `apps/gallery/package.json`
- `apps/gallery/src/App.tsx`
- `apps/gallery/src/main.tsx`
- `apps/gallery/src/styles.css`
- `apps/gallery/tsconfig.json`
- `apps/gallery/vite.config.ts`
- `docs/accessibility.md`
- `docs/architecture.md`
- `docs/cli.md`
- `docs/component-catalog.md`
- `docs/deployment.md`
- `docs/github-release.md`
- `docs/mcp-integration.md`
- `docs/release-checklist.md`
- `docs/release.md`
- `docs/roadmap.md`
- `docs/runtime-verification.md`
- `docs/skill-integration.md`
- `docs/visual-regression.md`
- `examples/agent-prompts/progressbar-prompts.md`
- `examples/generated-recipes/checkout-steps/ProgressBar.tsx`
- `examples/generated-recipes/dashboard-ring/ProgressBar.tsx`
- `examples/generated-recipes/download-button/ProgressBar.tsx`
- `examples/generated-recipes/game-loading/index.html`
- `examples/generated-recipes/indeterminate-loading/ProgressBar.tsx`
- `examples/generated-recipes/music-player/ProgressBar.tsx`
- `examples/generated-recipes/neon-loader/ProgressBar.tsx`
- `examples/generated-recipes/upload-progress/ProgressBar.tsx`
- `examples/html-css/circular-neon.html`
- `examples/html-css/generated/apple-watch-rings/index.html`
- `examples/html-css/generated/bubble-slider/index.html`
- `examples/html-css/generated/circular-basic/index.html`
- `examples/html-css/generated/circular-dashboard/index.html`
- `examples/html-css/generated/color-ball/index.html`
- `examples/html-css/generated/cute-game-loading/index.html`
- `examples/html-css/generated/dot-line-minimal/index.html`
- `examples/html-css/generated/download-button/index.html`
- `examples/html-css/generated/emoji-schedule/index.html`
- `examples/html-css/generated/gradient-loading/index.html`
- `examples/html-css/generated/happy-heart/index.html`
- `examples/html-css/generated/helix-bar/index.html`
- `examples/html-css/generated/icon-progress/index.html`
- `examples/html-css/generated/index.html`
- `examples/html-css/generated/lightsaber/index.html`
- `examples/html-css/generated/line-number-progress/index.html`
- `examples/html-css/generated/music-player/index.html`
- `examples/html-css/generated/neon-ring/index.html`
- `examples/html-css/generated/order-steps/index.html`
- `examples/html-css/generated/player-progress/index.html`
- `examples/html-css/generated/status-feedback/index.html`
- `examples/html-css/generated/step-progress/index.html`
- `examples/html-css/generated/thai-pattern-progress/index.html`
- `examples/html-css/generated/three-d-capsule/index.html`
- `examples/html-css/generated/vertical-progress/index.html`
- `examples/html-css/heart-loader.html`
- `examples/html-css/helix-bar.html`
- `examples/html-css/index.html`
- `examples/html-css/lightsaber.html`
- `examples/html-css/linear-gradient.html`
- `examples/html-css/order-stepper.html`
- `examples/html-css/thai-pattern-progress.html`
- `examples/mcp-client/README.md`
- `examples/react/App.tsx`
- `logs/file-manifest.md`
- `logs/iteration-log.md`
- `logs/roadmap-progress.md`
- `logs/task-completion.md`
- `logs/version-history.md`
- `package.json`
- `packages/cli/package.json`
- `packages/cli/src/index.mjs`
- `packages/core/package.json`
- `packages/core/src/catalog.json`
- `packages/core/src/index.ts`
- `packages/core/src/registry.ts`
- `packages/core/src/styles.css`
- `packages/core/src/types.ts`
- `packages/core/tsconfig.json`
- `packages/mcp-server/README.md`
- `packages/mcp-server/package.json`
- `packages/mcp-server/src/cli.ts`
- `packages/mcp-server/src/official-sdk.ts`
- `packages/mcp-server/src/official-smoke.ts`
- `packages/mcp-server/src/run-stdio.mjs`
- `packages/mcp-server/src/runtime-core.mjs`
- `packages/mcp-server/src/sdk-server.mjs`
- `packages/mcp-server/src/sdk-server.ts`
- `packages/mcp-server/src/server.ts`
- `packages/mcp-server/src/stdio.ts`
- `packages/mcp-server/src/transport.ts`
- `packages/mcp-server/tsconfig.json`
- `packages/react/package.json`
- `packages/react/src/CircularProgress.tsx`
- `packages/react/src/JustProgressBar.tsx`
- `packages/react/src/StepProgress.tsx`
- `packages/react/src/index.ts`
- `packages/react/src/patterns.tsx`
- `packages/react/src/types.ts`
- `packages/react/tsconfig.json`
- `packages/skill/SKILL.md`
- `packages/skill/package.json`
- `packages/skill/resources/accessibility-checklist.md`
- `packages/skill/resources/catalog.json`
- `packages/skill/resources/catalog.md`
- `packages/skill/resources/component-selection-guide.md`
- `packages/skill/resources/mcp-tooling.md`
- `packages/skill/resources/prompt-recipes.md`
- `packages/skill/scripts/audit-progressbar.mjs`
- `packages/skill/scripts/generate-progressbar.mjs`
- `playwright.config.ts`
- `pnpm-workspace.yaml`
- `recipes/checkout-steps.json`
- `recipes/dashboard-ring.json`
- `recipes/download-button.json`
- `recipes/game-loading.json`
- `recipes/indeterminate-loading.json`
- `recipes/music-player.json`
- `recipes/neon-loader.json`
- `recipes/recipe.schema.json`
- `recipes/upload-progress.json`
- `scripts/agent-runtime-smoke.mjs`
- `scripts/browser-smoke.mjs`
- `scripts/generate-all-html-css.mjs`
- `scripts/html-css-snippet-smoke.mjs`
- `scripts/mcp-runtime-smoke.mjs`
- `scripts/mcp-sdk-smoke.mjs`
- `scripts/recipe-runner.mjs`
- `scripts/release-check.mjs`
- `scripts/release-preflight.mjs`
- `scripts/release-readiness.mjs`
- `scripts/run-recipes.mjs`
- `scripts/runtime-verification.mjs`
- `scripts/runtime-verify.mjs`
- `scripts/skill-runtime-smoke.mjs`
- `scripts/smoke-test.mjs`
- `scripts/validate-catalog.mjs`
- `scripts/validate-roadmap.mjs`
- `scripts/visual-regression.mjs`
- `tests/a11y-audit.test.mjs`
- `tests/browser/gallery-smoke.spec.ts`
- `tests/browser/visual-regression.spec.ts`
- `tests/gallery-smoke.spec.ts`
- `tests/gallery-visual.spec.ts`
- `tests/indeterminate-generation.test.mjs`
- `tests/pattern-wrappers.test.mjs`
- `tests/prompt-suggestion.test.mjs`
- `tests/visual-baselines/snippet-manifest.json`
- `tsconfig.base.json`
