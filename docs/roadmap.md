# just-progress-bar-skill Roadmap

## Roadmap Policy

This project uses Roadmap-driven iteration.

- Every iteration must read `ROADMAP.md` first.
- Every completed task must be marked with `[x]` in `ROADMAP.md` and recorded in `logs/roadmap-progress.md`.
- Partially completed tasks must stay unchecked and include a `status: partial` note.
- Every zip must include `ROADMAP.md`, `docs/roadmap.md`, `CHANGELOG.md`, `RELEASE_NOTES.md`, and the `logs/` directory.
- Do not mark external tasks as complete until they are actually completed.
- Task IDs use `T<phase>-<number>` format, for example `T06-014` for CLI work.

## Current Iteration Selection - v0.5.0

- [x] T03-008 v0.5.0 Added automated visual regression guards and Playwright visual smoke specs for key Gallery surfaces.
- [x] T04-006 v0.5.0 Added browser rendering smoke coverage for generated HTML/CSS snippets and Gallery routes.
- [x] T06-017 v0.5.0 Added CLI MCP manifest entries and launch hints for official MCP SDK stdio / Streamable HTTP commands.
- [x] T07-016 v0.5.0 Added Skill and Agent runtime smoke scripts for export, generation, and accessibility audit flows.
- [x] T08-023 v0.5.0 Wired official `@modelcontextprotocol/sdk` stdio transport source and runtime smoke verification path.
- [x] T08-024 v0.5.0 Wired official `@modelcontextprotocol/sdk` Streamable HTTP transport source for host validation.
- [x] T11-016 v0.5.0 Added release workflow with install, build, typecheck, browser smoke, visual smoke, MCP runtime checks, package artifacts, and optional npm publish.
- [x] T11-017 v0.5.0 Added release checklist, runtime verification, visual regression, and GitHub release documentation.
- [x] T11-018 v0.5.0 Added release-readiness and preflight scripts for GitHub upload.
- [x] T12-002 v0.5.0 Added repository Agent/Skill/MCP runtime smoke verification.
- [x] T12-010 v0.5.0 Added release checklist, runtime verification docs, and release preflight/readiness scripts for GitHub upload.

## Current Iteration Selection - v0.4.0

- [x] T00-007 v0.4.0 Added task IDs for the v0.4.0 Roadmap selection and key Phase tasks.
- [x] T03-007 v0.4.0 Added dedicated React component wrappers and `patternComponentMap` for all 24 catalog IDs.
- [x] T04-005 v0.4.0 Added generated HTML/CSS snippet smoke validation for all catalog IDs.
- [x] T05-012 v0.4.0 Enhanced Gallery product UX with doc links, empty state, full tag chips, CLI command copy, and live source value replacement.
- [x] T06-014 v0.4.0 Enhanced CLI list/generate errors, tag display, target validation, and copyable examples.
- [x] T06-015 v0.4.0 Added CLI `--indeterminate` generation and MCP JSON-lines stdio smoke adapter.
- [x] T07-014 v0.4.0 Expanded Skill instructions and added MCP tooling resource for Agent integrations.
- [x] T08-022 v0.4.0 Added MCP transport helper and JSON-lines stdio usage documentation.
- [x] T09-013 v0.4.0 Fixed indeterminate recipe generation so it removes determinate values and emits indeterminate React props.
- [x] T10-010 v0.4.0 Added indeterminate generation regression test.
- [x] T11-015 v0.4.0 Added catalog validation, wrapper, snippet, and indeterminate tests to root scripts and CI.

## Current Iteration Selection - v0.3.0

- [x] v0.3.0 Created root `ROADMAP.md` with long-term checkbox-based task planning.
- [x] v0.3.0 Added `logs/roadmap-progress.md` and `logs/task-completion.md` so completed work can be audited.
- [x] v0.3.0 Added Roadmap validation script and CLI `roadmap` / `doctor` commands.
- [x] v0.3.0 Added recipe runner workflow through CLI and `scripts/recipe-runner.mjs`.
- [x] v0.3.0 Added Gallery value control, status control, tag filter, and copy-success feedback.
- [x] v0.3.0 Extended MCP helpers with recipe validation/generation and roadmap resource metadata.
- [x] v0.3.0 Updated README, README.zh-CN, CHANGELOG, RELEASE_NOTES, and logs for Roadmap-driven iteration.

- [x] v0.3.0 Generated standalone HTML/CSS examples for all 24 catalog IDs.
- [x] v0.3.0 Added batch recipe runner and generated recipe outputs.
- [x] v0.3.0 Added prompt suggestion and accessibility audit tests.
- [x] v0.3.0 Added Gallery item deep links and deployment documentation.
- [x] v0.3.0 Added Code of Conduct and Security policy.

## Phase 0 - Project Governance

