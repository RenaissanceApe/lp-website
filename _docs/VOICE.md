# Voice

The yardstick for every word a visitor reads on lumenandpixel.com, in English and in European
Portuguese. Built in CR1 from Brand Book §10 as `DESIGN.md` carries it ("Expert in repose"; no
marketing filler: "passionate", "seamless", "bespoke") and from CLAUDE.md "Voice" (specific
numbers, no filler). The copy review (CR2–CR6) rewrites to these rules; anything new on the site
follows them too.

Each rule is short so it can be checked. When a rule and the Brand Book disagree, the Brand Book
wins: say so in your PR, don't edit this file in passing.

Read in this order: **1. Meaning stays fixed** → **2. The voice** → **3. Telltales** →
**4. Portuguese** → **5. Fixed terms** → **6. Checking your work**.

---

## 1. Meaning stays fixed (D13)

The copy review changes **wording only**. Before you change a line, check each of these against
the old line. If any answer is "yes", don't make the change: leave the line, and list it in your
PR under *Needs your decision* with the problem and a suggested line.

| # | Question | Example of a "yes" |
|---|---|---|
| M1 | Does the new line add, remove or change a **number**, date, duration, price or quantity? | "within one business day" → "same day" |
| M2 | Does it add or remove a **claim**: something the studio says it does, did, has, or guarantees? | adding "we've done 200 shows"; dropping "with redundancy built in" |
| M3 | Does it change **what a service includes**, its phases, its scope or who it is for? | "Phase 4: Design Support" turned into "Aftercare" |
| M4 | Does it change a **call to action**: where the link goes, what the button does, or what the visitor is asked to do? | "Start a conversation" → "Get a quote" (a quote is a different promise) |
| M5 | Does it name a **client, venue, city, person, tool or brand** that wasn't there? | adding "for SAP" to a sentence |
| M6 | Does it touch anything in the **frozen list** below? | — |
| M7 | Does the EN line and its PT line now say **different things**? | — |

**Frozen: never change in the copy review**

- The consent label on both forms, word for word (`INTAKE.md`, "Consent wording"), and the
  "By submitting this form…" notice under the contact form (legal meaning).
- Form field `name`s, option `value`s (English in both languages), ids, the honeypot and its label.
- `legal.html` and `pt/legal.html` (out of this set: #28, PR #83).
- Product, client and place names; quoted law text and its citation (Field Notes: "Portaria
  n.º 101/2023 na redacção da Portaria n.º 4/2026/1", "alínea b)", Portuguese terms quoted in the
  EN article such as *aluguer de equipamento audiovisual*).
- The client's quote on About ("We've never had a load-in this clean.") is a quotation: keep it.
- The OG image line "The creative is ready. Is the system?" is text inside an image: the `alt`
  must keep quoting it exactly, in English, on PT pages too.
