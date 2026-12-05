# Copy review: inventory

Every piece of visitor-facing copy on the site, EN and PT, read against `_docs/VOICE.md` in CR1
(December 2026, on `test` after v1.59). Legal pages are out of this set. Each rewrite step (CR2–CR5)
works through its own section below, then sweeps its pages with the grep list in VOICE.md §3c for
anything this list missed.

**How to read a row**

- **Where**: the file and a snippet you can grep for (copy it exactly; `…` marks a cut). "EN+PT"
  means the problem is in both files; the PT snippet is given when it differs.
- **Problem / rule**: what is wrong and the VOICE.md rule (V = voice, M = meaning, 3a/3b =
  telltales, 4 = Portuguese, 5 = glossary).
- **Sev**: **fix** = breaks a rule outright (a listed telltale word, a grammar or translation
  error, untranslated text, an EN/PT mismatch, a glossary term); **consider** = a pattern or a
  judgement: change it if the result is clearly plainer and means the same, otherwise leave it.
- The suggested direction is a hint, not the final line. The final line is yours, checked against
  M1–M7.

Items not listed are **fine**: each page section ends with a count. Counts are text items as a
visitor meets them (a heading, a paragraph, a button, a label, an alt, a meta field), per
language; `twitter:*` repeats `og:*` on every page and is counted once.

**Applies to every page (all steps)**

- **G1 · fix · V10.** Spelling is mixed US/GB. Apply en-GB with -ise (synchronise, visualisation,
  organisation) and "program" as the verb, on every page you own.
- **G2 · fix · V8.** Em dashes: body counts per page (EN / PT) are services 51/51, about 12/14,
  quiz 13/11, home 6/6, 404 2/2, resources 2/2, Field Notes hub 2/3, thank-you 1/1,
  check-your-inbox 1/1, article 1/1. Bring every paragraph to one or none.
- **G3 · fix · V9.** Title Case on headings, labels and buttons ("Read More", "Thank You",
  "Concept to Brief", "Saber Mais"). Sentence case, page-wide, both languages. Service names stay
  capitalised.
- **G4 · fix · 4a.** PT pages mix "show" and "espetáculo", and "load-in" and "montagem". Apply the
  glossary (VOICE.md §5) on every PT page you own.
- **G5.** `og:image:alt` on every page quotes the OG image's English line; it is frozen (VOICE.md
  §1). Fine everywhere.

---

## Shared markup: nav, mobile menu, footer (no step owns it yet)

Repeated in every page. In this set no worker is named for the shared markup; the Dispatcher
assigns it (see *Needs your decision* in the CR1 PR). Whoever owns it changes every page at once.

| # | Where | Problem / rule | Sev |
|---|---|---|---|
| X1 | every `pt/*.html` nav and mobile menu: `Qual é o meu serviço?` | The quiz has three PT names: nav "Qual é o meu serviço?", page title "Encontre o Seu Serviço", CTA "Descubra o seu serviço". EN uses "Find your fit" everywhere. Use "Descubra o seu serviço" (glossary §5). | fix |

Fine: 20 of 21 items per language (skip link, nav and menu labels and links, language switcher,
footer links, aria-labels, logo alt).

---

## CR2: home, 404, thank-you, check-your-inbox

### Home: `index.html`, `pt/index.html`

