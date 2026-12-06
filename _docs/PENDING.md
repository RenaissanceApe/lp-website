# Pending

Things waiting on the owner. Section 1: one-time setup. Section 2: things to try by hand after a
release. Section 3: decisions, each with the answer assumed until the owner gives one.

## 1. Setup

- [x] GitHub → Settings → General → Pull Requests: allow **merge commits** and **squash merging**
      (PARALLEL.md, "What you set up once").
- [ ] Optional: branch rules on `test` and `main` requiring the `checks` job.
- [ ] Issue #14 ("start here") is the old running order; `_docs/ROADMAP.md` replaces it. Close it
      or point it at the roadmap.
- [ ] **Before v1.69 (Academy interest form) merges, n8n:** route `form_type=academy_interest`
      in the inbound-lead workflow. Discard it if `lp_ref_code` is not empty; require `email` and
      `consent=yes`; accept `academy_lang` only as `en` or `pt`. Send the contact to Brevo's double
      opt-in into its own list ("Academy interest", not the newsletter list), with `academy_lang`,
      `lang`, `source_page`, the consent wording (by `form_type` and `lang`, from `INTAKE.md`) and the
      time as attributes; record the consent on the Notion contact as for the newsletter. Answer with
      a 303 to `/check-your-inbox.html` (`lang=en`) or `/pt/check-your-inbox.html` (`lang=pt`).
      Brevo sends the confirmation and, later, the "applications are open" email; the site does no
      email logic. Until this is live, a sign-up would fall through to whatever n8n does with an
      unknown `form_type`.

## 2. To try by hand

### v1.69 Academy interest form

- [ ] On `/resources.html` and `/pt/resources.html`, with n8n routing `academy_interest`: sign up
      with a real address, once choosing English and once Portuguese. Each lands on "check your
      inbox" in the page's language; Brevo's confirmation arrives; once confirmed, the contact is in
      the Academy list (not the newsletter list) with the chosen language. Try without ticking the
      box: the browser stops it. On `/de/resources.html`, the Academy card's button opens the English
      form.

### v1.67 Docs upkeep

- [ ] Nothing on the site to try. When you next start a Dispatcher, check it starts workers from
      `RenaissanceApe/lp-website` and that their PRs open.

### v1.66 Previz quadrant

- [ ] On a phone, open Resources: the assessment card is at the top. Tap "Take the assessment",
      answer every question, and check the result reads well.
- [ ] On the result, press "Download your result card" and open the PNG.
- [ ] Copy the address on the result screen into another browser: the same result should appear.
- [ ] Halfway through, switch from PT to ES with the language switcher: the answers and the
      question you were on should stay.
- [ ] Open `/de/tools/previz-maturity/` (and `/fr/`, `/es/`) on a phone, finish the assessment,
      and read the result: every line should be in that language. Download the card in DE and in
      FR: the card text should be in that language.
- [ ] Open Resources in each of PT, DE, FR and ES: the card's button opens the tool in that
      language.
- [ ] Share `lumenandpixel.com/tools/previz-maturity/` (and the `/pt/` address) in a chat app: the
      preview shows the assessment's name in that language.
- [ ] A few days after release, in Google Search Console, check the five tool pages are indexed.

### v1.65 Languages: German, French and Spanish

- [ ] On a phone, open the menu on Home and tap each of EN, PT, DE, FR, ES: each lands on Home in
      that language with that language underlined. Repeat on Services and on the Field Note.
- [ ] On a DE, FR or ES page, "Get started" lands on the About page's notice, and its button opens
      the English contact form; the notice at the bottom of Home opens the English newsletter
      sign-up.
- [ ] On the English Privacy page the switcher shows only EN and PT; in a German, French or
      Spanish footer, "Privacy" opens the English legal page.
- [ ] On a laptop window about 950 px wide, the top bar shows every link without overlap in each
      language.
- [ ] German: read `/de/` Home top to bottom: it should read like a German studio wrote it. On
      `/de/quiz.html`, answer the four questions: the result names a service and a mode in German,
      and "Gespräch beginnen" lands on the German About page's notice.
- [ ] French: on the French home page, open the menu, tap "Trouvez votre service", answer the four
      questions: "Prendre contact" lands on the About notice.
- [ ] Spanish: take the quiz ("Descubra su servicio") to a result and tap "Ver el servicio en
      detalle".
- [ ] In each of DE, FR, ES, Field Notes: tap the case-study filter: the "nothing in this category
      yet" line appears in that language; tap the first filter: the article comes back.
- [ ] Share the Field Note's German, French and Spanish address in a chat app: the preview shows
      the line in that language (the old English card may stay cached for a while).
- [ ] If you know a native speaker of German, French or Spanish (Spain), ask them to read Home,
      Services and the Field Note once (D18: bot readers only so far).

### v1.64 Copy review

- [ ] Read `_docs/VOICE.md` §1 ("Meaning stays fixed") and say whether the frozen list is right;
      it is the yardstick for every later copy change.
- [ ] Skim `_docs/COPY_REVIEW.md`, "EN/PT mismatches in meaning": eight places where the English
      and Portuguese pages said different things.
- [ ] Home, EN and PT, on a phone and a desktop: read the four service cards, the banner above
      the newsletter and the newsletter block. Each should read as one plain point, with no dashes.
- [ ] Go to a page that doesn't exist (e.g. `/nope` and `/pt/nope`): the PT eyebrow reads
      "Erro 404".
- [ ] Send the contact form from About in each language: the thank-you page says you'll get a
      reply within one business day.
- [ ] Read Services top to bottom in Portuguese: no English left except the kept trade terms
      (rig, rider, briefing, timecode, plot, patch, click track, show caller, ficheiro de show).