- [x] v0.2.0 Unified repository identity as `Just-Agent/just-progress-bar-skill`.
- [x] v0.2.0 Confirmed monorepo architecture and package layout.
- [x] v0.2.0 Established semantic versioning and zip naming rules.
- [x] v0.2.0 Added CHANGELOG, RELEASE_NOTES, iteration log, file manifest, and version history.
- [x] v0.3.0 Added long-term Roadmap policy and checkbox completion rules.
- [x] v0.3.0 Added task completion log for auditability.

## Phase 1 - Monorepo Foundation

- [x] v0.2.0 Root `package.json` exists and exposes workspace scripts.
- [x] v0.2.0 `pnpm-workspace.yaml` includes apps and packages.
- [x] v0.2.0 `packages/core` exports registry, types, tokens, source generation, and accessibility audit.
- [x] v0.2.0 `packages/react` exports React progress components.
- [x] v0.2.0 `packages/skill` contains Skill instructions, resources, and scripts.
- [x] v0.2.0 `packages/mcp-server` contains MCP-ready helper exports.
- [x] v0.2.0 `apps/gallery` contains the Gallery app.
- [x] v0.2.0 Basic CI workflow exists.
- [x] v0.3.0 Root scripts include `doctor`, `roadmap`, `recipe`, and `validate:roadmap`.

## Phase 2 - Progress Bar Catalog

- [x] v0.2.0 Established 24 creative progress bar catalog IDs.
- [x] v0.2.0 Every catalog item has id, name, category, description, and tags.
- [x] v0.2.0 Every catalog item has props metadata.
- [x] v0.2.0 Every catalog item has design token metadata.
- [x] v0.2.0 Every catalog item has accessibility notes.
- [x] v0.2.0 Every catalog item has React source.
- [x] v0.2.0 Every catalog item has HTML/CSS source.
- [x] v0.2.0 Every catalog item has preview metadata.
- [ ] Add per-pattern screenshot assets generated from Gallery cards.

## Phase 3 - React Components

- [x] v0.2.0 Implemented base linear `JustProgressBar`.
- [x] v0.2.0 Implemented `CircularProgress`.
- [x] v0.2.0 Implemented `StepProgress`.
- [x] v0.2.0 Implemented variant styling for download button, media, game, neon, emotional, vertical, and experimental patterns.
- [x] v0.2.0 Implemented reduced-motion CSS fallback.
- [x] v0.2.0 Implemented unified TypeScript props exports.
- [x] T03-007 v0.4.0 Add dedicated component wrappers for all 24 catalog IDs.
- [x] T03-008 v0.5.0 Add automated visual regression tests for key variants.

## Phase 4 - HTML/CSS Snippets

- [x] v0.2.0 Added standalone HTML/CSS examples for representative patterns.
- [x] v0.2.0 Every catalog item includes HTML/CSS source in the registry.
- [x] v0.2.0 Snippets include accessibility labels and reduced-motion guidance.
- [x] v0.3.0 Generate standalone examples for every catalog ID under `examples/html-css/generated/`.
- [x] T04-005 v0.4.0 Add static smoke test for generated HTML/CSS snippets.
- [x] T04-006 v0.5.0 Add browser rendering smoke test for generated HTML/CSS snippets after Playwright/Chromium support was selected.

## Phase 5 - Gallery Product Experience

- [x] v0.2.0 Gallery homepage has hero positioning and Agent-native messaging.
- [x] v0.2.0 Gallery renders the 24-pattern catalog.
- [x] v0.2.0 Gallery supports search.
- [x] v0.2.0 Gallery supports category tabs.
- [x] v0.3.0 Gallery supports tag filtering.
- [x] v0.3.0 Gallery supports value and status controls.
- [x] v0.2.0 Each card displays Preview, Props, Tokens, source, and A11y notes.
- [x] v0.3.0 Copy code button shows a success state.
- [x] v0.2.0 Gallery highlights Agent use cases and core CLI commands.
- [x] v0.3.0 Add deep links for each catalog item.
- [x] v0.3.0 Add deploy-ready static Gallery release instructions.
- [x] T05-012 v0.4.0 Add Gallery doc links, empty state, full tag chips, live source value replacement, and CLI command copy.

## Phase 6 - CLI