| # | Where | Problem / rule | Sev |
|---|---|---|---|
| H1 | `pt/index.html` `og:description`: `estúdio de produção de eventos ao vivo baseado em Portugal.` | PT stops after "Portugal"; EN goes on to list the four services. Same meaning in both (M7): list the services as the PT meta description does. | fix |
| H2 | PT meta, `og:description`, JSON-LD: `baseado em Portugal` | Calque of "based in"; "com base em Portugal" or "sediado em Portugal" (no new fact: keep "Portugal"). | consider |
| H3 | `pt/index.html` hero: `O criativo está pronto.` | "o criativo" as a noun is an ad-agency calque. Keep the line's sense; the OG image keeps the EN line (frozen). | consider |
| H4 | `pt/index.html` ticker: `A trabalhar` … `globalmente` | About says "Em todo o mundo" for the same fact; use one form. | fix |
| H5 | EN `System-level thinking.` / `Show-level` `results.` | Mirror slogan (3b). One is allowed per page as the brand line; decide if this is it. | consider |
| H6 | `pt/index.html` `Pensamento a nível de sistema.` / `Resultados ao nível do` | Word-for-word calque (4b); reads as machine translation. | fix |
| H7 | EN+PT Show Design card: `We translate creative ideas into technically executable systems — turning vision…` | Em dash + "-ing" tail + triplet "built, programmed, and delivered" + "actually" (3a, 3b). | fix |
| H8 | EN+PT Show Control card: `Every cue, every beat, every transition — controlled with precision.` | Triplet + fragment (3b); "single, unified system" says the same thing twice (V6). | fix |
| H9 | EN+PT System Architecture card: `built to perform under any condition` | Vague absolute. Removing it drops a claim (M2): rewrite the vague part only, or list under *Needs your decision*. | consider |
| H10 | `pt/index.html` Technical Direction card: `cada elemento aterro exatamente` | Grammar: "aterre" (subjunctive). Also EN "bridging … so every element lands exactly as designed" is an "-ing" tail (3b). | fix |
| H11 | EN `Read More` / PT `Saber Mais` | Title case (G3). | fix |
| H12 | EN `One partner. Every system. Exactly right.` / PT `Um parceiro. Todos os sistemas. Exatamente certo.` | Fragment chain (3b); PT "Exatamente certo" is a calque. | fix |
| H13 | Newsletter: `Stay in the loop` · `Keep up with the latest news.` · `Sign up today.` (PT `Fique a par` · `Acompanhe as últimas novidades.` · `Subscreva hoje.`) | Three generic lines (3a). Name what the email is (Field Notes by email is what exists); don't add a frequency or a promise (M2). | fix |
| H14 | `pt/index.html` placeholder `voce@empresa.com` | Writes "você" (4a). A neutral example address. | consider |
| — | Consent label under the newsletter | **Frozen** (INTAKE.md). Don't touch. | — |

Fine: EN 41 of 54 items, PT 38 of 54.

### 404: `404.html`, `pt/404.html`

| # | Where | Problem / rule | Sev |
|---|---|---|---|
| F1 | `pt/404.html` eyebrow `Error 404` | Untranslated: "Erro 404". | fix |
| F2 | `404.html` `or never shipped to site.` | Broken English ("to the site"); the triplet "moved, renamed, or never shipped" can lose an item (3b). | fix |
| F3 | `pt/404.html` `Vamos pô-lo de volta no rumo certo.` | Assumes a male reader and is a calque of "get you back on track" (4a, 4b). Rephrase around the action. | fix |
| F4 | EN+PT h1 `Looks like there's a cable that's not properly connected.` | Wordy for a one-line joke; shorter keeps the joke. | consider |

Fine: 8 of 12 items per language.

### Thank you: `thank-you.html`, `pt/thank-you.html`

| # | Where | Problem / rule | Sev |
|---|---|---|---|
| T1 | `<title>` and `og:title` `Thank You — Lumen and Pixel` | Title case (G3). | fix |
| T2 | h1 `Thank you — your submission was received.` then `We’ve received your message.` | Says it twice (V6); "submission" is form-speak. | fix |
| T3 | `pt/thank-you.html` `a sua submissão foi recebida` (h1, `og:description`) vs meta description `a sua mensagem foi recebida` | "submissão" is a calque, and the page uses both words (M7 inside PT). Use "mensagem". | fix |
| T4 | `we’ll get back to you shortly` / `responderemos em breve` | Vague; About already promises "within one business day" for the contact form. Use it only if this page is reached from that form alone; it is also the newsletter's redirect, so check INTAKE.md first (M1). | consider |

