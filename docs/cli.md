# CLI

The CLI is intentionally direct and copy-friendly. It should feel like a real product command, not a demo script.

## List

```bash
just-progress-bar list
just-progress-bar list --category circular
just-progress-bar list --tag neon
just-progress-bar list --q upload --json
```

`list` prints catalog id, category, variant, tags, and name. Invalid categories now produce a friendly error with copyable examples.

## Generate

```bash
just-progress-bar generate --id gradient-loading --target react --out ./ProgressBar.tsx
just-progress-bar generate --id neon-ring --target html-css --out ./examples/neon-loader
just-progress-bar generate --prompt "做一个上传文件时使用的霓虹环形进度条" --target react --out ./UploadProgress.tsx
just-progress-bar generate --id gradient-loading --target react --indeterminate --out ./Indeterminate.tsx
```

Supported targets in v0.5.0:

```txt
react
html-css
```

Future targets:

```txt
vue
svelte
web-component
```

## Recipe generation

```bash
just-progress-bar recipe ./recipes/upload-progress.json --out ./tmp/upload
node scripts/recipe-runner.mjs ./recipes/neon-loader.json --out ./tmp/neon
```

Recipe mode reads `target`, `progressBarId`, `label`, `value`, `indeterminate`, `accessibility`, and `output` from JSON and materializes source files.

## Audit

```bash
just-progress-bar audit ./src/MyProgressBar.tsx
```

Audit checks progress semantics, labels, determinate value rules, indeterminate handling, reduced motion, and non-color-only status feedback.

## Doctor and Roadmap

```bash
just-progress-bar doctor
just-progress-bar roadmap
```

`doctor` checks required project surfaces. `roadmap` summarizes checked and unchecked tasks in `ROADMAP.md`.

## Skill export

```bash
just-progress-bar skill export --out ./dist/just-progress-bar-skill
```

## MCP info and transport commands

```bash
just-progress-bar mcp
just-progress-bar mcp --describe
just-progress-bar mcp --official
printf '{"tool":"list_progress_bars","input":{"category":"circular"}}\n' | just-progress-bar mcp --stdio
pnpm --filter @just-progress-bar/mcp-server sdk:stdio
pnpm --filter @just-progress-bar/mcp-server sdk:http
```

`--stdio` is the dependency-light JSON-lines smoke adapter. `sdk:stdio` and `sdk:http` use the official `@modelcontextprotocol/sdk` runtime.

## Release checks

```bash
pnpm verify:runtime
JPB_REQUIRE_BROWSER=1 pnpm test:browser
JPB_REQUIRE_BROWSER=1 pnpm test:visual
pnpm release:check
```
