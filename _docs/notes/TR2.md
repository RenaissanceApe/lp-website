# TR2: German (de/)

## Changelog

For `## v1.65 — December 2026`, under the set heading "Languages: German, French and Spanish
(TR1–TR5)", section "TR2: German":

#### Changed

- Every page in `de/` is now in German (de-DE, "Sie"), translated from the English text of the
  copy review (v1.64): Home, Services, About, Find your fit (the quiz, with its questions, answers
  and results), Resources, Field Notes, the Field Note on Portugal Events, the article template,
  404, and the two confirmation pages. The nav, mobile menu, footer, page titles, descriptions,
  social-card text, image `alt` text, screen-reader labels and JSON-LD are German too.
- German pages no longer carry the placeholder `noindex`, so search engines can list them (the
  quiz, 404, the confirmation pages and the article template keep their own `noindex, nofollow`).
- The no-form blocks on Home and About use the glossary's German lines; the words around them now
  speak of the English page, not of a form on this one.
- Nav labels: Leistungen · Über uns · Field Notes · Welcher Service passt? · Jetzt anfragen. They
  fit the bar at 920 px.

## Roadmap

TR2 built (v1.65): `de/` translated, every page; `noindex` placeholder removed.

## Pending: test lines (section 2)

- Languages (TR2): open `/de/` on a phone and on a laptop. Read the Home page top to bottom: it
  should read like a German studio wrote it. Open the menu: five German entries, DE underlined.
- Languages (TR2): on `/de/quiz.html`, answer the four questions: the result names a service and
  a mode in German, and "Gespräch beginnen" lands on the German About page's notice.
- Languages (TR2): on `/de/field-notes/index.html`, tap "Fallstudien": the line "In dieser
  Kategorie gibt es noch nichts." appears; tap "Alle": the article comes back.

## Pending: new questions (section 3)

- The client quote on About ("We've never had a load-in this clean.") is shown in German
  („So sauber lief ein Aufbau bei uns noch nie.“). Keep it translated, or show the English
  original (a quotation)? Assumed: translated, as PT does.
- About's English source disagrees with itself: the meta description calls Ricardo a "technical
  director", the og/twitter description a "lighting designer". The German follows each as
  written. Which is right? (Fix in EN and every language.)
- Services: "Design-led value engineering" is rendered „Kostenoptimierung vom Design her … pro
  eingesetztem Euro" ("per unit of cost" → "per euro spent"; no new number). Acceptable?
- Field Note: "Veranstalter" (promoter) stays in the usual masculine trade form; the glossary asks
  for neutral forms. Assumed fine for a trade term; TR5 to confirm.
- Field Note date shows as "23. AUG. 2026" (upper case like EN and PT); usual German is
  "23. Aug. 2026". Assumed: keep the site's display style.

## Terms for GLOSSARY (TR5 to add)

| EN | DE |
|---|---|
| Get started (nav button) | Jetzt anfragen |
| Read more · Read more about X | Mehr erfahren · Mehr zu X |
| Ask about X | Anfrage zu X |
| Explore services | Leistungen ansehen |
| Start a conversation | Gespräch beginnen |
| Back to home | Zur Startseite |
| Resources | Ressourcen |
| Privacy · Terms · Cookies (footer) | Datenschutz · Nutzungsbedingungen · Cookies |
| Skip to main content | Zum Inhalt springen |
| Service 01 (eyebrow) | Leistung 01 |
| Design Lead · Design Support | Design-Leitung · Design-Unterstützung |
| On-Site Programming & Operation · Pre-Production Programming | Programmierung & Betrieb vor Ort · Programmierung in der Vorproduktion |
| Full Architecture · Audit & Review | Komplette Architektur · Audit & Prüfung |
| Full Production Cycle · Show-Day Direction | Kompletter Produktionszyklus · Leitung am Showtag |
| pre-production | Vorproduktion |
| site visit | Ortsbesichtigung |
| discovery call | Erstgespräch |
| business day | Werktag |
| case study · article (Field Notes tags) | Fallstudie · Artikel |
| read time | Lesezeit |
| patch sheet | Patch-Liste |
| department (crew) | Gewerk |
| in-house venue system / technicians | Haustechnik |
| point of contact | Ansprechperson |
| eligible cost | förderfähig |
| store · Academy | Shop · Akademie |
| Trusted by (client logos) | Kunden |

## Session prompt

TR2 (no section in `_docs/SESSION_PROMPTS.md`: the Dispatcher's message carried the prompt; none
removed).
