# AS4: Field Notes in Astro, five languages

Worker notes for the Astro migration set (branch `claude/as4-field-notes`, from `origin/astro`;
the dispatcher merges it into `astro`). How to add an article: [`_docs/ASTRO.md`](../ASTRO.md),
"Adding a Field Note".

## Changelog

#### Added
- A content collection for Field Notes (`src/content.config.mjs`, collection `fieldNotes`):
  `src/content/field-notes/<lang>/portugal-events.md` in EN, PT, DE, FR, ES. Frontmatter holds
  title, h1, description, lede, hub excerpt, date, read time, category, OG image and alt, the
  green button; the body is the article's HTML. A new article is one file per language.
- `src/layouts/FieldNote.astro`: everything around an article (header, date and read-time
  labels, back links, button, `og:type article` + `article:*` tags, Article JSON-LD).
- Dynamic routes `src/pages/field-notes/[slug].astro` and `src/pages/[lang]/field-notes/[slug].astro`.
- The hub (`src/pages/<lang>/field-notes/index.astro`) lists the collection through
  `src/components/field-notes/HubList.astro`, newest first; filter unchanged.
- The article template (`src/pages/<lang>/field-notes/article-template.astro`), kept at its URL.
- Shared components: `ArticleStyle.astro`, `HubStyle.astro`, `HubScript.astro` (each was the
  same in all languages).
- `src/lib/field-notes.mjs`: entries per language, date and month labels.

#### Changed (shared files, additive)
- `Layout.astro`: optional props `canonical` and `hreflang` (default: unchanged output) and a
  `end` slot after the footer. Only the article template uses the props; the hub uses the slot.
  AS3 added a slot with the same name and purpose; the merge keeps one.
- `src/i18n/*.json`: a new top-level `"as4"` section (eyebrow, back link, read time, month names,
  date patterns, tag names, title suffixes), inserted as the first key so it never touches the
  lines other workers append after.
- `_tools/compare-build.mjs`: a page with no `public/` copy counts as converted (dynamic routes
  have no `.astro` file at the page's path). One line; no comparison rule changed.
- `_docs/ASTRO.md`: new section "Adding a Field Note".

#### Removed
- `public/field-notes/{index,article-template,portugal-events}.html` and the same in `pt/`, `de/`,
  `fr/`, `es/` (15 files). The redirect stubs (`public/articles/`, `public/pt/field-notes.html`)
  are untouched.

## Compare

`node _tools/compare-build.mjs` against `origin/main`, after merging `origin/astro` (AS2, AS3): **62 identical** (47 before AS4 + the 15 Field Notes pages), 0 differ, 2 not converted yet, 0 missing, 0 new; 62/62 other files present.
and the 5 home pages), 0 differ, 44 not converted yet, 0 missing, 0 new; 62/62 other files present.

Checks: `npm run check` 7/7 green (with `CHROMIUM_PATH=/opt/pw-browsers/chromium`); `node
selftest.mjs` 44/44 (it needs the same `CHROMIUM_PATH`, or the contrast self-test can't launch).

Browser (dist/ served with python): 15 pages × 375 and 1440 px, mobile menu opened on each at
375, each once with JavaScript off (no hidden `.reveal` content). Zero off-origin requests, no
console errors. Filter on all five hubs: "Case studies" shows the empty state, "Articles" and
"All" show the one article, `aria-pressed` follows. A throwaway Markdown case-study entry
appeared in the hub with the right tag and month and rendered its page; then removed.

## Pending: test lines (section 2)

- On `astro`: `npm ci && npm run build`, open `/field-notes/`, `/pt/field-notes/` … and the
  Portugal Events article in each language: same as the live site; the filter works.

## Pending: new questions (section 3) — oddities kept as they are

- **Article template canonical (DE, FR, ES):** canonical and `og:url` point at the English
  `field-notes/SLUG.html`, PT's at `pt/field-notes/SLUG.html`. Placeholders on a noindex page;
  kept. Should the template page stay public at all now that articles are collection entries?
  Options: keep (assumed), or drop it (its recipe comment now lives in the `.astro` file).
- **Template has no hreflang links** but a full language switcher; kept.
- **DE/FR/ES hub comment** (the example entry) links `../../field-notes/systems-thinking-…`,
  EN/PT link `systems-thinking-….html`; it is an HTML comment, kept verbatim.
- **FR hub excerpt differs from the FR article lede** ("Les candidatures à Portugal Events… J’ai
  lu" vs "Les candidatures Portugal Events… Je suis allé lire"); kept via `excerpt`. Unify?
- **Template tag comments**: FR's "or: Case study" is in English, others translated; DE/FR/ES
  recipe comment in English. Kept.
- **DE date format** "23. AUG. 2026" came from one article; the month abbreviations for the other
  eleven months (all languages) are my choice (`as4.monthsShort`), not yet seen on a page.

## Found, not changed

- **Nice to have:** Markdown headings get an `id` and no `display-md` class; ASTRO.md tells
  authors to write headings as HTML. A remark plugin could add the class; not added (no new
  dependency without a yes).

## Needs your decision

The template questions above; everything else followed the brief.

## Session prompt

None: `_docs/SESSION_PROMPTS.md` has no Astro section.
