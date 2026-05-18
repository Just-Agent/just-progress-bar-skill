# Runtime Verification

`just-progress-bar-skill` now includes runtime checks for three integration paths:

1. Agent-style CLI generation.
2. Skill export and Skill script execution.
3. MCP runtime through JSON-lines smoke and official SDK source/transport verification.

## Commands

```bash
node scripts/agent-runtime-smoke.mjs
node scripts/skill-runtime-smoke.mjs
node scripts/runtime-verify.mjs
node scripts/mcp-sdk-smoke.mjs
```

After dependencies are installed:

```bash
pnpm smoke:runtime
pnpm smoke:mcp-sdk
JPB_REQUIRE_MCP=1 pnpm smoke:mcp:runtime
pnpm --filter @just-progress-bar/mcp-server sdk:describe
pnpm --filter @just-progress-bar/mcp-server sdk:stdio
pnpm --filter @just-progress-bar/mcp-server sdk:http
```

## What is verified

### Agent runtime smoke

- Lists catalog entries.
- Generates source from a natural-language prompt.
- Audits the generated source for progressbar accessibility.

### Skill runtime smoke

- Confirms `SKILL.md` and required resources exist.
- Runs the Skill generation script.
- Pipes generated source through the Skill audit script.

### MCP runtime smoke

- Confirms official SDK source files exist.
- Confirms the server registers tools, resources, and prompts.
- Uses dependency-light CLI MCP JSON-lines generation for local Agent experiments.
- When dependencies are installed, `packages/mcp-server` can run official SDK stdio and Streamable HTTP entry points.

## Known boundary

The repository can verify source-level and local smoke behavior without installing external dependencies. Full official MCP runtime verification requires:

```bash
pnpm install
pnpm smoke:mcp-sdk
JPB_REQUIRE_MCP=1 pnpm smoke:mcp:runtime
pnpm --filter @just-progress-bar/mcp-server sdk:stdio
pnpm --filter @just-progress-bar/mcp-server sdk:http
```
