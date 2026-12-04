# CR5: Copy review, Field Notes hub, template and article

## Changelog
#### Changed
- **Field Notes hub** (`field-notes/index.html`, `pt/`): when a filter has nothing in it, the page
  now says "Nothing in this category yet" / "Ainda não há nada nesta categoria", the same in both
  languages, with no date or launch promise (#38). The description (page, search and sharing) is
  one plain line without "and the thinking behind the work". "Case studies" / "Casos de estudo"
  in sentence case. In Portuguese the card date reads "agosto de 2026" and "excepção" is
  "exceção".
- **Article** (`field-notes/portugal-events.html`, `pt/`): two of the four "not X, it is Y" turns
  are now plain statements (the half-budget line and "decide the type first"). In Portuguese:
  current spelling (exceção, tetos, ações, diretamente, exatamente; "redacção" stays inside the
  quoted law title), "25 %", curly quotes, "Abre a 1 de setembro", two clumsy phrases fixed ("uma
  condição a que volto mais à frente", "não me cabe a mim dá-lo"), and the closing note now says
  "Confirma" so the whole piece uses "tu". Facts, figures, dates, the citation and the ending are
  unchanged.
- **Article template** (`field-notes/article-template.html`, `pt/`): the "Case study" tag example
  in sentence case; PT placeholder "O corpo do artigo começa aqui." The ending is unchanged (D43).

## Roadmap
CR5, built: Field Notes hub, template and article rewritten to `_docs/VOICE.md` (rows N1–N4,
P1, E1–E3 of `_docs/COPY_REVIEW.md`), EN and PT; closes #38.

## Pending: test lines (section 2)
- Open Field Notes in both languages, click "Case studies": the message should say there is
  nothing in this category yet, with no date.
- Read the Portugal Events article in Portuguese: the note at the end should address the reader
  as "tu", like the rest of the piece.

## Pending: new questions (section 3)
- **Thousands separator in the English article.** It writes "500.000 €", "40.000 €" (the
  Portuguese style); VOICE.md §4a says English uses "500,000 €". Left as it is because the
  article's numbers are frozen in this set and the template's example uses "1.000 €" on purpose
  or by habit. Options: commas in EN (article + template example), or keep the dot everywhere.
- **Template ending** (P1): "Working on a production? Let's talk." / "A trabalhar numa
  produção? Fale connosco." is a rhetorical opener plus "Let's talk" (VOICE.md 3a/3b). Left (D43,
  endings stay as they are). Re-ask with WW3.
- **Article date label** "23 AUG 2026" / "23 AGO 2026" is an abbreviated, upper-case date while
  the hub card says "August 2026" / "agosto de 2026". Left (data style). Options: keep, or "23
  August 2026" / "23 de agosto de 2026" in both places.

## Session prompt
none (CR5 was run from the Dispatcher's message; `_docs/SESSION_PROMPTS.md` has no CR5 section)
