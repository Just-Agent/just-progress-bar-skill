# Roadmap Progress

## v0.5.0 - 2026-05-18

### Policy

This repository uses Roadmap-driven iteration. Completed tasks must be checked in `ROADMAP.md` and recorded here. Partial or external-runtime work stays unchecked.

### Newly completed tasks

- [x] T03-008 v0.5.0 Added automated visual regression guard for key generated variants with baseline metadata and Playwright visual spec scaffolding.
- [x] T04-006 v0.5.0 Added browser rendering smoke for generated HTML/CSS snippets using Chromium / Playwright browser discovery.
- [x] T07-016 v0.5.0 Added Agent and Skill runtime smoke scripts for export, generation, and accessibility audit flows.
- [x] T08-023 v0.5.0 Wired official `@modelcontextprotocol/sdk` stdio transport source and runtime entry points.
- [x] T08-024 v0.5.0 Added official SDK Streamable HTTP source entry point for dependency-backed host validation.
- [x] T11-016 v0.5.0 Added GitHub Release workflow with source ZIP artifacts and optional npm provenance publish.
- [x] T11-017 v0.5.0 Added release checklist, runtime verification, visual regression, and GitHub release documentation.
- [x] T11-018 v0.5.0 Added release-readiness and preflight scripts for GitHub upload.
- [x] T12-002 v0.5.0 Added repository Agent/Skill runtime smoke verification.

### Phase progress summary

| Phase | Completed | Open | Notes |
|---|---:|---:|---|
| Current Iteration Selection - v0.5.0 | 11 | 0 | Selected release-candidate tasks completed and checked. |
| Phase 2 - Progress Bar Catalog | 8 | 1 | Catalog complete; per-pattern gallery screenshots remain future work. |
| Phase 3 - React Components | 8 | 0 | Wrapper exports and visual guard are now present. |
| Phase 4 - HTML/CSS Snippets | 6 | 0 | Static and browser smoke coverage are present. |
| Phase 7 - Agent Skill | 15 | 0 | Repository-level Skill/Agent smoke is present; external host verification tracked in Phase 12. |
| Phase 8 - MCP Server | 24 | 0 | JSON-lines smoke plus official SDK stdio/Streamable HTTP source wiring are present. |
| Phase 11 - Open Source Release Quality | 18 | 0 | CI, Release workflow, release docs, readiness scripts, and provenance path are present. |
| Phase 12 - v1.0.0 Readiness | 4 | 5 | GitHub upload, external host, Gallery deploy, npm publish, and v1.0 notes remain open. |

### Partial tasks

- [ ] MCP server connected to an external real MCP host.
  - status: partial in v0.5.0
  - completed: official SDK stdio and Streamable HTTP source/runtime entry points plus local/source smoke scripts.
  - remaining: validate inside an external MCP-compatible host after GitHub upload.
- [ ] All package builds verified after dependency installation.
  - status: pending in v0.5.0
  - reason: the local environment does not have `pnpm`; GitHub Actions release workflow is prepared to run dependency-backed checks.

### Next recommended tasks

1. Upload v0.5.0 to GitHub and run CI plus the manual Release workflow with `publish_npm=false`.
2. Review browser/visual artifacts from GitHub Actions.
3. Validate the official SDK stdio server in a real MCP host.
4. Validate Skill export in a real Agent runtime.
5. After CI passes, decide whether to publish npm packages and deploy the Gallery.

## v0.4.0 - 2026-05-18

v0.4.0 completed task IDs, React wrapper exports, generated HTML/CSS snippet smoke, Gallery UX, CLI indeterminate generation, JSON-lines MCP smoke, Skill MCP tooling, and stronger catalog/wrapper/a11y tests.

## v0.3.0 - 2026-05-18

v0.3.0 established Roadmap-driven iteration, generated HTML/CSS examples, recipe workflows, Gallery controls, MCP recipe helpers, and open-source governance files. See `CHANGELOG.md` for details.
