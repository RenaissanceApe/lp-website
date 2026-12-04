# CR6: Copy review, read-through and telltale hunt

## Changelog
#### Changed
- **Navigation, Portuguese pages:** the quiz link in the top bar and the mobile menu now reads
  "Descubra o seu serviço", the name the quiz page, its title and its buttons already use (it said
  "Qual é o meu serviço?"). Changed on every PT page that carries it except `pt/legal.html`, which
  is outside this set. English nav, mobile menu and footer text were already consistent and are
  unchanged.
- **Services** (EN and PT): in the Show Control "Where we intervene" table, the situation label
  "Spectacular moments" / "Momentos espetaculares" is now "Big reveals" / "Grandes revelações",
  matching the visitor's quote beside it ("We want the reveal…").
- **Home** (EN and PT): the hidden screen-reader label on the second "Read more" link names the
  service in full, as written everywhere else ("Show Control & Automation" / "Controlo de Cena &
  Automação"; it said "Show Control and Automation" / "Controlo de Cena").
- **Find your fit** (EN): the Design Lead result says "handover", the word Services uses for the
  same step (it said "handoff").
- Read-through of every page except legal, EN and PT: the telltale list in `_docs/VOICE.md` §3
  now finds nothing that isn't justified (see the CR6 PR, "Telltale hunt").

## Roadmap
CR6, built: read-through of the whole site in each language for consistent terms and tone, and a
telltale-only pass; the last leftovers fixed and the PT nav label aligned. The copy review (CR1–CR6)
is complete apart from the owner's open decisions and #88.

## Pending: test lines (section 2)
- Open any Portuguese page at desktop width and on a phone with the menu open: the quiz link reads
  "Descubra o seu serviço", on one line.
- Services, Show Control, "Where we intervene": the fourth row is "Big reveals" / "Grandes
  revelações".

## Pending: new questions (section 3)
- **`pt/legal.html` nav.** It still says "Qual é o meu serviço?" because legal pages were outside
  this set (#28, PR #83 also edits them). Assumed: the next PR that touches `pt/legal.html`
  changes those two lines (issue filed).
- **About, "Within 1 business day" (label) beside "within one business day" (sentence).** Both are
  allowed by VOICE.md (V11 numerals for measured things; the label is a data line). Left as it is.
  Options: numerals in both, or keep.
- **VOICE.md §3c grep list** misses "spectacular", "stunning" is listed but its forms ("stunned")
  are not telltales. Suggest adding `spectacular|magic` to the EN grep line when VOICE.md next
  changes (not edited here: shared doc, CR1's file).

## Session prompt
none (CR6 was run from the Dispatcher's message; `_docs/SESSION_PROMPTS.md` has no CR6 section,
to be confirmed by the release worker)
