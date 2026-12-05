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
the other pages, following the recipe below → **AS5** the sync with `main`, CI, the post-cutover
`CLAUDE.md` and `README.md`, the cutover runbook and the questions to settle at the cutover. All
built: every page is converted. What is left is the cutover itself ("Cutover runbook").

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
longer public (see "Cutover runbook" and "Decide at cutover", question 1).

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

CI (`.github/workflows/checks.yml`) runs on every push and pull request: `npm ci`,
`npm run build`, the compare against the **merge base with `main`** (on a pull request, of the
PR's head; any difference fails the step), the same compare against `main`'s tip as a **warning
only** (it says when `main` has moved on and a sync is due), the self-test, the 7 checks on
`dist/`, and the Previz port test. The port test needs the private tool repository
`RenaissanceApe/MarurityQuadrant`: with a repository secret `PREVIZ_TOOL_TOKEN` (a fine-grained
token, read-only Contents on that one repository, set by the owner) it runs; without it the step
prints a notice and skips. Locally: `node _tools/previz-port-test.mjs <path to the tool checkout>`.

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

### Keeping `astro` up to date with `main` (the sync routine)

Until the cutover, `main` keeps changing and `astro` follows it. **Merge, never rebase**, and
always in this direction (`main` into a branch cut from `astro`; never `astro` into `main` before
the cutover). The Dispatcher runs this after anything lands on `main`, and once more right before
the cutover PR; CI's advisory step ("differs from main's tip") says when one is due.

```bash
git fetch origin main astro
git checkout -b claude/astro-sync-<date> origin/astro
git merge --no-ff origin/main          # resolve as below, then commit
npm ci && npm run build
node _tools/compare-build.mjs          # against origin/main: every page "identical"
(cd _tools && npm ci && CHROMIUM_PATH=/opt/pw-browsers/chromium node check.mjs && node selftest.mjs)
node _tools/previz-port-test.mjs ../marurityquadrant   # if the tool checkout is at hand
git push -u origin claude/astro-sync-<date>            # the Dispatcher merges it into astro
```

What a change on `main` looks like when it arrives, and what to do with it:

| On `main` | Arrives as | Do |
|---|---|---|
| Docs only (`CHANGELOG.md`, `_docs/`, `INTAKE.md`) | a clean merge | nothing; but if it touches `CLAUDE.md` or `README.md`, carry the same change into the post-cutover text in the same files (they are already the Astro versions here) |
| A change to a converted page (`about.html`, `pt/index.html` …) | a conflict: "modified on main, deleted on astro" | take the change into the `.astro` file (its `<main>`, its `style` slot, its props), or into `src/i18n/<lang>.json` for nav and footer text, or into the component that renders it; then `git rm` the `.html` again |
| A change to `base.css`, `site.css`, `site.js`, `fonts.css`, `sitemap.xml`, `robots.txt`, `images/` | a rename into `public/`, usually clean | check it landed in `public/`; if the release bumps `?v=`, set `VERSION` in `src/lib/site.mjs` to match, or `html-structure` fails |
| A **new page** (`work/index.html`) | a new file at the root, which Astro ignores: the compare says **missing** | quickest: `git mv` it into `public/` at the same path (compare: *not converted yet*, same bytes); better: convert it with the recipe above |
| A change to `.github/workflows/checks.yml` | a conflict or a silent merge | keep `astro`'s build and compare steps and add `main`'s new step after them |
| A new folder at the root that is not part of the site (`_intake/`) | a clean merge | nothing: Astro publishes only `src/` and `public/`, so it is never in `dist/` |

Run the compare until every page says *identical*, `0 missing`, and `62/62 other files present`
(the number grows with `main`). A difference that has no effect in a browser and cannot be removed
goes into "Decide at cutover" with its reason.

#### The held PRs, and how each ports

These are open into `main` and will land before the cutover. Each is ported by the sync above;
what is specific to each:

- **#106, the Academy interest form on Resources.** On `main` it changes the Academy card in
  `resources.html` (all five languages), the page `<style>`, `legal.html`, `pt/legal.html` and
  `INTAKE.md`. Port: the card's markup and text go into **`src/components/AcademyCard.astro`**
  (one place for five languages: the form for EN and PT, the `.no-form` link for DE, FR and ES,
  the text per language in `TEXT`); the new `.academy-*` rules and the removed `.coming-soon`
  rule go into the `style` slot of `src/pages/resources.astro` and of each
  `src/pages/<lang>/resources.astro` (the same CSS in all five, or `parity` fails); the legal
  text into `src/pages/legal.astro` and `src/pages/pt/legal.astro`. `INTAKE.md` merges as it is.
  Then compare the five `resources.html` and the two `legal.html` pages with `--page`.
- **#83, the form front door.** On `main` it adds `_intake/` (a Cloudflare Worker),
  `.github/workflows/intake-deploy.yml`, a step "Test the intake Worker" in `checks.yml`, and
  changes the forms' `action` to `https://www.lumenandpixel.com/intake` on `index.html`,
  `about.html` and their PT copies, the legal text in EN and PT, `INTAKE.md`, `CLAUDE.md` and
  `README.md`. Port: the four `action`s in `src/pages/index.astro`, `src/pages/about.astro`,
  `src/pages/pt/index.astro`, `src/pages/pt/about.astro` (and in `AcademyCard.astro` if #106
  landed first with the old address); the legal text in the two `legal.astro` pages; the test
  step appended to `checks.yml` after the checks; `_intake/` and `intake-deploy.yml` merge as they
  are. In `CLAUDE.md` and `README.md`, carry #83's lines (the form front door, the `/intake`
  row in "Host dependencies") into the Astro versions. A grep catches a missed `action`:
  `grep -rn "webhook/inbound-lead" src public` must print nothing once #83 is in.
