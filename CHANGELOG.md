# Lumen and Pixel — Website Changelog

Tracks locked-in changes to lumenandpixel.com.
Brainstorming and exploratory discussions are excluded.
Format: version → date → what changed and why.

---

## v1.7x — (cutover date) — Astro

> **Draft: number and date set at cutover.** This section ships with the PR `astro` → `main`;
> the Dispatcher gives it the next free version and the day of the merge.

### The site is now built with Astro

What a visitor sees: nothing changes. Every page, in all five languages, has the same address,
the same text, the same look, the same forms and the same behaviour as before; a comparison of
every page against the old site found no difference a browser would show. The site still makes
no request to any other website when a page loads.

What changes is how the site is made. Until now every page was a complete hand-written file, so
the top of the page, the menu and the footer were copied into more than sixty files and had to be
changed in all of them at once. Now a tool called Astro assembles the pages: the menu, footer and
page header are written once, with their text in one file per language, and each page holds only
what is its own. Astro turns this into plain web pages (the folder `dist/`), which is what goes
live. It adds no software to the pages themselves.

#### Changed

- **How the site goes live.** A merge into `main` now runs an automatic job
  (`.github/workflows/deploy.yml`) that builds the pages and publishes them to GitHub Pages,
  within a few minutes, as before. The owner switched GitHub Pages' source to "GitHub Actions"
  for this, at the moment of the merge. The old static files are kept on the branch `pre-astro`
  for a fast rollback (`_docs/ASTRO.md`, "Rollback").
- **Where pages live.** Pages are in `src/pages/` (`about.astro`, `pt/about.astro` …); the shared
  menu, footer and page header in `src/layouts/Layout.astro`, with their words in
  `src/i18n/<lang>.json`. Stylesheets, scripts, fonts, images and the sitemap are in `public/`,
  unchanged.
- **Field Notes articles** are now one Markdown file per article per language
  (`src/content/field-notes/`): the article page, its card on the hub, its share tags and its
  search-engine data all come from that one file. How to add one: `_docs/ASTRO.md`,
  "Adding a Field Note".
- **The checks** run on the built pages, so they judge exactly what visitors get. CI also builds
  the site, compares every page with `main`, and runs the Previz tool's own tests when it can
  read the tool's repository.
