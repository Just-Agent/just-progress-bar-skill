# MCP Integration

`packages/mcp-server` exposes MCP-ready tools, resources, prompts, and transport entry points for `just-progress-bar-skill`.

## v0.5.0 transport status

v0.5.0 adds official `@modelcontextprotocol/sdk` transport wiring in addition to the dependency-light JSON-lines smoke adapter.

Available transport paths:

```bash
# Dependency-light smoke adapter from the CLI
printf '{"tool":"list_progress_bars","input":{"category":"circular"}}\n' | just-progress-bar mcp --stdio

# Official MCP SDK stdio transport after dependencies are installed
pnpm --filter @just-progress-bar/mcp-server sdk:stdio

# Official MCP SDK Streamable HTTP transport after dependencies are installed
pnpm --filter @just-progress-bar/mcp-server sdk:http
```

The official SDK server source lives in:

```txt
packages/mcp-server/src/sdk-server.ts
packages/mcp-server/src/cli.ts
```

The CLI also exposes the dependency-light manifest:

```bash
just-progress-bar mcp --describe
just-progress-bar mcp --official
```

## Tools

```txt
list_progress_bars(filters)
get_progress_bar(id)
get_progress_bar_source(id, target)
generate_progress_bar(spec)
validate_progress_bar_recipe(recipe)
generate_progress_bar_from_recipe(recipe)
audit_progress_bar_accessibility(source)
create_gallery_demo(spec)
get_design_tokens()
suggest_progress_bar_by_prompt(prompt)
```

## Resources

```txt
progressbar://catalog
progressbar://component/{id}
progressbar://tokens/default
progressbar://a11y/checklist
progressbar://recipes/{id}
progressbar://roadmap
```

## Prompt templates

```txt
generate-react-progress-bar
generate-html-css-progress-bar
audit-progressbar
choose-progressbar-pattern
```

## JSON-lines stdio smoke adapter

```bash
printf '{"tool":"list_progress_bars","input":{"category":"circular"}}\n' | just-progress-bar mcp --stdio
```

Request shape:

```json
{"id":"demo-1","tool":"generate_progress_bar","input":{"id":"neon-ring","target":"react","label":"Generating preview","value":82}}
```

Response shape:

```json
{"id":"demo-1","ok":true,"result":"...generated source..."}
```

This adapter is intentionally simple. It is useful for local smoke tests and simple Agent experiments. Use the official SDK transport for real MCP hosts.

## Official SDK stdio smoke

After installing dependencies, run:

```bash
pnpm smoke:mcp-sdk
pnpm --filter @just-progress-bar/mcp-server sdk:describe
pnpm --filter @just-progress-bar/mcp-server sdk:stdio
```

A local MCP host can launch the server with:

```json
{
  "command": "pnpm",
  "args": ["--filter", "@just-progress-bar/mcp-server", "sdk:stdio"]
}
```

## Official SDK Streamable HTTP smoke

```bash
pnpm --filter @just-progress-bar/mcp-server sdk:http -- --port 3333 --path /mcp
```

Default endpoint:

```txt
http://127.0.0.1:3333/mcp
```

## Example agent flow

1. User asks: “Create a neon upload progress bar.”
2. Agent calls `suggest_progress_bar_by_prompt`.
3. Agent calls `get_progress_bar_source` with `target=react`.
4. Agent calls `audit_progress_bar_accessibility`.
5. Agent returns code and a short accessibility note.

## Recipe agent flow

1. User asks for a repeatable upload progress component.
2. Agent creates or reads `recipes/upload-progress.json`.
3. Agent calls `validate_progress_bar_recipe`.
4. Agent calls `generate_progress_bar_from_recipe`.
5. Agent writes the generated source and records the task in `logs/task-completion.md` when repository work is being iterated.