- **Proof of work (PW1, draft #76, and the PW steps after it).** New pages (`work/`,
  `pt/work/`, EN and PT) arrive at the root and must be moved or converted (table above); the
  Work nav entry (PW3) is a new key in `src/i18n/<lang>.json` and one line in
  `src/layouts/Layout.astro`, never nav markup in a page; `sitemap.xml` lands in `public/`.
  If case studies become Field Notes entries, they are content-collection files (below).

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

## Cutover runbook (after the January launch)

The cutover turns `main` into the Astro project and makes a GitHub Actions workflow, not Pages'
own branch build, publish the site. Nothing a visitor sees changes. Who does each step:
**Dispatcher** (a Claude session), **Owner** (Ricardo; only the owner changes repository settings
and merges into `main`), **deploy workflow** (`.github/workflows/deploy.yml`).

### Before the day

1. **Dispatcher: final sync.** Run the sync routine above against the latest `origin/main`,
   merge it into `astro`. On `astro`: `npm ci && npm run build`, `node _tools/compare-build.mjs`
   (every page *identical*, `0 differ`, `0 missing`, every other file present), the 7 checks,
   the self-test, the Previz port test, and the browser check from `CLAUDE.md` on the built site
   (every page at 375 and 1440 px, the menu open, JavaScript off, zero off-origin requests). CI
   green on `astro`'s head.
2. **Dispatcher: settle "Decide at cutover"** (below) with the owner. Each answer that changes
   output is a small commit on `astro` with its own compare (a deliberate difference is listed in
   the PR).
3. **Dispatcher: prepare the cutover commit on `astro`:**
   - `deploy.yml`: add the push trigger (keep `workflow_dispatch` for re-runs and rollbacks):
     ```yaml
     on:
       push:
         branches: [main]
       workflow_dispatch:
     ```
     and update its header comment (no longer "NOT ACTIVE").
   - `CHANGELOG.md`: give the draft "Astro" section its version number and date.
   - `_docs/ROADMAP.md`: the set built; `_docs/PENDING.md`: the test lines from "After the
     merge" below.
4. **Dispatcher: a rollback point.** Push a branch at `main`'s tip as it is just before the
   merge: `git push origin origin/main:refs/heads/pre-astro`. It holds the last static site, the
   files Pages served from "Deploy from a branch". Do not delete it until the owner says the
   cutover is done.
