# AS3: the tools and utility pages as Astro pages

Worker notes for the Astro migration set (branch `claude/as3-tools-utility`, from `origin/astro`;
the dispatcher merges it into `astro`). How it all works: [`_docs/ASTRO.md`](../ASTRO.md).

## Changelog

#### Changed
- Converted to Astro pages with the shared layout, in every language they exist in:
  `quiz.html` and `tools/previz-maturity/index.html` (EN, PT, DE, FR, ES), `legal.html` (EN, PT),
  `404.html`, `thank-you.html`, `check-your-inbox.html` (EN, PT, DE, FR, ES). 27 pages; their
  `public/` copies are deleted.
- The quiz's and the Previz tool's inline scripts and the Previz content JSON are `is:inline`
  and byte-identical to `main` (checked block by block, not only through the compare).

#### Added (shared files, additive only)
- `Layout.astro`, four optional props, each defaulting to the old output:
  `navStyle` (`'reduced'` for thank-you and check-your-inbox), `rootRelative` (404),
  `quizLabel` (PT legal), `endNewline` (Previz tool pages). One new slot, `end`, after
  `</footer>`, for the scripts the quiz and the Previz tool keep after the footer (the
  port test expects the screens script right before `</body>`).
- `src/i18n/*.json`: a new top-level section `"as3": { "backHome": … }` (the reduced nav's
  "Back to home" link). No existing key moved or changed.
- `_docs/ASTRO.md`: the four props and the `end` slot in "The layout".

The legal switcher needed nothing new: the existing `langs={['en','pt']}` writes the EN/PT
switcher, `hreflang` and `og:locale:alternate`.

The home page's built bytes are unchanged by the layout edits (`cmp` against a build of
`origin/astro`: same bytes in all five languages).

## Compare (AS3 proof)

`node _tools/compare-build.mjs` against `origin/main`:
**32 identical** (the 27 AS3 pages + the 5 home pages), 0 differ, 32 not converted yet (all the
same bytes as `main`), 0 missing, 0 new; 62/62 other files present.

## Checks

- `npm ci && npm run build`: 32 pages built, no warnings.
- `CHROMIUM_PATH=/opt/pw-browsers/chromium npm run check`: all 7 passed.
- `node selftest.mjs`: 44/44 passed (with `CHROMIUM_PATH` set; without it the contrast self-test
  can't find the browser Playwright expects, a container issue, not the code).
- **`_tools/previz-port-test.mjs` not run here**: attaching `RenaissanceApe/MarurityQuadrant` was
  refused in this session. Its three regexes (content JSON, engine block, screens script before
  `</body>`) all match the built pages, and the script blocks are byte-identical to `main`'s, so it
  should pass; **the dispatcher needs to run it**.
- Browser, `dist/` served with a 404 fallback like GitHub Pages: every converted page in each of
  its languages at 375 and 1440 px, with JavaScript on and off (108 loads), the mobile menu opened
  on every page that has one. No page errors, no failed requests, no horizontal scroll, **zero
  off-origin requests**. The quiz runs to its result and the Previz tool to its result in all
  five languages. `/missing/deep/page.html` serves the 404 page fully styled (root-relative assets).

## Pending: test lines (section 2)

- On `astro`: build, serve `dist/`, open `/quiz.html` and `/tools/previz-maturity/` in each
  language and run each to a result; open `/thank-you.html` and `/pt/legal.html`; open a missing
  URL two folders deep and see the styled 404.

## Pending: new questions (section 3)

- **PT nav label on the legal page.** `pt/legal.html` says "Qual é o meu serviço?" where every
  other PT page says "Descubra o seu serviço". Kept as it is with `quizLabel`; unify later
  (drop the prop) if the owner agrees.
- **Trailing newline on the Previz pages.** Only the five Previz pages end with a newline after
  `</html>`; kept with `endNewline`. No visible effect; can be dropped together with the oddity
  above in a later clean-up.
- **404's description and og:description differ by a full stop** ("…Lumen and Pixel." vs
  "…Lumen and Pixel"), in every language. Kept with `ogDescription`.

## Found, not changed

- **Nice to have:** the reduced nav's "Back to home" link is hidden at 375 px (CSS), so on a phone
  thank-you and check-your-inbox show only the logo and the switcher in the bar. The page's own
  "Back to home" button covers it. Same as on the live site.

## Needs your decision

The three questions above, and the previz port test, which this session could not run.

## Session prompt

None: `_docs/SESSION_PROMPTS.md` has no Astro section.
