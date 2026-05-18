# Changelog

## v0.5.0 - 2026-05-18

### Added

- Added official `@modelcontextprotocol/sdk` MCP server wiring with stdio and Streamable HTTP entry points in `packages/mcp-server/src/sdk-server.ts`, `packages/mcp-server/src/sdk-server.mjs`, `packages/mcp-server/src/cli.ts`, and `packages/mcp-server/src/run-stdio.mjs`.
- Added browser rendering smoke via `scripts/browser-smoke.mjs` and Playwright Gallery smoke specs.
- Added structural visual regression guard via `scripts/visual-regression.mjs`, `tests/browser/visual-regression.spec.ts`, and `tests/visual-baselines/`.
- Added runtime verification scripts for Agent prompt generation, Skill export/generation/audit, MCP SDK smoke, and release preflight checks.
- Added GitHub Release workflow with source ZIP artifact packaging and optional npm provenance publishing.
- Added release docs: `docs/release-checklist.md`, `docs/runtime-verification.md`, `docs/visual-regression.md`, and `docs/github-release.md`.

### Changed

- Updated version from `0.4.0` to `0.5.0` across root and workspace package files.
- Updated README and README.zh-CN with GitHub upload, CI, runtime verification, and release workflow guidance.
- Updated MCP docs and MCP package metadata to document official SDK stdio and Streamable HTTP usage.
- Updated CI to include browser smoke, visual regression guard, runtime verification, official MCP SDK source/runtime smoke, and release-readiness checks.
- Added repository and publish metadata to public workspace package manifests.

### Fixed

- Fixed MCP package scripts and bin entries to use the existing `run-stdio.mjs` official SDK stdio entry point.
- Tightened release-readiness validation so missing workflows, runtime docs, MCP transport files, package metadata, or version mismatches fail before packaging.
- Fixed dependency-light runtime smoke scripts so they skip locally when dependencies are unavailable but fail in strict CI when `JPB_REQUIRE_MCP=1` or `JPB_REQUIRE_BROWSER=1` is set.
- Fixed browser smoke to support step-based progress patterns through `[aria-current="step"]` so checkout/order steppers do not fail the release guard.

### Roadmap completed in v0.5.0

- [x] T03-008 Added automated visual regression guards and Playwright visual smoke specs.
- [x] T04-006 Added browser rendering smoke coverage for generated HTML/CSS snippets and Gallery routes.
- [x] T06-017 Added CLI manifest entries and launch hints for official MCP SDK stdio / Streamable HTTP commands.
- [x] T07-016 Added Agent/Skill runtime smoke for export, generation, audit, and prompt-selected outputs.
- [x] T08-023 Wired official `@modelcontextprotocol/sdk` stdio transport source.
- [x] T08-024 Wired official `@modelcontextprotocol/sdk` Streamable HTTP transport source.
- [x] T11-016 Added GitHub release workflow with package artifacts and optional npm publish.
- [x] T11-017 Added browser/visual CI wiring and release artifacts.
- [x] T11-018 Added release checklist, runtime verification, release readiness, and preflight docs/scripts.
- [x] T12-002 Added repository Agent/Skill/MCP runtime smoke checks.

### Still open after v0.5.0

- Dependency-backed `pnpm install`, full build, typecheck, Playwright browser runs, and official MCP SDK runtime checks must be confirmed on GitHub Actions or a release machine with network access. Local `pnpm install --frozen-lockfile=false` was attempted and failed with registry DNS `EAI_AGAIN`.
- Gallery public deployment is not yet completed.
- Published package install smoke remains open until npm publishing is enabled.
- External MCP host validation remains open until the repository is uploaded and connected to a real MCP-compatible host.

## v0.4.0 - 2026-05-18

### Added

