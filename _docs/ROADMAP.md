# Roadmap

What is built and what comes next. This is the only list of what comes next: an idea becomes work
when it has a row here. Steps are grouped in **feature sets**; a set is built in parallel by worker
sessions on the `test` branch and reaches `main` as one PR ([PARALLEL.md](PARALLEL.md)).

Open questions and things waiting on the owner are in [PENDING.md](PENDING.md). The prompt for
each step still to run is in [SESSION_PROMPTS.md](SESSION_PROMPTS.md).

**State on 2026-11-19.** The repository is now `RenaissanceApe/lp-website` (the old name
redirects). Since v1.59: **v1.60** shipped the Legal page's full list of outside services (T1,
#78, a solo PR); **PW1** of Proof of work is built as a draft PR (#76) waiting on the owner's
four cases; #77 (a Legal sentence that Cloudflare makes untrue) is open. Nothing is running on
`test`.

**State on 2026-12-04.** v1.62 moved the newsletter to Brevo (a solo PR). The copy review
(CR1–CR6) is on `test` as v1.64, without Working with us (D57–D61 not given). v1.63 is held for
the open PR #83 (the form front door). PW1 is still a draft (#76).

**State on 2026-12-05.** Languages (TR1–TR5) is on `test` as v1.65: the site in German, French
and Spanish beside English and Portuguese, without forms or legal pages in the new languages
(D17–D20, decided on lp-ops #148, D-1205-W6 to W8). Next: the Previz quadrant (PQ1).

**Later on 2026-12-05.** The Previz quadrant (PQ1–PQ3) is on `test` as v1.66: the pre-visualisation
maturity assessment at `/tools/previz-maturity/` in five languages, linked from Resources, sending
nothing (D14–D16, decided on lp-ops #148, D-1205-W10 to W12). Held for the owner: PR #83 (the form
front door) and PR #106 (the Academy interest form), both into `main`; they renumber when they
merge. Next: Proof of work, when the owner's material arrives.

## Next

### 1. Proof of work

**Proposed by discovery run 1 (v1.57); picked by the owner (D48, 2026-11-11). Started early on
2026-11-17, when the owner said four case studies are ready to write (PW1, PR #76).** The gap every
discovery lens found: one anonymous story, six unlinked logos, an empty Case Studies filter, no
photograph of a show, and a founder-led studio that hides its founder. DISCOVERY.md items 3, 2, 6,
11 (later 13 and 14). Almost all the effort is the owner's material; the template is small.

| Step | What | Needs | Owns |
|---|---|---|---|
| **PW1** (in progress: draft PR #76) | Work hub, a fixed case template (client or description, event and size, year, service, role, the system that mattered, a number, credits, photos) and four case pages, EN and PT, sitemap. Built with placeholders; the four cases come from the owner through `_docs/CASE_INTAKE.md` (on the PR branch). The About story is not a case unless the owner says so. Must not merge while any `[` placeholder is left: the pages are indexed and in the sitemap | the owner's four cases and photos (D54) | `work/`, `pt/work/` (new), `sitemap.xml` |
| **PW2** | Cases 2–4 from the owner's facts and photos (self-hosted; clients named only with permission) | PW1, D54 | the case pages |
| **PW3** | Tie the proof in: Home's logos link to cases, each Services section gets "Related work", the Case Studies filter gets entries (#38), the nav gets "Work" | PW2 | `index.html`, `services.html`, `field-notes/index.html`, EN + PT; the nav markup in every page |
| **PW4** | Founder section published and the articles signed (#42) | D32, D55 | `about.html`, EN + PT |
| **PW5** | A row of 3–4 true figures for scale, on Home | D56 | `index.html`, EN + PT |
| **PW6** | Optional: sample deliverables on Services (a redacted plot, patch sheet, previz still) | D64 | `services.html`, EN + PT |

Runs: PW1 alone → PW2, PW4, PW5 together → PW3 alone (owns Home after PW5, and every page for
the nav entry) → PW6 if wanted. The copy review it waited for is built (v1.64);
what remains is the owner's material, which takes longest.
Owner first: 3–4 projects with facts and photos, and which clients may be named (D54); publish the
founder (D32) and the photo and bio facts (D55); 3–4 figures (D56); cleared documents (D64). A
showreel (D63) and a studio PDF (D62) come after this set, from its content.

### 2. Working with us

**Proposed by discovery run 1 (v1.57); picked by the owner (D48, 2026-11-11).** A few short blocks
that answer an agency's first questions: how a quote is built, what the studio supplies, how early
to book, where it is and how far it travels, who wrote the article. DISCOVERY.md items 7, 4, 8.
Mostly the owner's facts.

| Step | What | Needs | Owns |
|---|---|---|---|
| **WW1** | "How we work and quote" on Services: day rate or fixed fee per phase (a shape, not prices), supplier or vendor-independent, who the studio works for and alongside, lead time, what a useful first message contains, what happens next, one line on insurance | D57–D60 | `services.html`, EN + PT (its title and description too) |
| **WW2** | City, travel terms and working languages on About and Home; the titles and descriptions of those pages name the city; `addressLocality` in the Organisation data | D61 | `about.html`, `index.html`, EN + PT |
| **WW3** | An author-and-studio block at the end of the article template and the article, linking to Services and the form | PW4 (the name), D43 | `field-notes/article-template.html`, `field-notes/portugal-events.html`, EN + PT |

Runs: WW1 and WW2 together → WW3 once PW4 has shipped. **Not folded into the copy review after
all:** the copy review (v1.64) shipped without these blocks because the owner's facts (D57–D61)
were not given (decision D-1204-W1 on lp-ops #148), so WW1–WW3 are still to do, as their own set
or inside a later pass over the same pages. Owner first: pricing shape public or not (D57),
supplier or independent (D58), lead time (D59), insurance (D60), city, travel and languages (D61),
the article ending (D43).

### Standing: discovery (challenger) jobs

Finds useful things to add to the site, ranks them and plans how to address them. Changes no
page, so it can run beside any other set, and again whenever the owner asks.

| Step | What | Needs | Owns |
|---|---|---|---|
| **DS1** | Scouts, one lens each, run together: (a) what comparable studios' sites offer that this one doesn't; (b) what a prospective client looks for and can't find here (search, questions, proof); (c) conversion: the paths from landing to enquiry and where they leak; (d) technical: performance, accessibility, SEO, sharing | — | `_docs/discovery/<lens>.md` |
| **DS2** | Challenger: argues against every finding (is it true, is it worth it, does it fit the brand and the zero-third-party rule), then scores what survives by value and effort | DS1 | `_docs/DISCOVERY.md` (the ranked list) |
| **DS3** | Plan: the top items become proposed ROADMAP rows with steps and open questions; the owner picks | DS2 | `_docs/ROADMAP.md`, `_docs/PENDING.md` |

Runs: DS1 scouts together → DS2 → DS3.

Run 1 done (v1.57; [DISCOVERY.md](DISCOVERY.md)). Next run when the owner asks, ideally after
Proof of work ships, so the scouts judge the site with its proof in place.

### Later sets (not planned yet; order is the owner's)

| Set | What | Waiting on |
|---|---|---|
| **Markup** | Stop repeating nav and footer markup: partials or a site generator (#12). Since v1.65 every change to it repeats in five languages | the owner (`needs-ricardo`) |
| **Legal** | Privacy, Terms, Cookies and Disclaimer revised for the v2 stack (#28), including #77 (the line saying a page load discloses no IP address to a third party, untrue with Cloudflare in front). Stays EN and PT (D20); a DE/FR/ES version only with a human check (D18) T1 (v1.60) already lists every outside service | the owner (`needs-ricardo`) |
| **Layout** | Rail Grid on every page (DESIGN.md "Layout") | D3 in PENDING; better after #12 |
| **Icons and motion** | Signal Pixel icons replacing the PNG service icons; Pixel Build logo reveal; favicon and app icons redrawn in one green (#31) | `ICONS.md` from the owner (D5) |
| **Upkeep** | U1: keep `CLAUDE.md`, `DESIGN.md`, `INTAKE.md`, `CHANGELOG.md` off the public site (D11) | the owner's yes |

### Suggested order

1. **Proof of work**: finish PW1 (draft PR #76) when the owner's four cases arrive (D54); PW2–PW6
   follow with the owner's material (D54–D56). It owns only new pages (`work/`, `pt/work/`) and
   `sitemap.xml` at first. Its pages will need DE, FR and ES too (or a decision that case pages
   stay EN and PT).
2. **Working with us** (WW1–WW3), whenever the owner's facts (D57–D61) are in.
3. **Layout, Icons and motion**: visual sets that wait on D3 and `ICONS.md`.

Held for the owner: the **Academy interest form** (PR #106, into `main`, built as v1.69; n8n must route `academy_interest` first, PENDING section 1, D120–D127: a new form means
`INTAKE.md`, n8n and the legal pages change with it) and the **form front door** (PR #83, into
`main`). Both merge only on the owner's yes. **Markup** and **Legal** (Later sets) slot in whenever
the owner decides them.

## Built

| Version | What | How it works |
|---|---|---|
| v1.69 (held, not merged) | Academy interest form (C9 part 2): on the Academy card of Resources, EN and PT, a native form posting `form_type=academy_interest` with email, `academy_lang` (`en`/`pt`) and consent; DE/FR/ES link to it with `.no-form`; `INTAKE.md` and Legal (EN, PT) updated. Replaces the dead "Academy launching soon" button (D38, D101). Needs n8n first | `INTAKE.md`, PENDING D120–D127 |
| v1.67 | Docs upkeep: worker sessions start from `RenaissanceApe/lp-website` (closed #86); CLAUDE.md, README, PARALLEL.md and the PR template name Brevo for email instead of MailerLite. No visitor-facing change. Solo PR | `_docs/PARALLEL.md`, `CLAUDE.md`, `README.md` |
| v1.66 | Previz quadrant (PQ1–PQ3): the pre-visualisation maturity assessment at `/tools/previz-maturity/` in five languages, ported from its own repository to one static page per language (engine checked by the tool's own tests), in the site's brand, copy to VOICE.md, DE/FR/ES with a second reader each. Sends nothing: no form, no email (D16). Linked from a full-width card on Resources, indexable, in the sitemap, a link-preview image per language. No nav entry (D134) | [PREVIZ.md](PREVIZ.md), `_tools/previz-port-test.mjs` |
| v1.65 | Languages (TR1–TR5): every page except legal in German, French and Spanish (`de/`, `fr/`, `es/`; de-DE Sie, fr-FR vous, es-ES usted), a five-language switcher, `hreflang`, `og:locale` and sitemap for five, and the `parity` check for five. TR1 added no form `lang` values and left `INTAKE.md` alone: DE/FR/ES pages carry a `.no-form` block linking to the English form (D19). Legal stays EN and PT (D20). TR5: a second reader per language, link-preview images for the Field Note, CLAUDE.md and README for five languages | [GLOSSARY.md](GLOSSARY.md), README "Working in five languages", `_tools/checks/parity.mjs` |
| v1.64 | Copy review (CR1–CR6): every page except legal, EN and PT, rewritten to one voice guide (plainer sentences, sentence case, British English, European Portuguese, EN and PT saying the same); the PT nav label is "Descubra o seu serviço". Working with us not folded in (D57–D61 not given). Closed #38, #41 | [VOICE.md](VOICE.md), [COPY_REVIEW.md](COPY_REVIEW.md) |
| v1.62 | Newsletter to Brevo (lp-ops #65): Legal page (EN and PT) and `INTAKE.md` name Brevo instead of MailerLite; an unpublished n8n v2-01 version sends consented sign-ups to Brevo double opt-in. Ships together with the owner publishing that version. Solo PR | `legal.html`, `pt/legal.html`, `INTAKE.md`, n8n v2-01 |
| v1.60 | Legal page lists all nine outside services (Cloudflare, Notion, MailerLite, Gmail and Telegram added) and says every page passes through Cloudflare and GitHub Pages (T1, #78). Solo PR | `legal.html`, `pt/legal.html` |
| v1.59 | Contact and enquiry path (CE1–CE3): a contact link at the end of each service and on Home (`?service=` pre-fill), phone arrivals at `#contact-form` land on the reply promise above the form, required fields marked, and a footer page-link row on every page. CE4 and CE5 not built (D52, D53) | [CONTACT.md](CONTACT.md) |
| v1.58 | Upkeep 2 (UP0–UP4): the quiz without JavaScript, a 404 that works below a folder, `?service=` limited to the four codes, screen-reader fixes, JPEG link-preview cards, `og:locale` and `og:image:alt`, Organisation data on the PT home, `robots.txt` without `Disallow`, the release version on the shared-file URLs with its check, and a CI install that survives an apt outage. Closed #37, #40, #51 | [UPKEEP_2.md](UPKEEP_2.md) |
| v1.57 | Discovery run 1 (DS1–DS3): four scouts, a challenger's ranked list, and this plan: Upkeep 2 ready to run, three proposed sets waiting on the owner, decisions D48–D69 | [DISCOVERY.md](DISCOVERY.md), `_docs/discovery/`, [UPKEEP_2.md](UPKEEP_2.md) |
| v1.56 | Brand refresh (BR1–BR7): the site on Brand Book v1.2. Inter, tokens and shared classes in `base.css`; nav, menu and footer to spec; Patch, Pixel Field, grain and OG images from generator scripts; every page restyled, EN and PT; the `brand` check in CI. Closed #16, #27, #32, #34, #46 | [BRAND_REFRESH.md](BRAND_REFRESH.md); the comment at the top of `base.css` |
| v1.55 | Agent rules, design reference, roadmap, parallel workflow | `CLAUDE.md`, `DESIGN.md`, `_docs/` |
| ≤ v1.54 | Everything before the roadmap existed | `CHANGELOG.md` |
