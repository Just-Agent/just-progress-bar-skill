# Deployment

The Gallery is a Vite app in `apps/gallery`. Public deployment is handled by GitHub Actions, not by a required local build.

## GitHub Pages

The workflow at `.github/workflows/pages.yml` runs on `main` pushes and manual dispatch:

1. install dependencies with pnpm;
2. build `apps/gallery` with `GITHUB_PAGES=true`;
3. upload `apps/gallery/dist` as a Pages artifact;
4. deploy to `https://just-agent.github.io/just-progress-bar-skill/`.

The Vite config uses the GitHub Pages base path only when `GITHUB_PAGES=true`.

## Local preview

Use local preview only when you want to inspect the Gallery before pushing:

```bash
pnpm install
pnpm dev
```

## Static build

This is normally run by GitHub Actions:

```bash
pnpm pages:build
```

The generated static site can also be deployed to Vercel, Netlify, Cloudflare Pages, or any static host.

## Release checklist

- `ROADMAP.md` completed tasks are checked.
- `CHANGELOG.md` and `RELEASE_NOTES.md` include the current version.
- `logs/roadmap-progress.md` and `logs/task-completion.md` reflect the work.
- local zero-install checks pass when editing source files;
- `CI` passes on GitHub;
- `Pages` deploys the Gallery;
- `Release` is run manually with `publish_npm=false` before the first real publish.
