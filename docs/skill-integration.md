# Skill Integration

The Skill lives in `packages/skill` and is named `just-progress-bar-skill`.

## Export

```bash
just-progress-bar skill export --out ./dist/just-progress-bar-skill
```

## Skill files

```txt
packages/skill/
  SKILL.md
  resources/
    catalog.md
    catalog.json
    prompt-recipes.md
    accessibility-checklist.md
    component-selection-guide.md
    mcp-tooling.md
  scripts/
    generate-progressbar.mjs
    audit-progressbar.mjs
```

## When an Agent should use it

Use this Skill when the user asks for:

- a loading, upload, download, checkout, media, dashboard, or game progress bar;
- a creative or branded progress indicator;
- React or HTML/CSS source for a progress bar;
- accessibility audit of progressbar markup;
- reduced-motion friendly loading UI;
- recipe-based generation;
- MCP/Agent integration with the progress bar catalog.

## Output contract

A useful Agent response should include:

1. selected catalog ID;
2. reason for selection;
3. generated React or HTML/CSS code;
4. accessibility notes;
5. reduced-motion behavior;
6. copy/paste CLI command or recipe suggestion when helpful.

## v0.4.0 notes

- `SKILL.md` now includes when-to-use guidance, a selection table, generation rules, accessibility audit rules, and Roadmap-driven repository iteration rules.
- `resources/mcp-tooling.md` documents the MCP JSON-lines stdio smoke adapter.
- Indeterminate generation should use `indeterminate: true` and must not set `aria-valuenow`.