- [x] v0.2.0 `just-progress-bar list`.
- [x] v0.2.0 `just-progress-bar list --category circular`.
- [x] v0.2.0 `just-progress-bar generate --id gradient-loading --target react --out ./ProgressBar.tsx`.
- [x] v0.2.0 `just-progress-bar generate --id neon-loader --target html-css --out ./examples/neon-loader` pattern supported through implemented HTML/CSS target and catalog IDs.
- [x] v0.2.0 `just-progress-bar generate --prompt "做一个上传文件时使用的霓虹环形进度条" --target react --out ./UploadProgress.tsx`.
- [x] v0.2.0 `just-progress-bar audit ./src/MyProgressBar.tsx`.
- [x] v0.2.0 `just-progress-bar gallery`.
- [x] v0.2.0 `just-progress-bar skill export --out ./dist/just-progress-bar-skill`.
- [x] v0.2.0 `just-progress-bar mcp`.
- [x] v0.3.0 `just-progress-bar recipe ./recipes/upload-progress.json --out ./tmp/upload`.
- [x] v0.3.0 `just-progress-bar doctor`.
- [x] v0.3.0 `just-progress-bar roadmap`.
- [x] v0.3.0 CLI supports JSON list and MCP manifest output.
- [x] T06-014 v0.4.0 Add friendlier CLI list/generate errors, tags in list output, target validation, and copyable examples.
- [x] T06-015 v0.4.0 Add `--indeterminate` generation and `mcp --stdio` JSON-lines smoke adapter.
- [ ] T06-016 Add packaged executable smoke test after npm publishing.
- [x] T06-017 v0.5.0 Add CLI manifest entries and launch hints for official MCP SDK stdio / Streamable HTTP commands.

## Phase 7 - Agent Skill

- [x] v0.2.0 `packages/skill/SKILL.md` has YAML frontmatter.
- [x] v0.2.0 Skill explains when to use the progress bar skill.
- [x] v0.2.0 Skill explains how to select progress bars.
- [x] v0.2.0 Skill explains how to generate code.
- [x] v0.2.0 Skill explains how to audit accessibility.
- [x] v0.2.0 Added `resources/catalog.md`.
- [x] v0.2.0 Added `resources/prompt-recipes.md`.
- [x] v0.2.0 Added `resources/accessibility-checklist.md`.
- [x] v0.2.0 Added `resources/component-selection-guide.md`.
- [x] v0.3.0 Skill generation script supports catalog ID and recipe JSON input.
- [x] v0.3.0 Skill audit script checks reduced motion and color-only status.
- [x] v0.2.0 Skill export command is available through CLI.
- [x] T07-014 v0.4.0 Expand Skill instructions and add MCP tooling resource.
- [x] T07-015 v0.4.0 Add Skill export smoke test to CI.
- [x] T07-016 v0.5.0 Add Agent/Skill runtime smoke for Skill export, generation, audit, and prompt-selected outputs.

## Phase 8 - MCP Server

- [x] v0.2.0 MCP helper entry exists.
- [x] v0.2.0 tool: `list_progress_bars`.
- [x] v0.2.0 tool: `get_progress_bar`.
- [x] v0.2.0 tool: `get_progress_bar_source`.
- [x] v0.2.0 tool: `generate_progress_bar`.
- [x] v0.2.0 tool: `audit_progress_bar_accessibility`.
- [x] v0.2.0 tool: `create_gallery_demo`.
- [x] v0.2.0 tool: `get_design_tokens`.
- [x] v0.2.0 tool: `suggest_progress_bar_by_prompt`.
- [x] v0.3.0 tool: `validate_progress_bar_recipe`.
- [x] v0.3.0 tool: `generate_progress_bar_from_recipe`.
- [x] v0.2.0 resource: `progressbar://catalog`.
- [x] v0.2.0 resource: `progressbar://component/{id}`.
- [x] v0.2.0 resource: `progressbar://tokens/default`.
- [x] v0.2.0 resource: `progressbar://a11y/checklist`.
- [x] v0.2.0 resource: `progressbar://recipes/{id}`.
- [x] v0.3.0 resource: `progressbar://roadmap`.
- [x] v0.2.0 prompt: `generate-react-progress-bar`.
- [x] v0.2.0 prompt: `generate-html-css-progress-bar`.
- [x] v0.2.0 prompt: `audit-progressbar`.
- [x] v0.2.0 prompt: `choose-progressbar-pattern`.
- [x] T08-022 v0.4.0 Add dependency-light JSON-lines stdio smoke adapter and transport helper.
- [x] T08-023 v0.5.0 Wire official `@modelcontextprotocol/sdk` stdio and Streamable HTTP runtime in `packages/mcp-server/src/sdk-server.ts`.
  - completed: official SDK server factory, stdio transport, Streamable HTTP local endpoint, dynamic resources, prompts, and release validation commands.
  - note: Streamable HTTP is the preferred remote transport; legacy HTTP+SSE compatibility can be added only if a host requires it.
- [x] T08-024 v0.5.0 Add dedicated official SDK Streamable HTTP launch path and documentation.
  - completed: `pnpm --filter @just-progress-bar/mcp-server sdk:http`, release workflow checks, and docs in `docs/mcp-integration.md`.

## Phase 9 - Recipes

