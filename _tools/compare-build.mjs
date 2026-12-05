/* Compares the Astro build (dist/) with the old static site at a git ref.
 *
 *   node _tools/compare-build.mjs                    # build, then compare with origin/main
 *   node _tools/compare-build.mjs --ref origin/astro # compare with another ref
 *   node _tools/compare-build.mjs --no-build         # read dist/ as it is
 *   node _tools/compare-build.mjs --page pt/index.html   # one page, every difference
 *
 * Each page of the old site gets one verdict:
 *   identical          built from src/pages and the same as the old page once normalised
 *   differs            built from src/pages and not the same: every difference is listed
 *   not converted yet  still copied from public/ (says whether the copy matches the ref)
 *   missing            not in dist/ at all
 * Pages in dist/ that the old site does not have are listed as "new".
 *
 * Normalised means: attribute order, quote style, `<br />` vs `<br>`, `<path/>` vs
 * `<path></path>` inside SVG, character references (`&amp;` vs `&`), and the amount of
 * whitespace (a run of spaces and newlines counts as one space; whitespace inside <head>,
 * which never renders, is ignored). Whitespace that is there on one side and missing on
 * the other still counts in <body>, because between inline elements it is visible.
 * The text of <script> and <style> is compared with whitespace runs collapsed.
 *
 * Exits 1 if a converted page differs or a page is missing; "not converted yet" is fine.
 * No dependencies: Node and git only.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';

const REPO = path.resolve(import.meta.dirname, '..');
const isMain = process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename;
const argv = process.argv.slice(2);
const opt = (name, dflt) => (argv.includes(name) ? argv[argv.indexOf(name) + 1] : dflt);
const REF = opt('--ref', 'origin/main');
const DIST = path.resolve(REPO, opt('--dist', 'dist'));
const ONE = opt('--page', null);
const MAX_HUNKS = ONE ? Infinity : 8;

const git = (...a) => execFileSync('git', a, { cwd: REPO, encoding: 'utf8', maxBuffer: 64 << 20 });

/* ── the HTML normaliser ─────────────────────────────────────────────── */

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link',
  'meta', 'param', 'source', 'track', 'wbr']);
const RAW = new Set(['script', 'style', 'textarea', 'title']);
const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', shy: '­',
  mdash: '—', ndash: '–', hellip: '…', copy: '©', reg: '®', trade: '™', middot: '·', bull: '•',
  lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', laquo: '«', raquo: '»', times: '×',
  rarr: '→', larr: '←', uarr: '↑', darr: '↓', euro: '€', deg: '°', thinsp: ' ',
  ensp: ' ', emsp: ' ', zwj: '‍', zwnj: '‌', nbhy: '‑' };
const decode = s => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) =>
  e[0] === '#' ? String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : +e.slice(1))
    : NAMED[e] ?? NAMED[e.toLowerCase()] ?? m);
// HTML whitespace only: a no-break space is content, not layout.
const squash = s => s.replace(/[ \t\n\r\f]+/g, ' ');

