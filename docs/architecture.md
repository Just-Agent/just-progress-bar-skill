# Architecture

`just-progress-bar-skill` uses a monorepo architecture so the Gallery, catalog, React package, CLI, Skill, and MCP integration can evolve together without duplicating product decisions.

## Packages

- `packages/core`: canonical catalog, TypeScript types, source snippets, token map, prompt suggestion helper, and accessibility audit helper.
- `packages/react`: React components that consume the same variants as the catalog.
- `packages/cli`: zero-dependency command entry for listing, generating, auditing, exporting Skill files, and explaining MCP integration.
- `packages/skill`: Agent Skill directory with `SKILL.md`, resources, and generation/audit scripts.
- `packages/mcp-server`: MCP-ready functions that expose catalog, source, generator, audit, token, and resource conventions.

## Apps

- `apps/gallery`: Vite + React showcase. It imports the canonical catalog from `@just-progress-bar/core` and renders previews with `@just-progress-bar/react`.

## Data flow

```txt
catalog.json
  -> packages/core registry helpers
  -> packages/react examples and Gallery previews
  -> packages/cli generate/list/audit commands
  -> packages/skill resources
  -> packages/mcp-server tools/resources
```

## Design constraints

- Catalog IDs use kebab-case.
- React variants match CSS classes under `jpb--{variant}`.
- Source snippets must be copyable.
- Animated patterns must document `prefers-reduced-motion` behavior.
- Determinate and indeterminate progress must have different ARIA behavior.
