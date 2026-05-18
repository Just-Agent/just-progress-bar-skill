import fs from 'node:fs';
import path from 'node:path';

const repoRoot = process.cwd();
const version = fs.readFileSync(path.join(repoRoot, 'VERSION'), 'utf8').trim();
const expectedZip = `just-progress-bar-skill-v${version}.zip`;
const checks = [];
function check(id, pass, message) { checks.push({ id, pass, message }); }
function exists(file) { return fs.existsSync(path.join(repoRoot, file)); }
function read(file) { return fs.readFileSync(path.join(repoRoot, file), 'utf8'); }

check('version-format', /^0\.\d+\.\d+$|^1\.\d+\.\d+$/.test(version), `VERSION is ${version}`);
check('roadmap', exists('ROADMAP.md'), 'ROADMAP.md exists');
check('changelog', read('CHANGELOG.md').includes(`v${version}`), 'CHANGELOG includes current version');
check('release-notes', read('RELEASE_NOTES.md').includes(`v${version}`), 'RELEASE_NOTES includes current version');
check('release-doc', exists('docs/release.md'), 'release guide exists');
check('runtime-doc', exists('docs/runtime-verification.md'), 'runtime verification guide exists');
check('workflow-ci', exists('.github/workflows/ci.yml'), 'CI workflow exists');
check('workflow-release', exists('.github/workflows/release.yml'), 'release workflow exists');
check('no-node-modules', !exists('node_modules'), 'node_modules is not present in repository');
check('zip-name', expectedZip === `just-progress-bar-skill-v${version}.zip`, `expected zip: ${expectedZip}`);

for (const item of checks) console.log(`${item.pass ? '✓' : '✖'} ${item.id} — ${item.message}`);
const failed = checks.filter((item) => !item.pass);
if (failed.length) {
  console.error(`Release check failed: ${failed.length} failed.`);
  process.exit(1);
}
console.log(`✓ Release check passed. Build artifact should be named ${expectedZip}.`);