Fine: EN 9 of 13 items, PT 10 of 14.

### Check your inbox: `check-your-inbox.html`, `pt/check-your-inbox.html`

| # | Where | Problem / rule | Sev |
|---|---|---|---|
| C1 | `<title>` and `og:title` `Check Your Inbox — Lumen and Pixel` | Title case (G3). | fix |

Fine: 11 of 12 items per language. This page is the plainest on the site.

---

## CR3: services, about

### Services: `services.html`, `pt/services.html`

The longest page, and the most patterned: 51 em dashes per language, a "not X but Y" in most
long paragraphs, and Title Case on every label.

| # | Where | Problem / rule | Sev |
|---|---|---|---|
| S1 | meta description `Show Control & Automation` vs `og:description` `Show Control and Automation` | Same name written two ways (glossary §5: "&"). | fix |
| S2 | hero lead `From first concept to final cue — we bridge creative intent…` | Em dash opener; "bridge" is the third use of the word on the site. | consider |
| S3 | **`pt/services.html` service headings in English**: `Show<br><em>Design</em>`, `System`/`Architecture`, `Technical`/`Direction` | Untranslated (4b). Use the PT service names from the glossary; check Service 02's heading too. | fix |
| S4 | `pt/services.html` `Iluminação control network design — universe allocation, node placement, and data flow from console to fixture.` | A whole English sentence on the PT page. Translate. | fix |
| S5 | `pt/services.html` `Vídeo & Data Paths` · `Sistema Único / Timecoded` · `Multi-Sistema / Timecoded` · `não é um afterthought` | English words in PT (4a, §5). | fix |
| S6 | `pt/services.html` `sem gambiarras de retrofit` · `roteamento de sinal` | Brazilian forms (4b): "improvisos", "encaminhamento". | fix |
| S7 | `pt/services.html` `Chamador de Show` | Calque; glossary keeps "Show Caller". | fix |
| S8 | `pt/services.html` `tomar uma decisão confiante` · `Transportamos caminhos de sinal redundantes` | Calques (4b): "decidir com segurança"; "carry" here means "we bring/plan", not transport. | fix |
| S9 | `pt/services.html` `Não sabe qual serviço se adequa` | "que serviço" (4b). | fix |
| S10 | Show Design lead `We translate creative ambition into technically executable systems — giving every idea…` | Repeats the home card (H7) and ends in an "-ing" tail. | fix |
| S11 | `Most shows fail before they begin — not because of weak creative, but because…` and `not only beautiful but executable — a show that the crew can build, the system can run, and the audience will feel.` | "Not X but Y" twice in one paragraph, then a rhythm triplet (3b). | fix |
| S12 | `Clients get sign-off… Teams get a shared reference… Shows get built right the first time.` | Triplet for rhythm (3b). | consider |
| S13 | h3 `Synchronization is the differentiator` | Abstract nouns, sales-deck heading (3b, V12). | fix |
| S14 | `The most spectacular moments in live events are not accidents — they are…` and `This is what show control and automation makes possible.` | "Not X, it's Y" + superlative (3b); grammar: "make possible" (two subjects). | fix |
| S15 | `so that the technology becomes invisible and only the experience remains` | Cliché; also in About and the quiz. | fix |
| S16 | `so the show runs with precision, not luck` | "Not X" flourish (3b). | consider |
| S17 | `Reliable, consistent, and a significant step up from ad-hoc.` | Triplet of praise (3b, V5). | consider |
| S18 | Systems list `GrandMA2, GrandMA3` · `DMX, ArtNet & sACN` (EN+PT) | Product and protocol names as their makers write them: "grandMA2, grandMA3", "Art-Net" (§5). | fix |
| S19 | `in a pre-vis environment` · h4 `3D Pre-Visualization` (PT `Pré-Visualização 3D`) | Glossary: "pre-viz" / "3D pre-visualisation" (§5, G1). | fix |
| S20 | h3 `Infrastructure is not an afterthought` | "Not X" heading (3b). | consider |
| S21 | `When this architecture is designed well, it is invisible — the show works, problems are rare, and recovery from failure is fast.` | Em dash + triplet. The three facts are real: keep them, drop the dash. | consider |
| S22 | Technical Direction lead `We are the single point of technical authority on your event — ensuring everything…` | "-ing" tail (3b). | fix |
| S23 | `Technical Direction is not the same as being on-site AV support. A Technical Director does not wait for problems — they anticipate them, design around them, and resolve them…` | "Not X" + triplet. | consider |
| S24 | `audiences unaware of the machinery behind the experience` | "the experience" as a vague noun (3a). | consider |
| S25 | closing CTA h2 `Not sure which service fits your project?` and `Answer a few quick questions` | Rhetorical opener (3b); "a few quick questions" can be "four questions" (a fact already on the quiz). | consider |
| S26 | `Effective at any stage of production, and often the fastest way to find and fix hidden problems.` | Claim with an intensifier; keep the claim (M2), consider cutting "often the fastest". Removing it is a decision. | consider |
| S27 | all eyebrows and h4 labels (`Concept to Brief`, `Client Approval`, `Single System / Manual` …) | Title case (G3), ~60 labels per language. Do the whole page or none. | fix |

