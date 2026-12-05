# CLAUDE.md

lumenandpixel.com: the website of Lumen and Pixel, a live-event technical production studio in
Porto. An Astro project that builds plain static HTML, CSS and JavaScript into `dist/`: no
client-side framework, no server code, no adapter, no integrations; the pages a visitor gets are
the same hand-written markup the site has always had. What is on `main` is what the deploy
workflow builds and GitHub Pages serves. Every page exists in five languages: English at the
root, Portuguese (`pt/`), German (`de/`), French (`fr/`) and Spanish (`es/`); the legal page is
English and Portuguese only, and only EN and PT pages carry forms. The build (Astro, Node 22.23
or later) and the dev tooling in `_tools/` (Playwright, PostCSS) never reach the browser.

These rules are the only governance for this repository. Earlier rules from lp-brain, automata,
lp-warden and contract-checker are retired: those systems are archived and have no authority here.
Do not look them up, and do not restore files that served them. When a rule here and the code
disagree, trust the code and say so.

## Reading budget: read narrowly

- **Search before you open.** Grep for the class, id or heading, then read only the lines you need
  (Read with `offset`/`limit`).
- **Never read these whole:**
  - `CHANGELOG.md` (55 KB+): read only the top section (`head -40`) to copy its format
  - `src/pages/services.astro`, `quiz.astro`, `about.astro` and their mirrors in every language
    (30–48 KB each): read in ranges around what you're changing
  - `DESIGN.md`: grep for the section or token you need
  - `package-lock.json`, `_tools/package-lock.json`, anything in `public/images/` or
    `public/fonts/`, anything in `dist/` or `node_modules/`
- `_docs/*.md`: open one only when the task is about it. `_docs/ROADMAP.md` is short: read it at
  the start of a session. `_docs/ASTRO.md` explains the build: read the section you need.
- An EN page and its mirrors (PT, DE, FR, ES) have the same structure: read one, then grep the
  others.
- Don't re-read a file you've already read in this session unless it changed.

## Where things live

```
src/pages/           one .astro file per page: index.astro, about.astro, services.astro,
                     quiz.astro, resources.astro, legal.astro, 404.astro, thank-you.astro,
                     check-your-inbox.astro, tools/previz-maturity/index.astro → the English pages
src/pages/pt/        the Portuguese mirror, same file names (legal included)
src/pages/de/, fr/, es/   German, French, Spanish: every page but legal; no forms
src/pages/field-notes/, src/pages/<lang>/field-notes/   the Field Notes hub, the article
                     template, and [slug].astro (one page per collection entry)
src/layouts/Layout.astro   the one layout: <head> in the required order, nav, mobile menu,
                     language switcher, footer. Every page uses it
src/layouts/FieldNote.astro   everything around a Field Notes article
src/i18n/<lang>.json the strings the layout repeats on every page (nav, menu, footer, switcher),
                     one file per language
src/lib/site.mjs     VERSION (the ?v= on the shared files), the language list, path helpers
src/content/field-notes/<lang>/<slug>.md   Field Notes articles: one Markdown file per article
                     per language (schema in src/content.config.mjs)
src/components/      AcademyCard.astro (the Academy card on Resources), field-notes/ (hub list,
                     article and hub styles, the hub filter)
public/              copied into dist/ as it is, at the same path:
  base.css           the shared design system: tokens (:root), reset, nav, mobile menu, footer
  site.css           loads last and wins ties: reduced motion, menu focus safety, honeypot style
  site.js            scroll-reveal and the mobile menu; nothing else
  fonts.css, fonts/  self-hosted webfonts
  images/            logos, icons, gradients, OG images
  sitemap.xml, robots.txt, site.webmanifest, CNAME
  articles/, pt/field-notes.html   redirect stubs (meta refresh); leave them
dist/                the build; never committed, never edited: this is the site
DESIGN.md            the design reference (Brand Book v1.2 in machine-readable form)
INTAKE.md            the form → n8n contract
CHANGELOG.md         what changed and why, newest first
README.md            the build, stylesheet order, host dependencies, the checks
_tools/              check.mjs + checks/*.mjs, selftest.mjs, compare-build.mjs,
                     previz-port-test.mjs, extract-base-css.mjs, og.mjs, grain.mjs, patch.mjs
_docs/               ROADMAP.md = what is built and what comes next (the only list);
                     ASTRO.md = how the build works, adding a page or a Field Note;
                     PARALLEL.md = several sessions building one feature set at once;
                     SESSION_PROMPTS.md = the prompt for each remaining step;
                     PENDING.md = things waiting on the owner; one plan doc per feature set
.github/             checks.yml (CI), deploy.yml (builds and publishes main),
                     pull_request_template.md
```

