# PQ1: Previz maturity tool, brought onto the site

## Changelog
#### Added
- **The Previsualization Maturity Assessment** at `/tools/previz-maturity/`, with mirrors in `pt/`,
  `de/`, `fr/` and `es/`. Twelve questions plus up to four follow-ups; the result (level, band,
  archetype, quadrant plot, three sub-scores, what holds you back, the next move) shows on screen
  with no email. Ported from the tool's own repository (MaturityQuadrant, SPEC v1.1) to one static
  page per language, like `quiz.html`: no React, no build, the content carried in the page.
- The answers live in the page address (`#l=…&a=…&q=…`), so a refresh, the back button and a
  copied link all come back to the same place. The language switcher carries them across.
- **Result card**: a 1200×630 PNG drawn in the browser from the site's own colours and fonts.
- `_tools/previz-port-test.mjs`: re-runs the tool's own unit tests against the port (56 cases).

All five pages are `noindex`, not in `sitemap.xml` and not linked from anywhere yet (PQ3). DE, FR
and ES carry the English text for now (PQ2 translates them).

#### Removed (from the tool, on purpose: D-1205-W12)
- Sending anything: `/api/submit`, the anonymous filing, the email capture and its retry queue.
  The page makes no request at all beyond its own files.
- The tool's Nunito and Space Mono files: it uses the site's `fonts.css`.

## Roadmap
| PQ1 | Built: the tool at `tools/previz-maturity/` in five languages, engine ported faithfully and
checked by the tool's own tests (`_tools/previz-port-test.mjs`), nothing sent, result and card in
the browser. noindex until PQ3. |

## Pending: test lines (section 2)
- Open `/tools/previz-maturity/` on a phone, answer every question, and check the result reads well.
- On the result, press "Download your result card" and open the PNG.
- Copy the address on the result screen into another browser: the same result should appear.
- Switch to PT mid-assessment: the answers should stay.

## Pending: new questions (section 3)
- **Size, sector and goals questions.** They fed the anonymous filing, which W12 dropped; nothing
  reads them now. Keep them (faithful port, assumed) or drop them in PQ2 to make the sheet three
  questions shorter?
- **The tool's repository** still describes `/api/submit`, email capture and Cloudflare Pages.
  Archive it, or mark the site as the live copy?

## Session prompt
none (no PQ prompt in `_docs/SESSION_PROMPTS.md`)
