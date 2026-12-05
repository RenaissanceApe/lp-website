/* Re-runs the Previz maturity tool's own unit tests against the site's port.
 *
 * The tool was built in its own repository (MaturityQuadrant) as React + TS,
 * with vitest tests for the engine, the content and the URL hash. PQ1 ported
 * the engine to one inline <script> in tools/previz-maturity/index.html (and
 * its mirrors). This script proves the port behaves the same:
 *
 *   1. it reads the content JSON and the engine block out of the EN and PT
 *      pages, and checks they are identical in both and in every mirror;
 *   2. it checks the content equals the tool's content/assessment.json;
 *   3. it copies the tool's tests/scoring, tests/content and tests/hash files
 *      into a temporary folder, points their imports at the port, and runs
 *      them with a small stand-in for vitest (no package needed).
 *
 *   node _tools/previz-port-test.mjs /path/to/MaturityQuadrant
 *
 * The tool's checkout is not part of this repo; pass its path (default: a
 * sibling folder named marurityquadrant next to this repo). Node 22 runs the
 * .ts test files by stripping their types.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '..');
const tool = path.resolve(process.argv[2] || path.join(repo, '..', 'marurityquadrant'));
const PAGES = ['', 'pt/', 'de/', 'fr/', 'es/'].map(l => `${l}tools/previz-maturity/index.html`);

const fail = msg => { console.error(`✗ ${msg}`); process.exit(1); };
if (!fs.existsSync(path.join(tool, 'tests'))) fail(`no tool checkout at ${tool} (pass its path)`);

function parts(rel) {
  const src = fs.readFileSync(path.join(repo, rel), 'utf8');
  const json = /<script type="application\/json" id="pq-content">([\s\S]*?)<\/script>/.exec(src);
  const engine = /<script>\s*(\/\*[\s\S]*?\*\/\s*window\.PQEngine = [\s\S]*?)<\/script>/.exec(src);
  if (!json || !engine) fail(`${rel}: content JSON or engine block not found`);
  return { json: json[1], engine: engine[1] };
}

const all = PAGES.map(parts);
all.forEach((p, i) => {
  if (p.json !== all[0].json) fail(`${PAGES[i]}: content JSON differs from ${PAGES[0]}`);
  if (p.engine !== all[0].engine) fail(`${PAGES[i]}: engine block differs from ${PAGES[0]}`);
});
const content = JSON.parse(all[0].json);
const original = JSON.parse(fs.readFileSync(path.join(tool, 'content', 'assessment.json'), 'utf8'));
if (JSON.stringify(content) !== JSON.stringify(original)) fail('page content differs from the tool\'s content/assessment.json');
console.log(`✓ content and engine identical in ${PAGES.length} pages, content equals assessment.json`);

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pq-port-'));
fs.writeFileSync(path.join(tmp, 'content.json'), all[0].json);
fs.writeFileSync(path.join(tmp, 'engine.js'), all[0].engine);
fs.writeFileSync(path.join(tmp, 'port.mjs'), `
import fs from 'node:fs';
import vm from 'node:vm';
const dir = new URL('.', import.meta.url);
const sandbox = { window: {}, URLSearchParams };
vm.runInNewContext(fs.readFileSync(new URL('engine.js', dir), 'utf8'), sandbox);
const E = sandbox.window.PQEngine;
/* Objects made inside the vm have that realm's prototypes; round-trip them
   through JSON-safe copies so deep equality sees plain data. */
const plain = v => (v === undefined ? v : structuredClone(v));
const wrap = fn => (...args) => plain(fn(...args));
export const config = JSON.parse(fs.readFileSync(new URL('content.json', dir), 'utf8'));
export const QUADRANTS = [...E.QUADRANTS];
export const CONSTRUCTS = [...E.CONSTRUCTS];
export const ARCHETYPE_KEYS = [...E.ARCHETYPE_KEYS];
export const RESULT = E.RESULT;
for (const k of Object.keys(E)) if (typeof E[k] === 'function') E[k] = wrap(E[k]);
export const { resolveOptions, isVisible, visibleQuestions, isAnswered, isComplete,
  triggeredIntentionality, quadrantScores, plotPosition, computeGaps, lowestConstruct,
  nextMove, computeResult, archetypeKey, practisedFromKey, resolveArchetype,
  practisedCount, encodeHash, decodeHash } = E;
