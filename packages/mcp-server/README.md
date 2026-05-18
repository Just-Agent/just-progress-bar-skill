# @just-progress-bar/mcp-server

Official MCP SDK runtime and helper exports for `just-progress-bar-skill`.

The package exposes:

- dependency-light helper exports in `src/server.ts`;
- JSON-lines smoke transport in `src/transport.ts`;
- official `@modelcontextprotocol/sdk` stdio and Streamable HTTP runtime in `src/sdk-server.ts`.

## v0.5.0 transport status

`v0.5.0` wires the official MCP TypeScript SDK runtime for release validation:

```bash
pnpm --filter @just-progress-bar/mcp-server sdk:describe
pnpm --filter @just-progress-bar/mcp-server sdk:stdio
pnpm --filter @just-progress-bar/mcp-server sdk:http
```

Default Streamable HTTP endpoint:

```txt
http://127.0.0.1:3333/mcp
```

The dependency-light JSON-lines adapter remains useful for local smoke tests and does not replace the official MCP SDK runtime:

```bash
printf '{"tool":"list_progress_bars","input":{"category":"circular"}}\n' | just-progress-bar mcp --stdio
```

## Tools

```txt
list_progress_bars
get_progress_bar
get_progress_bar_source
generate_progress_bar
validate_progress_bar_recipe
generate_progress_bar_from_recipe
audit_progress_bar_accessibility
create_gallery_demo
get_design_tokens
suggest_progress_bar_by_prompt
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

## Prompts

```txt
generate-react-progress-bar
generate-html-css-progress-bar
audit-progressbar
choose-progressbar-pattern
```

## Security and deployment notes

- Use stdio for local MCP hosts that spawn this package as a subprocess.
- Use Streamable HTTP for local or remote HTTP-style MCP hosting.
- Keep the default HTTP host at `127.0.0.1` for local testing.
- Add authentication and Origin validation before exposing Streamable HTTP beyond localhost.
