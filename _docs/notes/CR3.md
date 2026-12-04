# CR3: Copy rewrite, Services and About

## Changelog
#### Changed
- **Services** (`services.html`, `pt/services.html`): the copy now follows the voice guide
  (`_docs/VOICE.md`). Most em dashes are gone (51 per language before; the ones left are inside the
  visitors' own quoted questions). "Not X but Y" flourishes, rhythm triplets and "-ing" tails are
  cut; two sales-deck headings are plain now ("Systems in sync", "Infrastructure, planned from the
  start"). Labels and headings are in sentence case, except the service names and the eight
  engagement names, which stay as the quiz shows them (#88). British spelling (synchronise,
  visualisation); "grandMA2/grandMA3" and "Art-Net" as their makers write them; "pre-viz" and
  "timecoded" as in the glossary. The closing box says "four questions" (the quiz's real number)
  instead of "a few quick questions". The share descriptions now write "Show Control &
  Automation" like the page.
- **Services, Portuguese only:** the three service headings that were still in English now show the
  Portuguese names (Design de Espetáculo, Arquitetura de Sistemas, Direção Técnica). The English
  sentence about lighting control networks is translated. "show" becomes "espetáculo" and "load-in"
  becomes "montagem" in running text (glossary); Brazilian forms ("gambiarras", "roteamento",
  "qual serviço") and calques ("tomar uma decisão confiante", "Transportamos caminhos de sinal",
  "Chamador de Show") are fixed; the "Ask about…" links use the infinitive.
- **About** (`about.html`, `pt/about.html`): the three off-voice lines from #41 are rewritten: the
  opening quote speaks as the studio, without "my passion"; "world-class" (PT "excelência… de
  classe mundial") is gone; the contact heading is "Let's start with a conversation." (PT
  "Comecemos por uma conversa.") instead of "Let's make something great." Also: "the only metric
  that truly matters" loses "truly", "a signal flow that actually worked" loses "actually",
  value titles are in sentence case, "Company / Organisation", and the form placeholders are a
  neutral local example (Ana Costa, Production company, ana@example.com). In Portuguese, the PT
  value title now matches the English ("Clareza antes da complexidade"), the label reads
  "Trabalhamos com clientes" next to "Sediados em", and the quote is credited to the "Gestor de
  Produção" like the English "Production Manager". Consent text, the "By submitting" notice, field
  names and values, the client's quote and the hidden founder section are unchanged.

## Roadmap
CR3, built: Services and About rewritten to `_docs/VOICE.md` in both languages; every "fix" row
for these pages in `_docs/COPY_REVIEW.md` (S1–S27, A1–A14) done except A8 (owner's fact) and the
Title Case of the eight engagement names (#88). Closes #41.

## Pending: test lines (section 2)
- Read Services top to bottom in Portuguese: no English left except the kept trade terms (rig,
  rider, briefing, timecode, plot, patch, click track, show caller, ficheiro de show).
- On About, read the three #41 lines (opening quote, first paragraph, contact heading) in both
  languages and say whether they sound like the studio.

## Pending: new questions (section 3)
- **About opening quote (#41).** It was the founder speaking ("my passion"). Assumed: the studio
  speaks ("Design, lighting and video are what we do. Exploring and creating are what we enjoy
  most."). Other option: keep it first person and attribute it to the founder once the founder
  section (#42) is published.
- **About contact heading.** Assumed: "Let's start with a conversation." (it matches the "Start a
  conversation" buttons that link to it). Other option: "Tell us about the show."
- **Engagement names in Title Case (#88).** Kept as they are, on Services and in the quiz, so both
  show the same names; PT "Direção no Dia do Show" also kept for that reason. One follow-up PR
  should change both pages together.
- **"load-in" on PT About.** Kept "load-in" on that page because the client's quote, which is
  frozen, uses it; Services uses "montagem".

## Session prompt
none (CR3 was run from the Dispatcher's message; to be confirmed by the release worker)
