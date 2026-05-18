# GitHub Release Guide

## Push repository

```bash
git init
git add .
git commit -m "Release just-progress-bar-skill v0.5.0"
git branch -M main
git remote add origin https://github.com/Just-Agent/just-progress-bar-skill.git
git push -u origin main
```

## Create tag and release

```bash
git tag v0.5.0
git push origin v0.5.0
```

Then create a GitHub Release named `v0.5.0` and attach `just-progress-bar-skill-v0.5.0.zip`.

## Run GitHub Actions

Confirm these workflows pass:

- `CI`
- `Pages`
- `Release`

The `Release` workflow packages a source ZIP artifact and can optionally publish npm packages when `NPM_TOKEN` is configured and `publish_npm=true` is selected.