/* One token per line: `<tag a="1" b>`, `</tag>`, `"text"`, `<!-- … -->`. */
export function normalise(html) {
  const out = [];
  let i = 0, inHead = false, svgDepth = 0;
  const text = t => {
    t = squash(decode(t));
    if (t === '' || (t === ' ' && inHead)) return;
    if (out.length && out[out.length - 1].startsWith('"')) {          // merge adjacent text
      out[out.length - 1] = JSON.stringify(squash(JSON.parse(out.pop()) + t));
    } else out.push(JSON.stringify(t));
  };
  while (i < html.length) {
    const lt = html.indexOf('<', i);
    if (lt === -1) { text(html.slice(i)); break; }
    if (lt > i) text(html.slice(i, lt));
    if (html.startsWith('<!--', lt)) {
      const end = html.indexOf('-->', lt);
      out.push(`<!-- ${squash(html.slice(lt + 4, end)).trim()} -->`);
      i = end + 3; continue;
    }
    if (html[lt + 1] === '!') {                                         // doctype
      const end = html.indexOf('>', lt);
      out.push(squash(html.slice(lt, end + 1)).toLowerCase());
      i = end + 1; continue;
    }
    const m = /^<(\/?)([a-zA-Z][\w:-]*)((?:\s+[^\s"'>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>/
      .exec(html.slice(lt));
    if (!m) { text('<'); i = lt + 1; continue; }
    const [whole, closing, rawName, rawAttrs, selfClose] = m;
    const name = rawName.toLowerCase();
    i = lt + whole.length;
    if (closing) {
      if (name === 'head') inHead = false;
      if (name === 'svg') svgDepth--;
      out.push(`</${name}>`);
      continue;
    }
    const attrs = [];
    const re = /([^\s"'>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
    let a;
    while ((a = re.exec(rawAttrs))) attrs.push([a[1].toLowerCase(), decode(a[2] ?? a[3] ?? a[4] ?? '')]);
    attrs.sort((x, y) => (x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0));
    out.push(`<${name}${attrs.map(([k, v]) => ` ${k}=${JSON.stringify(v)}`).join('')}>`);
    if (name === 'head') inHead = true;
    if (name === 'body') inHead = false;
    if (name === 'svg' && !selfClose) svgDepth++;
    if (selfClose && svgDepth > 0) { out.push(`</${name}>`); continue; }  // <path/> == <path></path>
    if (VOID.has(name)) continue;
    if (RAW.has(name)) {
      const end = html.toLowerCase().indexOf(`</${name}`, i);
      const body = html.slice(i, end === -1 ? html.length : end);
      const t = squash(name === 'title' || name === 'textarea' ? decode(body) : body).trim();
      if (t) out.push(JSON.stringify(t));
      i = end === -1 ? html.length : end;
    }
  }
  return out;
}

/* ── a line diff (LCS), printed as hunks ─────────────────────────────── */

function diff(a, b) {
  const n = a.length, m = b.length;
  const dp = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
  for (let x = n - 1; x >= 0; x--)
    for (let y = m - 1; y >= 0; y--)
      dp[x][y] = a[x] === b[y] ? dp[x + 1][y + 1] + 1 : Math.max(dp[x + 1][y], dp[x][y + 1]);
  const ops = [];
  let x = 0, y = 0;
  while (x < n || y < m) {
    if (x < n && y < m && a[x] === b[y]) { ops.push([' ', a[x]]); x++; y++; }
    else if (y < m && (x === n || dp[x][y + 1] >= dp[x + 1][y])) { ops.push(['+', b[y]]); y++; }
    else { ops.push(['-', a[x]]); x++; }
  }
  const hunks = [];
  for (let k = 0; k < ops.length; k++) {
    if (ops[k][0] === ' ') continue;
    const start = Math.max(0, k - 2);
    let end = k;
    while (end < ops.length && (ops[end][0] !== ' ' || ops.slice(end, end + 3).some(o => o[0] !== ' '))) end++;
    hunks.push(ops.slice(start, Math.min(ops.length, end + 2)));
    k = end;
  }
  return hunks;
}

const clip = s => (s.length > 160 ? s.slice(0, 157) + '…' : s);

function main() {
  if (!argv.includes('--no-build')) {
    const r = spawnSync('npm', ['run', 'build'], { cwd: REPO, stdio: ['ignore', 'ignore', 'inherit'] });
    if (r.status !== 0) { console.error('npm run build failed'); process.exit(2); }
  }
  if (!fs.existsSync(DIST)) { console.error(`no ${path.relative(REPO, DIST)}/: run npm run build`); process.exit(2); }

  /* ── which pages, from where ─────────────────────────────────────────── */

  const unpublished = p => p.split('/').some(s => s.startsWith('_') || s.startsWith('.')) ||
    p.startsWith('node_modules/');
  const refFiles = git('ls-tree', '-r', '--name-only', REF).split('\n').filter(Boolean)
    .filter(p => !unpublished(p));
  const refPages = refFiles.filter(p => p.endsWith('.html'));

  const distFiles = [];
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p); else distFiles.push(path.relative(DIST, p).split(path.sep).join('/'));
    }
  })(DIST);
  const distSet = new Set(distFiles);

  /* A page is converted when src/pages has an .astro file for it, or when public/ no longer
     has it (pages from a dynamic route or a content collection, e.g. Field Notes articles). */
  const converted = p => fs.existsSync(path.join(REPO, 'src/pages', p.replace(/\.html$/, '.astro'))) ||
    !fs.existsSync(path.join(REPO, 'public', p));

  const results = [];
  for (const page of refPages) {
    if (ONE && page !== ONE) continue;
    if (!distSet.has(page)) { results.push({ page, verdict: 'missing' }); continue; }
    const oldSrc = git('show', `${REF}:${page}`);
    const newSrc = fs.readFileSync(path.join(DIST, page), 'utf8');
    if (!converted(page)) {
      const same = oldSrc === newSrc;
      results.push({ page, verdict: 'not converted yet',
        note: same ? 'copied from public/, same bytes as the ref' : `copied from public/, differs from ${REF}`,
        hunks: same || !ONE ? [] : diff(normalise(oldSrc), normalise(newSrc)) });
      continue;
    }
    const hunks = diff(normalise(oldSrc), normalise(newSrc));
    results.push({ page, verdict: hunks.length ? 'differs' : 'identical', hunks });
  }
  const refPageSet = new Set(refPages);
  for (const f of distFiles)
    if (f.endsWith('.html') && !refPageSet.has(f) && (!ONE || f === ONE)) results.push({ page: f, verdict: 'new' });

  /* Files that are not pages: the same paths must be served. */
  const nonPages = refFiles.filter(p => !p.endsWith('.html') && !p.endsWith('.md') && !p.startsWith('.github/'));
  const missingFiles = ONE ? [] : nonPages.filter(p => !distSet.has(p));

  /* ── report ──────────────────────────────────────────────────────────── */

  const colour = { identical: 32, differs: 31, missing: 31, 'not converted yet': 33, new: 36 };
  console.log(`compare dist/ with ${REF}\n`);
  for (const r of results) {
    console.log(`\x1b[${colour[r.verdict]}m${r.verdict.padEnd(18)}\x1b[0m ${r.page}${r.note ? `  (${r.note})` : ''}`);
    for (const h of (r.hunks || []).slice(0, MAX_HUNKS)) {
      console.log('   ───');
      for (const [op, line] of h) console.log(`   ${op === '-' ? '\x1b[31m-' : op === '+' ? '\x1b[32m+' : ' '} ${clip(line)}\x1b[0m`);
    }
    if ((r.hunks || []).length > MAX_HUNKS) console.log(`   … ${r.hunks.length - MAX_HUNKS} more (run with --page ${r.page})`);
  }
  if (missingFiles.length) {
    console.log(`\n\x1b[31mfiles the old site serves that dist/ does not (${missingFiles.length}):\x1b[0m`);
    for (const f of missingFiles) console.log(`   ${f}`);
  }

  const count = v => results.filter(r => r.verdict === v).length;
  console.log(`\n${count('identical')} identical, ${count('differs')} differ, ` +
    `${count('not converted yet')} not converted yet, ${count('missing')} missing, ${count('new')} new` +
    (ONE ? '' : `; ${nonPages.length - missingFiles.length}/${nonPages.length} other files present`));
  process.exit(count('differs') || count('missing') || missingFiles.length ? 1 : 0);
}

if (isMain) main();
