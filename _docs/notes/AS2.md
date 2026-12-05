# AS2: About, Services and Resources in Astro, five languages

Worker notes for the Astro migration set (branch `claude/as2-content-pages`, cut from
`origin/astro` at c164be8; the dispatcher merges it into `astro`). The recipe followed is
[`_docs/ASTRO.md`](../ASTRO.md), "Recipe: converting a page".

## Changelog

#### Changed
- `about.html`, `services.html` and `resources.html` in EN, PT, DE, FR and ES (15 pages) are
  Astro pages now (`src/pages/<page>.astro`, `src/pages/<lang>/<page>.astro`) on the shared
  layout. Their `public/` copies are deleted. Each page's `<style>` and `<script>` are copied
  unchanged with `is:inline`; `<main>` is copied as it was.
- The About contact form (EN and PT) and the no-form block (DE, FR, ES) are unchanged:
  same `action`, fields, hidden fields, honeypot `lp_ref_code` and consent text. `INTAKE.md` is
  untouched.

#### Added
- `src/components/AcademyCard.astro`: the Academy card on Resources, in all five languages,
  as one small component (markup once, text per language in a `TEXT` object at its top).
  **PR #106 (held) changes this card on `main`: port it here, in this one file**, then run
  the compare against `origin/main` for the five `resources.html` pages.
- `Layout.astro`: one new optional slot, `end`, right after `</footer>`. The About pages put
  their form script there (it sits after the footer on the static pages). An unused slot
  writes nothing, so the home page's output is unchanged (it still compares identical).
  No props added, no i18n keys added, `src/lib/site.mjs` untouched.

## Compare (AS2 proof)

`node _tools/compare-build.mjs` against `origin/main` (f55f45b):
**20 identical** (the 5 home pages from AS1 and the 15 AS2 pages), 0 differ, 44 not converted
yet (all the same bytes as `main`), 0 missing, 0 new; 62/62 other files present.

Forms, checked separately on the raw bytes: the `<form>…</form>` block of `about.html` and
`pt/about.html` is byte-identical to `main` except that Astro writes void tags as `<input …>`
where the static page wrote `<input … />`. A browser builds the same form from both; the
compare treats them as the same, as it did for the home page's newsletter form in AS1. The
form script after the footer is byte-identical.

## Checks

- `npm ci && npm run build`: 20 pages built.
- `CHROMIUM_PATH=/opt/pw-browsers/chromium npm run check` (in `_tools/`): all 7 passed.
- `CHROMIUM_PATH=/opt/pw-browsers/chromium node selftest.mjs`: 44/44. (Without
  `CHROMIUM_PATH` one self-test, the contrast one, can't find Playwright's headless shell in
  this container; that is the environment, not the code.)
- Browser, `dist/` served with Python, Playwright's Chromium: all 15 pages at 375 and
  1440 px, menu opened at 375 (opens, `aria-expanded="true"`, closes on Escape), no console
  errors, no 4xx, no horizontal scroll; with JavaScript off no element in `<main>` stays
  invisible. **Zero requests to another origin.**
- Contact form, EN and PT, without submitting: `?service=SC#contact-form` pre-fills the
  service select and the hidden `quiz_result` with "Show Control & Automation", lands on the
  form and focuses the select; an unknown code (`?service=XX`) leaves both empty; the nav
  "Get started" on About scrolls to the form and focuses it. Action is the n8n
  `/webhook/inbound-lead` endpoint. No POST was sent.

## Pending: test lines (section 2)

- On the `astro` branch: `npm run build`, serve `dist/`, open `/about.html`, `/services.html`,
  `/resources.html` and their `/pt/`, `/de/`, `/fr/`, `/es/` versions: they look as they do
  on the live site; `/about.html?service=SD#contact-form` lands on the form with
  "Show Design" chosen.

## Pending: new questions (section 3)

Oddities kept exactly as they are on `main` (the bar is *identical*), each preserved with a
layout prop; not unified now:

- **About: meta description and share text disagree, in all five languages.** The meta
  description says Ricardo is a "creative director and technical director"; `og:description`
  and `twitter:description` say "creative director and lighting designer" (PT "designer de
  iluminação", DE "Lichtdesigner", FR "concepteur lumière", ES "diseñador de iluminación").
  Kept with `ogDescription`. Which is right?
- **ES Services: a different share-image alt text.** `es/services.html` writes the quote in
  the `og:image:alt` with « » (`«The creative is ready. Is the system?»`); every other ES
  page uses “ ” (the value in `src/i18n/es.json`). Kept with `ogImageAlt`. The glossary's
  Spanish typography would decide which is right.

## Found, not changed

- **Nice to have:** the converter's one-off script (not committed) set props only where a
  page differed from the layout's defaults; About passes `ctaHref="#contact-form"` (the
  layout's documented case) in all five languages, including DE/FR/ES, where `#contact-form`
  is the no-form block. That is how `main` has it; noted so nobody "fixes" it by accident.

## Needs your decision

The two questions above. Everything else followed the brief.

## Session prompt

None: `_docs/SESSION_PROMPTS.md` has no Astro section.
