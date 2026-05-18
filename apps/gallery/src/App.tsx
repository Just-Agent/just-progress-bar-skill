import { useMemo, useState } from 'react';
import { progressBarCategories, progressBarRegistry } from '@just-progress-bar/core';
import type { ProgressBarRegistryItem, ProgressCategory, ProgressStatus } from '@just-progress-bar/core';
import { CircularProgress, JustProgressBar, StepProgress } from '@just-progress-bar/react';

const repoUrl = 'https://github.com/Just-Agent/just-progress-bar-skill';
const pagesUrl = 'https://just-agent.github.io/just-progress-bar-skill/';

const proofPoints = [
  { value: '24', label: 'patterns' },
  { value: '2', label: 'source targets' },
  { value: '10', label: 'MCP tools' },
  { value: '0.5.0', label: 'release candidate' }
];

const commandExamples = [
  'just-progress-bar list --category circular',
  'just-progress-bar generate --prompt "upload progress" --target react',
  'just-progress-bar mcp --stdio'
];

const docLinks = [
  { href: `${repoUrl}#readme`, label: 'README' },
  { href: `${repoUrl}/blob/main/docs/cli.md`, label: 'CLI' },
  { href: `${repoUrl}/blob/main/docs/skill-integration.md`, label: 'Skill' },
  { href: `${repoUrl}/blob/main/docs/mcp-integration.md`, label: 'MCP' },
  { href: `${repoUrl}/blob/main/docs/accessibility.md`, label: 'A11y' }
];

const statusOptions: ProgressStatus[] = ['default', 'success', 'warning', 'error', 'paused'];

