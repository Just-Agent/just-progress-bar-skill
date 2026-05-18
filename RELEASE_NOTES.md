# Release Notes

## v0.5.0 - 2026-05-18

v0.5.0 is the final GitHub release-candidate cleanup for `just-progress-bar-skill`. It focuses on the release-critical work needed before uploading the repository to GitHub: official MCP SDK transports, browser smoke, visual regression guard, release workflow, and Agent/Skill/MCP runtime verification.

### New capabilities

- Official MCP SDK stdio and Streamable HTTP source wiring in `packages/mcp-server`.
- CLI MCP manifest entries and launch hints for official SDK transports.
- Browser rendering smoke for generated HTML/CSS examples and Gallery routes.
- Structural visual regression guard with baseline metadata and generated report artifacts.
- Playwright Gallery smoke and visual specs for dependency-backed CI.
- GitHub Release workflow that packages a full source ZIP artifact and optionally publishes npm packages with provenance.
- Agent/Skill/MCP runtime verification scripts for final local and CI checks.
- Release checklist, runtime verification, visual regression, and GitHub release docs.

### Important commands

```bash
# zero-install checks available in this zip
node scripts/smoke-test.mjs
node scripts/validate-roadmap.mjs
node scripts/validate-catalog.mjs
node scripts/html-css-snippet-smoke.mjs
node scripts/skill-runtime-smoke.mjs
node scripts/agent-runtime-smoke.mjs
node scripts/mcp-runtime-smoke.mjs
node scripts/browser-smoke.mjs
node scripts/visual-regression.mjs
node scripts/release-readiness.mjs
node scripts/release-preflight.mjs

# dependency-backed checks to run on GitHub or a release machine
pnpm install
pnpm test
pnpm typecheck
pnpm build
pnpm test:browser
pnpm test:visual
JPB_REQUIRE_MCP=1 pnpm smoke:mcp:runtime
pnpm release:check
```

### GitHub upload guidance

1. Upload this source to `Just-Agent/just-progress-bar-skill`.
2. Run CI on `main`.
3. Create tag `v0.5.0` or run the manual Release workflow.
4. Run the Release workflow first with `publish_npm=false`.
5. Inspect browser/visual artifacts and MCP runtime logs.
6. Enable npm publish only after CI, package ownership, and package names are confirmed.

### Known limitations

- This local container could not fetch npm/pnpm dependencies from the registry (`getaddrinfo EAI_AGAIN`), so dependency-backed install/build/typecheck/Playwright checks must be completed on GitHub Actions or a release machine.
- Official MCP SDK files are present and source-verified; strict SDK runtime smoke requires installed dependencies and is wired with `JPB_REQUIRE_MCP=1`. Browser smoke and visual regression are also wired for strict CI with `JPB_REQUIRE_BROWSER=1`.
- Public Gallery deployment, npm publish, package install smoke, and external Agent/MCP host validation remain post-upload release tasks.

### Next step

Download `just-progress-bar-skill-v0.5.0.zip`, upload it to GitHub, run CI, and run the manual Release workflow with `publish_npm=false` for the first dry run.

## v0.4.0 - 2026-05-18

v0.4.0 focuses on making `just-progress-bar-skill` feel more like a real publishable Agent-native product: all 24 catalog IDs now have dedicated React wrapper exports, the CLI has friendlier errors and indeterminate generation, Gallery cards expose richer product details, and MCP has a local JSON-lines stdio smoke adapter.

### New capabilities

- Dedicated React wrappers for all 24 progress bar patterns, plus `patternComponentMap`.
- `just-progress-bar generate --indeterminate` for unknown-duration loading states.
- Recipe indeterminate handling for `indeterminate: true`, `accessibility.determinate: false`, and `omitAriaValueNow`.
- `just-progress-bar mcp --stdio` JSON-lines smoke adapter.
- Standalone generated HTML/CSS example pages.
- Stronger validation scripts for catalog completeness, wrappers, HTML/CSS snippets, and indeterminate generation.

### Important commands

```bash
just-progress-bar list --category circular
just-progress-bar generate --id gradient-loading --target react --indeterminate --out ./Indeterminate.tsx
just-progress-bar generate --id neon-ring --target html-css --out ./examples/neon-ring
just-progress-bar recipe ./recipes/indeterminate-loading.json --out ./tmp/indeterminate
printf '{"tool":"list_progress_bars","input":{"category":"circular"}}\n' | just-progress-bar mcp --stdio
node scripts/validate-catalog.mjs
node scripts/html-css-snippet-smoke.mjs
```

### Known limitations

- `pnpm` is not installed in the current environment, so dependency-based install/build/typecheck/lint verification could not be executed locally.
- The MCP stdio adapter is a dependency-light smoke adapter, not the final SDK-backed stdio/SSE host integration.
- Browser rendering smoke tests and visual regression tests are still planned.
- Public Gallery deployment, npm publish, and real Agent Skill/MCP runtime validation are still v1.0 readiness tasks.

### Next step

Prioritize official MCP SDK transport wiring, browser rendering smoke tests, visual regression tests, package publish workflow, and real Agent runtime validation.

## v0.3.0 - 2026-05-18

v0.3.0 introduced Roadmap-driven iteration, checked completion logs, recipe generation, CLI doctor/roadmap commands, Gallery controls with copy feedback, generated HTML/CSS examples, and expanded MCP recipe helpers.

See `CHANGELOG.md` and `logs/version-history.md` for detailed version history.