Fine: EN about 190 of 224 items, PT about 180 of 224 (the "What we hear" quotes are the reader's
voice and read well; the systems lists are specific).

### About: `about.html`, `pt/about.html`

| # | Where | Problem / rule | Sev |
|---|---|---|---|
| A1 | **#41** `Design, lighting and video are my passion — exploring and creating brings me the most joy.` (PT `são a minha paixão`) | "passion" (3a), "my" on a "we" page (V7), em dash. | fix |
| A2 | **#41** `as any world-class design project` (PT `excelência e intencionalidade que qualquer projeto de design de classe mundial`) | "world-class" (3a); PT adds "excelência" (also 3a, and not in EN). | fix |
| A3 | **#41** CTA `Let’s make` `something` `great.` (PT `Vamos criar` `algo` `extraordinário.`) | "something great" (3a); PT is stronger than EN (M7). | fix |
| A4 | `We exist to change that. Whether it's a photorealistic pre-viz…, or an automation cue sheet… — every pixel, every lumen, is placed on purpose.` | "Whether it's…" (3a) + em dash + pair-for-rhythm. The three examples are facts ("sign-off in days" is a claim: keep). | fix |
| A5 | `the same craft and intentionality` · `treated as afterthoughts — bolted on at the end rather than woven into the creative from the start` | Abstract noun; "rather than" mirror (3b). | consider |
| A6 | Value 03 `That's the only metric that truly matters.` | Empty intensifier, "truly" (3a). | fix |
| A7 | Value titles `Intentional Craft` · `Clarity Before Complexity` · `Joy as a Standard` | Title case (G3); "Intentional Craft" is abstract. | consider |
| A8 | meta description `a creative director and technical director` vs `og:description` `a creative director and lighting designer` (EN+PT) | The two say different things about the founder (M7). Which one is true is the owner's fact: list under *Needs your decision*, change neither on a guess. | fix (owner) |
| A9 | Case study `a signal flow that actually worked` | "actually" (3a). The rest of the case study is the voice to aim for. | consider |
| A10 | Contact `No commitment, no pressure — just a conversation.` | Triplet cliché (3b). | consider |
| A11 | `pt/about.html` `Trabalha com clientes` beside `Baseados em` | Number agreement: the studio is "we" (plural) in the next label. | fix |
| A12 | Form label `Company / Organization` | en-GB "Organisation" (G1). Label only; the field name stays. | fix |
| A13 | Placeholders `John Doe` · `Your Company` · `john@yourcompany.com` (PT `João Silva` · `A Sua Empresa` · `joao@suaempresa.com`) | Generic placeholders (3b); PT title case. | consider |
| A14 | `pt/about.html` quote attribution `Diretor de Produção` for EN `Production Manager` | Different role (a director, not a manager). Role titles are facts; match EN ("Gestor de Produção" or keep EN). | consider |
| — | Consent label and "By submitting this form…" | **Frozen.** | — |
| — | Founder block (`style="display:none"`): bio, "Add your photo here" | Hidden; not in this set (PW4, #42). EN has a third bio paragraph PT lacks: note for PW4. | — |

Fine: EN about 62 of 76 items, PT about 59 of 74.

---

## CR4: quiz, resources

### Quiz: `quiz.html`, `pt/quiz.html`

Visible questions, answer cards, and the result texts in the inline script (`results` object:
titles, bodies, path names). **`quiz.html` and `pt/quiz.html` write many characters as HTML
entities** (`Quest&#227;o`, `&#8212;` for —, `&#8217;` for ’): if a snippet below doesn't match,
grep for its entity form. Keep the file's existing style when you edit.

| # | Where | Problem / rule | Sev |
|---|---|---|---|
| Q1 | `<title>`, `og:title` `Find Your Fit` / `Encontre o Seu Serviço` | Title case; PT name differs from the glossary (X1). | fix |
| Q2 | `pt/quiz.html` `Questão 1 de 4` (×4) | "Pergunta" (4b). | fix |
| Q3 | noscript `The fit finder needs JavaScript.` / `O questionário precisa de JavaScript.` | Three names for one tool (EN "fit finder", PT "questionário", nav "Find your fit"). Use the glossary name. | fix |
| Q4 | script results: `programme in the venue` · `programme the full show file` | Verb is "program" (V10); services already says "program". | fix |
| Q5 | Show Design result `Show Design bridges that gap — we build the visual system that connects what you imagine to what can actually be built, programmed, and delivered on stage.` | Em dash + triplet + "actually" (3a, 3b). | fix |
| Q6 | `Real-time flexibility is what your situation demands.` | Filler sentence (V6). | fix |
| Q7 | Show Control result `eliminating the manual decisions and timing risks that compound on show day` | "-ing" tail (3b). | consider |
| Q8 | results open `Your answers point to…` four times | Repetition is fine in a template; consider varying only if it reads as a form letter. | consider |
| Q9 | `pt/quiz.html` `conseguia resolver qualquer coisa que se movesse` | Literal calque of "anything that moved" (4b). | fix |
| Q10 | `pt/quiz.html` `Isto determina qual versão do serviço melhor se adapta` · `A produção está dotada de pessoal` · `independentemente de quantas vezes toca` | Word order, calque, and a mistranslation ("plays" = is performed: "quantas vezes for apresentado"). | fix |
| Q11 | Q4 lead `helps us confirm which service creates the most value for you` | Sales filler (3a). | consider |

Fine: EN about 74 of 84 items, PT about 70 of 85. The answer cards are written in the reader's own
voice and are the strongest copy on the page.

### Resources: `resources.html`, `pt/resources.html`

| # | Where | Problem / rule | Sev |
|---|---|---|---|
| R1 | meta description `templates, tools, and training` vs `og:description` `…design kits in the store, and deep-dive training in the Academy.` | Two descriptions of one page; "deep-dive" (3a). Align (M7 inside a language). | fix |
| R2 | hero `Tools and knowledge for better` `live production.` | Generic (V1). | consider |
| R3 | `Ready-to-use production assets in the store. Deeper learning in the Academy. Both built from real show experience.` | Fragment chain (3b). | consider |
| R4 | `Open a file, customise to your show, deliver on time.` | Triplet (3b). | consider |
| R5 | `built for working professionals who want to go deeper, faster.` (PT `aprofundar conhecimentos mais rapidamente`) | Filler (3a). | fix |
| R6 | `Coming soon` and `Academy launching soon` on one card | Says it twice (V6). | consider |

Fine: 22 of 28 items per language.

---

## CR5: Field Notes hub, template, articles

### Hub: `field-notes/index.html`, `pt/field-notes/index.html`

| # | Where | Problem / rule | Sev |
|---|---|---|---|
| N1 | **#38** `id="emptyState"`: EN `Articles are on their way. Check back at launch.` / PT `Os artigos estão a caminho. Volte em setembro.` | EN and PT promise different things (M7), and both are out of date: an article is live, and the message now shows only when a filter is empty (Case Studies). Write one meaning for both: there is nothing in this category yet. Drop the date and the launch promise; don't add a new one (M1, M2). | fix |
| N2 | `pt/field-notes/index.html` card date `Agosto 2026` | PT months are lower case: "agosto de 2026" (4a). | fix |
| N3 | `pt/field-notes/index.html` teaser `encontrei uma excepção` | Pre-AO90 spelling: "exceção" (4a). | fix |
| N4 | meta description and lead `and the thinking behind the work` | Vague tail (V1). | consider |

Fine: EN 12 of 16 items, PT 12 of 16.

### Article template: `field-notes/article-template.html`, `pt/…`

Author-facing placeholders in capitals (`ARTICLE TITLE`, `MONTH YEAR`): leave them.

| # | Where | Problem / rule | Sev |
|---|---|---|---|
| P1 | closing CTA `Working on a production?` `Let's talk.` | Rhetorical opener + "Let's talk" (3a, 3b). The live article uses a specific CTA ("Talk through a technical budget"); the template could ask for one per article. | consider |

Fine: 12 of 13 items per language.

### Article: `field-notes/portugal-events.html`, `pt/…`

The site's voice model (VOICE.md §2). A signed, first-person piece: light touch only.

| # | Where | Problem / rule | Sev |
|---|---|---|---|
| E1 | `pt/…/portugal-events.html` `excepção` · `tectos` · `acções` · `directamente` | Pre-AO90 spelling (4a). Keep `redacção` inside the quoted legal citation (frozen). | fix |
| E2 | PT article uses "tu" (`o teu festival`, `Se estás a decidir`, `Se o que precisas`) | Every other PT page addresses the reader as "você" (implied). A signed column can be informal; it's the owner's call (*Needs your decision*). The title also appears on the hub card and in meta/OG. | consider (owner) |
| E3 | "Not X. It is Y." four times: `This is not a detail. It is…` · `a budget line, not a matter of taste` · `The State is not asking… It is paying` · `The question is not how much… It is where…` | The pattern is the author's, and each one makes a point; consider cutting to two (3b). | consider |

Fine: EN about 55 of 58 items, PT about 53 of 57.

---

## EN/PT mismatches in meaning (M7), collected

| Page | EN | PT | Row |
|---|---|---|---|
| Field Notes hub, empty filter (#38) | "Check back at launch." | "Volte em setembro." | N1 |
| About CTA | "something great" | "algo extraordinário" | A3 |
| About opening paragraph | "craft and intentionality" | "excelência e intencionalidade" | A2 |
| Home `og:description` | lists the four services | stops after "Portugal" | H1 |
| Quiz name | "Find your fit" / "fit finder" | three different names | X1, Q1, Q3 |
| About quote attribution | Production Manager | Diretor de Produção | A14 |
| Services headings | PT names in nav | EN names in PT headings | S3 |
| Services, control networks | English sentence | same English sentence | S4 |

## Tally

| Step | Pages (EN + PT) | fix | consider |
|---|---|---|---|
| Shared markup | nav, menu, footer | 1 | 0 |
| CR2 | home, 404, thank-you, check-your-inbox | 16 | 7 |
| CR3 | services, about | 25 | 16 |
| CR4 | quiz, resources | 10 | 7 |
| CR5 | Field Notes hub, template, article | 4 | 4 |
| All | G1–G4 apply on every page | 4 | — |
