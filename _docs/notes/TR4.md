# TR4: Spanish (es/)

## Changelog

For `## v1.65 — December 2026`, set heading "Languages: German, French and Spanish (TR1–TR5)",
section "TR4: Spanish":

#### Changed

- Every page in `es/` is now in European Spanish (es-ES, "usted"), translated from the v1.64
  English text: Home, Services, About, Find your fit (the quiz, with its questions, answers and
  results), Resources, Field Notes (hub, the Portugal Events article and the article template),
  404, Thank you and Check your inbox. This covers visible text, titles, meta and social
  descriptions, image `alt` text, JSON-LD text (`inLanguage: es-ES`), screen-reader labels, the
  Field Notes filters and empty message, and the no-form blocks (GLOSSARY §3).
- The `noindex` placeholder line is gone from every `es/` page, so search engines can list the
  Spanish pages. Pages that were `noindex, nofollow` in English still are.

## Roadmap

TR4 built (v1.65): `es/` translated into Spanish (Spain), following `_docs/GLOSSARY.md` and
`_docs/VOICE.md`. Structure, ids, classes, links, CSS and quiz logic are unchanged (the `parity`
check compares them with English).

## Pending: test lines (section 2)

- Languages (TR4): on a phone, open `/es/`, open the menu and check every label fits; take the quiz
  (Descubra su servicio) to a result and tap "Ver el servicio en detalle".
- Languages (TR4): on `/es/field-notes/`, tap "Casos prácticos": the line "Todavía no hay nada en
  esta categoría." appears.
- Languages (TR4): have a Spanish speaker from Spain read Home, Services and the Field Note once.

## Pending: new questions (section 3)

- Terms not in GLOSSARY.md that TR4 chose (for TR5 to confirm and add): nav "Sobre nosotros"
  (About), "Empezar" (Get started), "Iniciar una conversación" (Start a conversation), "Leer más",
  "Ver servicios"; engagement modes "Dirección del diseño", "Apoyo al diseño", "Programación y
  operación in situ", "Programación en preproducción", "Arquitectura completa", "Auditoría y
  revisión", "Ciclo de producción completo", "Dirección el día del evento"; "in situ" (on-site),
  "visita técnica" (site visit), "hoja de patch", "intercom" (comms), "pasada" (run-through),
  "pista de claqueta" (click track), "Regiduría" (show caller as a service role), "Producción
  técnica" (technical producer); Field Note: "gasto subvencionable", "base subvencionable",
  "candidatura", "partida", "días naturales" / "días hábiles", "caso práctico", "cartel".
- Gender: "Production Manager" under the About quote became "Dirección de producción" (neutral role
  name); on Services, the customer's own words "Our operator is new" kept the generic masculine
  («Nuestro operador es nuevo»). Assumed: fine.
- Field Note numbers: EN writes "500.000 €"; ES follows GLOSSARY ("500 000 €", "25 %"). Format
  only, same numbers.
- Field Note social image alt: keeps the English line on the image, in quotes (as the site's main
  OG alt does); PT has its own image. Same open question as TR1's.
- The developer comment inside `es/field-notes/article-template.html` stays in English (PT
  translated it). Assumed: fine, visitors never see it.
- The hidden founder block on About (`display:none`) was translated too, so the page has no English
  left if it is ever shown.

## Session prompt

TR4 (no section in `_docs/SESSION_PROMPTS.md`: the Dispatcher's message carried the prompt; none
removed).
