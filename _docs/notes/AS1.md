# AS1: Astro foundation and the home page in five languages

Worker notes for the Astro migration set (branch `astro`, not `test`: this set takes no PRs; the
dispatcher merges `claude/as1-foundation` into `astro` itself). Everything about how it works is
in [`_docs/ASTRO.md`](../ASTRO.md).

## Changelog

#### Added
- An Astro build (Astro 7.4.14, `output: 'static'`, `build.format: 'preserve'`, no
  integrations, no adapter, no client framework). `npm run build` writes the site to `dist/`.
- `src/layouts/Layout.astro`: the one layout. It writes the `<head>` in the README order, the
  nav, mobile menu, language switcher and footer, from one strings file per language
  (`src/i18n/en.json` … `es.json`). Page `<style>` and `<script>` blocks pass through untouched
  (`is:inline`).
- The home page in EN, PT, DE, FR and ES as Astro pages (`src/pages/index.astro`,
  `src/pages/<lang>/index.astro`), with the newsletter form unchanged.
- `_tools/compare-build.mjs`: compares each built page with the old static page at a git ref
  and says *identical*, *differs*, *not converted yet* or *missing*.
- `.github/workflows/deploy.yml`: publishes `dist/` to GitHub Pages. Runs only by hand; inactive
  until the owner switches Pages to "GitHub Actions" at the cutover.
- `_docs/ASTRO.md`: the layout of the project, the recipe for converting a page, the commands,
  the cutover and the Cloudflare step.

#### Changed
- Every static file and every page not yet converted moved to `public/`, at the same served
  path. Astro copies `public/` into `dist/` as it is.
- The 7 checks read `dist/` (default in `_tools/checks/lib.mjs`; `check.mjs --root` or
  `SITE_ROOT` for another folder). No check was loosened; the self-test is unchanged.
- CI builds the site, runs the compare, then the self-test and the checks on `dist/`.
- `extract-base-css.mjs --check` reads `dist/`; its rewrite mode no longer runs without
  `SITE_ROOT`. `og.mjs`, `grain.mjs`, `patch.mjs` write into `public/images/`;
  `previz-port-test.mjs` reads the built tool pages.

## Roadmap

**AS1** built: Astro scaffold at the root, one layout with per-language strings, the home page
in five languages coming out identical to the static pages, `compare-build.mjs`, the checks on
`dist/`, a deploy workflow kept off, and `_docs/ASTRO.md` (the recipe AS2–AS4 follow).

## Dependencies

- **Direct:** `astro` 7.4.14, the only entry in `package.json`. The root `package-lock.json`
  pins 264 packages, all of them Astro's own dependencies, 88 of them optional and
  platform-specific (esbuild, rollup and the image library's binaries for other systems; npm
  installs only the ones for the machine it runs on).
- Nothing else was added. `_tools/package.json` is unchanged (Playwright, PostCSS).
- Requires Node 22.23 or later (Astro 7's engine field). CI's `node-version: '22'` resolves to the
  latest 22.x.

## Compare (AS1 proof)

`node _tools/compare-build.mjs` against `origin/main` (f55f45b, v1.66):
5 identical (`index.html`, `pt/`, `de/`, `fr/`, `es/index.html`), 0 differ, 59 not converted yet
(all copied from `public/` with the same bytes as `main`), 0 missing, 0 new; 62/62 other files
present. No remaining differences to justify.

The comparer was tested against deliberate changes: a changed word, a removed space between
inline elements, a changed attribute value, a CSS change, a nbsp for a space and two head tags
swapped are all reported; attribute order, `&amp;` vs `&` and extra whitespace are not.

## Pending: test lines (section 2)

- On the `astro` branch: `npm ci && npm run build`, then `(cd dist && python3 -m http.server 8000)`
  and open http://localhost:8000/ and /pt/, /de/, /fr/, /es/: the home page looks as it does on
  the live site, the menu opens on a phone, the newsletter form is there in EN and PT.

## Pending: new questions (section 3)

- **The root Markdown files stop being public at the cutover.** GitHub Pages serves
  `/CLAUDE.md`, `/CHANGELOG.md`, `/DESIGN.md`, `/INTAKE.md`, `/README.md` today (CLAUDE.md says
  so). They are not pages, so AS1 leaves them out of `dist/`. Options: leave them out (assumed),
  or copy them into `public/`.
- **PT nav label differs between pages.** `pt/legal.html` says "Qual é o meu serviço?" where
  every other PT page says "Descubra o seu serviço". The layout uses one label per language, so
  converting the legal page (AS2–AS4) will change it to "Descubra o seu serviço" unless the owner
  says otherwise. Assumed: the home page's label is the right one.
- **Rollback at the cutover.** After `astro` merges into `main`, switching Pages back to "Deploy
  from a branch" is not enough, because `main` no longer has the static files: the rollback is
  reverting the merge. ASTRO.md, "Cutover", says so; the owner may want a tag on `main` before
  the merge.
- **Cloudflare URL handling (#5).** Workers Static Assets by default redirects `/about.html` to
  `/about`; keeping today's URLs needs `html_handling: "none"`, which then stops serving
  `/about` without the extension (GitHub Pages serves both today). Decide at that step.

## Found, not changed

- **Nice to have:** `thank-you.html` and `check-your-inbox.html` (all languages) have a reduced
  nav without "Find your fit" and "Get started"; `404.html` uses root-relative asset paths
  (`/images/…`); articles put `og:type` after the Twitter tags. The layout will need a prop for
  each when those pages are converted (noted in ASTRO.md, "The layout").
- **Nice to have:** `pt/quiz.html` writes its skip link and CTA with character references
  (`Come&#231;ar`); the compare treats them as the same text, so converting it changes nothing
  visible.

## Needs your decision

The four questions above. Everything else followed the brief.

## Session prompt

None: `_docs/SESSION_PROMPTS.md` has no Astro section.
