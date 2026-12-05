# Astro

The site is moving from hand-written HTML to an Astro build. **The live site does not change
until the cutover** (below): `main` is still served as it is, and this work lives on the
long-lived branch `astro` (owner decision on lp-website #12, 25 Nov; lp-ops #148 D-1205-2 and
D-1205-W13: build now, go live after the January launch).

What comes out of the build is the same site: every page at the same URL with the same
`hreflang` and canonicals in all five languages, zero off-origin requests, the same forms
(`INTAKE.md` unchanged), and every check in `_tools/` passing on the built output. The output is
plain static files in `dist/`: no adapter, no server code, no client-side framework, no
integrations, so it can move to Cloudflare Workers Static Assets (#5) as it is.

Steps: **AS1** the foundation and the home page (this document's first version) → **AS2–AS4**
the other pages, following the recipe below → **AS5** CLAUDE.md, README and the cutover.

## How the project is laid out

```
astro.config.mjs          output 'static', build.format 'preserve' (keeps every URL), no integrations
package.json              Astro, the only dependency; scripts: build, dev, preview, compare, check
src/
  layouts/Layout.astro    the one layout: <head>, nav, mobile menu, language switcher, footer
  i18n/en.json … es.json  the strings the layout repeats on every page, one file per language
  lib/site.mjs            VERSION (the ?v= on the shared files), the language list, path helpers
  pages/                  converted pages: pages/index.astro → dist/index.html,
                          pages/pt/index.astro → dist/pt/index.html, pages/about.astro → dist/about.html
public/                   copied into dist/ as it is: base.css, site.css, site.js, fonts.css,
                          fonts/, images/, CNAME, robots.txt, site.webmanifest, sitemap.xml,
                          the redirect stubs (articles/, pt/field-notes.html), and every page
                          not converted yet, at its own path
dist/                     the build (not committed); this is the site
_tools/                   the checks (they read dist/), compare-build.mjs
_docs/                    as before
```

**A page lives in exactly one place:** `src/pages/<path>.astro` once converted, `public/<path>.html`
until then. If both exist, Astro skips the `.astro` page with a warning and ships the old file,
so converting a page always ends by deleting its `public/` copy.

The Markdown files at the root (`CLAUDE.md`, `CHANGELOG.md`, `DESIGN.md`, `INTAKE.md`,
`README.md`) are not in `dist/`. GitHub Pages publishes them today; after the cutover they are no
longer public (see "Cutover").

## Commands

All from the repository root, Node 22.23 or later:

```bash
npm ci                                   # once per session (Astro)
npm run build                            # src/ + public/ → dist/
npm run dev                              # http://localhost:4321, rebuilds as you edit
node _tools/compare-build.mjs            # build, then compare every page with origin/main
node _tools/compare-build.mjs --page pt/index.html   # one page, every difference
(cd _tools && npm ci)                    # once per session (the checks' Playwright and PostCSS)
CHROMIUM_PATH=/opt/pw-browsers/chromium npm run check   # the 7 checks, on dist/
(cd _tools && node selftest.mjs)         # proves each check still fires
(cd dist && python3 -m http.server 8000) # the built site at http://localhost:8000
```

Telemetry: the `npm` scripts set `ASTRO_TELEMETRY_DISABLED=1`, so a build sends nothing to Astro.
Calling `npx astro …` directly does not; use the scripts.

### The checks read `dist/`

`_tools/checks/lib.mjs` now points the checks at `dist/` by default, and `check.mjs` stops with a
message if there is no build. `--root <dir>` (or `SITE_ROOT=<dir>`) checks another folder. Nothing
in a check was loosened: they read the same kind of files, the built ones. The self-test is
unchanged (it uses its own fixtures). `extract-base-css.mjs --check` also reads `dist/`; its
rewrite mode refuses to run there (edit `public/base.css` by hand). `og.mjs`, `grain.mjs` and
`patch.mjs` write into `public/images/`.

CI (`.github/workflows/checks.yml`) runs `npm ci`, `npm run build`, the compare (against the point
where the branch last met `main`), the self-test and the 7 checks on `dist/`.

### What compare-build calls "identical"

It reads the old page from git (`--ref`, default `origin/main`) and the new one from `dist/`, and
turns both into a list of tokens before comparing. These differences are ignored, because a
browser builds the same page from both: attribute order and quoting, `<br />` vs `<br>`,
`<path/>` vs `<path></path>` inside SVG, character references (`&amp;` vs `&`), the amount of
whitespace, and whitespace inside `<head>`. Whitespace that is there on one side and missing on
the other still counts in `<body>`. Script and style text is compared with whitespace collapsed.
Everything else is a difference, and it prints as `-` (old) / `+` (new) lines.

Verdicts: **identical**, **differs** (a converted page; exits 1), **not converted yet** (still
copied from `public/`; says whether the copy matches the ref), **missing** (exits 1), **new**.
It also lists any non-page file the old site serves that `dist/` lacks.

## The layout

`src/layouts/Layout.astro` writes the whole `<head>` in the order README "Shared files"
requires: meta, title, icons, canonical, `hreflang` for each language plus `x-default`, robots,
description, Open Graph and Twitter tags, `fonts.css`, `base.css`, **the page's `<style>`**,
`site.css`, the reveal `<noscript>` rule, the reveal failsafe, `site.js`, then anything the page
adds (JSON-LD). Then the skip link, nav, mobile menu, the page's `<main>`, and the footer.

| Prop | Default | What it is |
|---|---|---|
| `lang` | (required) | `en`, `pt`, `de`, `fr` or `es` |
| `page` | (required) | the path inside a language folder: `index.html`, `about.html`, `field-notes/index.html` |
| `title`, `description` | (required) | `<title>` and the meta description |
| `ogTitle`, `ogDescription` | `title`, `description` | Open Graph and Twitter text, when it differs |
| `ogImage`, `ogImageAlt` | `images/og-image.jpg`, the language's default alt | |
| `ogType` | `'website'` | `null` leaves it out (articles write their own after `twitter:image`, in the `meta` slot) |
| `robots` | `'index, follow'` | `null` leaves it out |
| `langs` | all five | the languages the page exists in; legal: `['en', 'pt']` |
| `active` | none | the nav entry to mark: `services`, `about`, `fieldNotes`, `quiz` |
| `ctaHref` | `about.html#contact-form` in the page's language | About points at its own `#contact-form` |
| `navStyle` | `'full'` | `'reduced'`: logo, "back to home" (`as3.backHome`) and the switcher only, no menu (thank-you, check-your-inbox) |
| `rootRelative` | `false` | `true` writes every layout link from `/` so the page works at any depth (404) |
| `quizLabel` | the language's `quiz` string | `pt/legal.html` keeps "Qual é o meu serviço?" |
| `endNewline` | `false` | `true` ends the file with a newline after `</html>`, as the Previz tool pages did |

Slots: `meta` (after `twitter:image`), `style` (the page's `<style>`), `head` (after `site.js`),
the default slot (`<main>`), and `end` (after `</footer>`: the quiz's and the Previz tool's scripts). Every link the layout writes is relative, computed from `page`
and `lang`, exactly as the static pages wrote them. The strings come from `src/i18n/<lang>.json`;
`legalPage` is where that language's footer legal links point (`legal.html` for EN, DE, FR and
ES, `pt/legal.html` for PT).

The layout covers what the home page needs. Pages that differ (the reduced nav on
`thank-you.html` and `check-your-inbox.html`, the root-relative asset paths on `404.html`, the
article `og:type` order) need a prop added when they are converted; add it in the layout, never by
copying the nav into a page.

## Recipe: converting a page (AS2–AS4)

For one page in all its languages (EN, PT, DE, FR, ES; legal EN and PT):

1. **Create `src/pages/<path>.astro`** for each language (`src/pages/pt/<path>.astro` …), from the
   static file in `public/`:
   ```astro
   ---
   import Layout from '../layouts/Layout.astro';   // one more ../ per folder level
   ---
   <Layout lang="en" page="about.html" title="…" description="…" active="about">
   <Fragment slot="style"><style is:inline>
   …the page's <style> contents, unchanged…
   </style></Fragment>
   <Fragment slot="head"><script is:inline type="application/ld+json">…</script></Fragment>

   <main id="main-content">
   …unchanged…
   </main>
   </Layout>
   ```
   Copy `<main>` and any inline `<script>` as they are. **Every `<style>` and `<script>` gets
   `is:inline`**, so Astro copies it untouched instead of bundling, scoping or moving it.
   Set only the props whose value differs from the default (copy the text from the old `<head>`).
2. **Watch for `{` and `}` in text** outside `<script>`/`<style>`: Astro reads them as code. Write
   them as `{'{'}`, or as `&#123;` / `&#125;`. Inline event handlers (`onclick="…"`) are fine.
3. **Delete the page's `public/` copy** (`git rm public/<path>.html`, per language).
4. **Build and compare:** `node _tools/compare-build.mjs`. Every page converted so far must say
   *identical*. For a difference, run `--page <path>`; fix the `.astro` file or the layout until
   it goes away. If a difference cannot go away and has no effect in a browser, list it with
   its reason in the step's notes.
5. **The checks on `dist/`**, the self-test, and the browser check from CLAUDE.md on the built
   page (`dist/` served with python): 375 and 1440 px in each language, the menu open, once with
   JavaScript off, and no request to another origin.

Forms are copied as they are in `<main>`: same `action`, field names, honeypot and consent text.
`INTAKE.md` does not change.

### The shared-file version

`VERSION` in `src/lib/site.mjs` is the `?v=` the layout writes. Pages still in `public/` carry
their own copy. A release that changes `base.css`, `site.css`, `site.js` or `fonts.css` sets both;
`html-structure` fails while they differ.

### Keeping `astro` up to date with `main`

Merge `origin/main` into `astro` (never the other way, before the cutover). A change on `main` to
a page that is still in `public/` arrives as a rename and merges cleanly. A change on `main` to a
page already converted arrives as a conflict ("modified on main, deleted on astro"): take the
change into the `.astro` file (or into `src/i18n/` for nav and footer text), delete the `.html`
again, and run the compare against `origin/main` until it says *identical*.

## Adding a Field Note

Field Notes articles are a content collection (`src/content.config.mjs`, collection
`fieldNotes`): **one Markdown file per article per language**, nothing else. The page, the hub
card, the `og:type article` tags and the Article JSON-LD all come from it.

```
src/content/field-notes/en/<slug>.md   → field-notes/<slug>.html
src/content/field-notes/pt/<slug>.md   → pt/field-notes/<slug>.html   (and de/, fr/, es/)
```

1. **Write the five files at once**, same `<slug>` in each language. One missing language breaks
   the `parity` check and leaves the language switcher pointing at a page that does not exist.
   Copy `src/content/field-notes/<lang>/portugal-events.md` as the starting point.
2. **Frontmatter** (the schema in `src/content.config.mjs` rejects a typo at build time):

   | Field | Required | What it is |
   |---|---|---|
   | `title` | yes | the headline: `<title>` (with the language's " — Field Notes · Lumen and Pixel"), `og:title`, the hub card, JSON-LD |
   | `heading` | no | the `<h1>` as HTML when it differs from `title`, usually a `<br>` |
   | `description` | yes | meta description, `og:description`, JSON-LD (150–160 characters) |
   | `lede` | yes | the paragraph under the `<h1>` |
   | `excerpt` | no | the hub card's text; default `lede` |
   | `published` | yes | `YYYY-MM-DD`; sets the header date, the hub month, `article:published_time` and the hub order (newest first) |
   | `readMinutes` | yes | a whole number |
   | `category` | no | `article` (default) or `case-study`; the hub filter and tag |
   | `ogImage`, `ogImageAlt` | no | a path from the site root (`images/og/<slug>-<lang>.jpg`); default the site image and its alt |
   | `ctaLabel`, `ctaHref` | no | the one green button after the body; an `https:` link opens in a new tab |
   | `author` | no | `article:author`; default Ricardo Bedulho |

3. **The body** is the article text only. Write it as HTML blocks, as `portugal-events.md` does,
   to use the article classes (`<h2 class="display-md">`, `<div class="article-pull">`,
   `<hr class="article-rule" />`, `<aside class="article-disclaimer">`, `<div class="article-table">`;
   the full list is in the comment in `src/pages/field-notes/article-template.astro`). Plain
   Markdown also works (`## Heading`, `**bold**`), but its headings get no `display-md` class.
   Leave a blank line between HTML blocks, and never indent a line by four spaces outside an HTML
   block: Markdown turns it into a code block.
4. The date labels, read time, tags, eyebrow and back links come from the `as4` section of
   `src/i18n/<lang>.json`; nothing to set per article.
5. **Outside the collection**, as before: one `sitemap.xml` entry per language (in `public/`), the
   OG images in `public/images/og/` (`_tools/og.mjs`), and a CHANGELOG entry.
6. `npm run build`, the checks, and the browser check on the new pages and the hub.

How it is built: `src/pages/field-notes/[slug].astro` (EN) and
`src/pages/[lang]/field-notes/[slug].astro` (PT, DE, FR, ES) make one page per entry through
`src/layouts/FieldNote.astro`; the hub (`src/pages/<lang>/field-notes/index.astro`) lists the
entries with `src/components/field-notes/HubList.astro`. The article and hub `<style>` and the
hub filter script are shared components in `src/components/field-notes/`. The article
`og:type` needs no layout prop: `FieldNote.astro` passes `ogType={null}` and writes the
`og:type`/`article:*` tags in the `meta` slot and the JSON-LD in the `head` slot.

Layout props added for Field Notes (defaults leave every other page unchanged): `canonical` (the
canonical and `og:url` when they are not the page's own URL), `hreflang={false}` (no hreflang
links), both used only by the article template, and the `end` slot (after the footer: the hub's
filter script). `compare-build.mjs` treats a page with no `public/` copy as converted, so pages
made by a dynamic route are compared too.

## Cutover (AS5, after the January launch)

On the `astro` branch, when every page says *identical*:

1. All 7 checks, the self-test and the compare against `origin/main` green; the browser check on
   every page.
2. **AS5 updates `CLAUDE.md` and `README.md`** (the "no build" rule, where things live, the
   commands) and opens the PR `astro` → `main`. The owner reviews it.
3. **The owner switches GitHub Pages to Actions:** repository Settings → Pages → Build and
   deployment → Source: **GitHub Actions** (it is "Deploy from a branch" today). This is the
   owner's setting; no session changes it.
4. In the same PR, `.github/workflows/deploy.yml` gains a push trigger for `main` (the lines are
   in its header comment). Until then it runs only by hand and does nothing on Pages.
5. Merge. The workflow builds `dist/` and publishes it. Check the live site: the home page in five
   languages, a form page, a Field Notes article, `/404`, and that the custom domain still
   answers (the domain stays set in Settings → Pages; `CNAME` stays in `public/`, harmless).
6. If anything is wrong: Settings → Pages → Source back to "Deploy from a branch" puts the old
   behaviour back only if `main` still has the static files, which it no longer does after the
   merge. The real rollback is reverting the merge commit (the static files come back) and
   switching the source back. Decide before merging whether that is the plan.

What changes for visitors at the cutover: nothing on the pages. Two side effects: GitHub Pages
stops running Jekyll (nothing on the site relies on it; the `_`-folders were never published
and still are not), and the root Markdown files (`CLAUDE.md`, `CHANGELOG.md`, …) are no longer
published.

## Later: Cloudflare Workers Static Assets (#5)

`dist/` is already what Workers Static Assets serves. When the owner decides on #5:

1. A `wrangler.jsonc` at the root, with no Worker script, only assets:
   ```jsonc
   {
     "name": "lumenandpixel",
     "compatibility_date": "<the day it is set up>",
     "assets": {
       "directory": "./dist",
       "not_found_handling": "404-page",
       "html_handling": "none"
     }
   }
   ```
   `html_handling: "none"` serves `/about.html` at exactly that URL. The default
   (`auto-trailing-slash`) redirects `/about.html` to `/about`, which changes every URL; GitHub
   Pages today serves both. Which one to keep is an owner decision at that step. Check the option
   names against Cloudflare's documentation then; they may have changed since this was written.
2. Deploy from CI with `wrangler deploy` (a Cloudflare API token as a repository secret, set by
   the owner) after `npm run build`, in place of the Pages job.
3. DNS moves to Cloudflare: the owner's job, never a session's (CLAUDE.md: never touch DNS).
4. `legal.html` and `pt/legal.html` name the host; they change in the same PR (see #77).
