# Iteration Log

## v0.5.0 - 2026-05-18

### Previous version

v0.4.0

### Current version

v0.5.0

### Iteration mode

Roadmap-driven final release-candidate cleanup. This version prioritizes official MCP SDK transport source, browser smoke, visual regression guard, release workflow, and repository runtime verification before GitHub upload.

### Roadmap tasks selected

- T03-008: Add automated visual regression guard for key variants.
- T04-006: Add browser rendering smoke test for generated HTML/CSS snippets.
- T06-017: Add CLI MCP manifest entries and launch hints for official MCP SDK transports.
- T07-016: Add Agent/Skill runtime smoke.
- T08-023: Wire official MCP SDK stdio transport.
- T08-024: Add official MCP SDK Streamable HTTP entry point.
- T11-016: Add GitHub Release workflow.
- T11-017: Add release docs.
- T11-018: Add release-readiness and preflight scripts.
- T12-002: Add repository Agent/Skill/MCP runtime verification.
- T12-010: Add release checklist and runtime verification docs.

### Modified files and directories

- `VERSION`, root `package.json`, workspace package manifests.
- `ROADMAP.md`, `docs/roadmap.md`.
- `CHANGELOG.md`, `RELEASE_NOTES.md`.
- `README.md`, `README.zh-CN.md`.
- `docs/mcp-integration.md`, `docs/release-checklist.md`, `docs/runtime-verification.md`, `docs/visual-regression.md`, `docs/github-release.md`, `docs/release.md`.
- `packages/mcp-server/src/*` official SDK transport and runtime files.
- `packages/mcp-server/package.json`, `packages/mcp-server/README.md`.
- `packages/cli/src/index.mjs` MCP command hints and manifest.
- `scripts/browser-smoke.mjs`, `scripts/visual-regression.mjs`, `scripts/runtime-verify.mjs`, `scripts/mcp-sdk-smoke.mjs`, `scripts/mcp-runtime-smoke.mjs`, `scripts/runtime-verification.mjs`, `scripts/release-readiness.mjs`, `scripts/release-preflight.mjs`.
- `.github/workflows/ci.yml`, `.github/workflows/release.yml`.
- `tests/browser/*`, `tests/visual-baselines/*`, `playwright.config.ts`.
- `logs/*`.

### Validation commands executed locally

Dependency-light checks that passed in this container:

- `node --check` for updated `.mjs` CLI, script, test, and MCP runtime files
- `node scripts/validate-roadmap.mjs`
- `node scripts/validate-catalog.mjs`
- `node scripts/html-css-snippet-smoke.mjs`
- `node tests/pattern-wrappers.test.mjs`
- `node tests/indeterminate-generation.test.mjs`
- `node tests/prompt-suggestion.test.mjs`
- `node tests/a11y-audit.test.mjs`
- `node scripts/smoke-test.mjs`
- `node scripts/skill-runtime-smoke.mjs`
- `node scripts/agent-runtime-smoke.mjs`
- `node scripts/runtime-verify.mjs`
- `node scripts/release-preflight.mjs`
- `node scripts/release-readiness.mjs`

Dependency-aware checks executed in fallback/skip mode:

- `node scripts/mcp-sdk-smoke.mjs` skipped because `node_modules/@modelcontextprotocol/sdk` is not installed in this container.
- `node scripts/mcp-runtime-smoke.mjs` skipped because the official MCP SDK dependency is not installed in this container.
- `node scripts/browser-smoke.mjs` skipped live rendering because `@playwright/test` is not installed in this container.
- `node scripts/visual-regression.mjs` skipped because `@playwright/test` is not installed in this container.

### Validation that requires dependency installation

These commands are prepared in CI/release workflow but were not executed locally because Corepack could not fetch `pnpm@9.15.0` from `registry.npmjs.org` in this network-limited environment (`getaddrinfo EAI_AGAIN registry.npmjs.org`):

- `pnpm install`
- `pnpm typecheck`
- `pnpm build`
- `pnpm test:browser`
- `pnpm test:visual`
- `JPB_REQUIRE_BROWSER=1 pnpm test:browser:static`
- `JPB_REQUIRE_MCP=1 pnpm smoke:mcp:runtime`
- `pnpm --filter @just-progress-bar/mcp-server sdk:stdio`
- `pnpm --filter @just-progress-bar/mcp-server sdk:http`

### Known limitations

- External MCP host verification remains open until the project is uploaded and connected to a real MCP-compatible host.
- Public Gallery deployment remains open.
- Published npm package install smoke remains open.
- Dependency-backed Playwright and official MCP SDK runtime checks are wired into CI/release workflow and must run after GitHub upload.
- Local browser smoke used the dependency-light fallback; GitHub Release workflow now runs `JPB_REQUIRE_BROWSER=1 pnpm test:browser:static` after installing Playwright Chromium.
