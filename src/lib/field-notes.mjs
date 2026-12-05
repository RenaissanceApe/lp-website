/* Field Notes helpers: the entries of one language, newest first, and their date labels. */
import { getCollection } from 'astro:content';
import { STRINGS } from './site.mjs';

/* [{ slug, data, entry }] for one language, newest first. */
export async function notesIn(lang) {
  const all = await getCollection('fieldNotes', (e) => e.id.startsWith(`${lang}/`));
  return all
    .map((entry) => ({ slug: entry.id.slice(lang.length + 1), data: entry.data, entry }))
    .sort((a, b) => b.data.published.localeCompare(a.data.published) || a.slug.localeCompare(b.slug));
}

const parts = (iso) => iso.split('-').map(Number);
const fill = (pattern, values) => pattern.replace(/\{(\w+)\}/g, (_, k) => values[k]);

/* '2026-08-23' → '23 AUG 2026' (the article header). */
export const dateLabel = (lang, iso) => {
  const [y, m, d] = parts(iso); const t = STRINGS[lang].as4;
  return fill(t.date, { d, m: t.monthsShort[m - 1], y });
};
/* '2026-08-23' → 'August 2026' (the hub list). */
export const monthLabel = (lang, iso) => {
  const [y, m] = parts(iso); const t = STRINGS[lang].as4;
  return fill(t.month, { m: t.months[m - 1], y });
};
export { fill };
