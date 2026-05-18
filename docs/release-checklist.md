# Release Checklist

This checklist is for the final GitHub upload and release process.

## Pre-upload checks

Run lightweight source checks before pushing to GitHub:

```bash
node scripts/validate-roadmap.mjs
node scripts/validate-catalog.mjs
node scripts/html-css-snippet-smoke.mjs
node scripts/runtime-verify.mjs
node scripts/release-readiness.mjs
```

Dependency-backed checks are run by GitHub Actions after push:

```bash
CI
Pages
Release
```

## GitHub release steps

1. Push the repository to `Just-Agent/just-progress-bar-skill`.
2. Confirm GitHub Actions `CI` passes.
3. Confirm GitHub Actions `Pages` deploys the Gallery.
4. Create a release tag matching `VERSION`, for example `v0.5.0`.
5. Run the `Release` workflow or publish a GitHub Release.
6. Download the generated source ZIP from the workflow artifact.
7. Attach the ZIP to the GitHub Release if needed.

## Optional npm publish

The release workflow includes an optional npm publish step guarded by `publish_npm=true` or a published GitHub Release plus `NPM_TOKEN`.

Before enabling npm publish:

- Confirm package names are available.
- Confirm workspace package metadata is correct.
- Confirm `pnpm -r --filter './packages/*' publish --dry-run` works locally or in CI.
- Confirm package export strategy is acceptable for a source-first preview release.

The workflow sets `NPM_CONFIG_PROVENANCE=true` and uses `--provenance` so package consumers can verify the GitHub Actions build source.

## Current v0.5.0 status

Ready for GitHub source release:

- Roadmap-driven iteration files exist.
- CI and release workflows exist.
- Browser smoke and visual regression guard scripts exist.
- Official MCP SDK stdio/Streamable HTTP source wiring exists.
- Agent, Skill, and dependency-light MCP runtime smokes exist.

Remaining before declaring v1.0.0:

- Public Gallery deployment URL.
- Published package install smoke from npm.
- Real external Agent host validation for Skill and MCP.