Each page keeps its own CSS in its `style` slot and its own JavaScript (contact form, quiz,
Field Notes filter, newsletter, Previz tool) inline, marked `is:inline` so Astro copies it
untouched. Nav, mobile menu and footer **markup** is written once, by `Layout.astro`, from
`src/i18n/<lang>.json`; their **styles and behaviour** are in `public/base.css` and
`public/site.js`.

**Only `dist/` is published.** It holds what `src/` builds and what `public/` holds, nothing else:
the Markdown files at the root (this one included), `src/`, `_tools/`, `_docs/` and
`node_modules/` are not served. Anything put in `public/` is served to everyone, as it is.

## Commands

All from the repository root unless it says otherwise:

- `npm ci` and `(cd _tools && npm ci)`: once per session
- `npm run build`: `src/` + `public/` → `dist/`. **Every check reads `dist/`: build first.**
- `npm run dev`: http://localhost:4321, rebuilds as you edit
- `npm run check`: all seven checks on `dist/`. **Run before every commit you push.**
- `node _tools/check.mjs --only <name>`: one check (`html-structure`, `links`, `parity`,
  `contrast`, `shared-logic`, `base-css`, `brand`)
- `(cd _tools && node selftest.mjs)`: proves each check still fires; run it when you change a check
- `node _tools/compare-build.mjs --ref <commit>`: compares every built page with the page at a
  git ref; `--page <path>` shows every difference on one page. Use it to prove a refactor
  changed nothing a visitor gets
- `node _tools/previz-port-test.mjs <path to the MarurityQuadrant checkout>`: the Previz tool's
  own tests against the site's port; run it when you touch the Previz pages
- `node _tools/extract-base-css.mjs --check`: reports shared rules sitting in pages
- `(cd dist && python3 -m http.server 8000)`: the built site at http://localhost:8000
- If the contrast check can't start its browser, point it at an installed one:
  `CHROMIUM_PATH=/path/to/chrome npm run check`. Never skip it for a change that touches colour or
  type. Say in the PR if it only ran in CI.
- Call Astro through the `npm` scripts, not `npx astro`: the scripts turn Astro's telemetry off.

## Rules the checks enforce

The checks read the built pages in `dist/`, so they judge what visitors get.

- **EN mirrors to every language.** Every page has its counterpart under `pt/`, `de/`, `fr/` and
  `es/` (`legal.html`: `pt/` only); the same change goes to all of them, with the same structure,
  ids, page CSS and JavaScript. `hreflang` for each language and `x-default` point at the right
  files (the layout writes them from `lang`, `page` and `langs`).
- **Forms are EN and PT only.** Where the English page has a form, the DE/FR/ES page has the
  `.no-form` block linking to the English form (D19). Legal pages are EN and PT only (D20).
- **Shared code stays shared.** Nav, menu and footer markup lives in `Layout.astro` and
  `src/i18n/`; their styles and the tokens in `public/base.css`; reveal and menu logic in
  `public/site.js`. Pasting any of them into a page fails CI.
- **Every internal link and asset resolves.**
- **Text meets WCAG AA**, measured in a browser at its rendered size. Never use colour or hover
  as the only signal.
- **Balanced tags, no duplicate ids.** An unclosed `<div>` once blanked two live pages.
- **The brand rules a stylesheet can break** (`brand`): corners are `0` or `var(--radius)`; no
  `box-shadow`, `text-shadow`, blur or `backdrop-filter`; typefaces only as `var(--font-display)`
  and `var(--font-body)`; raw colours only in the `:root` block of `public/base.css`, everything
  else `var(--token)`, `transparent`, `currentColor` or `inherit`. Inline `<svg>` icons and the
  files in `public/images/` are not read.

## Rules no check enforces (so you must)