- Added task IDs for the v0.4.0 Roadmap selection and key Phase tasks.
- Added dedicated React wrapper components and `patternComponentMap` for all 24 catalog IDs in `packages/react/src/patterns.tsx`.
- Added CLI `generate --indeterminate` support for React and HTML/CSS generation.
- Added MCP JSON-lines stdio smoke adapter via `just-progress-bar mcp --stdio`.
- Added `packages/mcp-server/src/transport.ts` with dependency-light JSON-line request handling helpers.
- Added `packages/skill/resources/mcp-tooling.md` for Agent/MCP integration workflows.
- Added catalog validation, generated HTML/CSS snippet smoke, pattern wrapper, and indeterminate generation tests.
- Added standalone wrapping for generated HTML/CSS examples under `examples/html-css/generated/`.

### Changed

- Updated project version from `0.3.0` to `0.4.0` across root and workspace package files.
- Enhanced CLI list output to show tags and improved generate/list/recipe/audit error messages with copyable examples.
- Enhanced Gallery cards with documentation links, empty-state reset, full tag chips, CLI command copy, and live source value replacement.
- Expanded `SKILL.md` with when-to-use guidance, pattern selection table, output format, constraints, repository iteration rules, and recipe examples.
- Expanded MCP docs to describe the stdio smoke adapter and JSON request/response shape.
- Updated `scripts/generate-all-html-css.mjs` to produce standalone pages instead of raw snippets.
- Updated CI to run catalog validation, snippet smoke, CLI indeterminate smoke, Skill export smoke, and MCP stdio smoke.

### Fixed

- Fixed indeterminate recipe generation so recipes like `indeterminate-loading.json` no longer emit a determinate default value.
- Fixed recipe schema coverage by adding the root `indeterminate` property.
- Improved generated accessibility behavior for indeterminate output by emitting `indeterminate` / `ariaValueText` in React and omitting `aria-valuenow` in HTML/CSS.

### Roadmap completed in v0.4.0

- [x] T00-007 Added task IDs for v0.4.0 Roadmap selection and key Phase tasks.
- [x] T03-007 Added dedicated React component wrappers for all 24 catalog IDs.
- [x] T04-005 Added generated HTML/CSS snippet smoke validation.
- [x] T05-012 Enhanced Gallery product UX.
- [x] T06-014 Enhanced CLI list/generate errors, tag display, target validation, and examples.
- [x] T06-015 Added CLI `--indeterminate` and MCP JSON-lines stdio smoke adapter.
- [x] T07-014 Expanded Skill instructions and MCP tooling resource.
- [x] T08-022 Added MCP transport helper and JSON-lines stdio usage docs.
- [x] T09-013 Fixed indeterminate recipe generation.
- [x] T10-010 Added indeterminate generation regression test.
- [x] T11-015 Added catalog, wrapper, snippet, and indeterminate tests to scripts/CI.

### Not done yet

- `pnpm install`, dependency-based `pnpm build`, `pnpm typecheck`, and `pnpm lint` could not be run in this environment because `pnpm` is not installed.
- Official MCP SDK-backed stdio/SSE transport remains open until dependencies and host runtime are verified.
- Browser rendering smoke tests, visual regression tests, Gallery public deployment, npm publish, and real Agent runtime validation remain open.

## v0.3.0 - 2026-05-18

### Added

- Added root `ROADMAP.md` as the source of truth for long-term Roadmap-driven iteration.
- Added `logs/roadmap-progress.md` and `logs/task-completion.md` so completed Roadmap tasks are auditable and checked off.
- Added `scripts/validate-roadmap.mjs` to verify Roadmap/log presence and v0.3.0 completion ticks.
- Added `scripts/recipe-runner.mjs` and `just-progress-bar recipe` for recipe-based code generation.
- Added CLI `doctor` and `roadmap` commands for project health and Roadmap summaries.
- Added CLI `list --json` and `mcp --describe` outputs for Agent-friendly automation.
- Added Gallery tag filtering, value control, status control, and copy-code success feedback.
- Added MCP helpers for `validate_progress_bar_recipe`, `generate_progress_bar_from_recipe`, and `progressbar://roadmap`.
- Added generated standalone HTML/CSS examples for all 24 catalog IDs.
- Added batch recipe runner output under `examples/generated-recipes`.
- Added prompt suggestion and accessibility audit tests.
- Added Gallery deep links and deployment documentation.
- Added `CODE_OF_CONDUCT.md` and `SECURITY.md` for release-quality open-source governance.