- [ ] Services, Show Control, "Where we intervene": the fourth row is "Big reveals" / "Grandes
      revelações".
- [ ] On About, read the three #41 lines (opening quote, first paragraph, contact heading) in both
      languages and say whether they sound like the studio.
- [ ] Take Find your fit to a result in English and in Portuguese, and read the result text: it
      should read as plainly as the answer cards.
- [ ] Open Resources in both languages and check the hero and the two cards.
- [ ] Open Field Notes in both languages, click "Case studies": the message says there is nothing
      in this category yet, with no date.
- [ ] Read the Portugal Events article in Portuguese: the note at the end addresses the reader as
      "tu", like the rest of the piece.
- [ ] Open any Portuguese page at desktop width and on a phone with the menu open: the quiz link
      reads "Descubra o seu serviço", on one line (`pt/legal.html` still has the old label, #94).

### v1.62 Newsletter to Brevo

- [ ] Merge this only once the n8n Brevo version is published (the "Switch the newsletter to
      Brevo" issue), so the Legal page and the workflow change on the same day.
- [ ] Open `/legal.html` and `/pt/legal.html`, "Third-party services" / "Serviços terceiros":
      Brevo is listed where MailerLite was, and MailerLite appears nowhere on either page.
- [ ] Sign up on Home with your own address, once in EN and once in PT: the confirmation email
      comes from Brevo in that language; after you confirm, the contact is in the Brevo
      newsletter list with SIGNUP_LANG, SIGNUP_PAGE, CONSENT_TEXT, CONSENT_SOURCE and CONSENT_AT
      filled in, and the Notion contact still shows Consent Date and Consent Source.

### v1.60 Legal page: every outside service named

- [ ] Open `/legal.html` and `/pt/legal.html`, section "Third-party services" / "Serviços
      terceiros": nine services are listed (GitHub Pages, Cloudflare, n8n Cloud, Notion,
      MailerLite, Google (Gmail), Telegram, cal.com, Gumroad), and the sentence above the list
      names Cloudflare.
- [ ] Read each new sentence against what n8n v2-01 really does. If one is wrong, say which.

### v1.59 Contact and enquiry path

- [ ] Services (EN and PT): click each "Ask about …" / "Pergunte sobre …" link. About opens at
      the form with that service chosen in the "Service" menu.
- [ ] Services close and Home banner: "Start a conversation" / "Iniciar uma conversa" opens About
      at the form with no service chosen.
- [ ] On a phone, tap ☰ → Get started on any page: you should see "…within one business day" at
      the top and "Book a discovery call" below it; scroll a little for the form. Same on `pt/`.
- [ ] Finish the quiz and follow "Tell us about your project": same landing, with the service
      already chosen in the form.
- [ ] Look at the form labels: name, email and message say "(required)" / "(obrigatório)".
- [ ] Any page, EN and PT, at the bottom: click each footer link (Services, About, Field Notes,
      Resources, Contact / Contacto). Contact opens About at the contact form.
- [ ] On a phone with JavaScript off (or the browser's "disable JavaScript"): scroll to the
      footer; the five page links are there and work.
- [ ] 404 page (EN and PT, e.g. `/nope` and `/pt/nope`): the footer links go to the right pages.
- [ ] After v1.59 is live, open any page with DevTools → Network: `base.css`, `site.css`,
      `site.js` and `fonts.css` are requested with `?v=1.59` and return 200.

### v1.58 Upkeep 2

- [ ] Open the Actions tab: the `checks` runs should be green; a yellow warning on "Install
      Chromium system libraries" means the Ubuntu mirror was down that day and nothing more.
- [ ] Quiz with JavaScript off (EN and PT): the line "The fit finder needs JavaScript." /
      "O questionário precisa de JavaScript." shows under question 1, and both buttons open
      Services and the contact form.
- [ ] `about.html?service=TD#contact-form` (EN and PT): Technical Direction is selected.
      `about.html?service=XX#contact-form`: the menu stays on "Select a service…".
- [ ] After v1.58 is live, open `https://www.lumenandpixel.com/field-notes/nope` and
      `https://www.lumenandpixel.com/pt/nope`: the 404 shows with its logo, and every menu,
      button and footer link opens the right page.
- [ ] On "Thank you" (after sending the contact form) press Tab once: a "Skip to main content"
      link appears at the top; Enter moves to the message.
- [ ] Field Notes hub, EN and PT, with a screen reader: Tab to the filters, choose "Case
      Studies"; it should say "pressed" and read the "Articles are on their way" message.
- [ ] Resources, EN and PT: press Tab through the page; the Academy button is skipped and looks
      as before.
- [ ] After v1.58 is live, open any page with DevTools → Network: `base.css`, `site.css`,
      `site.js` and `fonts.css` are requested with `?v=1.58` and return 200.
- [ ] After v1.58 is live, paste `https://www.lumenandpixel.com/` and
      `https://www.lumenandpixel.com/field-notes/portugal-events.html` into a LinkedIn or
      WhatsApp message: the preview still shows the card.

### v1.56 brand refresh

Everywhere:

- [ ] On a phone, open the menu on the home page and on Services (EN and PT): it should cover the
      page, the current page should show a green square, and Escape / the X should close it.
- [ ] On a desktop, hover each nav link: a green line slides in under it; the current page keeps
      it.
- [ ] Read a long page (Services, a Field Note) and say if Inter reads well at body size.
- [ ] Turn on "reduce motion" in the OS and reload the home page: nothing should slide or loop.
- [ ] Home, Services and 404: is the grain the right strength? (Too strong or too faint is a
      one-number change in `_tools/grain.mjs`.)
- [ ] After release, paste a page link and the Portugal Events article link (EN and PT) into
      WhatsApp or LinkedIn: the new card should show. Old cards can stay cached for days.

Home, 404 and the confirmation pages:

- [ ] Home on a phone and a desktop (EN and PT): the hero is a dark blue field with a soft green
      glow top right, no logo or second headline behind the text.
- [ ] Home: each of the four service cards shows its green/blue gradient.
- [ ] Home: move the mouse over the newsletter email field: its border turns light blue, like the
      contact form's fields.
- [ ] Subscribe to the newsletter from the home page with a test address: you should land on
      "Check your inbox", with the same top bar as the rest of the site. (The form was not
      changed, only its styling and where the styles live.)
- [ ] Open a wrong address (for example `/nope.html`): the 404 page shows a dotted ground, one
      green button and one outlined button.

Services and About:

- [ ] Services (EN and PT), phone and desktop: scroll the page and check the tab bar stays under
      the nav and the highlighted tab follows the section; open each accordion.
- [ ] About (EN and PT): send one test message from the contact form and confirm it arrives in
      n8n as before (only the styling changed, and where the styles live).
- [ ] About: tab through the form with the keyboard: every field shows a green outline.

Quiz and Resources:

- [ ] Take the quiz to a result in EN and in PT, then press "Start a conversation": the contact
      form should open with the matching service already selected.
- [ ] In the quiz, pick an answer and check you can tell which one is chosen without relying on
      the green (filled square on the right, filled letter).
- [ ] In the quiz, on question 2, hover "Back": the arrow slides slightly to the left.
- [ ] Resources on a phone and a desktop: say if the Patch behind the headline is too strong.

Field Notes and Legal:

- [ ] Field Notes (EN and PT) on a phone and a desktop: the hero shows the Patch pattern, and the
      three filter buttons work; the active one has a green square in front of its name.
- [ ] Read the Portugal Events article on a phone, in both languages, and say if the body text
      and the pull-quote read well.
- [ ] Tab through an article with the keyboard: each link and the button show a green outline.
- [ ] Legal, Field Notes and Resources on a phone and a desktop: the space under the hero is a
      little larger than before and matches About and Services.

## 3. Decisions

**D1–D11 were accepted as assumed by the owner on 2026-11-11, and so was every decision D12–D70
on the same day: for D1–D70 the right-hand column is the decision.** The column keeps its heading
because rows from D71 on are still open. D21 was used as assumed by discovery run 1. D22–D47 came
out of the brand refresh (v1.56) and D48–D69 out of discovery run 1 (v1.57,
[DISCOVERY.md](DISCOVERY.md)); D52 and D53 meant CE4 and CE5 were not built. D70 came out of
Upkeep 2 (v1.58). D71–D76 came out of the Contact and enquiry path (v1.59): each is built as
assumed, and stays that way unless the owner says otherwise. D89–D107 came out of the copy review (v1.64), built
as assumed in the same way; they start at D89 because D77–D81 came out of v1.60 and v1.62
and D82–D88 are held by the open PR #83 (form front door). D17–D20 were decided on 5 Dec 2026
(lp-ops #148, D-1205-W6 to W8). D108–D119 came out of Languages (v1.65), built as assumed. D14–D16 were decided on 5 Dec 2026
(lp-ops #148, D-1205-W10 to W12). D128–D136 came out of the Previz quadrant (v1.66), built as
assumed; they start at D128 because D120–D127 are held by the open PR #106 (Academy interest form). D120–D127 came out of the Academy interest form (v1.69, held for the owner), built as
assumed.

| # | Question | Assumed until answered |
|---|---|---|
| D1 | How do you look at a feature set before merging it? `test` is not published anywhere. (a) The Dispatcher sends a private page of before/after screenshots of every page. (b) A preview host that serves `test` (a new third-party service). | (a) |
| D2 | Small grey text (footer, metadata) fails WCAG AA in gray-500. Move it to gray-300 (`--text-muted`) and change no brand colour? This closes #16 and is the "UI palette" of #27: the semantic tokens in DESIGN.md. | Yes |
| D3 | Rail Grid (one rail column + four content columns on every page): part of the brand refresh, or its own later set? It restructures every page. | Later set |
| D4 | Sand grain tile `grain-tile-512.png`: do you supply the master, or does BR2 generate one to the Brand Book description for you to approve in the preview? | BR2 generates |
| D5 | Signal Pixel icons and the Pixel Build logo reveal need `ICONS.md`, which is not in the repo. Leave both, and the PNG service icons, for a later set? | Later set |
| D6 | Decoration per page. Home hero: Signal Glow + grain. Services, About, Quiz, Resources, Field Notes heroes: Patch, tone on dark. 404 and the two confirmation pages: Pixel Field. Legal: none. Patch in Signal mode (green on navy): nowhere for now. | As listed |
| D7 | Version: the set ships as v1.56, or does the refresh deserve v2.0? | v1.56 |
| D8 | Is copy in scope? The refresh is visual only; text that breaks the voice rules is reported, not rewritten. | Visual only |
| D9 | Delete the Nunito font files once Inter is in? | Yes |
| D10 | DESIGN.md sizes display type at 56/40/28 px. Follow that scale exactly even where a page's headline is larger or smaller today? | Yes |
| D11 | `CLAUDE.md`, `DESIGN.md`, `INTAKE.md` and `CHANGELOG.md` are served on the public site (e.g. `/CLAUDE.html`). Hide them (upkeep step U1), or leave them? | Leave for now |
| D12 | Copy review: how do you approve rewritten text? (a) A before/after table per page in each PR, you edit or approve there. (b) Workers rewrite freely and you read the result in the preview. | (a) |
| D13 | Copy review: may meaning change (claims, numbers, service descriptions, calls to action), or only wording? And is there writing of yours the rewrite should sound like (emails, posts, proposals)? | Wording only; Brand Book §10 as the model |
| D14 | Previz quadrant: where does it live? (a) In this repo at a path such as `/tools/previz-maturity/`, possible since the forms posture was decided in v1.54. (b) `tools.lumenandpixel.com` as issue #13 planned (needs one DNS record from you and a second host). | **Decided 5 Dec 2026** (lp-ops #148, D-1205-W10 to W12): (a), at `/tools/previz-maturity/` in this repo. Built in v1.66 |
| D15 | Previz quadrant: the tool's repository (`MarurityQuadrant`, issue #13) is not attached to the Dispatcher's session. Grant access so PQ1 can copy it in? | **Decided 5 Dec 2026** (lp-ops #148, D-1205-W10 to W12): access granted; PQ1 ported the tool from it (v1.66) |
| D16 | Previz quadrant: does it ask for an email (optional report, newsletter)? If yes it needs a form, a `form_type` in `INTAKE.md`, and n8n and the legal pages change with it. The result itself stays reachable without an email. | **Decided 5 Dec 2026** (lp-ops #148, D-1205-W10 to W12): no email. The tool sends nothing: no form, no `INTAKE.md`, n8n or legal change (v1.66) |
| D17 | Languages: which variants? German for Germany, French for France, Spanish for Spain. URL folders `/de/`, `/fr/`, `/es/`; English stays at the root. | **Decided 5 Dec 2026** (lp-ops #148, D-1205-W6 to W8): de-DE, fr-FR, es-ES in `/de/`, `/fr/`, `/es/`, English at the root. Built in v1.65 |
| D18 | Languages: who checks the translations? (a) A second bot reader per language only. (b) A native speaker you name reads at least home, services and the contact form before each language goes live. | **Decided 5 Dec 2026** (lp-ops #148, D-1205-W6 to W8): a second bot reader per language (TR5, v1.65). DE/FR/ES have no legal page and no form, so the native-speaker read applies only when those come |
| D19 | Languages: forms would send `lang` = `de`, `fr`, `es`. n8n and MailerLite must handle them (reply language, sequences), and you answer enquiries in those languages. Ready for that, or should the new languages' forms say replies come in English? | **Decided 5 Dec 2026** (lp-ops #148, D-1205-W6 to W8): no forms in DE/FR/ES: a `.no-form` block says the studio replies in English or Portuguese and links to the English form. No new `lang` value; `INTAKE.md` and n8n unchanged |
| D20 | Languages: are Field Notes articles and the legal pages translated too, or only the main pages? | **Decided 5 Dec 2026** (lp-ops #148, D-1205-W6 to W8): everything translated, Field Notes included, except the legal pages, which stay EN and PT (footers link to the English legal page) |
| D21 | Discovery: who are the comparable studios to look at, and which markets matter most? Any ideas that are off the table from the start? | **Used, as assumed** (discovery run 1, v1.57): nine studios in PT, ES, FR, DE and the UK. Answer it before the next run if the list should change |
| D22 | **#35.** The nav's "Get started" is filled green on every page, so any page with its own green button shows two, against "one filled green button per viewport". Make the nav button outlined, or count the nav as outside the rule? (On Resources the Academy button became outlined, so page content keeps to one.) | The nav button is chrome, outside the rule, and stays green |
| D23 | Home hero buttons: "Find your fit" is now the filled green button and "Explore services" the outlined one (before, both were outlined). Swap them if services should lead? | "Find your fit" leads |
| D24 | Nav width: `DESIGN.md` gives the bar 64 px side padding; it still lines up with the pages' 1200 px column. Change now, or with the Rail Grid? | Keep until the Rail Grid (Layout set) |
| D25 | The site-wide link-preview image (`images/og-image.png`) needs a title: the home headline, a tagline of yours, or no title (lockup and domain only)? One file serves EN and PT pages. | The home headline "The creative is ready. Is the system?", in English |
| D26 | The stage photograph that was the home hero's background: keep it for later use, or delete it? | Kept as `images/hero-stage.png` (477 KB, used by nothing) |
| D27 | **#31.** Favicon and app icons: the mark's pixel is #00ff40 and its body #32ff32; the Brand Book wants one green (#33fb31). Supply corrected files, or have an agent redraw them from the mark in `DESIGN.md`? | Nothing changed; redrawing is in the Icons and motion set |
| D28 | Home service cards: their gradients were hidden on the live site by a CSS slip (flat dark cards) and are visible again. Were the flat dark cards preferred? | Gradients visible |
| D29 | Newsletter field text size: `DESIGN.md` sets inputs at 14 px; iPhones zoom the page when a field under 16 px is focused. Use 16 px on phones? | Follow `DESIGN.md` (14 px) |
| D30 | Home: the full-width green marquee strip is more green than the "about 5% of a surface" rule, and it loops. Keep, tone down, or remove? | Left as it is |
| D31 | **#41.** About has three lines off the brand voice ("my passion", "world-class design project", "something great"). Rewrite to Brand Book §10, or keep? | Kept (D8, visual only); handled in the copy review |
| D32 | **#42.** About's HTML holds a hidden founder section with placeholder text ("Add your photo here"). Publish it with a photo, or delete it? | Left hidden |
| D33 | About: "Book a discovery call", Instagram and LinkedIn are now secondary buttons (grey border, white text, green on hover); before, the call button had a green outline and green text. Keep, or make the call button a text button? | Secondary |
| D34 | Services: card titles inside the accordions are 19 px (`.heading`); before they were 16 px. Keep 19 px to match the scale, or add a smaller card title to `DESIGN.md`? | 19 px |
| D35 | Quiz: the Patch and grain sit behind the whole quiz, not a hero band, because the quiz has no hero and D8 rules out adding a headline. The answer cards are solid, so their text stays clean. All right? | Yes |
| D36 | Resources: the nine software and topic pills use the shared mint `.tag`. It is the `DESIGN.md` tag, but adds more green to the cards than before. Keep, or add an outlined tag variant? | Keep |
| D37 | Quiz progress indicator: "square segments" was read as four square-cornered bars across the full width (4 px, the current one 8 px), not four small squares. Did you mean squares? | Bars |
| D38 | **#40.** Resources: the "Academy launching soon" button is a link to "#" that goes nowhere and that the keyboard can still reach. Make it plain text until the Academy has a page, or point it somewhere (the newsletter, the contact form)? | Left as it is (outlined button) |
| D39 | Field Notes pull-quote: it was three sentences in Space Mono bold; `DESIGN.md` says never a paragraph in Space Mono. Inter (lead size) on a green rule, or shorten the quote to two lines and keep Space Mono? | Inter on a green rule |
| D40 | Field Notes: "Field Note" above an article title was grey on purpose (to keep green rare); `DESIGN.md` says eyebrows are green. Which? | Green, via the shared `.eyebrow` |
| D41 | Field Notes: Article and Case Study tags had different colours; the `tag` spec has one style. One style, or two? | One style; the word tells them apart |
| D42 | Numbers inside sentences (for example "500.000 €" in a paragraph) stay in Inter; the data style is used for dates, reading time and table values. Wrap figures in prose too? | Prose figures stay in Inter |
| D43 | Field Notes: the published article ends with a green button to cal.com; the template ends with a text link to the contact form. Which ending should new articles use? | Each left as it is |
| D44 | **#38.** Field Notes hub: the message shown when a filter has no articles is out of date, and EN and PT say different things. What should it say? | Left as it is (D8, visual only); can go with the copy review |
| D45 | Hero spacing: every hero band now has 96 px below it, as About and Services had. Legal and the Field Notes hub had 64 px. Keep 96 everywhere, or 64 everywhere? | 96 px everywhere |
| D46 | The `brand` check's colour rule is stricter than first described: a raw colour fails in a page even when it equals a token value, and `base.css` has no allowance for `rgb()` with alpha, because nothing uses one today. Keep it strict, or allow alpha forms of token colours in `base.css`? | Strict |
| D47 | Tab bars: Services and Legal each style their own, and they differ (hover and active colour is white on Services, green on Legal). Leave, or one shared tab bar? | Leave |
| D48 | Discovery: which proposed sets run, and in what order? **Contact and enquiry path** (CE1–CE5), **Proof of work** (PW1–PW6), **Working with us** (WW1–WW3); ROADMAP "Suggested order" puts them Upkeep 2 → Contact → Copy review (with Working with us) → Proof of work → Previz → Languages. | That order; none starts until you pick it. Upkeep 2 needs no answer and can start now |
| D49 | **CE1.** Labels for the new contact links on Services (one per service and one at the close) and the button in the Home banner. For example "Ask about Technical Direction" / "Pergunte sobre Direção Técnica", "Start a conversation" / "Vamos conversar". | Secondary or text buttons (D22 keeps the nav's green); wording proposed in the CE1 PR for your yes |
| D50 | **CE2.** Show the email address in the footer as a `mailto:` link? It is already public in the home page's structured data; showing it invites some spam, and loads nothing. | Not shown; the footer's "Contact" goes to the form |
| D51 | **CE2.** Call the form "Contact" in the footer, and add "Contact" to the nav? The nav's "Get started" already goes to the form, and the nav's green button is D22 (#35). | "Contact" in the footer only; the nav stays as it is |
| D52 | **CE4.** Quiz result: make "Start a conversation" the filled button and "See full service detail" the outlined one (today it is the other way round, so the lead button points away from the form)? Like D23 for the home hero. | The challenger suggests the swap; as it is until you say |
| D53 | **CE5.** Add optional date, place and audience-size fields to the contact form, and carry the quiz's mode ("Full Production Cycle" …) into the form, as **one** `INTAKE.md` change with n8n and Notion updated the same day? Yes or no. | No. The cheaper version first: a message placeholder that asks for date, venue and size, inside the copy review (CR3) |
| D54 | **Proof of work.** Which 3–4 projects become case pages (client or a description, year, size, your role, the system that mattered, one number, photos), and which clients may be named? | Nothing built until the material is in; clients named only with their permission |
| D55 | **PW4.** If the founder section is published (D32, #42): is `images/RB.png` the photo, and what are the bio facts? Articles would then be signed with the same name. | `RB.png` is the likely photo; nothing published until D32 is answered |
| D56 | **PW5.** 3–4 true figures for scale (for example shows a year, the largest audience, countries worked in, years in the trade). Today only "1,200 guests" appears anywhere. | No figures added; the copy review can't invent them |
| D57 | **WW1.** Say publicly how a quote is shaped (day rate, or a fixed fee per phase), with no prices? Peers don't publish prices; a shape is not a price. | Shape public, no figures |
| D58 | **WW1.** Does the studio supply equipment, or is it independent of rental houses and specifies what others supply? Buyers ask this outright. | Not stated until you say |
| D59 | **WW1.** How early should a client get in touch (lead time), for a festival and for a corporate show? | Not stated until you say |
| D60 | **WW1.** One line on insurance (for example public liability cover): do you hold it, and may the site say so? | Not stated until you say |
| D61 | **WW2.** On the site: the city (Porto), travel terms (for example "travel and lodging at cost outside Portugal"), and working languages. The city would also go in the page titles and in the structured data (`addressLocality`, held back from Upkeep 2 for this). | "Based in Portugal · Working worldwide", as today |
| D62 | A studio PDF (EN and PT) for agencies to forward: wanted? It needs keeping current in two languages. | Not built; if yes, after Proof of work, from its content |
| D63 | A showreel: is there footage, and an edit? It would be self-hosted video only (an embed from Vimeo or YouTube breaks the zero off-origin rule). | Parked until Proof of work shows what footage exists |
| D64 | **PW6.** Sample deliverables shown on Services (a redacted lighting plot, patch sheet, previz still): which documents may be shown, cleared by the clients concerned? | Not built until documents are cleared |
| D65 | Newsletter sign-up on Field Notes and Resources too? It grows the list, not enquiries, and needs new `source_page` values in `INTAKE.md`. | No; last on the list |
| D66 | A Content Security Policy in a `<meta>` tag on every page: the browser would enforce "nothing from another origin" and pin the form to n8n. A wrong policy breaks things silently, and every page needs `'unsafe-inline'`. | Not added |
| D67 | Fold **Working with us** into the copy review (WW1 into CR3, WW3 into CR5) as meaning changes you approve, instead of a separate set? This relaxes D13 ("wording only") for those blocks only, and WW3 also re-asks D43 (how articles end). | Folded in, if you agree; otherwise it runs after CR6 |
| D68 | **UP4.** Once the link-preview cards are JPEG (about 200 KB instead of 795 KB), delete the three old PNGs (`images/og-image.png`, `images/og/portugal-events-en.png`, `-pt.png`)? Nothing will use them. | Kept until you say yes. Since v1.58 the JPEG cards exist and every page uses them: the three PNGs are unused |
| D69 | Hide the quiz from search results (`noindex`)? A search visitor landing on question 1 gets little context; the Services page answers the same search better. | Left indexed |
| D70 | **UP1.** Without JavaScript the quiz shows question 1 above the new "needs JavaScript" line, with answer buttons that do nothing. Leave it, or hide the questions when JavaScript is off (a small look change for the copy review or a later upkeep)? | Left as it is |
| D71 | **CE1.** The Portuguese "Start a conversation" on the Services close and the Home banner reads "Iniciar uma conversa", the label the PT quiz result already uses for the same link, instead of the suggested "Vamos conversar". Keep it, or switch both? | Kept: one label for one action |
| D72 | **CE2.** The Portuguese footer link to the form reads "Contacto" (pt-PT spelling). Yes? | "Contacto" |
| D73 | **CE2.** The footer's page links are the five from the brief (Services, About, Field Notes, Resources, Contact), with no link to "Find your fit" (the quiz) or "Get started". Add either? | The five only; "Contact" already covers the form |
| D74 | **CE3.** On a phone, links to the form land on the reply promise ("within one business day"), not the top of the contact section: at 375 px the section from its top to the booking button is 770 px, taller than the screen, so landing at the top would hide the button. Keep this, or land at the section top and tighten the phone spacing of the contact details (a visual change)? | Kept: land on the reply promise |
| D75 | **CE3.** The words "(required)" / "(obrigatório)" in the name, email and message labels (uppercase, in the label type). Yes to the wording? (D13: no other copy changes without your yes.) | Built as written |
| D76 | **Working with us.** WW3 (an author block at the end of the articles) needs PW4's founder name, but D67 folds it into CR5, which runs before Proof of work. Build WW3 after PW4 ships, or inside CR5 with the studio name only? | After PW4 ships |
| D77 | **T1.** The Telegram line says it "sends us an alert for each new enquiry" without saying what is in the alert. If the alert carries the visitor's name, email or message, should the line say so? | Left general |
| D78 | **T1.** The Gmail line covers only the email to you about each new lead. Once the Sales desk sends visitors a receipt and questions from Gmail, the line needs a second clause, in that change's PR. Agreed? | Not mentioned until it ships |
| D79 | **Brevo (lp-ops #65).** The contact form's optional email box sends people to MailerLite today, in its own group. The Brevo version sends them to Brevo too (a second list), so MailerLite can close. Keep that, or stop adding contact-form opt-ins to any list? | A second Brevo list, as today |
| D80 | **Brevo.** After someone clicks the confirmation link, Brevo must open a page. The draft opens the Home page (`/` or `/pt/`). A "you're subscribed" page would be a new page in both languages. | Home page |
| D81 | **Brevo.** The Legal line says Brevo "records when you confirmed"; the MailerLite line also said it records the IP address. Check in Brevo whether it keeps the IP of the confirmation; if it does, add it back to the line. | Time only |
| D89 | **CR1.** English spelling: the site mixed US and British. British with -ise (colour, organisation, synchronise), "program" as the verb for consoles and show files; or US spelling throughout? | British with -ise |
| D90 | **CR1.** The quiz's Portuguese name had three names. "Descubra o seu serviço" (nav, page title, buttons; EN stays "Find your fit"), or "Qual é o meu serviço?", or "Encontre o seu serviço"? | "Descubra o seu serviço" everywhere (CR6 changed the PT nav to it) |
| D91 | **CR1.** About, the founder's title: the meta description says "creative director and technical director", the social-share description "creative director and lighting designer". Which is right? | Neither changed until you say |
| D92 | **CR1.** The Portuguese Field Note addresses the reader as "tu"; every other PT page uses the formal "você" form. Keep the informal voice for signed articles, or align? | Kept (the author's voice); CR5 made the closing note "tu" too |
| D93 | **CR1, CR3.** "load-in" in Portuguese: "montagem" by default, "load-in" kept where the trade sense matters, one choice per page? PT About keeps "load-in" because the client's quote, which is frozen, uses it; Services and the quiz use "montagem". | As described |
| D94 | **CR2.** Newsletter name: the Home block says "Newsletter · Occasional emails from the studio". If the newsletter is Field Notes by email, or has a set frequency, say so and the block can name it. | No such fact yet; as written |
| D95 | **CR2.** "Built to perform under any condition" (System Architecture card on Home) is a broad promise. Keep, soften, or cut? | Kept (removing it drops a claim) |
| D96 | **CR2.** Thank-you page: it still says "If you signed up for updates, check your inbox", though newsletter sign-ups now land on check-your-inbox. Remove the line? | Kept |
| D97 | **CR2.** Home slogan "System-level thinking. Show-level results." kept as the page's one brand line; PT now reads "Pensamos no sistema. O resultado vê-se no espetáculo." Happy with both? | Yes |
| D98 | **CR3 (#41).** About's opening quote was the founder speaking ("my passion"). The studio now speaks ("Design, lighting and video are what we do. Exploring and creating are what we enjoy most."). Or keep it first person and attribute it to the founder once the founder section (#42, D32) is published? | The studio speaks |
| D99 | **CR3.** About's contact heading: "Let's start with a conversation." (it matches the "Start a conversation" buttons that link to it), or "Tell us about the show."? | "Let's start with a conversation." |
| D100 | **CR3, CR4 (#88).** The eight engagement names stay in Title Case on Services and in the quiz ("On-Site Programming & Operation"; PT "Direção no Dia do Show"), so both pages match. Sentence case and "Direção no Dia do Espetáculo" on both pages in one later PR, or keep them as proper names? | Unchanged until both pages change together (#88) |
| D101 | **CR4.** The Academy card on Resources says "soon" twice ("Coming soon" label and "Academy launching soon" button). The label is the card's text signal that it isn't live; the button was out of scope (D38). Leave? | Left |
| D102 | **CR5.** The English article writes "500.000 €", "40.000 €" (Portuguese style); `_docs/VOICE.md` §4a says English uses "500,000 €". Commas in EN (article and the template's "1.000 €" example), or keep the dot everywhere? | Left (the article's numbers were frozen in this set) |
| D103 | **CR5.** Template ending "Working on a production? Let's talk." / "A trabalhar numa produção? Fale connosco." is a rhetorical opener plus "Let's talk" (VOICE.md 3a/3b). Rewrite? Re-ask with D43 and WW3. | Left (D43, endings stay as they are) |
| D104 | **CR5.** The article's date label "23 AUG 2026" / "23 AGO 2026" is abbreviated and upper case, while the hub card says "August 2026" / "agosto de 2026". Keep, or "23 August 2026" / "23 de agosto de 2026" in both places? | Left (data style) |
| D105 | **CR6.** `pt/legal.html` nav still says "Qual é o meu serviço?": legal pages were outside this set (#28; PR #83 also edits them). The next PR that touches `pt/legal.html` changes those two lines (#94)? | Yes |
| D106 | **CR6.** About shows "Within 1 business day" (a label) beside "within one business day" (a sentence). Both are allowed by VOICE.md (numerals for measured things; the label is a data line). Numerals in both, or keep? | Kept |
| D107 | **CR6.** The English grep line in `_docs/VOICE.md` §3c misses "spectacular" and "magic". Add `spectacular\|magic` when VOICE.md next changes? | Not edited yet (shared doc) |
| D108 | **TR1.** A visitor who takes the quiz in German, French or Spanish reaches the About notice, then the English form, without the quiz result pre-selected (`?service=` stays on the DE/FR/ES page). Accept; carry the query string onto the English link with a line of page JavaScript; or give DE/FR/ES real forms later (`lang` values, `INTAKE.md`, n8n)? | Accepted for v1.65 |
| D109 | **TR1.** Thank-you and check-your-inbox exist in DE/FR/ES for parity, though no DE/FR/ES form leads to them (`noindex`). Keep, or drop them from parity? | Kept |
| D110 | **TR1.** `de/404.html`, `fr/404.html`, `es/404.html` exist for parity, but GitHub Pages serves only the root `/404.html` for a missing page. | Kept (harmless, `noindex`) |
| D111 | **TR1.** The confirmation pages' "Back to home" nav link is hidden below 600 px in every language (the logo and the card's button remain). | Fine |
| D112 | **TR2–TR4.** The client's quote on About ("We've never had a load-in this clean.") is frozen as a quotation by VOICE.md, but DE, FR and ES show it translated, as PT does. Keep translated, or show the English original? | Translated |
| D113 | **TR2–TR4.** D91 (technical director or lighting designer, About) now applies to five languages: each translated the English as it stands. The German meta description calls Ricardo „technischer Leiter“ (masculine, for one named person). | As written until D91 is answered |
| D114 | **TR2–TR4.** Gendered words the glossary would make neutral: DE „Veranstalter“ (promoter, trade form), FR « directeur de production », ES «Nuestro operador es nuevo» (a customer's own words). | Kept |
| D115 | **TR2, TR3.** The Field Note's date label in capitals ("23. AUG. 2026", "23 AOÛT 2026"), following EN and PT (D104), though German and French write "23. Aug. 2026", "23 août 2026". | Kept (data style, as D104) |
| D116 | **TR2.** Services, "Design-led value engineering" in German says „… pro eingesetztem Euro“ ("per euro spent" for "per unit of cost"; no new number). Acceptable? | Yes |
| D117 | **TR4.** The Spanish Field Note writes "500 000 €" and "25 %" (GLOSSARY) where English writes "500.000 €" (D102). Format only. | Kept |
| D118 | **TR5.** Lines the second readers left but flagged: ES 404 "Volvamos a entrar a tiempo." ("Let's get you back on cue."); ES Home "Para suscribirse solo necesita su dirección de correo electrónico." above a notice that sends readers to the English page; FR Services « Régie technique » for "Technical producer" (« régie » is also the control booth; « Production technique » possible); FR Field Note « contractés au Portugal » (« commandés » possible). Change any? | Left as they are |
| D119 | **TR5.** German keeps the English trade words Reveal, Screen, Operator, Equipment, Downbeat, Clicktrack and Timeline in running text, and French keeps "spec"; now listed as kept in `_docs/GLOSSARY.md` §4. | Kept |
| D120 | **Academy form.** The owner's "language" field is sent as `academy_lang` (`en`/`pt`), because `lang` already means the page's language and picks the redirect. The form also sends the hidden plumbing every form sends (`form_type`, `lang`, `source_page`, the empty honeypot); what the person gives is only email, language and consent. Acceptable? | Yes, as built |
| D121 | **Academy form.** The brief said MailerLite runs the double opt-in, but the newsletter moved to Brevo in v1.62 and `INTAKE.md` and Legal name Brevo. Academy sign-ups are assumed to go to Brevo too, into their own list. Brevo, or MailerLite (which would mean Legal names it again)? | Brevo, own list |
| D122 | **Academy form.** The language radio comes pre-selected with the page's language (English on the English page, Portuguese on the Portuguese one). Keep, or start with neither chosen? | Pre-selected |
| D123 | **Academy form.** After signing up, people land on the existing "check your inbox" page, whose eyebrow says "Newsletter". Reuse it, or make an Academy version (five languages)? | Reused |
| D124 | **Academy form.** offers.md §10 (neither present training as available nor deny it): the card keeps its "Coming soon" label and its present-tense line "Courses and workshops on pre-visualisation, show automation, and event branding". Leave, or reword (e.g. drop "Coming soon" now that the form says applications will open)? | Left |
| D125 | **Academy form.** Consent wording (`INTAKE.md`): "Email me when Academy applications open. Unsubscribe at any time. See our Privacy Policy." / "Enviem-me um email quando abrirem as candidaturas à Academia. Pode cancelar a subscrição a qualquer momento. Consulte a nossa Política de Privacidade." Approve, or should it also allow occasional Academy news? | As written |
| D126 | **Academy form.** The Legal sentences (EN, PT: what is collected, why, consent as the basis, and n8n, Notion and Brevo lines extended). Approve as proposed? | As written |
| D127 | **Academy form.** academy.lumenandpixel.com answered on 5 Dec 2026 with a page headed "Lumen and Pixel", so the card links it as "where applications will open". DE/FR/ES say the Academy is in Portuguese and English. Keep both? | Kept |
| D128 | **PQ1, PQ2.** The size, sector and goals questions fed the tool's anonymous filing, which D16 dropped; nothing reads them now. Keep them (faithful port), or drop them to make the assessment 3 questions shorter? | Kept |
| D129 | **PQ1.** The tool's own repository (MaturityQuadrant) still describes `/api/submit`, email capture and Cloudflare Pages. Archive it, or mark the site as the live copy? | Left as it is |
| D130 | **PQ2.** The tool's name in English: the site spells it "The Pre-visualisation Maturity Assessment" (VOICE V10 and §5: en-GB, "pre-visualisation"); the tool's repository and PQ1 wrote "Previsualization". Keep the site spelling, or treat the name as a product name? | Site spelling |
| D131 | **PQ2.** The 16 archetype names: EN and PT title-case them ("The Beautiful Promise", "A Bela Promessa"); DE, FR and ES capitalise only the first word after the article ("La Sala de máquinas"). Several PT names are masculine ("O Improvisador", "O Pragmático"); DE, FR and ES picked neutral nouns where they could. One rule for all 16, or leave as is? | Left as is |
| D132 | **PQ2.** German "Kundschaft" for client: neutral, as the glossary asks, but the German reader says it sounds like shop customers. Change to "Kunden"? | "Kundschaft" |
| D133 | **PQ2.** Trade words kept in English in the tool and not yet in VOICE §5 or GLOSSARY §2: PT "moodboards", "renders", "patch", "rigging"; DE "Moodboards", "Equipment", "Patch", "Plots", "Layouts", "Pitch"; ES "rigging", "patch", "visuales" (noun). The tool's new terms are listed in [PREVIZ.md](PREVIZ.md), "Glossary candidates". Add them to the glossary? | Kept, not yet in the glossary |
| D134 | **PQ3.** A nav entry for the assessment? The nav is markup repeated in every page (52 files in five languages), so PQ3 added none; the tool is reached from Resources. Add one later (with #12 or PW3's nav change), or leave it on Resources only? | Resources only |
| D135 | **PQ3.** The Resources hero line and meta description still name only the store and the Academy. Mention the assessment there too (a rewrite of visitor-facing text, in five languages)? | Left unchanged |
| D136 | **PQ3.** The Resources card heading uses the short term (pre-viz, pré-viz, Pre-Viz, prévisu, previs), because the long forms break mid-word at 375 px. The French second reader preferred the full "prévisualisation" inside the tool; the card body keeps the full form. Fine? | Short term in the heading |