- **Zero off-origin requests on page load.** No analytics, no CDN, no embeds, no remote fonts: the
  site sets no cookies and needs no consent banner. It is the site's most valuable property.
  **Cloudflare must not inject scripts either** (Web Analytics, Rocket Loader, email obfuscation,
  Zaraz or anything else it can add on the way): what `dist/` holds is exactly what a visitor
  loads (#112).
- **No new third-party service without the owner's explicit yes.** That covers anything loading
  in the visitor's browser and any new system receiving form data; either also means updating
  `legal.html` and `pt/legal.html` in the same change.
- **Nothing from the build reaches the browser but the pages.** No Astro integration, adapter,
  client-side framework, `<script>` Astro bundles, or package whose code ships to visitors
  without the owner's yes; every `<style>` and `<script>` in a page is `is:inline`.
- **Stylesheet order in every page:** `fonts.css`, `base.css`, the page's `<style>`, `site.css`,
  the `<noscript>` reveal rule, the reveal failsafe script, `site.js` (README, "Shared files").
  `Layout.astro` writes it; never write a `<head>` by hand.
- **Content is reachable without JavaScript.**
- **Portuguese is European Portuguese** (pt-PT), written as a translation of meaning, not word for
  word. Form option *values* stay in English in both languages; only labels are translated.
- **German, French and Spanish** are de-DE (Sie), fr-FR (vous) and es-ES (usted), with the terms
  and typography in `_docs/GLOSSARY.md`; translated for meaning, like Portuguese.
- **Voice** follows DESIGN.md and Brand Book §10: specific numbers, no filler ("passionate",
  "seamless", "bespoke").

## Forms and the intake contract

- Every form is a native `<form method="POST">` to the n8n Cloud endpoint
  `/webhook/inbound-lead`. No JavaScript submits anything. The forms are in the pages'
  `<main>` (`src/pages/index.astro`, `about.astro` and their PT copies) and in
  `src/components/AcademyCard.astro`, written out as plain HTML.
- **`INTAKE.md` is the only cross-system contract.** If a form's fields, names, consent wording,
  honeypot or redirects change, `INTAKE.md` changes in the same PR, and the owner says yes first:
  n8n has to change with it.
- The honeypot is `lp_ref_code`. The endpoint is public by design; the page does no screening.
- **Email** (double opt-in, unsubscribe, sequences) is Brevo's job, downstream of n8n. The
  site never implements email logic: no confirmation flows, no unsubscribe pages, no sending code.
- **Operations** live in Notion, **automations** in n8n Cloud. No other repo is consulted for
  rules.

## Design and brand

- **`DESIGN.md` is the design reference** for anything visual. Brand Book v1.2 wins any conflict.
  Name tokens (`var(--blue-700)`, `{colors.accent}`), not raw hex.
- **Don't edit `DESIGN.md`** unless the task is a brand change the owner asked for. It changes
  together with the Brand Book, never on its own.
- **Brand constants:** the name "Lumen and Pixel", the logo files in `public/images/`, the
  typefaces in `public/fonts/`, and the colour scales in the `:root` block of `public/base.css`.
  They change only in a step whose stated task is to change them.
- **The site follows `DESIGN.md` except in two places.** The brand refresh closed the rest; these
  remain, and each is a later set on the roadmap (`_docs/ROADMAP.md`), not something to fix on
  the way to something else:

  | Area | Site today | `DESIGN.md` |
  |---|---|---|
  | Layout | per-page | Rail Grid |
  | Files `DESIGN.md` names | missing: `ICONS.md` | present |

  **Don't close a gap in passing.** New work follows `DESIGN.md` wherever that needs no change to
  shared tokens, fonts or other pages, and otherwise matches the page it sits on.

## A page or feature is done only when

- it ships in all five languages (EN, PT, DE, FR, ES; legal and forms in EN and PT only), each
  linking to the others (`hreflang`, language switcher);
- a new page is an `.astro` file in `src/pages/` (and `src/pages/<lang>/`) on `Layout.astro`,
  with `title` and `description` set (the layout writes the canonical, Open Graph tags and the
  stylesheet order), and an entry in `public/sitemap.xml` for each of its languages; a new Field
  Notes article is one Markdown file per language in `src/content/field-notes/`
  (`_docs/ASTRO.md`, "Adding a Field Note");
- it has been looked at in a browser, on the built site, at **375 px and 1440 px, in each of its
  languages**, with the mobile menu open, and once with JavaScript disabled;
- `npm run build` and `npm run check` pass.

## Releases and git

- **`main` is the live site.** A merge into `main` runs `.github/workflows/deploy.yml`, which
  builds `dist/` and publishes it to GitHub Pages within minutes; there is no staging host.
- **A solo session** works on one branch from `main` and opens one PR into `main`.
- **A feature set** is built by several sessions at once: worker PRs go into **`test`** (squash),
  and `test` goes into `main` as one PR with a merge commit, once every check has passed on the
  whole set (`_docs/PARALLEL.md`).
- **Nothing else is ever a PR base.** Never open a PR into another session's branch: two stacked
  PRs once merged into their parent branches instead of `main` and never shipped.
- **One concern per PR.**
- Every PR description fills in each section of `.github/pull_request_template.md`.
- **Every shipping PR adds a section at the top of `CHANGELOG.md`**: `## v1.xx — Month YYYY`,
  newest first, separated by `---`, plain language, same style as the entry below it. A feature
  set ships as one version.
- **A release that changes `public/base.css`, `public/site.css`, `public/site.js` or
  `public/fonts.css` sets `VERSION` in `src/lib/site.mjs` to its version** (`'1.58'` →
  `/base.css?v=1.58` on every page), so visitors don't keep the old file from their cache. A page
  in `public/` that writes its own `<head>` (the redirect stubs) carries its own copy;
  `html-structure` fails when a page's version is missing or differs.
- Commit message style: `<What changed> (<step>) — <version>`, with `(WIP)` for partial commits.
- No model names in commits, PRs or code.

## How to work

- **Stay in scope:** change only the lines the task needs. Problems and improvements you spot but
  don't make go in the PR's **Found, not changed** section (where, why, and a severity: urgent,
  should fix, nice to have), not only in the chat: the owner may never open this session. Open a
  GitHub issue for each *should fix* or *urgent* one (list the open issues first), labelled
  `ready-for-agent` or `needs-ricardo` plus `P1-next` (*should fix*) or `P0-now` (*urgent*), and
  link it from the PR.
- **Never action a `needs-ricardo` issue**, even if you hold access that would allow it.
- **Simplest thing that works:** no new abstractions, options, build steps or packages unless the
  task asks for them. Propose a new dependency (in either `package.json`) and wait for a yes.
- **Ask when a request has two reasonable readings**; otherwise proceed and state your assumption.
  Say plainly when you're unsure of a technical detail.
- **Get an explicit yes in the current message before:** merging to `main` (it is live), changing
  a form or `INTAKE.md`, deleting pages or assets, rewriting existing visitor-facing text,
  changing a brand constant, or adding anything that loads from another origin.
- **Never touch** DNS, the registrar, `public/CNAME`, the GitHub Pages configuration (its source
  is "GitHub Actions"), or Cloudflare's settings.
- One feature or fix per session. Big plans live in `_docs/`; read only the one the task needs.
- **Finish with a short summary:** files changed, what changed in each, and anything left for the
  owner. Use plain language; the owner is not a full-time developer.

## A session, start to finish

1. **Start:** `git fetch origin main` and branch from it (one branch per session); `npm ci` and
   `(cd _tools && npm ci)`. Read the step's row in `_docs/ROADMAP.md` and the doc section it
   names; grep the pages it touches. Check `_docs/PENDING.md` section 3 for decisions about it.
2. **Before building:** ask the owner the prompt's open questions; wait for the answers.
3. **Build** in small commits (`(WIP)`), pushing as you go: the container can reset.
4. **Finish:** `npm run build` and `npm run check`; the browser check above; the CHANGELOG
   section; mark the step built in `_docs/ROADMAP.md`; a test line in `_docs/PENDING.md` section
   2 and new questions in section 3. Open the PR with every section of the template filled in
   (never merge it: the owner does) and give the short summary.
5. **Session prompts (every session, before the PR):** if this session carried out a prompt from
   `_docs/SESSION_PROMPTS.md` (grep its `## ` headings), remove that section in the same PR and
   update the "built" line at the top of the file. Say in the summary which prompt was removed
   (or that none matched).

## In a parallel feature set

If your first message says you are a **worker** started by the Dispatcher, follow
`_docs/PARALLEL.md`, "Worker rules". In short, what changes from the steps above:

- Branch from `origin/test` and open the PR into `test`.
- Your questions were answered in your first message: don't stop to ask. Take the safest reading
  of anything new, note it under *Needs your decision*, and message the Dispatcher only if you
  can't go on.
- Change only the files your first message gives you. Shared files (`public/base.css`,
  `public/site.css`, `public/site.js`, `public/fonts.css`, `src/layouts/`, `src/i18n/`,
  `src/lib/site.mjs`) belong to the worker named for them.
- Don't edit `CHANGELOG.md`, `_docs/ROADMAP.md`, `_docs/PENDING.md` or
  `_docs/SESSION_PROMPTS.md`; write what you'd add to them in `_docs/notes/<step>.md`.
- Urgent findings (the live site broken, a form not delivering, a privacy problem): message the
  Dispatcher at once.
- When done, message the Dispatcher `Done: <step>, PR #<n>` and fix what it sends back.