5. **Dispatcher: open the PR `astro` → `main`** (merge commit, not squash: the history of
   `astro` stays), every section of the PR template filled in, with the compare summary, the
   CI link and the owner's steps below. Never merge it.

### On the day

6. **Owner: switch the Pages source and merge, together.** Repository Settings → Pages →
   Build and deployment → Source: **GitHub Actions** (it is "Deploy from a branch" until then).
   Then, straight away, merge the PR. GitHub keeps serving the last published site until the
   first Actions deployment replaces it; check that on the day by loading the home page right
   after switching. The custom domain stays set in Settings → Pages (`public/CNAME` is harmless
   and stays).
7. **Deploy workflow: runs on the merge.** It builds `dist/` from `main` and publishes it (about
   two minutes). If the run started before the source was switched, failed, or did not start,
   run it by hand: Actions → deploy → Run workflow → `main`, or
   ```bash
   gh api -X POST repos/RenaissanceApe/lp-website/actions/workflows/deploy.yml/dispatches -f ref=main
   ```

### After the merge: verify live (Dispatcher, then the owner by eye)

```bash
# Pages now builds from Actions, and the last deploy is green on main's merge commit
gh api repos/RenaissanceApe/lp-website/pages --jq '{build_type, status, cname, https_enforced}'
#   → build_type "workflow"
gh api "repos/RenaissanceApe/lp-website/actions/workflows/deploy.yml/runs?per_page=1" \
  --jq '.workflow_runs[0] | {status, conclusion, head_sha, html_url}'

# Every page type answers 200
S=https://www.lumenandpixel.com
for p in "" pt/ de/ fr/ es/ about.html pt/about.html services.html quiz.html resources.html \
         legal.html pt/legal.html field-notes/ field-notes/portugal-events.html \
         tools/previz-maturity/ thank-you.html check-your-inbox.html articles/ pt/field-notes.html \
         sitemap.xml robots.txt site.webmanifest base.css site.js; do
  printf '%s %s\n' "$(curl -s -o /dev/null -w '%{http_code}' "$S/$p")" "/$p"
done

# A missing page gets the styled 404 with status 404, also two folders deep
curl -s -o /dev/null -w '%{http_code}\n' "$S/no/such/page.html"       # 404
curl -s "$S/no/such/page.html" | grep -c '/base.css?v='                # 1

# Proof the Actions build is the one live: the root Markdown files are no longer published
curl -s -o /dev/null -w '%{http_code}\n' "$S/CLAUDE.md"                # 404 (200 = old site)

# The live HTML is the build: the only difference allowed is anything Cloudflare injects,
# which must be nothing once #112 is fixed
npm ci && npm run build
for p in index.html pt/index.html about.html field-notes/portugal-events.html; do
  curl -s "$S/${p%index.html}" | diff -q - "dist/$p" >/dev/null && echo "same  $p" || echo "DIFF  $p"
done

# The forms still post where INTAKE.md says
curl -s "$S/about.html" "$S/pt/about.html" "$S/" "$S/pt/" | grep -o 'action="[^"]*"' | sort | uniq -c
# The apex still redirects to www
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://lumenandpixel.com/
```

Then by eye (the test lines from AS1–AS4): the home page in five languages; the menu on a
phone; About with `?service=SD#contact-form` lands on the form with "Show Design" chosen
(don't submit it); the quiz and the Previz tool run to a result; a Field Notes article and the
hub filter; `/pt/legal.html`; a missing URL two folders deep shows the styled 404. In the
browser's network panel, no request to another origin (if one shows up from
`cloudflareinsights.com`, that is #112, the owner's, not the cutover).

### Rollback

- **Fast, minutes, the owner:** Settings → Pages → Source: **Deploy from a branch**, branch
  `pre-astro`, folder `/ (root)`. Pages builds the old static files with Jekyll, exactly as
  before the cutover. Nothing on `main` changes.
- **Then, the Dispatcher:** if the problem is small, fix it forward on `main` (a PR, the owner
  merges) and switch the source back to GitHub Actions. If not, a PR that reverts the merge
  (`git revert -m 1 <merge commit>`); after the owner merges it, the source goes back to
  "Deploy from a branch", `main`, `/ (root)`, and `pre-astro` can go.
- Switching the source back to "Deploy from a branch" with **`main`** without reverting
  publishes the Astro source tree as it is (no pages): never do that.

What changes for visitors at the cutover: nothing on the pages. Side effects: GitHub Pages stops
running Jekyll (nothing on the site relies on it; the `_`-folders and `src/` are never in
`dist/`, so they stay unpublished without it), and the root Markdown files (`CLAUDE.md`,
`CHANGELOG.md`, …) are no longer published.

## Later: Cloudflare Workers Static Assets (#5)

`dist/` is already what Workers Static Assets serves. When the owner decides on #5 (a later step,
its own PR, never part of the cutover):

