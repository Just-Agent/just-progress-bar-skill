# MCP Tooling Guide

Use this resource when another Agent wants to connect to `just-progress-bar-skill` through MCP-style tool calls.

## Transport options

### Dependency-light JSON-lines stdio smoke adapter

```bash
printf '{"tool":"list_progress_bars","input":{"category":"circular"}}\n' | just-progress-bar mcp --stdio
```

The adapter accepts one JSON object per line and returns one JSON object per line. It is designed for local smoke tests and quick Agent experiments.

### Official MCP SDK stdio

```bash
pnpm --filter @just-progress-bar/mcp-server sdk:stdio
```

Use this for real local MCP hosts that spawn the server as a subprocess.

### Official MCP SDK Streamable HTTP

```bash
pnpm --filter @just-progress-bar/mcp-server sdk:http
```

Default endpoint:

```txt
http://127.0.0.1:3333/mcp
```

Use localhost for release validation. Add authentication and Origin validation before remote exposure.

## Recommended tool sequence

1. `suggest_progress_bar_by_prompt` for natural-language requests.
2. `get_progress_bar` to inspect props, tokens, tags, and accessibility notes.
3. `get_progress_bar_source` or `generate_progress_bar` to materialize React or HTML/CSS.
4. `audit_progress_bar_accessibility` to verify output.
5. `create_gallery_demo` when a preview card is needed.

## Resource IDs

```txt
progressbar://catalog
progressbar://component/{id}
progressbar://tokens/default
progressbar://a11y/checklist
progressbar://recipes/{id}
progressbar://roadmap
```

## Runtime verification

```bash
pnpm verify:runtime
pnpm --filter @just-progress-bar/mcp-server test:sdk
```
