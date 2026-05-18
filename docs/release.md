# Release Guide

This guide is for the first real GitHub upload and release preparation of `Just-Agent/just-progress-bar-skill`.

## Before uploading to GitHub

1. Download the final zip.
2. Unzip it locally.
3. Initialize or copy into `Just-Agent/just-progress-bar-skill`.
4. Confirm the expected version:

```bash
cat VERSION
node packages/cli/src/index.mjs --version
```

5. Install dependencies:

```bash
pnpm install
```

6. Run release checks:

```bash
pnpm generate:html-css
pnpm test
JPB_REQUIRE_BROWSER=1 pnpm test:browser
JPB_REQUIRE_BROWSER=1 pnpm test:visual
pnpm verify:runtime
pnpm --filter @just-progress-bar/mcp-server test:sdk
pnpm typecheck
pnpm build
pnpm release:check
```

## GitHub workflows

The repository includes two workflows:

- `.github/workflows/ci.yml` for pull requests and pushes to `main`.
- `.github/workflows/release.yml` for manual release candidate validation and optional npm publishing.

The release workflow uses `workflow_dispatch` with:

```txt
version: 0.5.0
publish_npm: false
```

Keep `publish_npm` false for the first dry run. Turn it on only after package names, npm access, and `NPM_TOKEN` are confirmed.

## Official MCP SDK validation

For local stdio hosts:

```bash
pnpm --filter @just-progress-bar/mcp-server sdk:stdio
```

For a local Streamable HTTP host:

```bash
pnpm --filter @just-progress-bar/mcp-server sdk:http
```

Default endpoint:

```txt
http://127.0.0.1:3333/mcp
```

## Publishing checklist

- [ ] GitHub repository created under `Just-Agent/just-progress-bar-skill`.
- [ ] `README.md` and `README.zh-CN.md` render correctly.
- [ ] CI passes on GitHub.
- [ ] Release workflow dry run passes with `publish_npm=false`.
- [ ] Browser and visual reports uploaded as artifacts.
- [ ] Skill export smoke passes.
- [ ] Official MCP SDK describe smoke passes.
- [ ] Package names and npm access confirmed.
- [ ] `NPM_TOKEN` added only if npm publish is required.

## Current release posture

v0.5.0 is a GitHub-ready release candidate. It contains official SDK transport code, browser/visual verification harnesses, and a manual release workflow. Real npm publish and public Gallery deployment remain intentionally gated until GitHub CI confirms the release candidate.