1. **The config**, `wrangler.jsonc` at the root, assets only:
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
   - `html_handling: "none"` keeps `/about.html` at exactly that URL. The default
     (`auto-trailing-slash`) answers `/about.html` with a 307 to `/about`, which changes every URL
     the site has published. GitHub Pages today serves both.
   - **Check before relying on it:** Cloudflare's table for `"none"` (read 5 Dec 2026) says
     `/folder/index.html` is served but `/folder/` "depends on `not_found_handling`", and does
     not list `/`. The site's own links use directory URLs (`/pt/`, `/field-notes/`,
     `/tools/previz-maturity/`), so `"none"` on its own may turn those into 404s. On a
     `workers.dev` preview, before any DNS change, request `/`, `/pt/`, `/field-notes/`,
     `/about.html`, `/about` and a missing page. If the directory URLs fail, the fix is a few
     lines of Worker code that serve `<path>index.html` for a path ending in `/`
     (`run_worker_first` for those paths, fetching from the assets binding), or accepting
     `auto-trailing-slash` and its redirects. That choice is the owner's at that step.
   - `not_found_handling: "404-page"` answers a missing path with the nearest `404.html` and
     status 404, as GitHub Pages does.
   - The redirect stubs (`articles/`, `pt/field-notes.html`) can become real 301s in a
     `public/_redirects` file then; until they do, they keep working as they are.
2. **Deploy from CI** with `wrangler deploy` after `npm run build`, in place of the Pages job in
   `deploy.yml`, with a Cloudflare API token as a repository secret (the owner creates it and
   adds it). Adding wrangler is a new dev dependency: ask first.
3. **`_intake/` from #83** (the form front door) is a separate Worker on the route
   `www.lumenandpixel.com/intake`, deployed by `intake-deploy.yml`. It is outside `src/` and
   `public/`, so it is never in `dist/`. When the site itself moves to a Worker, the two must not
   fight over `/intake`: attach the site Worker by a **route** (`www.lumenandpixel.com/*`), not a
   Custom Domain, so the more specific `/intake` route keeps going to the intake Worker, and test
   a form POST on the preview; or fold the intake code into the site Worker (`main` plus
   `run_worker_first: ["/intake"]`). Check Cloudflare's precedence rules for routes and Custom
   Domains at that step; they were not verified here. `README.md`'s "Host dependencies" row for
   `/intake` changes with it.
4. **DNS stays with the owner.** Moving the zone or records is never a session's job (CLAUDE.md:
   never touch DNS).