- Hidden blocks (`style="display:none"`), such as the founder section on About: not visible, not
  in this set (PW4, #42).

**Allowed:** shorter sentences, plainer words, removing filler, splitting or joining sentences,
replacing a vague phrase with a **specific one already on the site** (e.g. "fast" → "within one
business day" only where that promise already applies), fixing grammar, spelling and translation
errors, making EN and PT say the same thing.

**Never invent.** No new number, client, city detail, price, testimonial, credential or claim,
not even a plausible one. If a line is vague and the only cure is a fact you don't have, cut the
vague part or leave it, and note it for the owner.

## 2. The voice

Brand Book §10, as `DESIGN.md` names it: **expert in repose**. A senior technician who has
already seen this problem, telling a peer what matters. Calm, exact, a little dry. Written for
people who already know what a DMX universe is (`DESIGN.md`, Overview).

The best model on the site is the Field Note `field-notes/portugal-events.html`: first person,
short declarative sentences, real numbers, one point per paragraph, no selling until the last line.

| # | Rule | Check |
|---|---|---|
| V1 | **Specific beats general.** Name the thing: the console, the protocol, the number, the deadline. | Could a competitor paste this sentence onto their site unchanged? Then it's too general. |
| V2 | **One idea per sentence.** Most sentences under 20 words; none over 30. | Count. |
| V3 | **Plain verbs.** "We program", "we check", "we document", not "we leverage", "we empower". | Telltale list, §3. |
| V4 | **Active voice, real subject.** "We map every signal path", not "Every signal path is mapped". | Find "is/are/was + past participle" with no "by". |
| V5 | **No selling adjectives.** Let the fact carry the weight. | Delete the adjective: if the sentence still says the same, keep it deleted. |
| V6 | **Say it once.** No restating the heading in the first line, no summary sentence that repeats the paragraph. | Read heading + first sentence together. |
| V7 | **"We" is the studio, "you" is the reader.** "I" only in a signed Field Note. Never "our clients" when you mean "you". | — |
| V8 | **Calm punctuation.** At most one em dash per paragraph, no exclamation marks, no ellipses for effect. | Count `—` and `!`. |
| V9 | **Sentence case** for headings, buttons and labels in both languages: "Read more", not "Read More". Proper names keep their capitals (service names, products). | — |
| V10 | **en-GB spelling, -ise forms**: colour, organisation, visualisation, synchronise, centre, enquiry, licence (noun). **program / programmed / programming** for consoles, show files and media servers (the computing sense, also en-GB); **programme** only as a noun for a scheme or an event programme ("the Portugal Events programme"). The site mixes these today. | Grep: `iz`, `color` outside CSS, `programme` used as a verb. |
| V11 | **Numbers as numerals** for anything measured (4 hours, 48 hours, 6 to 12 weeks, 1,200 guests); words only for "one" in phrases like "one point of contact". Dates: `23 August 2026` (EN), `23 de agosto de 2026` (PT). | — |
| V12 | **Headings name, body explains.** A heading says what the section is ("Two ways to engage"), not a slogan, unless it's a page's single hero line. | — |

## 3. Telltales: what reads as machine-written or generic marketing

Each line: the telltale, why it fails, what to do instead. A telltale is a **fix** when it is a
word in the lists below, and a **consider** when it is a pattern (a pattern can be the right
choice once; three times on a page is a habit).

### 3a. Words and phrases (EN)

| Telltale | Do instead |
|---|---|
| seamless, seamlessly | Say what doesn't break: "one timecode clock, no hand-off between systems". Or cut. |
| passionate, passion | Cut. Show the care in the detail instead. |
| bespoke, tailored, custom-made | "Scoped to your show", or say what is adapted. |
| elevate, take to the next level | Say what changes: "the reveal lands on the downbeat". |
| unlock, unleash, empower, enable (as a selling verb) | The plain verb: "lets you", "you can", or the actual action. |
| leverage, harness, utilise | "use". |
| cutting-edge, state-of-the-art, innovative, next-generation | Name the tool or cut. |
| world-class, best-in-class, premium, top-tier | Cut, or state the fact that would justify it. |
| solutions | Name the service or the thing delivered (a show file, a patch sheet). |
| journey, experience (as a vague noun), ecosystem, landscape | Say what it is: "the show", "the project", "the venue". |
| in today's fast-paced world, in an ever-changing… | Cut the whole clause. |
| Whether you're X or Y… | Address the one reader the page is for, or list the cases plainly. |
| something great, magic, unforgettable, stunning, spectacular | Cut, or say what the audience sees. |
| truly, really, actually, simply, just, very, incredibly, exactly (as emphasis) | Cut. Keep "exactly" only where it means a measured match ("fires at exactly the same frame"). |
| robust, powerful, comprehensive, holistic, end-to-end (as praise) | Say what's covered: "from site visit to post-show debrief". |
| peace of mind, rest assured, hassle-free, worry-free | Say the mechanism: "redundant signal paths and backup media". |
| delve, navigate (figuratively), foster, streamline, optimise (vague) | The plain verb, or the specific action. |
| Keep up with the latest news / Stay in the loop / Sign up today | Say what the reader gets and how often, only if that fact exists on the site; otherwise "Field Notes by email" style naming. |
| Let's make something great / Let's talk (as a whole heading) | A plain invitation tied to the page: "Tell us about the show". |

### 3b. Patterns (EN and PT alike)

| Pattern | Example from the site | Do instead |
|---|---|---|
| **"Not X, it's Y" / "not X but Y"** used as a flourish | "with precision, not luck"; "not only beautiful but executable" | State Y. Keep the contrast only when X is a real belief the reader holds (once per page at most). |
| **Triplets for rhythm**: three items or three clauses where the third adds nothing | "Every cue, every beat, every transition"; "built, programmed, and delivered" | Keep the items that carry information; two is fine; a real list of three facts is fine. |
| **Fragment chains** for drama | "One partner. Every system. Exactly right." | One plain sentence. A single short hero line is allowed per page. |
| **Em-dash chains**: a sentence hung on one or more `—` asides | "From first concept to final cue — we bridge…" | Full stop, comma or colon. Max one `—` per paragraph (V8). |
| **Rhetorical question as an opener** | "Not sure which service fits your project?" | Make it a statement, or keep the question only when it is the reader's own words in quotes. |
| **"-ing" tail clause** that restates the main verb | "…systems — turning vision into a show that can actually be built" | Cut the tail, or make it its own sentence with a fact. |
| **Empty intensifiers / superlatives** | "the only metric that truly matters"; "the most spectacular moments" | Cut the intensifier. |
| **Abstract nouns doing the work** | "intentionality", "alignment", "differentiator" | A verb with a subject: "we decide every colour temperature before the show". |
| **Mirror slogans** | "System-level thinking. Show-level results." | One is allowed as the brand line on a page; never two on one page. |
| **Generic placeholders** | "John Doe", "Your Company" | A neutral, local example ("Ana Costa", "Production company") or a format hint. Wording only. |
| **Title Case Everywhere** | "Read More", "Thank You", "Check Your Inbox" | Sentence case (V9). |

### 3c. Grep list (paste into a shell from the repo root)

```sh
grep -n -i -E "seamless|passion|bespoke|tailored|elevat|unlock|unleash|empower|leverag|harness|cutting-edge|state-of-the-art|innovative|world-class|best-in-class|solutions?\b|journey|ecosystem|fast-paced|whether you|something great|unforgettable|stunning|truly|really|incredibl|robust|holistic|peace of mind|hassle|delve|streamline|latest news|stay in the loop|sign up today" <file>
grep -n -i -E "potenci|alavanc|soluç|de classe mundial|excelência|paixão|incrível|extraordinári|sem esforço|sem complicações|únic[ao] e|imersiv|experiência única|não só|não apenas|quer seja|esteja você|você|gambiarra|roteamento|equipe|contato|tela\b|time\b" <pt-file>
grep -c "—" <file>   # em dashes: compare with paragraph count (V8)
```

A hit is a lead, not a verdict: "show control" is not "control" filler, "time" in English is fine.

## 4. Portuguese (pt-PT)

PT is a translation of **meaning**, not of words (CLAUDE.md). Read the EN line, decide what it
says, then say that in the Portuguese a Porto production manager would write in an email.

### 4a. EN and PT rules side by side

| Topic | EN | PT (pt-PT) |
|---|---|---|
| Address | "you", "your" | **"você" implied, never written**: verb in 3rd person + "o seu / a sua" ("Fale-nos do seu projeto"). Don't write "você". Exception to decide: the signed Field Note uses "tu" (see COPY_REVIEW). |
| Orthography | en-GB (V10) | **AO90** everywhere: direção, ação, exceção, teto, atual, diretamente, projeto. Pre-1990 forms (direcção, acção, excepção, tecto, actual) are fixes, except inside quoted legal titles. |
| Months | 23 August 2026 | **lower case**: 23 de agosto de 2026; "agosto de 2026" (not "Agosto 2026"). |
| Numbers | 1,200 · 40,000 € | 1200 or 1 200 · 40 000 € (space, or the dot the article already uses; one style per page). Percent: 25 %. |
| Case | Sentence case | Sentence case. Portuguese never title-cases: "Saber mais", not "Saber Mais". |
| Quotes | “ ” | « » or “ ”; one style per page. |
| Em dash | ≤ 1 per paragraph | Same. Portuguese prose uses even fewer: prefer a comma or a full stop. |
| Buttons | Imperative: "Send message" | Infinitive for buttons and actions: "Enviar mensagem", "Ver resultado". Imperative for invitations in prose: "Fale connosco". Don't mix within one button group. |
| Gender | — | Don't force a gender on the reader: "Vamos pô-lo de volta…" assumes a man. Rephrase around the action ("Volte ao início"). |
| English words | — | Keep only the terms in §5 marked "kept in English". Every other English word in PT running text is a fix ("afterthought", "data paths", "Timecoded"). |

### 4b. pt-PT telltales

| Telltale | Why | Do instead |
|---|---|---|
| potenciar, alavancar, otimizar (vague) | Corporate filler, the PT "leverage". | The real verb: usar, melhorar, reduzir… |
| soluções | Says nothing. | Name the service or the thing delivered. |
| de classe mundial, excelência, paixão, incrível, extraordinário | Selling adjectives (V5). | Cut or state the fact. |
| experiência (as "the experience") | Calque of the EN marketing noun. | "o espetáculo", "o que o público vê". |
| Calques from English | Word-for-word structure: "tomar uma decisão confiante", "a produção está dotada de pessoal", "qualquer coisa que se movesse", "pensamento a nível de sistema", "baseado em Portugal" | Say it the Portuguese way: "decidir com segurança", "a produção tem equipa", "qualquer problema", "sediados no Porto"/"com base em Portugal" (no new fact: keep "Portugal" if EN says Portugal). |
| "Um X. Todos os Y. Exatamente Z." | Fragment chains copied from EN. | One sentence. |
| Brazilian forms | Not pt-PT. | gambiarra → improviso/remendo; roteamento → encaminhamento; equipe → equipa; contato → contacto; tela → ecrã; registro → registo; time (team) → equipa; "qual serviço" → "que serviço"; gerúndio for ongoing action ("estamos adicionando") → "estamos a adicionar". |
| Wrong mood or agreement | Grammar errors read as machine translation. | e.g. "para que cada elemento aterro" → "aterre". |
| "Questão" for a quiz question | A "questão" is an issue; a quiz asks "perguntas". | "Pergunta 1 de 4". |
| Untranslated EN left in a PT page | Reads as unfinished. | Translate (except §5 kept terms and proper names). |

## 5. Fixed studio terms (glossary)

Use these exactly, in both languages. A term marked **kept** stays in English on PT pages (the
Portuguese trade uses it). Capitals as shown: service names are proper names; the rest are
lower case in running text.

| EN | PT | Notes |
|---|---|---|
| Lumen and Pixel | Lumen and Pixel | Never "L&P" in visitor text; never "Lumen & Pixel". Feminine in PT: "a Lumen and Pixel". |
| Show Design | Design de Espetáculo | Service 01. PT service headings on `pt/services.html` currently show the EN name: fix. |
| Show Control & Automation | Controlo de Cena & Automação | Service 02. Short form: Show Control / Controlo de Cena. |
| System Architecture | Arquitetura de Sistemas | Service 03. |
| Technical Direction | Direção Técnica | Service 04. |
| Technical Director | diretor técnico / Diretor Técnico (as a role title) | — |
| Live Production · Visual Systems | Produção ao Vivo · Sistemas Visuais | Home ticker. |
| Field Notes · Field Note | Notas de Campo · Nota de Campo | The publication's name. |
| Find your fit (nav, page) | Descubra o seu serviço | Today PT uses three names (nav "Qual é o meu serviço?", title "Encontre o Seu Serviço", CTA "Descubra o seu serviço"); CR4 picks this one for all three, CR2/CR6 align the nav. Page title: "Find your fit" / "Descubra o seu serviço". |
| Academy | Academia | Sub-brand. |
| pre-viz (running text) · pre-visualisation (spelled out) | pré-viz · pré-visualização | Not "pre-vis", "previz", "Pre-Viz", "pre-vizzing". |
| show file | ficheiro de show | **show kept** in this compound. |
| cue · cue stack · cue sheet | deixa · pilha de deixas · folha de deixas | — |
| show caller · calling | show caller · chamada de deixas | **kept** as a role title ("Chamador de Show" is a calque: fix). |
| timecode · timecoded | timecode · com timecode | **timecode kept**; "Timecoded" as a PT adjective: fix. |
| load-in | montagem | Or **kept** "load-in" where the trade sense of the day matters; pick one per page. Default: montagem. |
| strike / de-rig | desmontagem | — |
| rider (technical rider) | rider técnico | **kept**. |
| brief | briefing | **kept** in PT. |
| show day | dia do espetáculo | Not "dia do show". |
| show (the event) | espetáculo | "show" only inside §5 compounds. |
| rig · PA | rig · PA | **kept** (trade terms; the PT article uses them). |
| signal flow · signal path | fluxo de sinal · caminho de sinal | — |
| media server | servidor de média | — |
| console (lighting) | consola | — |
| venue | sala (the room) / espaço (the venue as a business) | Choose by meaning. |
| crew | equipa técnica | "equipa" alone when clear. |
| supplier | fornecedor | — |
| AV | AV | **kept**. |
| DMX, Art-Net, sACN, SMPTE, MIDI, OSC, NDI | same | Protocol names; write "Art-Net" (its own spelling), not "ArtNet". |
| grandMA2, grandMA3, ETC Eos, Avolites, Resolume Arena, Resolume Avenue, Disguise, QLab | same | Product names as their makers write them ("grandMA3", lower-case g). |

If you need a term that isn't here, use the form the page already uses most, and list it in your
notes file for CR6 to add.

## 6. Checking your work

Before you open a rewrite PR, for every page you changed:

1. Run the grep list (§3c) on the EN and the PT file. Every remaining hit is either justified in
   the before/after table or gone.
2. Count em dashes per paragraph (V8).
3. Read each changed EN line next to its PT line: same meaning (M7)?
4. Walk the M1–M7 questions for every row of your before/after table (D12).
5. Check `<title>`, meta description, `og:*` and `twitter:*` (they repeat the same text; change
   them together), JSON-LD `description`, `alt`, `aria-label`, placeholders, and strings inside
   inline `<script>` (quiz results, filter messages).
6. `npm run check` (parity catches structure drift between EN and PT).

The before/after table in each rewrite PR, per page:

```md
| Where (grep-able snippet) | Before | After | Rule |
|---|---|---|---|
| `id="services"` h3 | Synchronization is the differentiator | One clock for every system | 3b abstract nouns |
```
