# lumenandpixel.com

Source for **www.lumenandpixel.com** — a five-language (EN, PT, DE, FR, ES) static site, built
with [Astro](https://astro.build) and served by GitHub Pages. The custom domain is set in the
Pages settings (`public/CNAME` repeats it).

Astro is used as a static-site generator and nothing more: `npm run build` turns `src/` and
`public/` into plain HTML, CSS and JavaScript in `dist/`. No client-side framework, no server
code, no adapter, no integrations, and no script that Astro bundles: every page's `<style>` and
`<script>` is copied through as written. What a visitor gets is the same hand-written markup the
site always had; what Astro adds is that the `<head>`, nav, menu and footer are written once
instead of in every file. A merge into `main` runs `.github/workflows/deploy.yml`, which builds
`dist/` and publishes it.

How the build works, converting or adding a page, and adding a Field Note:
[`_docs/ASTRO.md`](_docs/ASTRO.md).

## Layout

```
src/pages/…                                  One .astro file per page; pt/, de/, fr/, es/ mirrors
                                             (DE/FR/ES: every page but legal)
src/pages/field-notes/, src/pages/<lang>/field-notes/
                                             The Field Notes hub, article template, [slug].astro
src/content/field-notes/<lang>/<slug>.md     Field Notes articles (one file per article per language)
src/layouts/Layout.astro                     <head>, nav, mobile menu, language switcher, footer
src/layouts/FieldNote.astro                  Everything around an article
src/i18n/<lang>.json                         The layout's strings, one file per language
src/lib/site.mjs                             VERSION (the ?v= below), languages, path helpers
src/components/                              The Academy card, the Field Notes hub and styles
public/                                      Copied into dist/ as it is:
  base.css, site.css, site.js, fonts.css       shared styles and behaviour
  fonts/, images/                              self-hosted webfonts; logos, icons, gradients, OG images
  sitemap.xml, robots.txt, site.webmanifest, CNAME
  articles/, pt/field-notes.html               redirect stubs
dist/                                        The build: the published site (not committed)
CHANGELOG.md                                 What changed, and why
INTAKE.md                                    The form → n8n contract
CLAUDE.md                                    Rules for agents working here
DESIGN.md                                    Design reference (tokens, components, rules)
_tools/                                      The checks, the build comparison, asset scripts
_docs/                                       Roadmap, parallel workflow, plans
```

Only `dist/` is published. The Markdown files at the root, `src/`, `_tools/` and `_docs/` are
not served.

## Commands

From the repository root, Node 22.23 or later:

```bash
npm ci                          # once per session: Astro
npm run build                   # src/ + public/ → dist/
npm run dev                     # http://localhost:4321, rebuilds as you edit
(cd dist && python3 -m http.server 8000)   # the built site at http://localhost:8000
```

The `npm` scripts turn Astro's telemetry off (`ASTRO_TELEMETRY_DISABLED=1`), so a build sends
nothing anywhere. Calling `npx astro …` directly does not; use the scripts.

## Shared files — read this before editing a page

Stylesheet order matters and is deliberate. `Layout.astro` writes it on every page:

```html
<link rel="stylesheet" href="/fonts.css?v=1.65" />
<link rel="stylesheet" href="/base.css?v=1.65" />   <!-- shared design system -->
<style> … page-specific … </style>                   <!-- can override base -->
<link rel="stylesheet" href="/site.css?v=1.65" />    <!-- always has the last word -->
<noscript><style>.reveal{opacity:1;transform:none;}</style></noscript>
<script>window.__lpRevealFailsafe=setTimeout(…,4000);</script>
<script src="/site.js?v=1.65" defer></script>
```

`?v=` is the release version, the same on every page: `VERSION` in `src/lib/site.mjs`. A release
that changes one of these four files sets it to its own version, so browsers fetch the new file
instead of the cached one; `html-structure` fails if a page's value is missing or differs.

- **`public/base.css`** is the design system: tokens, reset, nav, mobile menu, footer,
  accessibility primitives, and the shared classes (type, eyebrow / tag /
  label, buttons, cards, page hero, forms, table, grain and patterns). **Edit here, not in a page.** It used to be pasted
  into 20 files, which is how one page ended up fixed while the others stayed
  broken. Written by hand since the brand refresh; `_tools/extract-base-css.mjs`
  holds the list of selectors that belong here and reports any found in a page.
- **`public/site.js`** owns scroll-reveal and the mobile menu (open/close, Escape,
  focus trap, scroll lock). Do not paste that logic back into a page.
- **`public/site.css`** holds reduced-motion support, mobile-menu focus safety, `svh`
  units and the form honeypot style. It loads last and wins ties.
- **`public/fonts.css`** serves Space Mono (display) and Inter (body) from `/fonts/`.
  Pages name them only through `var(--font-display)` and `var(--font-body)`.
- The inline `<script>` failsafe reveals content if `site.js` ever fails to
  load. `site.js` cancels it on startup.
- **Nav, mobile menu and footer markup** is in `src/layouts/Layout.astro`, their text in
  `src/i18n/<lang>.json`. Never copy it into a page.

A page can still override anything in `base.css` from its own `<style>` (its `style` slot) —
that is what the ordering buys.

Page-specific JavaScript (contact form, quiz, Field Notes filter, newsletter, Previz tool)
stays inline on its own page, marked `is:inline` so Astro leaves it as written.

## Dev tooling (`_tools/`)

Astro is the only build step. `base.css` began as the output of
`extract-base-css.mjs` and is now written by hand; the script remains as the
report behind the `base-css` check, which fails CI when a shared rule is
copied back into a page.

```bash
cd _tools && npm ci
node extract-base-css.mjs --check    # report duplication in dist/, change nothing
```

`astro` (root `package.json`) and `playwright` and `postcss` (`_tools/package.json`) are build
and dev dependencies only; none of their code reaches the browser.

## No third-party code in the browser

A page load makes **zero off-origin requests**. No analytics, no tracking, no
embedded marketing scripts, no CDN fonts — so the site sets no cookies and needs
no consent banner. Keep it that way: anything new that runs in the visitor's
browser changes the site's legal position and means updating `legal.html` and
`pt/legal.html`. **That includes anything Cloudflare can inject on the way**
(Web Analytics, Rocket Loader, email obfuscation, Zaraz): it must stay off, so the page a
visitor loads is exactly the page in `dist/` (#112).

This covers **page load**. Submitting a form is different.

Every form is a **native HTML `<form method="POST">`** to one n8n Cloud
endpoint, `…/webhook/inbound-lead`. No JavaScript is involved in submitting.
**The full contract — fields per `form_type`, honeypot, consent wording and
redirects — is in [`INTAKE.md`](INTAKE.md).** It is the site's only
cross-system contract.

The posture is decided: **public endpoint, native form POST, honeypot
`lp_ref_code`, no shared secret** (a public form cannot hold one). The page
does no screening of its own; n8n discards submissions where the honeypot is
filled. Do not read the zero-off-origin-requests property above as implying
the endpoint is protected. It says nothing about it.

Email — double opt-in, unsubscribe, sequences — is handled by **Brevo**,
downstream of n8n. The site never implements email logic.

## Host dependencies

Some behaviour comes from **GitHub Pages**, not from this repo. Anyone moving
the site elsewhere has to reimplement it or lose it:

| Behaviour | Provided by | If the host changes |
|---|---|---|
| Publishing `dist/` on every merge into `main` | `.github/workflows/deploy.yml`, with Settings → Pages → Source set to "GitHub Actions" | Replace the deploy job (Cloudflare: `_docs/ASTRO.md`, "Later: Cloudflare Workers Static Assets") |
| `/pt/` serves `pt/index.html`; `/about.html` is served at that URL | GitHub Pages | Check both on the new host before moving: Cloudflare's `html_handling` options do not keep both by default |
| A missing page gets `404.html` with status 404 | GitHub Pages | Configure it (Cloudflare: `not_found_handling: "404-page"`) |
| `pt/field-notes.html` redirects to `pt/field-notes/` | Nothing — it is a `<meta http-equiv="refresh">` stub, because Pages cannot issue a 301 | Replace with a real redirect and delete the stub |
| Custom domain and HTTPS | The Pages configuration (`public/CNAME` repeats the domain) | Reconfigure at the new host |

`_tools/`, `_docs/`, `src/` and the root Markdown files are not published because they are not
in `dist/`, whatever the host does. (Before the Astro build they stayed private only because
Pages ran Jekyll, which skips `_`-prefixed paths.)

## Working in five languages

English sits at the root; Portuguese, German, French and Spanish in `pt/`, `de/`,
`fr/` and `es/`, with the same file names (in `src/pages/` and in the built site). Every page
exists in all five, except `legal.html`, which is English and Portuguese only (the DE/FR/ES
footers link to `/legal.html`). The copies of a page are separate `.astro` files that must be
changed together; the text the layout repeats comes from `src/i18n/<lang>.json`. The language
switcher (nav and mobile menu) links each page to its counterparts; the logo always points at the
home page **of the current language**. Terms and register per language: `_docs/GLOSSARY.md`.

Only EN and PT pages carry forms. Where the English page has the contact or the
newsletter form, the DE/FR/ES page has a `.no-form` block instead (styled in
`base.css`): it keeps the form's `id`, says the studio replies in English or
Portuguese, and links to the English form. The quiz passes its result to the
contact form as `?service=SD|SC|SA|TD` — EN and PT use the same English
`<option>` values, only the labels are translated.

## Checking your work

CI runs on every push and pull request (`.github/workflows/checks.yml`): it builds the site,
compares it with `main`, self-tests the checks, runs them on `dist/`, and runs the Previz port
test when it can read the tool's repository. Run the same locally before pushing:

```bash
npm ci && npm run build         # the checks read dist/: build first
cd _tools && npm ci
npm run check                   # all seven checks, on dist/
node check.mjs --only contrast  # just one
node check.mjs --list           # their names
node check.mjs --root <dir>     # check another folder
node selftest.mjs               # prove the checks still catch their defects
```

The contrast check and its self-test render pages in Chromium. If Playwright's
own browser is not installed, point them at one that is:
`CHROMIUM_PATH=/path/to/chrome npm run check` (the same for `node selftest.mjs`).

| Check | Catches |
|---|---|
| `html-structure` | unbalanced tags, duplicate ids — an unclosed `<div>` blanked two PT pages in production; the shared files' `?v=` missing or different between pages |
| `links` | internal links and assets that do not resolve |
| `parity` | a page missing in one of its languages (five, or EN and PT for `legal.html`), `hreflang` that does not point at the right files, a form on a DE/FR/ES page or a missing `.no-form` block in its place, and page CSS or JavaScript that differs from English |
| `contrast` | text below its WCAG AA threshold, measured in a browser |
| `shared-logic` | reveal or mobile-menu logic pasted back into a page |
| `base-css` | shared rules still sitting inline, so `base.css` has gone stale |
| `brand` | a rounded corner, a shadow, a blur or `backdrop-filter`, a typeface other than the two tokens, a raw colour outside the `:root` block of `base.css` |

The `brand` check reads `base.css`, `site.css`, `fonts.css`, every page's
`<style>` and every `style="…"` attribute. It does not read inline `<svg>`
icons or the files in `images/` (the service icons and gradients stay as they
are), nor anything inside `url(…)`. The exact rule is in the comment at the top
of `_tools/checks/brand.mjs`.

`selftest.mjs` builds a fixture site with one deliberate defect per check and
asserts each check fires on it and stays quiet on a clean one. A check that
never fires reports green and gets believed, which is worse than no check.

Two more tools prove a change did what it should:

```bash
node _tools/compare-build.mjs --ref <commit>      # every built page against the page at a git ref
node _tools/compare-build.mjs --ref <commit> --page about.html   # one page, every difference
node _tools/previz-port-test.mjs <tool checkout>  # the Previz tool's own tests on the site's port
```

The compare ignores what a browser ignores (attribute order, quoting, `&amp;` vs `&`, extra
whitespace) and reports everything else. Use it to show that a refactor changed nothing a
visitor gets.

### Generated brand assets

Three scripts make the brand image files. They are run by hand and their output
is committed in `public/images/`; nothing runs them in CI, and the same input always gives the
same file.

```bash
cd _tools
node patch.mjs      # Patch and Pixel Field tiles in public/images/patterns/ (--seed N for another Patch)
node grain.mjs      # the sand grain tile, public/images/grain-tile-512.png
node og.mjs         # Open Graph images in public/images/ (run grain.mjs first; needs Chromium, CHROMIUM_PATH works here too)
```

### What CI cannot do

These still need a human, and are worth doing after any visual change, on the built site:

- the page at 375px and 1440px wide with the mobile menu open, in each of its languages
  (EN, PT, DE, FR, ES; legal in EN and PT)
- the page with JavaScript disabled — content must still be reachable
- a form submitted with a malformed email, and with the network offline
- whether the result actually looks right

```bash
npm run build && (cd dist && python3 -m http.server 8000)     # then browse http://localhost:8000
```