- [x] v0.2.0 `recipes/upload-progress.json`.
- [x] v0.2.0 `recipes/download-button.json`.
- [x] v0.2.0 `recipes/checkout-steps.json`.
- [x] v0.2.0 `recipes/neon-loader.json`.
- [x] v0.2.0 `recipes/game-loading.json`.
- [x] v0.2.0 `recipes/music-player.json`.
- [x] v0.2.0 `recipes/dashboard-ring.json`.
- [x] v0.2.0 `recipes/indeterminate-loading.json`.
- [x] v0.2.0 Recipe schema exists.
- [x] v0.3.0 Recipe validation/generation support exists in CLI and core helpers.
- [x] v0.3.0 `scripts/recipe-runner.mjs` exists.
- [x] v0.3.0 Add batch recipe runner for all recipes.
- [x] T09-013 v0.4.0 Indeterminate recipe generation respects `indeterminate`, `accessibility.determinate=false`, and `omitAriaValueNow`.

## Phase 10 - Accessibility

- [x] v0.2.0 role/native progress check exists.
- [x] v0.2.0 accessible label check exists.
- [x] v0.2.0 `aria-valuenow` determinate guidance exists.
- [x] v0.3.0 Indeterminate audit avoids requiring `aria-valuenow` when loading state is documented.
- [x] v0.2.0 reduced-motion check exists.
- [x] v0.3.0 color-only status check exists in CLI and Skill audit script.
- [x] v0.2.0 `docs/accessibility.md` exists.
- [x] v0.2.0 Gallery displays A11y notes.
- [x] v0.3.0 Add unit tests for accessibility audit edge cases.
- [x] T10-010 v0.4.0 Add indeterminate generation regression test and include it in root test scripts.

## Phase 11 - Open Source Release Quality

- [x] v0.2.0 LICENSE.
- [x] v0.2.0 CONTRIBUTING.md.
- [x] v0.3.0 CODE_OF_CONDUCT.md.
- [x] v0.3.0 SECURITY.md.
- [x] v0.2.0 CHANGELOG.md.
- [x] v0.2.0 RELEASE_NOTES.md.
- [x] v0.2.0 logs/iteration-log.md.
- [x] v0.2.0 logs/file-manifest.md.
- [x] v0.2.0 logs/version-history.md.
- [x] v0.3.0 logs/roadmap-progress.md.
- [x] v0.3.0 logs/task-completion.md.
- [x] v0.2.0 `.github/workflows/ci.yml`.
- [x] v0.3.0 package scripts include roadmap validation.
- [x] v0.3.0 README and README.zh-CN describe Roadmap-driven iteration.
- [x] T11-015 v0.4.0 Add catalog validation, HTML/CSS snippet smoke, wrapper test, and indeterminate generation test to scripts/CI.
- [x] T11-016 v0.5.0 Add GitHub Release workflow for source ZIP artifacts, dependency-backed checks, and optional npm provenance publish.
- [x] T11-017 v0.5.0 Add release checklist, runtime verification, visual regression, and GitHub release documentation.
- [x] T11-018 v0.5.0 Add release-readiness and preflight scripts for GitHub upload.

## Phase 12 - v1.0.0 Readiness

- [x] v0.3.0 Local smoke tests cover catalog, CLI, recipes, roadmap, and Skill frontmatter.
- [x] T12-010 v0.5.0 Release checklist, runtime verification docs, and release-readiness scripts are prepared.
- [ ] All package builds verified after dependency installation.
  - status: pending external dependency install on release machine/GitHub Actions.
- [x] T12-001 v0.5.0 Prepare GitHub-ready release candidate workflow, release docs, browser smoke, visual regression, and runtime verification commands.
- [ ] Gallery deployed to a public preview URL.
- [ ] CLI installed and run from published package.
- [x] T12-002 v0.5.0 Skill exported and tested through repository Agent/Skill runtime smoke.
  - completed: `scripts/skill-runtime-smoke.mjs`, `scripts/agent-runtime-smoke.mjs`, and `scripts/runtime-verify.mjs`.
- [ ] MCP server connected to an external real MCP host.
  - status: partial in v0.5.0
  - completed: official SDK stdio and Streamable HTTP source/runtime entry points plus source smoke.
  - remaining: validation in an external host such as Claude Desktop, Cursor, or another MCP-compatible Agent runtime.
- [ ] Main packages published.
- [ ] v1.0.0 release notes prepared after runtime verification.

## Next Recommended Iteration

1. Upload v0.5.0 to GitHub and run CI plus the manual release workflow with `publish_npm=false`.
2. Review browser/visual report artifacts from GitHub Actions.
3. Validate the official SDK stdio server in a real MCP host.
4. Validate Skill export in a real Agent runtime.
5. After CI passes, decide whether to publish npm packages and deploy the Gallery.