5. `legal.html` and `pt/legal.html` name GitHub Pages as the host; they change in the same PR
   (see #77), and the "Host dependencies" table in `README.md` with them.

## Decide at cutover

Everything AS1–AS4 kept exactly as it is on `main` (the bar was *identical*), and the decisions
they left open. Each is a question; **the default is what the site does today**, and it stays
unless the owner says otherwise. A change is a small commit on `astro` before the cutover PR, or
any time after it.

**Publishing and hosting**

1. **Should the root Markdown files stay public?** GitHub Pages serves `/CLAUDE.md`,
   `/CHANGELOG.md`, `/DESIGN.md`, `/INTAKE.md`, `/README.md` today. Default: they stop being
   published at the cutover (they are not pages, and `dist/` leaves them out). The other option is
   copying them into `public/`.
2. **Rollback plan.** Default: the `pre-astro` branch and the steps in "Rollback" above. The
   owner may prefer a revert-only plan, or a tag as well.
3. **Cloudflare URL handling (#5), later.** Default: `html_handling: "none"` to keep the `.html`
   URLs, if the preview shows directory URLs still work (see the Cloudflare step); else a few
   lines of Worker code, or the default `auto-trailing-slash` with its redirects.
4. **The Previz port test in CI.** Default: it skips with a notice. With a repository secret
   `PREVIZ_TOOL_TOKEN` (fine-grained, read-only Contents on `RenaissanceApe/MarurityQuadrant`) it
   runs on every push. Add the secret?

**Oddities kept, with the prop that keeps each**

5. **PT nav label on the legal page.** `pt/legal.html` says "Qual é o meu serviço?" where every
   other PT page says "Descubra o seu serviço". Kept with `quizLabel`. Unify (drop the prop)?
6. **About: meta description and share text disagree, in all five languages.** The meta
   description says "creative director and technical director"; `og:description` and
   `twitter:description` say "creative director and lighting designer" (PT "designer de
   iluminação", DE "Lichtdesigner", FR "concepteur lumière", ES "diseñador de iluminación").
   Kept with `ogDescription`. Which is right?
7. **ES Services share-image alt text.** `es/services.html` writes the quote in `og:image:alt`
   with « » (`«The creative is ready. Is the system?»`); every other ES page uses “ ”. Kept with
   `ogImageAlt`. The Spanish typography in `_docs/GLOSSARY.md` would decide.
8. **404 description and share description differ by a full stop** ("…Lumen and Pixel." vs
   "…Lumen and Pixel"), in every language. Kept with `ogDescription`. Unify?
9. **Trailing newline on the Previz pages.** Only the five Previz pages end with a newline after
   `</html>`. Kept with `endNewline`; no visible effect. Drop the prop in a clean-up?
10. **About's "Get started" in DE, FR, ES** points at `#contact-form`, which on those pages is
    the `.no-form` block. That is how `main` has it (`ctaHref="#contact-form"` on all five About
    pages). Keep? (Noted so nobody "fixes" it by accident.)

**Field Notes**

11. **Should the article template stay public?** Default: kept at its URL, `noindex`. Its recipe
    comment now lives in `src/pages/field-notes/article-template.astro`, and new articles are
    collection entries, so the page could go.
12. **Article template canonical (DE, FR, ES):** canonical and `og:url` point at the English
    `field-notes/SLUG.html` (PT's at `pt/field-notes/SLUG.html`). Placeholders on a `noindex`
    page; kept. It also has no `hreflang` links but a full language switcher; kept.
13. **DE/FR/ES hub comment** (the example entry) links `../../field-notes/systems-thinking-…`,
    EN/PT link `systems-thinking-….html`. An HTML comment, kept verbatim. Tidy it?
14. **Template tag comments:** FR's "or: Case study" is in English, others translated; the
    DE/FR/ES recipe comment is in English. Kept.
15. **FR hub excerpt differs from the FR article lede** ("Les candidatures à Portugal Events…
    J'ai lu" vs "Les candidatures Portugal Events… Je suis allé lire"). Kept with `excerpt`.
    Unify?
16. **Month abbreviations.** The DE date "23. AUG. 2026" came from the one article; the
    abbreviations for the other eleven months, in every language (`as4.monthsShort` in
    `src/i18n/`), were chosen by AS4 and have not been seen on a page yet. Review them before the
    second article?
17. **Markdown headings in articles** get an `id` and no `display-md` class, so `_docs/ASTRO.md`
    tells authors to write headings as HTML. A small remark plugin could add the class; not added
    (a new dependency needs a yes). Add it?

**Seen, nothing to decide** (same as the live site, recorded so nobody reopens them): the reduced
nav's "Back to home" link is hidden at 375 px on thank-you and check-your-inbox (the page's own
button covers it); `pt/quiz.html` writes its skip link and CTA with character references
(`Come&#231;ar`); the compare treats them as the same text, as a browser does.