### Changed

- Updated project version from `0.2.0` to `0.3.0` across root and workspace package files.
- Updated README and README.zh-CN to document Roadmap-driven iteration and recipe generation.
- Updated docs for CLI and MCP integration with recipe and Roadmap workflows.
- Updated Skill instructions and scripts to understand recipe-aware generation and stronger audit checks.
- Expanded core types and registry helpers with recipe validation/generation and prompt suggestion metadata.
- Updated GitHub Actions with Roadmap validation and CLI recipe smoke test.

### Fixed

- Fixed recipe compatibility by supporting both `progressBarId` and `progressBar` aliases.
- Improved audit behavior so indeterminate progress does not incorrectly require `aria-valuenow`.
- Improved CLI output handling so React and HTML/CSS generation can materialize directory outputs consistently.

### Roadmap completed in v0.3.0

- [x] Created root `ROADMAP.md` with long-term checkbox-based task planning.
- [x] Added Roadmap progress and task completion logs.
- [x] Added Roadmap validation and CLI `roadmap` / `doctor` commands.
- [x] Added recipe runner workflow.
- [x] Added Gallery tag/value/status controls and copy success feedback.
- [x] Extended MCP helpers with recipe and Roadmap capabilities.
- [x] Added Code of Conduct and Security policy.
- [x] Generated standalone HTML/CSS examples for all 24 catalog IDs.
- [x] Added batch recipe runner for all recipes.
- [x] Added prompt/a11y tests, Gallery deep links, and deploy docs.

### Not done yet

- Full dependency-based package build was not verified in this environment because dependencies are not installed.
- Final MCP stdio/SSE transport adapter remains open until the selected host SDK/runtime is confirmed.
- Gallery deployment, npm publishing, and real Agent runtime testing remain v1.0 readiness tasks.


## v0.2.0 - 2026-05-18

### Added

- Added `packages/cli` with `just-progress-bar list`, `generate`, `audit`, `gallery`, `skill export`, and `mcp` commands.
- Added canonical `packages/core/src/catalog.json` with 24 original creative progress bar patterns.
- Added React/HTML-CSS source snippets, props, tokens, accessibility notes, reduced-motion notes, and preview metadata to every catalog item.
- Added recipe files and `recipes/recipe.schema.json` for Agent-friendly generation flows.
- Added Skill resources: catalog, prompt recipes, accessibility checklist, and component selection guide.
- Added MCP-ready tools, resources, and prompt declarations in `packages/mcp-server`.
- Added CI workflow, smoke test script, LICENSE, CONTRIBUTING, and `.npmrc`.
- Added React, Agent prompt, MCP client, and HTML/CSS examples.

### Changed

- Renamed project identity to `Just-Agent/just-progress-bar-skill`.
- Updated root and workspace package versions to `0.2.0`.
- Expanded README and README.zh-CN with monorepo, Agent-native, Skill, MCP, CLI, catalog, and accessibility messaging.
- Improved `JustProgressBar`, `CircularProgress`, and `StepProgress` with stronger labels, status text, reduced-motion-friendly classes, and catalog-aligned variants.
- Reworked Gallery into a searchable/filterable product showcase with Preview, Source, Props, Tokens, A11y notes, and Copy code.

### Fixed

- Fixed missing `packages/react/src/types.ts` export.
- Replaced inconsistent starter catalog IDs with stable kebab-case IDs.
- Clarified that indeterminate progress should omit `aria-valuenow`.

### Not done yet

- MCP transport wiring should be finalized against the host MCP SDK version.
- Gallery copy button could show a success toast in the next iteration.
- Vue, Svelte, and Web Components targets are planned but not implemented.

## v0.1.0 - 2026-05-18

### Added

- Initial starter monorepo with core, react, gallery, skill, MCP skeleton, docs, and HTML/CSS examples.
