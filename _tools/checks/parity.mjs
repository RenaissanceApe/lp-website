/* Check 3 — language parity (EN, PT, DE, FR, ES).
 *
 * Every English page has a counterpart in each of its languages, and each
 * declares hreflang for all of them, pointing at the right files. The README
 * stated this rule for EN/PT; nothing enforced it, and the quiz pages drifted
 * anyway. Since the Languages set (v1.65) it covers five: English at the root,
 * the others in pt/, de/, fr/ and es/. legal.html is EN and PT only (D20).
 *
 * The German, French and Spanish pages carry no form (D19): where the English
 * page has a <form>, they have a .no-form block instead, and a <form> there
 * is a finding.
 */
import postcss from 'postcss';
import { htmlFiles, read, stripComments, regionsOf } from './lib.mjs';

export const name = 'parity';
export const title = 'EN/PT/DE/FR/ES counterparts exist, cross-link and match structurally';

/* String literals are masked before comparing, so translated copy is invisible
   and only structure is compared. quiz.html and pt/quiz.html looked 109 lines
   apart and were in fact the same program formatted two different ways — a
   byte diff could not tell anyone that, which is why they drifted unnoticed. */
const STRING = /"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g;
const normSel = x => x.replace(/\s+/g, ' ').replace(/\s*([,>+~])\s*/g, '$1').trim();

function cssShape(src) {
  const shape = new Map();
  for (const [s, e] of regionsOf(src, ['style'])) {
    let sheet;
    try { sheet = postcss.parse(src.slice(s, e)); } catch { continue; }
    sheet.walkRules(rule => {
      const mq = rule.parent?.type === 'atrule' ? `@media ${normSel(rule.parent.params)} ` : '';
      const decls = rule.nodes.filter(n => n.type === 'decl')
        .map(d => `${d.prop.trim()}:${d.value
          .replace(/\s+/g, ' ')
          /* A page in pt/, de/, fr/ or es/ sits one level deeper, so url(../images/x) there and
             url(images/x) at the root are the same asset, not drift. */
          .replace(/url\((['"]?)(?:\.\.\/)+/g, 'url($1')
          .trim()}${d.important ? '!important' : ''}`)
        .sort().join(';');
      shape.set(mq + normSel(rule.selector), decls);
    });
  }
  return shape;
}

function jsShape(src) {
  const body = src.split('</head>')[1] || '';
  const js = (body.match(/<script>([\s\S]*?)<\/script>/g) || []).join('\n');
  return js
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(STRING, '@STR@')
    .replace(/\/\/[^\n]*/g, '')
    .replace(/\s+/g, ' ')
    .split(/(?<=[;{}])/)
    .map(t => t.trim())
    .filter(Boolean);
}

/* Pages that legitimately exist in one language only. */
const EN_ONLY = new Set([
  'articles/index.html', // orphan, no inbound links; pending deletion
]);
const PT_ONLY = new Set(['pt/field-notes.html']); // meta-refresh redirect stub

export const LANGS = ['en', 'pt', 'de', 'fr', 'es'];
/* Pages translated into English and Portuguese only. */
const EN_PT = new Set(['legal.html']);
/* Languages whose pages carry no form (D19). */
const NO_FORM = new Set(['de', 'fr', 'es']);

const langOf = f => (LANGS.slice(1).find(l => f.startsWith(l + '/')) || 'en');
const baseOf = f => (langOf(f) === 'en' ? f : f.slice(3));
const inLang = (base, l) => (l === 'en' ? base : `${l}/${base}`);
const langsFor = base => (EN_PT.has(base) ? ['en', 'pt'] : LANGS);
const norm = p => (p === '' || p.endsWith('/') ? p + 'index.html' : p);
const count = (src, re) => (src.match(re) || []).length;

export function run() {
  const files = htmlFiles();
  const set = new Set(files);
  const out = [];

  for (const file of files) {
    if (EN_ONLY.has(file) || PT_ONLY.has(file)) continue;
    const lang = langOf(file), base = baseOf(file), langs = langsFor(base);

    if (!langs.includes(lang)) {
      out.push({ file, line: 1, message: `${base} exists in ${langs.join(' and ').toUpperCase()} only; this ${lang.toUpperCase()} copy should not exist` });
      continue;
    }
    let missing = false;
    for (const l of langs) {
      const other = inLang(base, l);
      if (l !== lang && !set.has(other)) {
        out.push({ file, line: 1, message: `no counterpart: ${other} is missing` });
        missing = true;
      }
    }
    if (missing) continue;

    const src = stripComments(read(file));

    if (NO_FORM.has(lang)) {
      const en = stripComments(read(base));
      const forms = count(en, /<form\b/g), blocks = count(src, /class="no-form"/g);
      if (count(src, /<form\b/g))
        out.push({ file, line: 1, message: `${lang.toUpperCase()} pages carry no form (D19): use the .no-form block instead` });
      else if (blocks !== forms)
        out.push({ file, line: 1, message: `${base} has ${forms} form${forms === 1 ? '' : 's'}; this page needs as many .no-form blocks in their place, and has ${blocks}` });
    }

    if (!/rel="alternate"/.test(src)) continue; // templates may omit; structure check covers the rest
    const declared = new Map();
    for (const m of src.matchAll(/<link rel="alternate" hreflang="([^"]+)"\s+href="([^"]+)"/g))
      declared.set(m[1], new URL(m[2]).pathname.replace(/^\//, ''));
    for (const l of langs) {
      if (!declared.has(l)) {
        out.push({ file, line: 1, message: `declares rel="alternate" but not hreflang="${l}"` });
        continue;
      }
      const want = inLang(base, l);
      if (norm(declared.get(l)) !== want)
        out.push({ file, line: 1, message: l === lang
          ? `its own hreflang points at ${declared.get(l)}, not ${file}`
          : `hreflang="${l}" points at ${declared.get(l)}, not ${want}` });
    }
    for (const l of declared.keys())
      if (l !== 'x-default' && !langs.includes(l))
        out.push({ file, line: 1, message: `hreflang="${l}" declared, but ${base} has no ${l.toUpperCase()} page` });

    /* Structural comparison against English, so each pair is reported once. */
    if (lang === 'en') continue;
    const other = base;
    const mineSrc = stripComments(read(other));
    const theirSrc = src;
    compare(out, other, file, mineSrc, theirSrc);
  }
  return out;
}

function compare(out, file, other, mineSrc, theirSrc) {
  const a = cssShape(mineSrc), b = cssShape(theirSrc);
  for (const sel of a.keys())
    if (!b.has(sel)) out.push({ file: other, line: 1, message: `CSS rule "${sel}" exists in ${file} but not here` });
  for (const sel of b.keys())
    if (!a.has(sel)) out.push({ file, line: 1, message: `CSS rule "${sel}" exists in ${other} but not here` });
  for (const [sel, decls] of a)
    if (b.has(sel) && b.get(sel) !== decls)
      out.push({ file, line: 1, message: `CSS rule "${sel}" differs between ${file} and ${other}` });

  const ja = jsShape(mineSrc), jb = jsShape(theirSrc);
  if (ja.length !== jb.length) {
    out.push({ file, line: 1,
      message: `JavaScript structure differs: ${ja.length} statements in ${file}, ${jb.length} in ${other}` });
  } else {
    const first = ja.findIndex((t, i) => t !== jb[i]);
    if (first !== -1)
      out.push({ file, line: 1,
        message: `JavaScript differs from ${other} at statement ${first + 1}: "${ja[first].slice(0, 60)}" vs "${jb[first].slice(0, 60)}"` });
  }
}