- **`CLAUDE.md` and `README.md`** describe the Astro project: where things live, the commands,
  and the same rules as before. One rule is added: Cloudflare must not inject scripts into the
  pages (#112).
- **No longer published:** `CLAUDE.md`, `CHANGELOG.md`, `DESIGN.md`, `INTAKE.md` and `README.md`
  were readable on the website because GitHub Pages published every file in the repository; they
  are not part of the built site. The `_tools/` and `_docs/` folders stay unpublished, now
  because they are not in the build rather than because of a GitHub Pages default.

#### Added

- `_docs/ASTRO.md`: how the build works, converting and adding pages, adding a Field Note,
  keeping the branch in step with `main`, the cutover runbook, the later move to Cloudflare
  (#5), and the questions settled at the cutover ("Decide at cutover").
- `_tools/compare-build.mjs`: compares every built page with the page at any git version and
  lists each difference; it proved this migration changed nothing.
- Astro (one package, a build tool only: none of its code reaches the browser). Builds need
  Node 22.23 or later. Astro's usage reporting is switched off in every build.

#### Not changed

- `INTAKE.md`, every form, its fields, honeypot and address; the legal pages' text; the `?v=` on
  the shared files (no shared file changed).

---

## v1.67 — December 2026

### Docs upkeep: the repository's name and the newsletter service

Nothing a visitor sees changes; no page, stylesheet or script is touched, so the `?v=` stays at
1.65.

#### Changed

- **The repository's name (#86).** The repository was renamed from `RenaissanceApe/RenaissanceApe`
  to `RenaissanceApe/lp-website` on 18 Nov. Git still follows the old name, but the GitHub API
  refuses writes on it, so a worker started on it could push but not open its PR. The Dispatcher's
  steps in `_docs/PARALLEL.md` now name `https://github.com/RenaissanceApe/lp-website` as the source
  for every worker session. No other file in the repo still used the old name.
- **Brevo, not MailerLite.** The newsletter moved to Brevo in v1.62 (`INTAKE.md` and the Legal page
  already say so). `CLAUDE.md`, `README.md`, `_docs/PARALLEL.md` and the PR template now say Brevo
  handles email (double opt-in, unsubscribe, sequences) downstream of n8n. Older entries in this
  changelog, `_docs/PENDING.md`'s history and the dated discovery notes keep MailerLite where it was
  true at the time.

Held PRs #83 and #106 take the next free version numbers when they merge.

---

## v1.66 — December 2026

### Previz quadrant: the pre-visualisation maturity assessment (PQ1–PQ3)

What a visitor sees: a free self-assessment at `/tools/previz-maturity/`, in English, Portuguese,
German, French and Spanish, linked from a new card at the top of Resources. Twelve questions (plus
up to four follow-ups) place a team on the four stages of event pre-visualisation and show the
result on screen: level, band, archetype, a quadrant plot, three sub-scores, what holds the level
down and the next move. Nothing is sent anywhere: no form, no email, no request beyond the page's
own files (D16, decided 5 Dec 2026 on lp-ops #148, D-1205-W10 to W12), so `INTAKE.md`, n8n and the
legal pages are unchanged. The shared files did not change, so the `?v=` stays at 1.65. The port,
the copy changes and the second readers' edits are recorded in [_docs/PREVIZ.md](_docs/PREVIZ.md).

### PQ1: the tool brought onto the site

#### Added

- **The assessment** at `/tools/previz-maturity/`, with mirrors in `pt/`, `de/`, `fr/` and `es/`.
  Ported from the tool's own repository (MaturityQuadrant, SPEC v1.1) to one static page per
  language, like `quiz.html`: no React, no build, the content carried in the page.
- The answers live in the page address (`#l=…&a=…&q=…`), so a refresh, the back button and a copied
  link all come back to the same place. The language switcher carries them across.
- **Result card**: a 1200×630 PNG drawn in the browser from the site's own colours and fonts.
- `_tools/previz-port-test.mjs`: re-runs the tool's own unit tests against the port (56 cases).

#### Removed (from the tool, on purpose: D-1205-W12)

- Sending anything: `/api/submit`, the anonymous filing, the email capture and its retry queue.
  The page makes no request at all beyond its own files.
- The tool's Nunito and Space Mono files: it uses the site's `fonts.css`.

### PQ2: in the site's brand and in five languages

#### Changed

- The tool looks like the rest of the site: the same 700 px column, progress bar, option rows,
  back link and Continue button as `quiz.html`. Type follows the DESIGN.md scale (body 16, small
  14, labels in Space Mono caps, the level number at display-xl), labels in sentence case. On
  phones the actions stack and the button runs full width. The "press 1 to 4" hint is hidden on
  touch screens and gives the real number of options (the sector question has 5).
- **Copy, EN and PT**, rewritten to `_docs/VOICE.md`: en-GB spelling (pre-visualisation,
  artefact), "pre-viz" as the glossary writes it, one dash per paragraph, numerals for "3
  minutes", "no email" said once, and Portuguese without a gendered "o" for the reader. No
  question, option meaning or score changed.
- The question header reads "Question 5 of 13", like the quiz, with the stage it measures on the
  right.

#### Added

- **German, French and Spanish.** Every question, option, archetype, result line and button is
  translated (de-DE Sie, fr-FR vous, es-ES usted, `_docs/GLOSSARY.md` terms), and a second reader
  checked each language. The result card is drawn in the page's language.
- All five pages carry the same content block, with every string in all five languages under the
  same keys; only the page's `lang` picks the text. The port test now checks that the content,
  engine and screens script are identical in all five pages, that structure and scoring still
  match the tool's `assessment.json`, and that every string is filled in every language.

### PQ3: connected to the site

#### Added

- **A card for the assessment on Resources**, in all five languages, at the top of the page and
  the full width of the grid, above the store and the Academy (which are unchanged). Its button is
  outlined, so the store keeps the page's one filled green button. The heading uses the short term
  (pre-viz, pré-viz, Pre-Viz, prévisu, previs) so it wraps cleanly at 375 px.
- **Link-preview images** in each language (`images/og/previz-maturity-en.jpg`, `-pt`, `-de`,
  `-fr`, `-es`, from `_tools/og.mjs`), with `alt` text to match.
- The five tool pages in `sitemap.xml`, each with all five alternates and `x-default` (37
  entries, from 32).

#### Changed

- The tool pages are indexable: the `noindex` they carried since PQ1 is gone. Canonical,
  `hreflang` (five languages and `x-default`) and the Open Graph tags were checked on each.
- No nav entry: the nav is shared markup on every page (D134).

#### Checked

- `npm run check` (all seven) and `node selftest.mjs` (44) pass. In a browser, Resources in all
  five languages at 375 and 1440 px, with the menu open and with JavaScript off: the card shows,
  its button opens that language's tool, and nothing scrolls sideways.

---

## v1.65 — December 2026

### Languages: German, French and Spanish (TR1–TR5)

What a visitor sees: the whole site, except the legal pages, now in German, French and Spanish
beside English and Portuguese, at `/de/`, `/fr/` and `/es/`. A five-language switcher sits in the
nav and the mobile menu of every page and goes to the same page in the chosen language. German,
French and Spanish pages carry no form: where English has the contact or newsletter form, they say
the studio replies in English or Portuguese and link to the English form (D19), so `INTAKE.md`, n8n
and the newsletter are unchanged. The legal pages stay English and Portuguese (D20). Nothing loads
from another origin. `base.css` and `site.js` changed, so every page asks for the shared files
with `?v=1.65`. Decisions D17–D20 were taken on 5 Dec 2026 (lp-ops #148, D-1205-W6 to W8).

### TR1: groundwork

#### Added

- `de/`, `fr/`, `es/`: every page except legal, same file names as English (D17, D20). Each
  started as a placeholder copy of the English page with the right `lang`, canonical, `og:url`,
  `og:locale`, `hreflang` and asset paths.
- The language switcher for five languages in the nav and the mobile menu of every page: EN · PT ·
  DE · FR · ES, each pointing at the same page in that language (on `legal.html` and
  `pt/legal.html`: EN and PT only). Each link carries `lang` and `hreflang` and its language's own
  name for screen readers ("DE Deutsch"); the current language is bold and underlined, not only a
  different colour; the slashes are hidden from screen readers; the group is labelled in the
  page's language.
- `hreflang` for all five languages and `x-default` on every page (legal: EN and PT), and the
  matching `og:locale:alternate` tags. `sitemap.xml` lists every indexable page in each of its
  languages, with all alternates (32 entries, from 14).
- The no-form block (D19): where the English page has the contact or the newsletter form, German,
  French and Spanish pages have a `.no-form` block (styled in `base.css`) that keeps the form's
  `id`, says the studio replies in English or Portuguese, and links to the English form. No new
  `lang` or `source_page` value.
- `_docs/GLOSSARY.md`: the studio's terms in German, French and Spanish beside VOICE.md §5, the
  register (Sie, vous, usted), each language's dates, numbers, quotes and punctuation, and the
  fixed lines (language names, the no-form block).
- The `parity` check covers five languages: every page in each of its languages, `hreflang` for
  each pointing at the right file, no `hreflang` for a page that does not exist, legal in EN and
  PT only, no form on a DE/FR/ES page and a `.no-form` block for each English form, and page CSS
  and JavaScript identical to English. Nine new self-tests prove it fires (44 in all).

#### Changed

- The menu button's label follows the page's language: `site.js` keeps the label the markup
  starts with for "open" and reads "close" from the button's `data-label-close` (#95: Portuguese
  pages heard "Close navigation menu" in English after the first tap).
- Between 901 and 1180 px the desktop nav closes up (24 px between links, no slashes in the
  switcher) so five languages and longer German labels fit. Below 600 px the confirmation pages'
  nav drops its "Back to home" text link: the logo is a home link and the card has the same
  button.
- `?v=1.65` on the four shared files in every page (`base.css`, `site.js` changed).
- README: five languages, the no-form block, the parity check's new reach.

### TR2: German

#### Changed

- Every page in `de/` is now in German (de-DE, "Sie"), translated from the English text of the
  copy review (v1.64): Home, Services, About, Find your fit (the quiz, with its questions, answers
  and results), Resources, Field Notes, the Field Note on Portugal Events, the article template,
  404, and the two confirmation pages. The nav, mobile menu, footer, page titles, descriptions,
  social-card text, image `alt` text, screen-reader labels and JSON-LD are German too.
- German pages no longer carry the placeholder `noindex`, so search engines can list them (the
  quiz, 404, the confirmation pages and the article template keep their own `noindex, nofollow`).
- The no-form blocks on Home and About use the glossary's German lines.
- Nav labels: Leistungen · Über uns · Field Notes · Welcher Service passt? · Jetzt anfragen. They
  fit the bar at 920 px.

### TR3: French

#### Changed

- Every page in `fr/` is now in French (fr-FR, "vous"), translated from the v1.64 English: visible
  text, titles, meta and social descriptions, JSON-LD text, alt text, screen-reader labels, the
  quiz's questions, answers and results, the Field Notes filters and empty message, and the
  no-form blocks.
- The placeholder `noindex` line is gone from every French page.
- French typography: a no-break space before `; : ! ?` and inside « ».

### TR4: Spanish

#### Changed

- Every page in `es/` is now in European Spanish (es-ES, "usted"), translated from the v1.64
  English text, with the same reach as German and French.
- The `noindex` placeholder line is gone from every `es/` page. Pages that were `noindex,
  nofollow` in English still are.

### TR5: second reading, checks in the browser, docs

#### Changed

- A second reader went through every page in each language against the glossary and the voice
  guide. German: 25 fixes in six pages (calques such as "bevor sich die Türen öffnen", the
  Technical Direction text where a sentence starting "Sie" read as "you", a leftover
  "Corporate", one en dash for the title separator). French: 54 fixes in six pages (36 missing
  no-break spaces before `:` and `?` on Services, an English "Back to Field Notes" and a
  `{N}` placeholder left in visible text, anglicisms such as "timing", "nodes", "en live").
  Spanish: 6 fixes (newsletter is "Boletín" throughout, "rutas de señal", "visitas técnicas", a
  button in the infinitive). No number, claim or link changed.
- The Field Note's link-preview image in German, French and Spanish shows the article's line in
  that language (`images/og/portugal-events-de.jpg`, `-fr.jpg`, `-es.jpg`, from `_tools/og.mjs`),
  with the `alt` text to match.
- `CLAUDE.md` and `README.md` state the rules for five languages: every page mirrors into `pt/`,
  `de/`, `fr/` and `es/`; legal pages and forms stay EN and PT; the done-checklist and the browser
  check cover each of a page's languages.
- `_docs/GLOSSARY.md` §4: the terms the translators chose (labels, engagement modes, trade terms).

#### Checked

- In a browser, in all five languages: the switcher on every page goes to the same page in each
  language and back; `hreflang` and canonical agree; the no-form links resolve to the English
  form and sign-up; the quiz reaches a result; the Field Notes filters show and hide the empty
  line; 375 px with the menu open and 1440 px; the nav at 920 px without overlap; with JavaScript
  off, the content is shown.

---

## v1.64 — December 2026

### Copy review: every page read against one voice guide (CR1–CR6)

What a visitor sees: the same site, saying the same things in plainer sentences. Every page except
the legal pages was read against a new voice guide (`_docs/VOICE.md`) in English and in
Portuguese: dash asides, "not X but Y" flourishes, rhythm triplets and filler words are gone,
labels and headings are in sentence case, English uses British spelling, and the Portuguese pages
read as European Portuguese, with the English left-overs, Brazilian forms and word-for-word
translations fixed. Where the English and Portuguese pages said different things, they now say
the same. No number, claim, service, call to action, consent wording or form field changed;
`INTAKE.md` is unchanged, no shared file (`base.css`, `site.css`, `site.js`, `fonts.css`) changed,
and nothing loads from another origin.

Not in this set: the legal pages (#28; the open PR #83 also edits them), so `pt/legal.html` still
has the old Portuguese quiz label in its nav (#94); the eight engagement names in Title Case on
Services and the quiz, which change together in one later PR (#88); and **Working with us**
(WW1–WW3), which waits for the owner's facts (D57–D61). Closes #38 and #41. How the copy is
judged from here on: `_docs/VOICE.md`; what was found and where: `_docs/COPY_REVIEW.md`.

### CR1: the yardstick (voice guide and copy inventory)

#### Added

- `_docs/VOICE.md`: the voice guide for the copy review, in short rules you can check. What may
  not change (numbers, claims, services, calls to action, the consent wording, legal pages); the
  voice itself (Brand Book §10, "expert in repose"); a list of words and patterns that read as
  machine-written or as generic marketing, each with what to do instead, and a grep command to
  find them; European Portuguese rules beside the English ones, with Portuguese telltales and
  Brazilian forms; a glossary of studio terms in both languages; and a checklist for each rewrite.
- `_docs/COPY_REVIEW.md`: every piece of visitor copy on every page except legal, EN and PT,
  read against that guide. 90 problems listed by page and by the step that rewrites them
  (CR2–CR5), each with a snippet to find it, the rule it breaks and whether it must be fixed or
  only considered. No page changed in this step.

### CR2: Home, 404, thank-you and check-your-inbox

#### Changed

- **Home (EN and PT):** the four service cards say the same things in shorter, plainer sentences,
  without the dash asides and "every cue, every beat, every transition" rhythm. "Read more" and
  "What we do" are in sentence case. The closing banner is one sentence ("One partner for every
  system on your show") instead of three fragments. The newsletter block names what it is
  ("Newsletter", "Occasional emails from the studio") instead of "Stay in the loop / Keep up with
  the latest news / Sign up today". US "synchronize" is now British "synchronise".
- **Home (PT only):** the social-share description now lists the four services as the English one
  does; "baseado em Portugal" is "sediado em Portugal"; the second service is named in full
  ("Controlo de Cena & Automação"); the hero says "A parte criativa está pronta" and "em todo o
  mundo" (as About does); the quiz button says "Descubra o seu serviço"; the "What we do" heading
  no longer reads as a word-for-word translation; the grammar slip "aterro" is now "aterre"; the
  email placeholder no longer writes "você".
- **404 (EN and PT):** a shorter headline with the same joke, and the broken "never shipped to
  site" is gone. PT: "Error 404" is now "Erro 404", and the closing line no longer assumes a male
  reader.
- **Thank you (EN and PT):** title in sentence case; the page no longer says "message received"
  three times; PT uses "mensagem" throughout instead of "submissão". The reply time now says
  "within one business day", the promise About already makes for the contact form (the only form
  that lands on this page).
- **Check your inbox (EN):** title in sentence case.

### CR3: Services and About

#### Changed

- **Services (EN and PT):** most em dashes are gone (51 per language before; the ones left are
  inside the visitors' own quoted questions). "Not X but Y" flourishes, rhythm triplets and
  "-ing" tails are cut; two sales-deck headings are plain now ("Systems in sync",
  "Infrastructure, planned from the start"). Labels and headings are in sentence case, except the
  service names and the eight engagement names, which stay as the quiz shows them (#88). British
  spelling (synchronise, visualisation); "grandMA2/grandMA3" and "Art-Net" as their makers write
  them; "pre-viz" and "timecoded" as in the glossary. The closing box says "four questions" (the
  quiz's real number) instead of "a few quick questions". The share descriptions now write "Show
  Control & Automation" like the page.
- **Services (PT only):** the three service headings that were still in English now show the
  Portuguese names (Design de Espetáculo, Arquitetura de Sistemas, Direção Técnica). The English
  sentence about lighting control networks is translated. "show" becomes "espetáculo" and
  "load-in" becomes "montagem" in running text; Brazilian forms ("gambiarras", "roteamento",
  "qual serviço") and calques ("tomar uma decisão confiante", "Transportamos caminhos de sinal",
  "Chamador de Show") are fixed; the "Ask about…" links use the infinitive.
- **About (EN and PT):** the three off-voice lines from #41 are rewritten: the opening quote
  speaks as the studio, without "my passion"; "world-class" (PT "excelência… de classe mundial")
  is gone; the contact heading is "Let's start with a conversation." (PT "Comecemos por uma
  conversa.") instead of "Let's make something great." Also: "the only metric that truly matters"
  loses "truly", "a signal flow that actually worked" loses "actually", value titles are in
  sentence case, "Company / Organisation", and the form placeholders are a neutral local example
  (Ana Costa, Production company, ana@example.com).
- **About (PT only):** the value title matches the English ("Clareza antes da complexidade"), the
  label reads "Trabalhamos com clientes" next to "Sediados em", and the quote is credited to the
  "Gestor de Produção" like the English "Production Manager". Consent text, the "By submitting"
  notice, field names and values, the client's quote and the hidden founder section are
  unchanged.

### CR4: Find your fit and Resources

#### Changed

- **Find your fit (EN and PT):** the page title is in sentence case, and the Portuguese page is
  called "Descubra o seu serviço" everywhere (title, sharing preview, no-JS message). The four
  result texts are shorter and plainer: no em-dash asides, no "actually", British spelling
  ("synchronisation", "pre-visualisation") and "program" as the verb. One filler line is gone
  from the Show Control result ("Real-time flexibility is what your situation demands.").
- **Find your fit (PT only):** "Questão" is now "Pergunta", "show" is "espetáculo" and "load-in"
  is "montagem" in running text, and four mistranslations are fixed ("qualquer coisa que se
  movesse", "dotada de pessoal", "quantas vezes toca", "aterro"). Two lines the Portuguese results
  had dropped are back ("not only contribute to it"; "for your suppliers and crew"). The
  questions, answers, scoring and result logic are unchanged.
- **Resources (EN and PT):** one description for search and for sharing (they said two different
  things); a plainer hero ("Templates and training for live production"); the lead is one
  sentence instead of three fragments; labels in sentence case; "who want to go deeper, faster"
  removed. The "Coming soon" label and the "Academy launching soon" button are unchanged.

### CR5: Field Notes hub, template and article

#### Changed

- **Field Notes hub (EN and PT):** when a filter has nothing in it, the page now says "Nothing in
  this category yet" / "Ainda não há nada nesta categoria", the same in both languages, with no
  date or launch promise (#38). The description (page, search and sharing) is one plain line
  without "and the thinking behind the work". "Case studies" / "Casos de estudo" in sentence
  case. In Portuguese the card date reads "agosto de 2026" and "excepção" is "exceção".
- **Article (EN and PT):** two of the four "not X, it is Y" turns are now plain statements (the
  half-budget line and "decide the type first"). In Portuguese: current spelling (exceção, tetos,
  ações, diretamente, exatamente; "redacção" stays inside the quoted law title), "25 %", curly
  quotes, "Abre a 1 de setembro", two clumsy phrases fixed, and the closing note now says
  "Confirma" so the whole piece uses "tu". Facts, figures, dates, the citation and the ending are
  unchanged.
- **Article template (EN and PT):** the "Case study" tag example in sentence case; PT placeholder
  "O corpo do artigo começa aqui." The ending is unchanged (D43).

### CR6: read-through and telltale hunt

#### Changed

- **Navigation, Portuguese pages:** the quiz link in the top bar and the mobile menu reads
  "Descubra o seu serviço", the name the quiz page, its title and its buttons already use (it said
  "Qual é o meu serviço?"). Changed on every PT page that carries it except `pt/legal.html`,
  which is outside this set (#94). English nav, mobile menu and footer text were already
  consistent and are unchanged.
- **Services (EN and PT):** in the Show Control "Where we intervene" table, the situation label
  "Spectacular moments" / "Momentos espetaculares" is now "Big reveals" / "Grandes revelações",
  matching the visitor's quote beside it ("We want the reveal…").
- **Home (EN and PT):** the hidden screen-reader label on the second "Read more" link names the
  service in full ("Show Control & Automation" / "Controlo de Cena & Automação").
- **Find your fit (EN):** the Design Lead result says "handover", the word Services uses for the
  same step (it said "handoff").
- A read-through of every page except legal, EN and PT: the telltale list in `_docs/VOICE.md` §3
  now finds nothing that isn't justified.

v1.63 is reserved for the open PR #83 (the form front door), so this release follows v1.62.

---

## v1.62 — November 2026

### Newsletter moves to Brevo: Legal page and intake contract (lp-ops #65)

What a visitor sees: the Legal page (EN and PT) now names Brevo, not MailerLite, as the service
that runs the newsletter and its confirmation email, in the services list and in the sentence
above it. Brevo is not yet live: this release goes out together with the owner publishing the
Brevo version of n8n workflow v2-01. The forms, their fields, consent wording and redirects are
unchanged; `INTAKE.md` changes only in its "Downstream" note, which says where sign-ups go. The
owner approved switching the newsletter to Brevo on 18 November 2026. Nothing new loads from
another origin: the visitor's browser still only talks to n8n.

---

## v1.61 — November 2026

### Roadmap brought up to date

Nothing a visitor sees changes. `_docs/ROADMAP.md` now records what happened since v1.59: the
repository's new name (`RenaissanceApe/lp-website`), v1.60 (T1) in "Built", PW1 of Proof of work
in progress as draft PR #76 waiting on the owner's four cases, #77 folded into the Legal set, and
a suggested order that finishes PW1 beside the copy review.

---

## v1.60 — November 2026

### Legal page: every outside service named (T1)

What a visitor sees: the privacy section of the Legal page now lists all nine outside services
that handle visitors' data, not four. Added: Cloudflare (it sits in front of the site on every
visit), Notion (stores enquiries and newsletter consent), MailerLite (runs the newsletter and its
confirmation email), Google's Gmail (emails us each new enquiry) and Telegram (alerts us to each
new enquiry). The sentence above the list said the browser contacts these services only when a
form is sent or a link followed; that was not true for Cloudflare, so it now says every page
passes through Cloudflare and GitHub Pages, and that the browser never contacts Notion,
MailerLite, Google or Telegram directly. The owner approved changing these lines. No other
wording changed, no form or field changed, `INTAKE.md` is unchanged, and nothing new loads from
another origin. English and Portuguese changed together.

---

## v1.59 — November 2026

### Contact and enquiry path: fewer steps from reading to asking (CE1–CE3)

What a visitor sees: each service on the Services page now ends with a link to the contact form
with that service already chosen, and the Services close and the Home banner have a "Start a
conversation" button. On a phone, every link to the contact form lands at the top of the contact
section's reply promise, with the booking button in view, instead of skipping past both to the
name field. The form marks its required fields. And the footer on every page now links to
Services, About, Field Notes, Resources and Contact, so a phone visitor with JavaScript off can
reach every main page. No form field, name or value changed, `INTAKE.md` is unchanged, and
nothing loads from another origin. English and Portuguese changed together throughout.

Two proposed steps were not built: CE4 (making "Start a conversation" the filled button on the
quiz result) stays as it is until the owner says otherwise (D52), and CE5 (date, place and size
fields on the form) was declined in favour of a message placeholder in the copy review (D53).
How it works from here on: `_docs/CONTACT.md`.

### CE1: contact links on Services and Home

#### Added

- **Services:** each of the four service sections ends with a link to the contact form with that
  service already chosen ("Ask about Show Design", "Ask about Show Control", "Ask about System
  Architecture", "Ask about Technical Direction"), right after "Two ways to engage".
- **Services close ("Work with us"):** a second button, "Start a conversation", beside "Find your
  fit". It goes to the contact form on About.
- **Home:** the "One partner. Every system. Exactly right." banner now has a "Start a
  conversation" button to the contact form.
- All in Portuguese too. The new buttons are outlined or text links; the page keeps its one green
  button.

### CE3: About's contact section on a phone; required fields marked

#### Changed

- **About, contact section on a phone:** every link to the form (`#contact-form`: the nav's
  "Get started", the quiz result, the Services and Home links) now lands on the reply promise
  ("within one business day") with **Book a discovery call** below it and the form after that,
  instead of skipping straight past both to the name field. With and without JavaScript, EN and
  PT. On wider screens, where the two columns sit side by side, nothing changes.
- **About, contact form:** name, email and message are marked "(required)" / "(obrigatório)" in
  their labels, so a visitor knows before sending. No field, name or wording of the form changed
  otherwise.
- **About, keyboard focus:** following "Get started" on the About page itself now moves focus to
  the form (it stayed on the link before), and arriving from another page focuses the first field
  (it tried a hidden field before and the form kept the focus).

### CE2: a footer that navigates

#### Added

- **Footer, every page (EN and PT):** a row of page links: Services, About, Field Notes,
  Resources, Contact (PT: Serviços, Sobre, Notas de Campo, Recursos, Contacto). "Contact" opens
  the contact form on About. Resources now has a link from every page; until now nothing linked
  to it. A phone visitor with JavaScript off, whose menu can't open, can now reach every main
  page from the footer.

#### Changed

- **Footer layout:** two rows on a wide screen (the name and the page links, then Instagram,
  LinkedIn, Privacy, Terms, Cookies and the copyright); one centred column on a phone. Every
  footer link shows the green underline on keyboard focus as well as on hover.
- `base.css` changed, so every page now loads the four shared files with `?v=1.59`.

---

## v1.58 — November 2026

### Upkeep 2: defects fixed before the copy review (UP0–UP4)

What a visitor sees: very little. The quiz now says what to do when JavaScript is off instead of
showing nothing useful; the 404 page works at any missing address, inside a folder too; link
previews load lighter images; and screen-reader users get real headings, a skip link and
announced filters where they were missing. Returning visitors no longer see an old stylesheet for
hours after a release. No copy was rewritten, no form field changed, and nothing loads from
another origin. English and Portuguese changed together throughout.

Closes #37, #40 and #51. Also from discovery run 1's quick fixes QF1–QF9. #56 (the site answering
on plain `http://`) was fixed by the owner in Cloudflare on 2026-11-11. How it works from here on:
`_docs/UPKEEP_2.md`.

### UP0: the checks survive an Ubuntu mirror outage

#### Changed

- **The checks no longer stop when Ubuntu's package mirror is down.** Since 11 November 2026 every
  run on GitHub failed while installing the test browser, because the runner could not reach
  Ubuntu's package mirror to download fonts, before any check ran. The browser now downloads
  without the mirror; the system libraries it needs are installed in a separate step that retries
  three times and, if the mirror is still down, shows a warning and carries on with the libraries
  the runner already has. No check, self-test case or step was removed or softened: if a library
  is really missing, the self-test and the contrast check still fail.

### UP1: quiz and About scripts

#### Added

- **Fit finder without JavaScript:** the quiz now says it needs JavaScript and offers two ways
  on: the four services, or the contact form (EN and PT). (QF2)

#### Changed

- **Result heading reads as two words:** screen readers now hear "Technical Direction", not
  "TechnicalDirection", on all four quiz results in both languages. Looks the same. (QF6)
- **Contact form pre-fill accepts only the four quiz codes:** `about.html?service=` fills the
  service menu and the hidden `quiz_result` only for `SD`, `SC`, `SA` or `TD`. Anything else
  leaves both empty, so the page no longer writes text into the form that `INTAKE.md` doesn't
  allow. (QF3)
- **About's contact details:** "Based in", "Response time" and "Works with clients" are now plain
  text instead of form labels with no field. Looks the same. (QF5, About part)

### UP2: 404, confirmation pages, Legal, Services

#### Changed

- **The 404 page works from any folder.** GitHub Pages shows the root `404.html` for every
  missing address, including ones inside a folder (`/field-notes/nope`, `/pt/nope`). Its logo,
  menu, buttons, language switcher and footer links were relative, so from inside a folder they
  pointed at pages that don't exist. They now all start at the site root (`/index.html`,
  `/images/…`; in Portuguese `/pt/…`). EN and PT. (QF1)
- **Skip link on the two confirmation pages.** "Thank you" and "Check your inbox" now carry the
  same "Skip to main content" link (PT: "Saltar para o conteúdo principal") as every other page,
  and their main area has `id="main-content"`. EN and PT.
- **Legal's tab bar is a navigation landmark.** The Privacy / Terms / Cookies / Disclaimer bar is
  now a `<nav>` named "Legal sections" (PT: "Secções legais") for screen readers. It looks and
  behaves exactly as before. EN and PT.
- **Services image paths fixed.** The four service backgrounds and icons pointed one folder too
  high (`../images/` in EN, `../../images/` in PT). They worked only because browsers ignore a
  step above the site root. Path fix only. EN and PT. (QF5)

### UP3: Field Notes hub and Resources

#### Changed

- **Field Notes hub (EN and PT):** article titles in the list are now real headings (`<h2>`) and
  look exactly as before, so screen-reader users can jump between articles. (QF4)
- **Field Notes filters (EN and PT):** each filter button now says whether it is pressed, and the
  list is announced when it changes, so the "no articles yet" message is read out. (#37)
- **Resources (EN and PT):** the "Academy launching soon" button is no longer a link to nowhere.
  It looks the same but can't be clicked or reached with Tab. (#40)

#### Removed

- **Resources (EN and PT):** an HTML note to ourselves ("ACADEMY URL: Replace the href…") that
  was visible to anyone reading the page source. (#40)

### UP4: head tags, caching, robots, link-preview images

#### Changed

- **A release now reaches visitors straight away.** Every page asks for its four shared files
  with the release version (`/base.css?v=1.58`, and the same for `site.css`, `site.js`,
  `fonts.css`), so a browser that cached the previous stylesheet fetches the new one instead of
  using the old one for up to four hours. The `html-structure` check fails if a page's version is
  missing or differs from the others, and a self-test proves it. From now on, a release that
  changes one of those files sets `?v=` to its own version on every page (CLAUDE.md, README,
  PARALLEL.md). EN and PT. (#51)
- **Link previews are lighter and better described.** The three preview cards (the site card and
  the two Portugal Events cards) are now JPEG, about 172 KB each instead of about 795 KB: the
  same picture. Every page names its language for link previews (`og:locale` `en_GB` / `pt_PT`,
  with the other as the alternate), and describes its card for people using screen readers
  (`og:image:alt`, which said only "Lumen and Pixel"). The Portuguese home's preview address is
  now `/pt/`, matching its canonical. The old PNG cards stay in `images/` until the owner decides
  (D68). EN and PT. (QF7)
- **Search engines see the studio from the Portuguese home too.** The organisation data on the
  English home (name, logo, founder, country, email, social profiles) is now also on the
  Portuguese home, with the Portuguese description. No city yet (D61). (QF8)
- **robots.txt no longer blocks the old addresses.** The two `Disallow` lines (`/articles/`,
  `/pt/field-notes.html`) are gone, so search engines can read those redirect pages and follow
  them to the current ones. (QF9)
- **404 icons from any folder.** The 404 page's icons and manifest (in its `<head>`) start at the
  site root too, finishing what UP2 began. EN and PT. (QF1)

---

## v1.57 — November 2026

### Discovery run 1: what to build next, found, challenged and planned (DS1–DS3)

What a visitor sees: nothing. No page, style, script or image changed. Every
file this release adds is under `_docs/`, which GitHub Pages does not publish,
except this entry.

#### Added

- **Four scouts' findings** in `_docs/discovery/`: what comparable studios'
  sites offer (nine studios in Portugal, Spain, France, Germany and the UK),
  what a prospective client looks for and can't find here, where the path from
  landing to enquiry leaks, and a technical review (performance, accessibility,
  search, sharing). 55 findings in all.
- **The challenger's ranked list**, `_docs/DISCOVERY.md`: every finding
  re-checked against the code and about a third of the outside sources, merged,
  scored by value and effort; what was rejected and why.
- **Upkeep 2**, ready to run, first on the roadmap: nine quick fixes from the
  list plus issues #51 (old stylesheet after a release), #37 and #40, in four
  steps that don't share a file. Plan in `_docs/UPKEEP_2.md`, one prompt per
  step in `_docs/SESSION_PROMPTS.md`. It needs nothing from the owner but a yes
  to a few new words in its pull request.
- **Three proposed sets** on the roadmap, not started until the owner picks
  them: Contact and enquiry path (CE1–CE5), Proof of work (PW1–PW6) and Working
  with us (WW1–WW3), each with the pages it owns, what it waits on, and which
  other sets it can't run beside.
- **Decisions D48–D69** in `_docs/PENDING.md`: which sets to run, contact
  labels, the email address, form fields, projects and clients to show, the
  founder, figures, pricing shape, location and travel, and more. Each has the
  answer assumed meanwhile.

#### Changed

- **The roadmap's suggested order**: Upkeep 2, Contact and enquiry path, the
  copy review (with Working with us folded in, if the owner agrees), Proof of
  work, the Previz quadrant, Languages, then Layout, Icons and motion.
- **D21** (which studios discovery looks at) marked as used: the scouts took
  the assumed answer.

#### Waiting on the owner

- **#56, urgent:** the site answers on plain `http://` without redirecting to
  HTTPS. One Cloudflare or GitHub Pages setting that agents may not change; the
  steps are in the issue.

---

## v1.56 — November 2026

### Brand refresh: the site brought up to Brand Book v1.2 (BR1–BR7)

What a visitor sees: body text in Inter instead of Nunito, square corners
everywhere, a solid navigation bar and mobile menu with no blur, and the
brand's own grounds behind the page openers: Signal Glow on the home hero,
the Patch on Services, About, the quiz, Resources and Field Notes, the Pixel
Field on the 404 and confirmation pages, sand grain on every dark field.
Small grey text is lighter and now passes WCAG AA. No copy was rewritten, no
page added or removed, no form field changed, and nothing loads from another
origin. English and Portuguese changed together throughout.

Closes #16, #27, #32, #34 and #46. How the system works from here on:
`_docs/BRAND_REFRESH.md`.

### BR1: foundations

#### Added

- **Inter, self-hosted.** Body text is Inter 300–700: one variable file each
  for latin and latin-ext, copied from the npm package
  `@fontsource-variable/inter` 5.3.0 into `fonts/`, with its licence in
  `fonts/inter-LICENSE.txt`.
- **Design tokens in `base.css`**, beside the colour scales (unchanged):
  semantic colours (`--bg`, `--surface`, `--accent`, `--text-muted`,
  `--nav-bg` …), spacing (`--space-xxs` … `--space-section`), `--radius: 0`
  and motion (`--ease-*`, `--dur-*`), named as `DESIGN.md` names them.
- **Shared classes in `base.css`** for the page steps: `.btn-primary`,
  `.btn-secondary`, `.btn-text`, `.eyebrow`, `.tag`, `.card`, `.card-raised`,
  `.grain`, `.patch-tone`, `.pixel-field`, and the type classes `.display-xl`
  (56 px), `.display-lg` (40 px), `.display-md` (28 px), `.heading`, `.lead`.
- **The current page is marked in the mobile menu** (`aria-current="page"`
  and a green pixel), the quiz link is marked as current on the quiz pages,
  and the active language carries `aria-current="true"`, in every page.

#### Changed

- **Navigation to spec:** a solid `--nav-bg` bar, 68 px, links in Inter
  14 px / 500, a 2 px green underline that slides in over 250 ms, square
  "Get started" button and quiz link.
- **Mobile menu to spec:** a square overlay that covers the page below the
  bar and fades in.
- **Footer to spec:** on `--surface` (Jet Black) with `--text-muted` text at
  14 px.
- **Contrast: all nine findings of #16 fixed.** Footer text, the language
  switcher, the quiz link, the 404 error code, and the table notes and
  active tab on the services page meet WCAG AA. No brand colour value
  changed; the semantic tokens are the accessible UI palette #27 asked for.
- **Motion** uses the tokens; scroll reveal is a 10 px rise over 450 ms.
  With "reduce motion" on, only opacity and colour change, in at most
  150 ms, and nothing loops.

#### Removed

- **Nunito:** `fonts/nunito-*.woff2`, its `@font-face` rules and the
  `--font-body` value.

### BR2: brand assets

#### Added

- **`images/patterns/patch-tone-dark-s77.svg`** and
  **`patch-signal-dark-s77.svg`** — the Patch (the mark tiled into a maze),
  tone on dark and signal on dark, seed 77. Each is 1920 × 1152 px (24 px
  cell, marks 120 px) and repeats with no seam. Signal mode is used nowhere
  yet (D6).
- **`images/patterns/pixel-field-standard-dark.svg`** — the Pixel Field dot
  matrix (18 px grid, 4 px dots, 3.5% lit in green), 1152 × 1152 px,
  seamless.
- **`images/grain-tile-512.png`** — the sand grain tile (512 × 512, grain in
  the alpha channel, seamless), generated to the Brand Book description
  (D4).
- **`_tools/patch.mjs`, `_tools/grain.mjs`, `_tools/og.mjs`** — the scripts
  that make the files above and the OG images. Run by hand; the output is
  committed. No new dependency.
- **`images/hero-stage.png`** — a copy of the stage photograph that used to
  be `og-image.png`, kept so the photo is not lost. Nothing uses it.

#### Changed

- **`images/og-image.png`, `images/og/portugal-events-en.png` and
  `-pt.png`** redrawn to the `og-image` spec: 1200 × 630, Signal Glow and
  grain, lockup top-left, title in Space Mono 700, domain in green
  bottom-right. Same file names, so no page changed. The article images
  keep their titles; the site image reads "The creative is ready. Is the
  system?".

### BR3: home, legal, 404, thank-you, check-your-inbox

#### Changed

- **Home hero rebuilt as Signal Glow and sand grain** (#32): a blue-700
  field with a green radial glow and grain, drawn in CSS. It no longer uses
  the link-preview card `images/og-image.png` as its background, so the
  stretched logo and second headline behind the real headline are gone. The
  `og:image` tags are unchanged.
- **These five pages follow the page recipe:** tokens instead of raw
  colours, square corners, the shared button, eyebrow and card classes, and
  display type on the `DESIGN.md` scale (56 / 40 / 28 px, 19 px card
  headings).
- **Home hero buttons:** "Find your fit" is the one filled green button,
  "Explore services" is secondary. "Read more" on the service cards is the
  shared text button.
- **Home service cards show their gradients again.** A CSS ordering slip had
  been hiding the four service gradients (the cards rendered flat black);
  they are back, under grain and a navy veil that keeps the text readable.
- **Home newsletter field** follows the `form-input` spec (44 px, surface
  background, green border on focus). The form itself is unchanged.
- **404, Thank you, Check your inbox:** Pixel Field ground with grain. On
  404 the old grid lines and the green glow behind the number are gone, and
  "Contact us" is an outlined secondary button.
- **Legal:** the section tab bar is a solid 52 px bar on `--surface` with
  Space Mono labels; no decoration, as decided (D6).

#### Fixed

- **Thank you and Check your inbox use the shared navigation bar** (#34).
  Their own copy of the nav CSS (old blur, raw colours) is removed.

#### Removed

- Page copies of `.btn-primary` / `.btn-secondary` (404) and `.eyebrow` /
  `.card` (Thank you, Check your inbox), the hero zoom animation, the hover
  zoom on the service cards, and the `!important` heading sizes on Home and
  404.

### BR4: services, about

#### Changed

- **Both heroes sit on the Patch** (tone on dark) with sand grain. The
  emphasised word in a headline is green, never italic.
- **Services tab bar to spec:** a 52 px bar on Jet Black with Space Mono
  labels. The current tab is brighter and keeps its green underline.
- **Square corners on both pages:** the round accordion button, the service
  panels, the buttons, inputs and the mobile table cards.
- **Shared classes replace page copies:** eyebrows, cards (phases, "what's
  included", "two ways to engage", values), the story tag, and the buttons
  ("Find your fit", "Send message", "Book a discovery call", Instagram,
  LinkedIn).
- **Contact form restyled only** (`DESIGN.md` `form-input`): 44 px fields on
  Jet Black with a 1 px border, a green border and the shared green outline
  on focus, labels above in Space Mono. No field, name, value, consent
  wording, honeypot or action changed.
- **Small grey text is lighter:** table headers, the story byline, the form
  note and placeholders use `--text-muted` instead of `--text-subtle`.
- **Body text follows the scale:** 16 px / 1.6 for paragraphs, 14 px / 1.55
  for cards and tables. Card titles inside the services accordions are
  19 px (were 16 px).

#### Removed

- Unused page CSS: `@keyframes subOpen`, `.service-img`, `.social-link(s)`,
  an `.error-code` rule and a duplicated block of media queries.
- The hover colour change on the three value cards on About: they are not
  links.

### BR5: quiz, resources

#### Changed

- **Patch and grain.** The quiz sits on the Patch with sand grain behind all
  of it (it has no hero); the Resources hero is a full-width Patch band.
- **Quiz answers are outlined choices, not green buttons:** 1 px border,
  blue on hover. The chosen answer has a green border, a filled letter and a
  filled square on the right, so it does not depend on colour alone. The
  progress indicator is four square-cornered segments; the current one is
  taller.
- **Resources cards** use the shared card: icon, eyebrow, heading, text,
  tags, button. Hover is a blue border and a 2 px lift. "Coming soon" is an
  eyebrow. The Academy button is outlined, so each card view has one filled
  green button. The software and topic pills use the shared mint `.tag`.
- **Back, Start over and the result note** use `--text-muted`.

#### Fixed

- **The EN and PT quiz no longer drift.** The two `<style>` blocks are
  byte-identical and the two scripts differ only in the translated strings.
  The questions, scoring, result logic and the `?service=` hand-off are
  unchanged.

### BR6: Field Notes hub, article template, articles

#### Changed

- **Hub:** the hero sits on the Patch with sand grain; the headline is the
  56 px display size and the intro is the lead style. Each article in the
  list is a square card that lifts 2 px with a blue border on hover.
- **Filter:** square buttons in label type, 44 px tall. The active filter
  shows a green pixel in front of its name as well as a green border. The
  filter's JavaScript is unchanged.
- **Article pages and the article template:** the header is a grained
  gradient from `--surface` to `--bg` (no Patch behind reading text). Title
  40 px, section headings 28 px, body Inter 16 px / 1.6, standfirst Inter
  300 18 px / 1.6. Dates and reading time are in the data style. The
  pull-quote is Inter (lead size) on a green rule, not a Space Mono
  paragraph. The "Field Note" eyebrow is green, like every eyebrow.
- **One tag style** for Article and Case Study; the word tells them apart.
- **The template** carries the same stylesheet as the published article and
  a comment listing every building block (headings, pull-quote, section
  break, callout, data table, closing note, button), so a new article
  starts from the recipe.

#### Removed

- About 170 lines per page of styles left over from the Resources page
  (`.resources-hero`, `.resource-card` …) that nothing in Field Notes used.

### BR7: sweep

#### Added

- **A seventh check, `brand`** (`_tools/checks/brand.mjs`), run by
  `npm run check` and in CI. It reads `base.css`, `site.css`, `fonts.css`,
  every page's `<style>` and every `style="…"` attribute, and fails on: a
  corner that is not `0` or `var(--radius)`; a `box-shadow`, `text-shadow`
  or `drop-shadow()`; `blur()` or `backdrop-filter`; a typeface that is not
  `var(--font-display)` or `var(--font-body)`; and a raw colour anywhere
  but the `:root` block of `base.css`. It does not read inline `<svg>`
  icons, the files in `images/`, or anything inside `url(…)` (D5).
- **24 new self-tests** in `_tools/selftest.mjs` (33 in all): 22 for the
  `brand` check, one per defect, and two for the `base-css` change below.
- **More shared classes in `base.css`:** `.label`, `.data`, `.data-table`,
  `.page-hero` / `.page-hero-inner`, `.card-hover` (the lift for a card that
  is not a link), `.btn-text-back`, `.form-input` and the form rules,
  `.nav-home`, headline emphasis (`main h1 em`, `main h2 em`) and eyebrow
  spacing (`main .eyebrow`).

#### Changed

- **Rules that pages kept in their own `<style>` now live in `base.css`,**
  and the page copies are deleted: the contact form and the newsletter
  field, label type on tabs, filters, accordion labels, captions and back
  links, the data style on dates, the table, the Resources card hover, the
  quiz Back button, the short nav's "Back to home".
- **Every hero band has the same padding** (96 px under the bar and 96 px
  below; 64 / 64 px and 24 px sides under 900 px): About, Services,
  Resources, Field Notes hub, Legal. Legal and the hub got 32 px more below
  the hero on desktop; Resources, Legal and the hub changed by 16–32 px on
  phones and tablets.
- **`base.css`:** the one shadow (the underline of the active language in
  the mobile menu) is drawn as a background, so the file has no
  `box-shadow`.
- **The `base-css` check knows the shared classes added in this set**
  (#46). One of them copied back into a page's `<style>` fails the check. A
  page rule that adds something of its own to a shared class still passes
  (Legal narrows `.page-hero`, the 404 page spaces its eyebrow): a rule
  counts as a copy only when every line in it is already in `base.css`.
- **Field Notes article template:** the second `og:type` tag (`website`) is
  removed; `article` stays.
- **`README.md`:** Inter instead of Nunito, seven checks, the `brand` row,
  `CHROMIUM_PATH`, the three generator scripts, and `base.css` is now
  written by hand.
- **`CLAUDE.md`:** seven checks, `brand` in the check names and in "Rules
  the checks enforce"; the gap table keeps only Layout (Rail Grid) and
  `ICONS.md`.

### Release

- **`_docs/BRAND_REFRESH.md`** is no longer the plan: it describes how the
  brand system works on the site and keeps the page recipe as the checklist
  for any new page.
- **`_docs/ROADMAP.md`**, **`_docs/PENDING.md`** (things to try by hand, and
  decisions D22–D47) and **`_docs/SESSION_PROMPTS.md`** brought up to date.

---

## v1.55 — November 2026

### Agent rules rebuilt, design reference, roadmap and the `test` branch workflow

No page, style or script changes. Nothing a visitor sees is different.

#### Added

- **`DESIGN.md`** — the machine-readable companion to Brand Book v1.2 (§16):
  colour, type, spacing and component tokens, patterns, motion, sub-brands and
  the do's and don'ts. Copied as supplied, unedited. It names three things the
  repo does not hold yet: `ICONS.md`, `grain-tile-512.png` and the Inter font
  files.
- **`_docs/ROADMAP.md`** — the only list of what comes next. First feature
  set: the brand refresh (BR1–BR7), which brings the site up to Brand Book
  v1.2 and closes #16 and #27.
  After it: the copy review (CR1–CR6), the previz maturity quadrant as a
  live tool (PQ1–PQ3), German, French and Spanish beside English and
  Portuguese (TR1–TR5), and standing discovery jobs (DS1–DS3).
- **`_docs/PARALLEL.md`** — how a feature set is built: a Dispatcher session
  starts one worker session per step, worker PRs are squashed into `test`,
  and `test` reaches `main` as one PR with a merge commit once every check
  has passed on the whole set. The owner merges it.
- **`_docs/BRAND_REFRESH.md`**, **`_docs/SESSION_PROMPTS.md`**,
  **`_docs/PENDING.md`** — the brand refresh plan, one prompt per step, and
  the decisions and setup waiting on the owner (D1–D21).
- **`.github/pull_request_template.md`** — Changed · Found, not changed ·
  Needs your decision · Tests run · For the owner.

`_docs/` starts with `_` so GitHub Pages does not publish it, the same way
`_tools/` is kept off the site.

#### Changed

- **`CLAUDE.md`** rewritten on the model of the AVX one. Every earlier rule is
  kept. New: a reading budget, a map of the repo, the commands, the rules the
  checks enforce and the ones they don't, the forms contract, design and
  brand, what "done" means for a page, releases and git, how to work, a
  session start to finish, and the worker rules.
- **"Every PR targets `main`"** becomes: a solo session's PR targets `main`;
  in a feature set, worker PRs target `test` and only `test` targets `main`.
  A PR into another session's branch is still never allowed, which is what
  the old rule was protecting against.
- **Brand constants rule** reworded: "the typefaces in `fonts/`" instead of
  "Space Mono, Nunito", because Brand Book v1.2 replaces Nunito with Inter.
  Nothing is swapped here; BR1 does it.
- **`README.md`** — `DESIGN.md` and `_docs/` added to the layout list and the
  host-dependencies table.

#### Known, not changed

- The `contrast` check fails on `main` today with the nine findings of #16.
  BR1 fixes them first, so every later step is held to a green run.

---

## v1.54 — September 2026

### v2 governance: this repo answers to its own rules only

The v1 infrastructure is retired. lp-brain, automata and
contract-checker / lp-warden are archived and have no authority over this
repo, so their rules are **removed**, not left in place to be ignored.

#### Added

- **`CLAUDE.md`** — the repo's rules for agents. There was no agent
  instructions file before; the v1 rules lived in `.contracts/manifest.yaml`
  and in the archived repos. In short: this repo is the static website only;
  its one cross-system contract is `INTAKE.md`; operations live in Notion and
  automations in n8n Cloud; email is MailerLite's job, never the site's; every
  PR targets `main`, no stacked PRs, one concern per PR; EN mirrors to PT;
  version bump and CHANGELOG entry per change; brand constants unchanged; no
  new third-party service without explicit approval.
- **`INTAKE.md`** — the form → n8n contract as it stands after v1.53:
  endpoint, method, fields per `form_type`, the exact consent wording, the
  honeypot, the 303 redirects, and the posture. Checked field by field against
  the form HTML.

#### Removed

- **`.contracts/`** — the manifest that described this repo to lp-warden.
- **`_n8n/`** — the old double opt-in workflow definition and its README.
  The site stopped calling it in v1.53, and newsletter email now runs in
  MailerLite via n8n v2-01. Its workflow definition remains in git history.

No CI check validated anything against the archived repos, so every check
stays: HTML structure, links, EN/PT parity, contrast, shared logic,
`base.css` freshness, and the check self-test.

#### Decided

- **Webhook posture (#8):** public endpoint, native form POST, honeypot
  `lp_ref_code`, no shared secret — a public form cannot hold one.
- **Newsletter (#21, #22):** signups go to MailerLite via n8n v2-01. MailerLite
  runs double opt-in and records the confirmation IP and time. Consent wording
  and timestamp are stored on the Notion contact. The Automata consent ledger
  is retired.

The v1.53 entry above is left as written: it records what was true then,
including the open question about double opt-in that this entry answers.

#### Changed

- `README.md` points to `INTAKE.md` for the form contract, states the decided
  posture and that email belongs to MailerLite, and drops `_n8n/` from the
  host-dependencies table.

No rendered page changed.

---

## v1.53 — September 2026

### Every form posts natively to the n8n intake endpoint

**Not live until the `inbound-lead` workflow is confirmed to handle the new
fields and redirects.** Built on branch `forms-n8n-intake`.

(v1.51 and v1.52 are claimed by the open scroll-spy and EN/PT parity pull
requests, so this entry takes v1.53 to avoid a collision.)

Both forms, in both languages, are now plain HTML:

```html
<form action="https://lumenandpixel.app.n8n.cloud/webhook/inbound-lead" method="POST">
```

No JavaScript sends anything. The browser enforces `required` and
`type="email"` and posts the form urlencoded. One endpoint receives every
form; `form_type` tells them apart. n8n answers with a 303:

| `form_type` | `lang=en` | `lang=pt` |
|---|---|---|
| `contact` | `/thank-you.html` | `/pt/thank-you.html` |
| `newsletter` | `/check-your-inbox.html` | `/pt/check-your-inbox.html` |

#### Field contract

| Field | contact | newsletter | Notes |
|---|---|---|---|
| `form_type` | `contact` | `newsletter` | hidden |
| `lang` | `en` / `pt` | `en` / `pt` | hidden, matches the page |
| `source_page` | `/about.html`, `/pt/about.html` | `/`, `/pt/` | hidden; the homepage uses its canonical path |
| `email` | required | required | `type="email"` |
| `name` | required | not present | was `contact_person` |
| `company` | optional | not present | was `organization` |
| `service` | optional | not present | kept: existing select, not in the new spec |
| `message` | required | not present | |
| `quiz_result` | hidden, filled from `?service=` | not present | empty unless arriving from the quiz |
| `consent` | optional checkbox, `yes` | required checkbox, `yes` | absent when unticked; never pre-ticked |
| `lp_ref_code` | honeypot | honeypot | must arrive empty |

The honeypot keeps the name `lp_ref_code` on all four forms (the newsletter's
was `nl_ref_code`). A field named `website` gets filled by browser autofill,
which would silently discard real visitors. It stays a text input hidden by
`.hp-field` in `site.css`, with `tabindex="-1"` and `autocomplete="off"`.

#### Consent wording

Identical on the contact and newsletter forms. This is the text a subscriber
agrees to, so it is recorded here exactly:

- EN: `Send me occasional emails from Lumen and Pixel. Unsubscribe at any time. See our Privacy Policy.`
- PT: `Enviem-me emails ocasionais da Lumen and Pixel. Pode cancelar a subscrição a qualquer momento. Consulte a nossa Política de Privacidade.`

"Privacy Policy" / "Política de Privacidade" is a link to `legal.html#privacy`.

#### Changed

- `about.html`, `pt/about.html`: `action`/`method` added, `novalidate` removed
  so the browser validates, three hidden fields plus `quiz_result`, field
  names aligned, an optional consent checkbox added above the submit row, and
  the `fetch()` submit handler deleted. The pre-fill script stays and fills
  the service select from `?service=`. `quiz_result` is filled by its own small
  block, identical in EN and PT, rather than inside the pre-fill: the
  EN/PT parity work (#20) deletes the old `quiz_result` lines from the English
  pre-fill as dead code, and git merges that deletion silently. Kept separate,
  the two changes merge cleanly in either order.
- `index.html`, `pt/index.html`: `action`/`method` added, `novalidate`
  removed, hidden fields added, the consent checkbox now has
  `name="consent" value="yes"` and the wording above, honeypot renamed
  `nl_ref_code` → `lp_ref_code`, and the whole `fetch()` script deleted.
- New `check-your-inbox.html` and `pt/check-your-inbox.html`: where a
  newsletter signup lands. Same layout as the thank-you pages, `noindex`.
  The heading reuses the message the old homepage script showed after a
  signup: *Almost there — check your inbox and confirm your subscription.* /
  *Quase lá — verifique o seu email e confirme a subscrição.*
- The newsletter no longer calls `…/webhook/newsletter-signup`. Double opt-in
  now happens only if `inbound-lead` routes `form_type=newsletter` into it.

#### Removed with the JavaScript

- The 3-second minimum fill time. It needed script to enforce; the honeypot
  now travels to n8n and must be checked there.
- `consent_text` and `consent_at`. The newsletter used to send the exact
  wording the visitor agreed to and a timestamp. Neither is in the new field
  contract, and `legal.html` still says the exact consent wording is kept, so
  n8n must record it (the strings above, by `lang`) for that to stay true.
- In-page status messages. The `.contact-form-status` and `.newsletter-status`
  elements are left in place but nothing writes to them now.

#### Web3Forms

No Web3Forms code, key, hidden input or script remained in any page. The only
traces were historical entries in this file; one of them still held the old
access key in plain text, which is now redacted. The key remains in git
history and should be revoked in the Web3Forms dashboard.

#### Verified without touching the live endpoint

Every form was driven in a headless browser with the n8n host intercepted
inside the browser and every other off-origin request aborted, so no request
reached n8n. The browser blocks an empty contact form, an unticked newsletter
consent and a malformed email; consent is never pre-ticked; the honeypot is
off-screen and out of the tab order; each form posts urlencoded with exactly
the fields above; and arriving from the quiz with `?service=SA` sends
`quiz_result=System Architecture`.

The CI checks report exactly the same findings as `main`: this change adds
none.

---

## v1.52 — September 2026

### EN/PT quiz divergence: measured, and much smaller than it looked (issue #10)

The issue reported `quiz.html` at 683 lines against `pt/quiz.html` at 574, with
25 fewer lines of CSS and 5 fewer of JavaScript on the Portuguese side.

Compared structurally rather than by line count — CSS as a set of selectors and
sorted declarations, JavaScript as a statement skeleton with string literals
masked so translated copy does not register — the two files were **already
equivalent**:

- **50 CSS rules each**, all identical
- **288 JavaScript statements each**, differing in exactly one token

The 109-line gap was formatting. The English file is expanded, the Portuguese
one minified. That is also why it went unnoticed for so long: the files could
not usefully be diffed, so nobody could see that they agreed.

Two real differences, both cosmetic:

- `pt/quiz.html` called the service table `SERVICES_PT` where EN called it
  `SERVICES`. Renamed to match.
- `quiz.html` set `margin-bottom: 0` on `.result-mode`, which the `*` reset in
  `base.css` already does. Removed as dead.

Everything functional was verified identical: the same 17 scoring vectors, the
same `TOTAL_Q`, and the same `?service=` construction on both sides.

### Real EN/PT drift found elsewhere, by the new check

Extending the CI parity check to compare structure rather than file existence
immediately found drift the issue had not looked for.

**`pt/index.html` was missing `.service-card{padding:40px 28px}` inside its
900px media query.** Portuguese service cards kept desktop padding on phones:
52px/48px instead of 40px/28px, making the page 221px taller than its English
counterpart. A real mobile layout bug. Fixed, and the two now render
identically at 375px.

`.hero-learn-more` transitioned `background` in EN, but only `border-color`
changes on hover, so it animated a property that never moves. PT was right.

**`about.html` carried three statements `pt/about.html` did not, and PT was the
better implementation in every one.** English read a `#quiz_result` element
that does not exist anywhere in the repo — dead code from an earlier form
version, harmless but misleading. English also hardcoded `behavior:'smooth'`
on the contact-form scroll, ignoring `prefers-reduced-motion`, which PT
respected. English is now reconciled to the Portuguese version.

Taking the better of the two rather than assuming English is authoritative was
the issue's instruction, and on this page English lost every point.

### CI: EN/PT parity now compares structure

`_tools/checks/parity.mjs` previously only checked that counterpart files
existed and cross-linked. It now also compares the CSS rule set and the
JavaScript statement skeleton of every EN/PT pair, with string literals masked
so translation is invisible and only structure counts. Relative asset paths are
normalised, since a `pt/` page legitimately writes `../images/x` where the root
writes `images/x`.

### Verification

Computed styles and geometry for every element on all 22 pages at 1280px and
375px, before and after. **The only differences were on `pt/index.html` at
375px** — the service-card padding fix, confirmed to bring it to exactly the
English geometry. Every other page, and every page at desktop, is unchanged.

Both quizzes were then run end to end for all four answer patterns. Each
produces the same service, the same result URL and the same history state in
both languages, with no JavaScript errors.

---

## v1.51 — September 2026

### Tab scroll-spy moved into site.js (issue #11)

The issue reported `IntersectionObserver` pasted back into `legal.html`,
`pt/legal.html` and `services.html`, against the README rule that `site.js`
owns scroll-reveal.

Reading it before deleting it, as the issue asked: **it is not reveal logic.**
It is tab scroll-spy, which highlights the section nav as you scroll, and
`site.js` does not provide it. Deleting the three copies would have removed a
working feature from three pages.

The real problem was that the same feature existed three times and had already
drifted:

| | `legal.html` | `pt/legal.html` | `services.html` |
|---|---|---|---|
| variable | `obs` | `obs` | `sobs` |
| formatting | expanded | minified | minified |
| `rootMargin` | `-20% 0px -65% 0px` | `-20% 0px -65% 0px` | `-30% 0px -60% 0px` |
| `threshold` | `0.05` | `0.05` | none |

A translated pair carrying the same behaviour in two different shapes is the
exact drift this audit keeps finding.

It now lives once in `site.js`, opted into with `data-scrollspy` on the tab
strip. Sections come from the tab anchors' own `#fragment` hrefs rather than a
second hardcoded list, so the two cannot disagree. Each page's existing
`rootMargin` and `threshold` are preserved via data attributes, so nothing
changed behaviourally.

### Two markup defects in pt/services.html

Found by the new CI on its first run: a stray `</div>` after the mobile menu,
and `.footer-inner` never closed. Browsers recover from both, so neither was
visible — but an unclosed `<div>` in this same file is what blanked two PT
pages in production before. Both corrected against the EN counterpart.

### Shared typography guard lifted to base.css

`h1, h2, h3 { overflow-wrap: break-word; word-break: break-word; }` was pasted
into 18 pages. Now in `base.css` once.

### Not changed, and why

`extract-base-css.mjs --check` reports zero extractable rules, but its list of
shared selectors is curated, so that is not the whole picture. Measured
independently, **68 rules are still byte-identical across four or more pages**
— most significantly the entire `.resources-*` and `.resource-card*` block,
which the six Field Notes files inherit wholesale from `resources.html`.

That is page-family CSS, not design system. Lifting it into `base.css` would
put component styles into the shared base and make the split harder to reason
about, and it is the same root cause issue #12 exists to decide properly. Left
for that decision rather than half-solved here.

### Verification

Every computed style that matters (48 properties plus geometry) was captured
for every element on all 22 pages at 1280px and 375px, before and after, with
animations and transitions frozen so the comparison measured layout rather
than whichever frame was caught.

**Zero differences.** The only deltas were the element count on the three pages
that lost a `<script>` node, which is the change itself.

Scroll-spy behaviour was compared separately by recording the active tab at
every 150px of scroll on all three pages, before and after: 104 positions, of
which 101 identical. The other three are unstable run-to-run **on identical
code** — section boundaries where the observer callback races the measurement —
and were verified as flake, not regression, by comparing the new code against
itself.

---

## v1.50 — September 2026

### Field Notes text contrast raised to WCAG AA (issue #6)

The third pass at this bug, and the first one measured rather than eyeballed.

v1.49 claimed the 3.2:1 meta colour was "raised to 0.55 on both new pages". It
was not. `rgba(255,255,255,0.35)` was still live on `.fn-back`, `.article-date`
and `.article-read-time`, and 0.35 turned out not to be the only failing value.

Rather than grep for one literal, every text node in the six Field Notes files
was measured in a headless browser: foreground composited over the effective
background chain, WCAG AA threshold selected per element from its own computed
font size and weight. That found **seven** failing colours, not one:

| Selector | Was | Measured | Now |
|---|---|---|---|
| `.fn-item-date` | 0.3 | 2.66:1 | 0.55 |
| `.fn-back` | 0.35 | 3.18:1 | 0.55 |
| `.article-date` | 0.35 | 3.18:1 | 0.55 |
| `.article-read-time` | 0.35 | 3.18:1 | 0.55 |
| `.article-footer-back` | 0.4 | 3.78:1 | 0.55 |
| `.fn-filter` | 0.45 | 4.45:1 | 0.55 |
| `.article-eyebrow` | 0.45 | 4.45:1 | 0.55 |

Also raised: `.fn-lang-note` and `.fn-empty` (both 0.3, not rendered at audit
time but reachable states), and the `·` separator on `.article-read-time::before`.

Both `article-template.html` files are fixed, so the next article starts correct
instead of inheriting the bug a fourth time.

### Decorative SVGs hidden from assistive tech

Five SVG arrows in the Field Notes tree carried no `aria-hidden`, so screen
readers announced them inside links that already have their own text. The two
published articles were correct and both templates were wrong, which is the
same template-drift pattern as the contrast bug.

### Still failing, deliberately not fixed here

Nine more colours fail AA, all in `base.css` and page-level CSS rather than the
Field Notes tree: the footer wordmark, social links and copyright at 3.83:1
(`--gray-500`, `#6b7485`), the nav quiz link and language switch at 4.21-4.47:1,
and `.hero-scope` and `.tab-link.active` elsewhere. These render on all 24
pages. Fixing them is a site-wide restyle and belongs in its own change, not
inside an issue scoped to six files.


---

## v1.49 — August 2026

### First Field Note published, PT and EN

`portugal-events` in both trees. The Field Notes section had been advertised in
the nav since v1.42 with nothing behind it; it now has an article, and both
hubs show a card instead of an empty state.

```
/pt/field-notes/portugal-events.html
/field-notes/portugal-events.html
/images/og/portugal-events-pt.png
/images/og/portugal-events-en.png
```

Same slug in both languages, per the site rule, rather than the per-language
slugs the source markdown proposed. `portugal-events` is a programme name, so
it reads correctly in both trees and leaves room for the planned follow-up.

Built to the content handover:

- measure capped at 68ch, line-height 1.8, body text not pure white
  (`rgba(255,255,255,0.75)` is 10.4:1 on `#021829`, passes AA)
- exactly one pull-quote, the Porto festival line, accent rule, not italic
- exactly one in-content CTA, at the foot, to cal.com. The nav "Get started"
  button is site chrome and was left alone.
- accent green held to four uses: pull-quote rule, the inline AV eligibility
  emphasis, the CTA, and the nav active state. The article template's green
  rule on the standfirst was muted so it would not be a fifth.
- source section breaks rendered as low-contrast dividers with real space
- the Nota renders as an inset disclaimer, a different register from the body
- all editorial scaffolding stripped: post type, slug header, legal basis
  line, the EN writing guidance, and the "O QUE MUDOU DA v1" section
- legal designations left in Portuguese on both pages, including in the EN
  body, per the brief

The EN body was written to the brief in the source file rather than machine
translated: mirrored section by section, same figures in the same order, first
person, designations untranslated.

### Fixed along the way

The article template's meta line used `rgba(255,255,255,0.35)`, which is 3.2:1
on the page background and fails WCAG AA. Raised to 0.55 on both new pages.
The templates themselves still carry the old value and should be updated when
the next article is built.

The template also ships `og:type` as `website` and carries placeholder meta
descriptions. Both new pages now declare `og:type` once, as `article`, and
carry a real description mirrored across `description`, `og:description`,
`twitter:description` and the JSON-LD, in the language of the page.

### OG images

1200x630, generated from the paid-ad creative spec using the site's
self-hosted Space Mono, one per language. Referenced as absolute URLs.

---

## v1.48 — August 2026

### Shared design-system CSS extracted to `base.css`

The last item on the audit backlog. Every page carried its own copy of the
tokens, reset, navigation, mobile menu, footer and accessibility primitives —
the root cause behind most of the drift this audit found, because fixing a nav
bug meant editing 20 files and remembering all 20.

**1,166 duplicated rules removed.** They now live once in `/base.css` (9.8 KB),
linked immediately **before** each page's inline `<style>` — which is exactly
where those rules already sat, so the cascade is unchanged:

```html
<link rel="stylesheet" href="/fonts.css" />
<link rel="stylesheet" href="/base.css" />   <!-- shared design system -->
<style> … page-specific … </style>            <!-- can still override base -->
<link rel="stylesheet" href="/site.css" />    <!-- always has the last word -->
```

Two rules are split rather than lifted whole, because pages legitimately differ:

- **`body`** — the eight declarations every page agrees on move to `base.css`;
  a page's own `min-height` / `display:flex` stay inline.
- **`@media (max-width: 900px)`** — only the nav/footer half is shared. Each
  page's mobile layout rules stay where they were.

`thank-you.html` and `pt/thank-you.html` make their nav `sticky` instead of
`fixed` and never set `left`/`right`. They keep their own `nav` rule inline, now
with explicit `left:auto; right:auto` so that lifting the shared rule cannot
introduce values they never had.

### Dev-only tooling: `_tools/`

The extraction is reproducible, not a one-off edit:

```bash
cd _tools && npm install
node extract-base-css.mjs --check    # report, change nothing
node extract-base-css.mjs            # rewrite base.css and the pages
```

`postcss` is a **dev dependency only** — the published site is still plain
static files with no build step, and pages remain editable in the GitHub web UI.
`_tools/` starts with `_`, so Jekyll never serves it, and `node_modules/` is
git-ignored.

A hand-rolled parser is what corrupted the first attempt (v1.47). postcss also
caught a subtler bug during this pass: it stores `!important` on `decl.important`
rather than in `decl.value`, so a naive emitter silently drops the flag. That
turned `.nav-quiz-link`'s `color: … !important` into a normal declaration and
changed the colour on all 20 pages — caught by the verification below, fixed,
and re-verified.

### Verification

Every computed style — 34 properties plus geometry — was captured for every
element on 20 pages at both 1280px and 375px, before and after. **Zero
substantive differences across all 40 page/viewport combinations.**

The behavioural suites were re-run on top: mobile menu opens on every page,
zero off-origin requests, fonts load, newsletter screening intact, both quizzes
working, hreflang and sitemap served.

---

## v1.47 — August 2026

### 18 broken CSS rules across 10 pages

Found while attempting the shared-CSS extraction: the inline `<style>` blocks
contained **dangling selectors** — a selector with no declaration block. CSS has
no way to know one is missing, so the parser glues the stray token onto the next
rule's selector, and that rule silently stops matching.

```css
  nav                              /* ← stray token, no { } */

  .section-label { … }             /* parsed as: nav nav .section-label */
```

26 stray lines forming 18 broken rules, all removed. Two had visible effects:

- **`.error-actions` on both 404 pages was completely unstyled.** `.error-`
  turned it into `.error- .error-actions`, which matches nothing, so the two
  buttons rendered stacked as plain blocks instead of a centred flex row with a
  20px gap. Confirmed against the deployed code, then re-measured after the fix
  (`display: block → flex`, `gap: normal → 20px`).
- **`.section-label` on both services pages was completely unstyled** — no
  uppercase, no letter-spacing, no bottom margin — because `nav nav
  .section-label` matches nothing.

The rest were latent: `.sub-accordion-` was swallowing `@keyframes subOpen`
(which nothing referenced, and no keyframes survived parsing at all), and the
`h1, h2, h3` and `.resources-hero` cases were either partly covered by the
comma-separated selector list or duplicated by a second, correct rule.

Verified by capturing every computed style on 20 pages at two viewports before
and after: the only substantive differences are `.error-actions` on the 404
pages and `.section-label` on the services pages. Nothing else moved.

### Shared-CSS extraction — attempted with a hand-rolled parser, reverted

A first attempt to lift the duplicated CSS used a hand-rolled parser and
produced corrupted output — the dangling selectors above are exactly why. It
was reverted, the dangling selectors were fixed, and the extraction was redone
properly with postcss (see v1.48).

---

## v1.46 — August 2026

Clears the P2/P3 backlog, and adds the n8n workflow the newsletter depends on.

### Two PT pages were rendering blank in production

Found while checking markup balance. `pt/resources.html` and `pt/404.html` each
had an unclosed `<div class="mobile-menu">`, so the parser nested `<main>` and
`<footer>` *inside* the mobile menu — which is `display:none` above 900px. Both
pages have been showing a nav bar above an empty void on desktop. Verified
against the deployed code before fixing, and re-rendered after.

`pt/services.html` had a third instance: an unclosed `.services-cta` left the
footer nested inside it and indented to 1184px instead of full width. All three
divs are now closed; every page in the repo balances.

`pt/404.html` also still carried an English button label ("Contact us"), now
"Fale connosco".

### New — `_n8n/newsletter-double-opt-in.json`

The workflow behind the newsletter form, importable as-is: signup, confirm and
unsubscribe webhooks, double opt-in, consent stored as evidence rather than a
boolean, and CORS set for the site's origins. `_n8n/README.md` covers import,
the storage swap point, deliverability caveats and a curl test sequence.

The directory starts with `_`, so Jekyll does not publish it — versioned with
the site but never served. Do not add `.nojekyll` without moving it first.

### P2

- **Copyright year.** The markup now carries the correct year plus a
  `data-copyright-year` hook; `site.js` rolls it forward only once the calendar
  passes it. Correct with JavaScript off, and no annual edit across 23 files.
- **LinkedIn.** JSON-LD `sameAs` pointed at `/company/lumenandpixel`, which is
  dead. Corrected to `/company/lumen-and-pixel`, matching the 25 visible links.

### P3

- **Orphaned pages.** `articles/index.html` and `pt/field-notes.html` were real
  URLs that may be indexed, so they are now redirect stubs (canonical + meta
  refresh) pointing at `/field-notes/` and `/pt/field-notes/`, consolidating any
  inbound links rather than 404ing them. `articles/article-template.html` was
  never a public URL and is deleted.
- **Article templates** are now `noindex, nofollow` — they ship with
  `ARTICLE TITLE` placeholders and should never have been indexable.
- **hreflang** on all 9 EN/PT pairs (18 pages), each with `x-default` and
  verified to match that page's own canonical.
- **`sitemap.xml`** (12 indexable URLs with language alternates) and
  **`robots.txt`** pointing at it and disallowing the redirect stubs.
- **Dead assets removed** — `_shared.css` (abandoned design system),
  `images/RB.png` (3.1 MB), `images/logos/palacio.png` and two stray `.txt`
  files, each confirmed unreferenced first. `images/` is now 628 KB.
- **`<main>` landmark** added to index/about/services in both languages, so the
  skip link lands on a real landmark. Layout captured before and after across
  all six pages and compared — identical, apart from the `pt/services.html`
  footer that the unclosed-div fix corrected.
- **Image dimensions.** All 48 `<img>` tags now carry intrinsic `width`/`height`
  read from the files themselves, to stop layout shift, plus `loading="lazy"`
  and `decoding="async"` on the 28 below-the-fold images. Nav logos are
  deliberately excluded from lazy loading — they are above the fold, and lazy
  loading them would delay the largest contentful paint.

---

## v1.45 — August 2026

Removes every third-party script from the visitor's browser, and makes the legal
pages describe what the site actually does.

### ⚠️ Required before this goes live

The newsletter now posts to an n8n webhook that **must exist first**, or signups
will fail:

```
POST https://lumenandpixel.app.n8n.cloud/webhook/newsletter-signup
{
  "email":        "someone@example.com",
  "consent":      true,
  "consent_text": "<the exact wording shown next to the checkbox>",
  "consent_at":   "2026-08-10T12:00:00.000Z",
  "language":     "en" | "pt",
  "source":       "Website newsletter",
  "entry_page":   "/index.html"
}
```

The workflow is expected to: send a confirmation email and only add the address
once that link is clicked (double opt-in — the site's success message already
says "check your inbox"), store the consent fields as the record of consent,
include a working unsubscribe link in every email sent, and honour unsubscribes
and bounces. A `200` marks success; anything else surfaces an error to the user.

**If a sending provider is added later** (SES, Resend, Postmark, …), it must be
added to the third-party list in `legal.html` and `pt/legal.html`. Called
server-side from n8n it never touches the visitor's browser, so it does not
reintroduce a consent requirement — but it is still a processor and must be
disclosed.

### MailerLite removed entirely

`universal.js` was loading on all 23 pages while the signup form existed on only
2 — 21 pages ran a marketing tracker for no functional reason, including
`legal.html`, whose cookie policy claimed no tracking was active.

The embed is replaced by a first-party form on both homepages, posting to n8n
with the same screening as the contact form: off-screen honeypot, 3-second
minimum fill time, email format validation, 15-second timeout, re-entrancy
guard. Consent is an explicit unticked checkbox, and the exact wording shown is
captured and sent so the record is evidence rather than a boolean.

### Fonts self-hosted

Google Fonts is gone. Space Mono (400/700, upright and italic) and Nunito
(300–800, variable) are served from `/fonts/` via `/fonts.css`, latin and
latin-ext only — the same faces the CDN link requested. Visitor IPs are no
longer disclosed to Google on every page load. `unicode-range` is preserved, so
a page still downloads only the subsets it uses.

To regenerate: fetch `https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400;1,700`
and `…?family=Nunito:wght@300..800` with a modern browser User-Agent, keep the
`latin` and `latin-ext` blocks, download each woff2 into `/fonts/`, and rewrite
the `src` URLs to local paths.

**This also fixed a bug:** `field-notes/`, `pt/field-notes/`, `articles/` and
`pt/field-notes.html` (7 pages) declared Space Mono and Nunito but never loaded
either font and had no `@font-face`. They had been rendering in fallback system
fonts, visibly different from the rest of the site. They now link `/fonts.css`
like everything else.

### Result: no third-party code in the browser at all

Verified in Chromium across 14 pages in both languages — a page load now makes
**zero off-origin requests**. Nothing sets a cookie. No consent banner is needed
because there is nothing to consent to.

### Legal pages rewritten to match reality

- Removed **Web3Forms** (gone since v1.43) and **MailerLite** (gone as of now).
- Third-party list is now GitHub Pages (hosting), n8n Cloud (form + newsletter
  delivery), cal.com and Gumroad (only reached if you follow a link).
- "What we collect" describes the newsletter consent record accurately.
- The cookie section now states plainly that no cookies are set and no
  third-party code loads — which is true as written, and testable.

## v1.44 — August 2026

Outcome of a full audit and stress test of the site. Only P0 and P1 findings are
addressed here; the remaining P2/P3 backlog is listed at the end.

### New shared files: `site.css` + `site.js`

Every page previously carried its own copy of the scroll-reveal observer and the
mobile-menu handler. That duplication is why the same bug could be fixed on one
page and left broken on twenty others. Both are now single files, loaded from the
site root on all 20 nav-bearing pages:

```html
<link rel="stylesheet" href="/site.css" />
<noscript><style>.reveal{opacity:1;transform:none;}</style></noscript>
<script>window.__lpRevealFailsafe=setTimeout(…,4000);</script>
<script src="/site.js" defer></script>
```

Absolute paths, so `/`, `/pt/` and `/field-notes/` all resolve identically.
The inline `<style>` blocks are untouched — `site.css` loads after them and wins
on cascade order. **When editing a page, do not re-add reveal or hamburger JS.**

### Fixed — P0

- **Field Notes was unnavigable on mobile.** `field-notes/index.html`,
  `pt/field-notes/index.html` and both article templates shipped the hamburger
  button and menu markup but no JavaScript to open it. Below 900px the desktop
  nav is hidden, so the only working link out of the section was the logo. They
  now load `site.js` like every other page.
- **Contact form had no spam protection or input bounds** (`about.html`,
  `pt/about.html`). The `botcheck` field was dropped in the v1.43 Web3Forms→n8n
  migration and nothing replaced it, leaving a public, per-execution-metered
  webhook wide open. Added: off-screen honeypot, a 3-second minimum fill time,
  email format validation (the form carries `novalidate`, so the browser's own
  check was off), `maxlength` on every field with matching server-side-style
  truncation, a 15-second `AbortController` timeout, and a re-entrancy guard.
- **The PT quiz threw away its own result.** `pt/quiz.html` linked to
  `about.html#contact-form` without the `?service=` parameter the EN version
  sends, and `pt/about.html` never had the pre-fill logic in the first place.
  Every Portuguese visitor who completed the quiz arrived at a blank form with
  an empty `quiz_result` in the payload. Both halves fixed; PT and EN quiz
  engines are now structurally identical so they can be diffed.

### Fixed — P1

- **Blank page without JavaScript.** `.reveal` defaults to `opacity:0` and was
  only ever cleared by JS, so with JS off the services grid, client logos, CTA,
  newsletter and the whole contact form were invisible. Added a `<noscript>`
  fallback, plus a self-cancelling timer that reveals everything if `site.js`
  itself is blocked or fails to load.
- **Mobile menu.** Closed menus were hidden with `opacity` + `pointer-events`
  only, which leaves links in the tab order — keyboard users fell into five
  invisible links on every phone viewport. Now `visibility:hidden`. Added an
  Escape handler, a real focus trap (the markup claims `aria-modal="true"`),
  focus restore to the hamburger, and release of the `body{overflow:hidden}`
  scroll lock when crossing back to desktop width — previously, opening the menu
  and rotating to landscape left the page permanently unscrollable.
- **Reduced motion.** Nothing in the site honoured `prefers-reduced-motion`.
  The infinite 22s marquee was a WCAG 2.2.2 failure on its own. Now the marquee,
  hero zoom, reveal transitions and all smooth scrolling stop when the OS
  setting is on.
- **Quiz state and accessibility.** Browser Back used to leave the page and
  destroy all four answers; step and answers now live in the URL hash, so Back
  steps between questions and a result can be refreshed, bookmarked and shared.
  Focus moves to each new question heading instead of falling to `<body>`.
  `JSON.parse` of the option data-attributes is guarded. The tie-break
  (always Show Design on a perfect tie) is now documented rather than incidental.
- **`100vh` hero** replaced with `100svh`, which excludes the collapsing mobile
  URL bar, so the hero no longer jumps on first scroll. The 640px floor is also
  released on short landscape viewports.

### Follow-up fixes (reported from mobile testing)

- **About page mobile menu was missing half the site.** `about.html` and
  `pt/about.html` listed only Serviços/Services and Sobre/About — 4 links where
  every other page has 6. Field Notes and the quiz were unreachable from a phone
  on the About page in both languages. The desktop nav was complete, so this was
  mobile-only.
- **PT quiz results rendered raw HTML entities** (`L&#237;der de Design`).
  `SERVICES_PT` held 125 entities like `&#237;`, and `renderResult` writes the
  mode name, rationale and description with `.textContent`, which does not
  decode them — only `nameHTML` went through `.innerHTML`, which is why the
  heading looked right and everything under it did not. The data is now literal
  UTF-8; `&amp;` is preserved in `nameHTML`, which is genuinely markup. EN was
  never affected — it had no entities.
- **PT pages sent visitors back to the English home.** The logo on all 11 PT
  pages pointed at `../index.html`, and `pt/404.html` and `pt/thank-you.html`
  did the same from their back-to-home CTAs. `pt/404.html`'s CTA also still read
  "Back to home" in English. No language detection was added — on a static site
  each page already knows its own language, so the links are simply correct now.
  The EN/PT switcher still crosses languages, as it should.

### Corrected from the audit

An earlier draft reported the service icons and gradients on `services.html` and
`pt/services.html` as broken, because they use `../images/…` from pages at or near
the site root. **That was wrong.** Browsers discard leading `..` segments that
would escape the root (RFC 3986), so the paths resolve correctly and always have.
The site has zero broken links. The paths remain fragile — they would break if
either page moved into a subdirectory — but nothing is broken today.

### Still outstanding (P2/P3 backlog)

- `legal.html` / `pt/legal.html` name **Web3Forms** as the contact-form processor;
  it is n8n Cloud since v1.43. cal.com is undisclosed. The cookie section claims
  no analytics is active while MailerLite loads on all 23 pages with no consent
  gate. *Agreed direction: correct the text and gate MailerLite behind consent.*
- `© 2025` hardcoded on 23 pages.
- JSON-LD `sameAs` points at `linkedin.com/company/lumenandpixel`; every visible
  link uses `lumen-and-pixel`. One of them is wrong.
- Superseded files still live and crawlable: `articles/index.html`,
  `articles/article-template.html`, `pt/field-notes.html`.
- Article templates are `robots: index, follow` with `ARTICLE TITLE` placeholders.
- No `hreflang` on 20 EN/PT pairs; no `sitemap.xml`; no `robots.txt`.
- Dead assets: `_shared.css` (an abandoned, entirely different design system),
  `images/RB.png` (3.1 MB), `images/logos/palacio.png`, two stray `.txt` files.
- `<main>` missing on index/about/services in both languages.
- 51 `<img>` tags, none with `width`/`height` or `loading="lazy"`.
- The remaining shared-CSS extraction: ~200 lines of tokens/nav/footer are still
  duplicated in every page's inline `<style>`.

---

## v1.43 — June 2026

### Base: uploaded v1.42 (with Field Notes section added externally)
This version uses the externally-produced v1.42 as its base, which includes the Field Notes section and articles directory created in a separate chat. The contact form migration was applied on top of this base.

**Important process note:** All website changes must be made in this chat only to avoid version conflicts. The Field Notes incident (changes made outside this chat) is documented here as a reminder of why this matters.

### Contact form migrated from Web3Forms to n8n
Applied to `about.html` and `pt/about.html`.
- Removed: `action`, `access_key`, `botcheck`, `redirect`, `subject` hidden fields
- Added: `fetch()` POST to `https://lumenandpixel.app.n8n.cloud/webhook/inbound-lead`
- On success: `window.location.href = 'thank-you.html'`
- On error: inline status message in brand colours
- Button disables + label changes during request
- All existing JS preserved: quiz pre-fill, smooth scroll, hash routing, hamburger nav
- Payload keys: `name`, `company`, `email`, `service`, `message`, `source`, `entry_page`, `quiz_result`
- Webhook note: `webhook/` = production (always on); `webhook-test/` = only active during n8n editor testing

---

## v1.42 — June 2026

### Field Notes section — correct structure + nav active state fix

**URL structure (final):**
- `/field-notes/index.html` — EN hub
- `/field-notes/slug.html` — EN article/case study
- `/pt/field-notes/index.html` — PT hub (fully translated UI)
- `/pt/field-notes/slug.html` — PT article/case study
- Language switcher on each page links to the same slug in the other language

**Active nav link fix (all 16 existing pages):**
- Active nav link: `var(--blue-700)` text + 2px `var(--green-500)` underline via `::after`
- Language switcher active: bold navy + 1.5px green underline
- Replaces illegible green-text-on-light-nav pattern

**New files (4):**
- `field-notes/index.html` — EN hub with filter (All / Articles / Case Studies), empty state, filter JS
- `field-notes/article-template.html` — EN article template with all meta, lede, body styles, callout box, footer CTA
- `pt/field-notes/index.html` — PT hub, full Portuguese UI, mirrors EN article list
- `pt/field-notes/article-template.html` — PT article template, all strings translated

**Nav updated on all 16 existing pages:**
- EN: Field Notes → `field-notes/index.html`
- PT: Notas de Campo → `field-notes/index.html` (relative = `/pt/field-notes/index.html`)
- Desktop nav + mobile menu updated on all pages

**How to publish a new article:**
1. Duplicate the relevant template (EN + PT), rename both to the same slug
2. Fill in all PLACEHOLDER values (title, slug, date, read time, lede, body, meta)
3. Add matching `<a class="fn-article-item">` entry to both hub pages
4. Deploy both language versions together

---

### Field Notes section + nav active state fix

**Active nav link fix (all 16 pages):**
- Active nav links now use `var(--blue-700)` text (dark navy, WCAG compliant) with a 2px `var(--green-500)` underline `::after` pseudo-element instead of green text on light nav background
- Language switcher active state fixed with same pattern (bold navy + thin green underline)

**New section: Field Notes**
- `/articles/index.html` — EN hub. Hero, filter buttons (All / Articles / Case Studies), article list (empty at launch, placeholder state shown). Filterable by JS with no page reload.
- `/articles/article-template.html` — reusable template for every new article or case study. Contains all semantic markup, full CSS, `og:type: article`, `article:published_time` meta, back navigation, article body styles (h2/h3, blockquote, callout note, lede), footer CTA.
- `/pt/field-notes.html` — PT hub mirror. Full PT UI (nav, hero, filters, footer). Articles link to EN `/articles/` pages. Language switcher on EN articles links back to this PT hub.

**Nav updated on all 16 existing pages:**
- Field Notes added to desktop nav and mobile menu on all EN pages (`articles/index.html`)
- Notas de Campo added to desktop nav and mobile menu on all PT pages (`../articles/index.html`)

**How to publish an article:**
1. Duplicate `articles/article-template.html`, rename to slug
2. Fill in: title, slug, date, read time, category tag, lede, body content, all meta tags
3. Add matching `<a class="fn-article-item">` entry to both `articles/index.html` and `pt/field-notes.html`
4. Deploy

---

## v1.41 — June 2026

### Complete `<head>` audit and upgrade across all 16 pages

**New assets added to `/images/`:**
- `favicon-16x16.png` and `favicon-32x32.png` — PNG fallback favicons (rasterised from SVG) for browsers that don't support SVG favicons
- `apple-touch-icon.png` (180×180) — replaces incorrect `og-image.png` reference on iOS home screen save
- `android-chrome-192x192.png` and `android-chrome-512x512.png` — for Android PWA/Chrome

**New root file:**
- `site.webmanifest` — PWA manifest referencing Android icons, theme colour `#021829`

**OG image fixed:**
- `og-image.png` resized from 1536×1024 to correct 1200×630 (LinkedIn/WhatsApp spec) with centre crop

**All 16 pages updated:**
- Favicon set: SVG primary + PNG 32×32 / 16×16 fallbacks
- `apple-touch-icon` corrected to `apple-touch-icon.png` (180×180)
- `<link rel="manifest">` added
- `<meta name="theme-color">` added (#021829)
- `<link rel="canonical">` added (page-specific absolute URL)
- `<meta name="robots">` added (`index,follow` on content pages; `noindex,nofollow` on quiz, thank-you, 404)
- `<meta name="description">` added (unique per page, separate from og:description — required for Google SEO)
- `og:image:width` (1200) and `og:image:height` (630) declared explicitly after og:image
- `og:type` and `og:site_name` standardised across all pages

**Homepage only:**
- JSON-LD Organisation schema added (schema.org/Organization — name, URL, logo, description, founder, address, email, sameAs)

**Decision: Drive URL approach abandoned.** All brand assets live in the repo under `/images/`. No external hosting needed for a static site on GitHub Pages. Reliable, fast, zero dependency.

---

## v1.40 — May 2026

### Resources page hidden from navigation
- Removed the Resources link from desktop nav, mobile menu, and lang-switch on all 16 pages (EN + PT).
- The page files (`resources.html`, `pt/resources.html`) are preserved on disk and accessible via direct URL. Nothing deleted.
- Reason: roadmap item, not ready for public visibility.
- To restore: re-add `<li><a href="resources.html">Resources</a></li>` to nav-links and mobile-menu on all pages.

### Founder section hidden on About page
- Wrapped the `.founder` section and its preceding `.divider` in `<div style="display:none">` on both `about.html` and `pt/about.html`.
- Content preserved in full — name, bio, photo placeholder, role.
- Reason: not yet substantiated enough to add credibility at this stage. To be restored when speaker/public appearances justify the personal profile section.
- To restore: remove the `<div style="display:none">` wrapper and its closing `</div>` from both pages.

### Cal.com discovery call CTA added to About page
- Added a "Book a discovery call" button in the contact-left panel on both `about.html` and `pt/about.html`.
- Sits below the social links (Instagram / LinkedIn), separated by a thin rule.
- Links to `https://cal.com/lumenandpixel` — update this URL when the cal.com account is configured.
- PT label: "Agendar uma chamada" / "Prefere falar diretamente?"
- Provides a sync (call) path alongside the existing async (contact form) path.

### Package and versioning convention established
- From this version forward: zip file named `lumenandpixel-v{MAJOR}.{MINOR}.zip`, folder inside matches.
- Versioning increments sequentially from v1.40.

---

## v1.41 — May 2026

### PT copy audit fixes

Full audit conducted across all EN and PT pages. EN copy assessed as consistent and deliberately left unchanged. The following PT errors were corrected:

**Values section — pt/about.html**
- "Artesanato Intencional" → "Execução Intencional" (artesanato = handicraft, wrong connotation for professional practice)
- "Clareza Antes da Complexidade" → "Clareza Primeiro" (literal translation, reads as translated rather than native)
- "A Alegria como Padrão" → "A Alegria como Critério" (padrão reads as ISO standard; critério = the measure by which success is judged)

**Terminology and consistency — pt/services.html**
- "Pré-Produção Programming" → "Programação de Pré-Produção" (untranslated English word)
- `<em>&amp; Automation</em>` → `<em>&amp; Automação</em>` in Show Control h2 heading (untranslated)
- "3D Pre-Visualização" → "Pré-Visualização 3D" (inverted word order from PT convention)
- "fly-throughs interativos" → "percursos virtuais interativos"
- "walkthroughs animados" → "percursos animados"

**European PT corrections**
- "Ainda não tenho certeza" → "Ainda não tenho a certeza" (Brazilian PT → European PT; missing article)
- "Director de Produção" → "Diretor de Produção" (old orthographic convention)

**Anglicisms**
- "Produções em tour" → "Digressões" (personal preference over "produções itinerantes")
- "dia do show" → "dia do espetáculo" (mixed register)
- "browser" → "navegador" (pt/index.html newsletter fallback)

**Terms intentionally kept in English (industry standard in PT context)**
- load-in (universal in Portuguese production industry; "montagem" would signal outsider)
- briefing (fully adopted into PT)
- rigging (no established PT equivalent in this industry)
- plot (technical term, no PT equivalent)
- show file / ficheiro de show (hybrid accepted in industry)

**EN copy — no changes made**
EN copy assessed as consistent in register throughout. The quiz and services page problem/response tables are the strongest writing on the site. AI-pattern density exists but is not at a level that damages credibility with a professional audience. Specific observations documented but not acted on pending Ricardo's direction.

**PT quiz encoding — no action needed**
Apparent encoding issue was a false positive from text extraction. The file uses HTML entities (&#227; etc.) which are valid HTML and render correctly in browsers.

---



### Hero image replaced
- New image: backstage technical rig with stage visible in background.
- Processing applied: highlight compression, shadow toning toward brand blue `#021829`, overall darkening. Image is intentionally near-abstract — scene is barely readable, serves as texture behind hero text.

### Hero headline rewritten
- Old: "Crafting pixel perfect experiences for live events."
- New: "The creative is ready. Is the system?"
- Rationale: original headline was generic and positioned on output. New headline names the specific tension the services resolve.

### Quiz surfaced to hero and navigation
- "Find your fit" link added to desktop nav and mobile menu on all 16 pages.
- Second CTA button added to homepage hero alongside "Explore services".
- Previously: quiz was only reachable from the bottom of the services page.

### Scope signal block integrated into hero
- Seven context tokens (event types, geography, production phase) added as a subtitle line inside the hero, between the headline and the CTAs.
- Replaced an earlier standalone "scope strip" section between hero and marquee, which did not fit visually.

### Client logo banner added to homepage
- Section heading: "Trusted by" (EN) / "Confiam em nós" (PT).
- Seven logos: SAP, Randstad, Verisure, CGD, Palácio da Bolsa (text), Yeatman, Real Companhia Velha.
- Later updated: Palácio da Bolsa removed (no image asset available). Six logo items remain.
- Logos self-hosted under `images/logos/`. SVG logos (Randstad, Verisure, CGD) preprocessed to white paths. PNG logos (SAP, Yeatman, RCV) have transparent backgrounds and use `filter: invert(1)`.
- Randstad rebuilt as stacked SVG (mark above wordmark) to solve readability at small size.
- RCV cropped to wordmark only — heraldic crest removed from crop.
- Position: between service cards and "One partner. Every system." CTA banner.

### Service card icons replaced (homepage)
- Old: custom inline SVG icons in brand green.
- New: four PNG icons extracted from uploaded icon sheet (spotlight motif per service), rendered white via `filter: invert(1)` on gradient backgrounds.
- Grainy gradient backgrounds generated as SVG files using `feTurbulence` filter — no raster files.
- Gradient colour map: Show Design (blue→green), Show Control (black→steel blue), System Architecture (dark blue shift), Technical Direction (blue→forest green).

### Stock images replaced on Services page
- Four Unsplash images removed.
- Replaced with gradient panels matching the homepage card gradients, centred icon at 120px.
- No external image requests on the services page.

### Scroll anchor fix on Services page
- `scroll-margin-top: 136px` added to `.service-section`.
- Fixed: section headings were being obscured by the sticky tab nav (68px main nav + 52px tab nav + 16px breathing room) when jumping to anchors.

### "From the field" project story section added to About page
- New section between founder block and contact form on both `about.html` and `pt/about.html`.
- Single story card, placeholder content: corporate awards ceremony, signal routing problem, System Architecture service.
- Structure: service tag + context meta, headline, two body paragraphs, pull quote with role attribution.
- Design: green left border accent, subtle green quote background, max-width 680px body.
- Section title ("From the field / How it works in practice") scales to multiple stories without structural change.
- Placeholder quote: "We've never had a load-in this clean." — Production Manager.
- To be replaced with a real named project when available.

---

## Persistent decisions (apply to all versions)

### Technology stack
- Pure HTML/CSS/JS. No framework. No build step.
- Hosted on GitHub Pages. DNS via GoDaddy.
- Forms: Web3Forms (contact), MailerLite (newsletter).
- Access key (Web3Forms): _redacted in v1.53. Web3Forms is no longer used; the key remains in git history and should be revoked in the Web3Forms dashboard._
- MailerLite account: `2252485`, form ID: `gZXg1D`

### Brand tokens
- Page background: `#021829` (blue-700)
- Accent: `#33fb31` (green-500)
- Display font: Space Mono
- Body font: Nunito

### Language structure
- EN pages: root (`/`)
- PT pages: `/pt/` subdirectory
- Lang switcher in every nav (desktop + mobile)
- All content changes must be mirrored to PT equivalents

### File structure conventions
- `images/` — hero, logo-mark, favicon, og-image
- `images/logos/` — client logo files
- `images/icons/` — service icons
- `images/gradients/` — SVG grain gradients per service
- `pt/` — Portuguese mirror of all EN pages

### Pages currently hidden from navigation (not deleted)
- `resources.html` + `pt/resources.html` — roadmap, hidden as of v1.40
- `.founder` section on About — hidden as of v1.40, content preserved