export function App() {
  const [category, setCategory] = useState<ProgressCategory | 'all'>('all');
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState('all');
  const [target, setTarget] = useState<'react' | 'htmlCss'>('react');
  const [value, setValue] = useState(72);
  const [status, setStatus] = useState<ProgressStatus>('default');

  const tags = useMemo(() => {
    return Array.from(new Set(progressBarRegistry.flatMap((item) => item.tags))).sort();
  }, []);

  const demos = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return progressBarRegistry.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (tag !== 'all' && !item.tags.includes(tag)) return false;
      if (!normalized) return true;
      return [item.id, item.name, item.category, item.variant, item.description, ...item.tags]
        .join(' ')
        .toLowerCase()
        .includes(normalized);
    });
  }, [category, query, tag]);

  function resetFilters() {
    setCategory('all');
    setTag('all');
    setQuery('');
  }

  return (
    <main className="page" data-ready>
      <nav className="topbar" aria-label="Repository links">
        <a className="brand" href={pagesUrl}>just-progress-bar-skill</a>
        <div>
          <a href={repoUrl}>GitHub</a>
          <a href={`${repoUrl}/actions/workflows/pages.yml`}>Pages</a>
          <a href={`${repoUrl}/blob/main/ROADMAP.md`}>Roadmap</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Agent-native progress UI</p>
          <h1>Design, generate, audit, and ship progress bars from one catalog.</h1>
          <p>
            A source-first toolkit for React, HTML/CSS, CLI workflows, Agent Skills, recipes, and MCP runtime adapters.
          </p>
          <div className="hero-actions" aria-label="Primary commands">
            {commandExamples.map((command) => <code key={command}>{command}</code>)}
          </div>
        </div>

        <aside className="hero-panel" aria-label="Live progress examples">
          <div className="panel-head">
            <span>Live catalog proof</span>
            <strong>{progressBarRegistry.length} entries</strong>
          </div>
          <JustProgressBar value={value} label="Upload recipe" variant="gradient" status={status} showValue />
          <CircularProgress value={value} label="MCP runtime" variant="neon" showValue />
          <StepProgress steps={['Prompt', 'Select', 'Generate', 'Audit']} currentStep={2} variant="steps" />
        </aside>
      </section>

      <section className="proof-strip" aria-label="Repository status">
        {proofPoints.map((item) => (
          <div key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="toolbar" aria-label="Gallery filters and controls">
        <label>
          <span>Search</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="neon, upload, media..." />
        </label>
        <label>
          <span>Tag</span>
          <select value={tag} onChange={(event) => setTag(event.target.value)}>
            <option value="all">All tags</option>
            {tags.map((tagName) => <option value={tagName} key={tagName}>{tagName}</option>)}
          </select>
        </label>
        <label>
          <span>Source</span>
          <select value={target} onChange={(event) => setTarget(event.target.value as 'react' | 'htmlCss')}>
            <option value="react">React</option>
            <option value="htmlCss">HTML/CSS</option>
          </select>
        </label>
        <label>
          <span>Value</span>
          <input type="range" min="0" max="100" value={value} onChange={(event) => setValue(Number(event.target.value))} />
        </label>
        <label>
          <span>Status</span>
          <select value={status} onChange={(event) => setStatus(event.target.value as ProgressStatus)}>
            {statusOptions.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>
      </section>

      <nav className="tabs" aria-label="Progress bar categories">
        <button className={category === 'all' ? 'is-active' : ''} onClick={() => setCategory('all')}>All</button>
        {progressBarCategories.map((item) => (
          <button key={item} className={category === item ? 'is-active' : ''} onClick={() => setCategory(item)}>
            {item}
          </button>
        ))}
      </nav>

      <section className="section-header" aria-live="polite">
        <div>
          <p>{demos.length} patterns, value {value}%, status {status}</p>
          <small>category {category}, tag {tag}, source {target === 'react' ? 'React' : 'HTML/CSS'}</small>
        </div>
        <div className="section-actions">
          <button type="button" onClick={resetFilters}>Reset</button>
          {docLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </div>
      </section>

      {demos.length === 0 ? (
        <section className="empty-state" aria-live="polite">
          <h2>No progress bars found</h2>
          <p>Try removing a tag or searching for upload, download, neon, media, or dashboard.</p>
          <button type="button" onClick={resetFilters}>Show all patterns</button>
        </section>
      ) : null}

      <section className="grid" aria-label="Progress bar gallery">
        {demos.map((item) => (
          <ProgressCard key={item.id} item={item} target={target} value={value} status={status} />
        ))}
      </section>
    </main>
  );
}

function ProgressCard({
  item,
  target,
  value,
  status
}: {
  item: ProgressBarRegistryItem;
  target: 'react' | 'htmlCss';
  value: number;
  status: ProgressStatus;
}) {
  const [copied, setCopied] = useState<'source' | 'command' | null>(null);
  const source = getLiveSource(item, target, value);
  const command = target === 'react'
    ? `just-progress-bar generate --id ${item.id} --target react --out ./ProgressBar.tsx`
    : `just-progress-bar generate --id ${item.id} --target html-css --out ./examples/${item.id}`;

  async function copyText(text: string, kind: 'source' | 'command') {
    await navigator.clipboard?.writeText(text);
    setCopied(kind);
    window.setTimeout(() => setCopied(null), 1600);
  }

  return (
    <article className="card" id={item.id}>
      <header>
        <div className="card-meta">
          <span className="tag">{item.category}</span>
          <span className="tag tag--muted">{item.variant}</span>
          <span className="tag tag--id">{item.id}</span>
        </div>
        <h2><a className="card-link" href={`#${item.id}`}>{item.name}</a></h2>
        <p>{item.description}</p>
      </header>

      <div className="preview">{renderDemo(item, value, status)}</div>

      <ul className="tag-list" aria-label={`${item.name} tags`}>
        {item.tags.map((tagName) => <li key={tagName}>{tagName}</li>)}
      </ul>

      <dl className="details-grid">
        <div>
          <dt>Props</dt>
          <dd>{Object.keys(item.props).slice(0, 5).join(', ')}</dd>
        </div>
        <div>
          <dt>Tokens</dt>
          <dd>{Object.keys(item.tokens).slice(0, 5).join(', ')}</dd>
        </div>
      </dl>

      <div className="a11y">
        <strong>A11y</strong>
        <ul>
          {item.accessibility.slice(0, 3).map((note) => <li key={note}>{note}</li>)}
        </ul>
        <p>{item.reducedMotion}</p>
      </div>

      <details>
        <summary>{target === 'react' ? 'React source' : 'HTML/CSS source'}</summary>
        <div className="source-actions">
          <button type="button" className="copy" onClick={() => copyText(source, 'source')} aria-live="polite">
            {copied === 'source' ? 'Copied source' : 'Copy source'}
          </button>
          <button type="button" className="copy copy--muted" onClick={() => copyText(command, 'command')} aria-live="polite">
            {copied === 'command' ? 'Copied command' : 'Copy CLI command'}
          </button>
        </div>
        <code className="command-line">{command}</code>
        <pre>{source}</pre>
      </details>
    </article>
  );
}

function getLiveSource(item: ProgressBarRegistryItem, target: 'react' | 'htmlCss', value: number) {
  const raw = target === 'react' ? item.source.react : item.source.htmlCss;
  return raw
    .replaceAll(`value={${item.defaultValue}}`, `value={${value}}`)
    .replaceAll(`aria-valuenow="${item.defaultValue}"`, `aria-valuenow="${value}"`)
    .replaceAll(`--value:${item.defaultValue}`, `--value:${value}`);
}

function renderDemo(item: ProgressBarRegistryItem, value: number, status: ProgressStatus) {
  if (item.preview.component === 'StepProgress') {
    const steps = item.id === 'order-steps'
      ? ['Cart', 'Pay', 'Pack', 'Ship', 'Done']
      : ['Start', 'Upload', 'Review', 'Done'];
    const currentStep = Math.max(0, Math.min(steps.length - 1, Math.round((value / 100) * (steps.length - 1))));
    return <StepProgress steps={steps} currentStep={currentStep} variant={item.variant === 'emoji' ? 'emoji' : item.variant === 'order' ? 'order' : 'steps'} />;
  }

  if (item.preview.component === 'CircularProgress') {
    const variant = item.variant === 'neon' ? 'neon' : item.variant === 'dashboard' ? 'dashboard' : item.variant === 'watch' ? 'watch' : 'circular';
    return <CircularProgress value={value} label={item.name} variant={variant} showValue />;
  }

  return (
    <JustProgressBar
      value={value}
      label={item.name}
      variant={item.variant}
      status={status}
      statusText={status === 'default' ? undefined : status}
      markerLabel={`${value}%`}
      showValue
    />
  );
}