`);

fs.writeFileSync(path.join(tmp, 'vitest.mjs'), `
import { isDeepStrictEqual } from 'node:util';
export const tests = [];
const stack = [];
export function describe(name, fn) { stack.push(name); fn(); stack.pop(); }
export function it(name, fn) { tests.push({ name: [...stack, name].join(' › '), fn }); }
export const test = it;
const clean = v => JSON.parse(JSON.stringify(v ?? null));
const subset = (a, b) => b !== null && typeof b === 'object'
  ? a !== null && typeof a === 'object' && Object.keys(b).every(k => subset(a[k], b[k]))
  : isDeepStrictEqual(a, b);
function matchers(actual, not) {
  const check = (ok, what) => { if (ok === not) throw new Error(\`expected \${JSON.stringify(actual)} \${not ? 'not ' : ''}\${what}\`); };
  return {
    toBe: e => check(Object.is(actual, e), \`to be \${JSON.stringify(e)}\`),
    toEqual: e => check(isDeepStrictEqual(clean(actual), clean(e)), \`to equal \${JSON.stringify(e)}\`),
    toMatchObject: e => check(subset(actual, e), \`to match \${JSON.stringify(e)}\`),
    toBeCloseTo: (e, d = 2) => check(Math.abs(actual - e) < Math.pow(10, -d) / 2, \`to be close to \${e}\`),
    toBeDefined: () => check(actual !== undefined, 'to be defined'),
    toBeUndefined: () => check(actual === undefined, 'to be undefined'),
    toBeNull: () => check(actual === null, 'to be null'),
    toBeGreaterThan: e => check(actual > e, \`> \${e}\`),
    toBeGreaterThanOrEqual: e => check(actual >= e, \`>= \${e}\`),
    toBeLessThan: e => check(actual < e, \`< \${e}\`),
    toBeLessThanOrEqual: e => check(actual <= e, \`<= \${e}\`),
    toContain: e => check(typeof actual === 'string' ? actual.includes(e) : actual.some(x => isDeepStrictEqual(x, e)), \`to contain \${JSON.stringify(e)}\`),
    toMatch: e => check(typeof e === 'string' ? actual.includes(e) : e.test(actual), \`to match \${e}\`),
  };
}
export function expect(actual) { const m = matchers(actual, false); m.not = matchers(actual, true); return m; }
`);

const FILES = ['scoring.test.ts', 'content.test.ts', 'hash.test.ts'];
for (const f of FILES) {
  const src = fs.readFileSync(path.join(tool, 'tests', f), 'utf8')
    .replace(/from 'vitest'/g, "from './vitest.mjs'")
    .replace(/from '\.\.\/src\/(engine\/(config|scoring|archetype|types)|state\/hash)'/g, "from './port.mjs'");
  if (/from '\.\.\//.test(src)) fail(`${f} imports something the port does not provide`);
  fs.writeFileSync(path.join(tmp, f), src);
}
fs.writeFileSync(path.join(tmp, 'run.mjs'), `
import { tests } from './vitest.mjs';
${FILES.map(f => `await import('./${f}');`).join('\n')}
let failed = 0;
for (const t of tests) {
  try { await t.fn(); } catch (e) { failed++; console.log('  ✗ ' + t.name + '\\n      ' + e.message); }
}
console.log(\`\${tests.length - failed} of \${tests.length} test cases pass\`);
process.exit(failed ? 1 : 0);
`);

const r = spawnSync(process.execPath, ['--experimental-strip-types', '--no-warnings', path.join(tmp, 'run.mjs')],
  { stdio: 'inherit' });
fs.rmSync(tmp, { recursive: true, force: true });
process.exit(r.status ?? 1);
