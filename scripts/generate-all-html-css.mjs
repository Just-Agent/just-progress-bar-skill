#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'packages/core/src/catalog.json'), 'utf8'));
const outRoot = path.resolve(root, process.argv[2] ?? 'examples/html-css/generated');
fs.rmSync(outRoot, { recursive: true, force: true });
fs.mkdirSync(outRoot, { recursive: true });

function standaloneHtml(item) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${item.name} · just-progress-bar</title>
    <style>
      body { min-height: 100vh; margin: 0; display: grid; place-items: center; background: #f8fafc; color: #0f172a; font-family: system-ui, sans-serif; }
      main { width: min(40rem, calc(100vw - 2rem)); padding: 2rem; border-radius: 1.5rem; background: white; box-shadow: 0 24px 70px rgb(15 23 42 / .12); }
      .meta { margin-top: 1.25rem; color: #64748b; font-size: .9rem; }
    </style>
  </head>
  <body>
    <main>
      ${item.source.htmlCss}
      <p class="meta">${item.id} · ${item.category} · ${item.tags.join(', ')}</p>
    </main>
  </body>
</html>`;
}

for (const item of catalog) {
  const dir = path.join(outRoot, item.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), standaloneHtml(item));
}

const index = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>just-progress-bar generated HTML/CSS examples</title>
    <style>
      body { font-family: system-ui, sans-serif; margin: 2rem; background: #f8fafc; color: #0f172a; }
      a { display: block; padding: .5rem 0; color: #4f46e5; font-weight: 700; }
    </style>
  </head>
  <body>
    <h1>Generated HTML/CSS examples</h1>
    <p>Generated from packages/core/src/catalog.json. Each page is standalone, accessible, and includes reduced-motion CSS.</p>
    ${catalog.map((item) => `<a href="./${item.id}/index.html">${item.name} — ${item.id}</a>`).join('\n    ')}
  </body>
</html>`;
fs.writeFileSync(path.join(outRoot, 'index.html'), index);
console.log(`✓ Generated ${catalog.length} standalone HTML/CSS examples in ${path.relative(root, outRoot)}`);
