#!/usr/bin/env node
import fs from 'node:fs';

const file = process.argv[2];
if (!file || !fs.existsSync(file)) {
  console.error('Usage: node audit-progressbar.mjs ./ProgressBar.tsx');
  process.exit(1);
}

const source = fs.readFileSync(file, 'utf8');
const isIndeterminate = /indeterminate|aria-valuetext=["'][^"']*(loading|pending|waiting)/i.test(source);
const usesLibraryComponent = /<JustProgressBar\b|<CircularProgress\b|<StepProgress\b/i.test(source);
const checks = [
  ['semantics', usesLibraryComponent || /role=["']progressbar["']|<progress\b/i.test(source), 'Use role="progressbar", native <progress>, or a just-progress-bar component.'],
  ['label', /\blabel=|aria-label|aria-labelledby|<label\b|id=["'][^"']*label/i.test(source), 'Provide label prop, aria-label, aria-labelledby, or visible <label>.'],
  ['value', isIndeterminate || (!usesLibraryComponent && !/aria-valuemax|aria-valuemin|role=["']progressbar["']/i.test(source)) || /\bvalue=|aria-valuenow/i.test(source), 'Determinate progress should expose value/aria-valuenow; indeterminate progress should omit it.'],
  ['reduced-motion', /prefers-reduced-motion|@just-progress-bar\/core\/styles\.css/i.test(source), 'Add prefers-reduced-motion fallback or import @just-progress-bar/core/styles.css.'],
  ['not-color-only', usesLibraryComponent || /status|aria-valuetext|success|error|warning|label|icon|aria-live/i.test(source), 'Do not rely on color alone for status feedback.']
];

for (const [name, pass, message] of checks) console.log(`${pass ? '✓' : '✖'} ${name} — ${message}`);
process.exitCode = checks.every(([, pass]) => pass) ? 0 : 1;
