# TR1: Languages groundwork (DE, FR, ES beside EN and PT)

## Changelog

For `## v1.65 — December 2026`, under a set heading "Languages: German, French and Spanish
(TR1–TR5)", section "TR1: groundwork":

#### Added

- `de/`, `fr/`, `es/`: every page except legal, same file names as English (D17, D20). Each
  started as a placeholder copy of the English page with the right `lang`, canonical, `og:url`,
  `og:locale`, `hreflang` and asset paths, and a `noindex` line that the translation removes.
- The language switcher for five languages in the nav and the mobile menu of every page: EN · PT ·
  DE · FR · ES, each pointing at the same page in that language (on `legal.html` and
  `pt/legal.html`: EN and PT only). Each link carries `lang` and `hreflang` and its language's own
  name for screen readers ("DE Deutsch"); the current language is bold and underlined, not only a
  different colour; the slashes are hidden from screen readers; the group is labelled in the
  page's language.
- `hreflang` for all five languages and `x-default` on every page (legal: EN and PT), and the
  matching `og:locale:alternate` tags. `sitemap.xml` lists every indexable page in each of its
  languages, with all alternates (32 entries, from 14).
- The no-form block (D19): German, French and Spanish pages carry no form. Where the English page
  has the contact or the newsletter form, they have a `.no-form` block (styled in `base.css`) that
  keeps the form's `id`, says the studio replies in English or Portuguese, and links to the
  English form. No new `lang` or `source_page` value; `INTAKE.md` and n8n are unchanged.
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

## Roadmap

TR1 built (v1.65): `de/`, `fr/`, `es/` placeholders of every non-legal page; switcher, `hreflang`,
`og:locale` and sitemap for five; parity check for five (`_tools/checks/parity.mjs`); the
`.no-form` block in place of forms (D19, so no `lang` values and no `INTAKE.md` change: the TR1
row's "`lang` values in forms and `INTAKE.md`" no longer applies); `_docs/GLOSSARY.md`.

## Pending: test lines (section 2)

- Languages (TR1): on a phone, open the menu on Home and tap each of EN, PT, DE, FR, ES: each lands
  on Home in that language with that language underlined. Repeat on Services and on a Field Note.
- Languages (TR1): on a DE, FR or ES page, "Get started" lands on the About page's notice, and its
  button opens the English contact form; the notice at the bottom of Home opens the English
  newsletter sign-up.
- Languages (TR1): on the English Privacy page the switcher shows only EN and PT; in a German,
  French or Spanish footer, "Privacy" opens the English legal page.
- Languages (TR1): on a laptop window about 950 px wide, the top bar shows every link without
  overlap in each language.

## Pending: new questions (section 3)

- D19 follow-up: a visitor who takes the quiz in German, French or Spanish reaches the notice,
  then the English form, without the quiz result pre-selected (`?service=` stays on the DE/FR/ES
  page). Options: accept; carry the query string onto the English link with a line of page
  JavaScript; or give DE/FR/ES real forms later (new `lang` values, `INTAKE.md`, n8n). Assumed:
  accept for v1.65.
- Thank-you and check-your-inbox in DE/FR/ES are built for parity but no DE/FR/ES form leads to
  them (D20 says translate; they are `noindex`). Keep, or drop them from parity? Assumed: keep.
- `de/404.html`, `fr/404.html`, `es/404.html` exist for parity, but GitHub Pages serves only the
  root `/404.html` for a missing page, whatever the folder. Assumed: keep (harmless, `noindex`).
- The Field Note's social image (`images/og/portugal-events-en.jpg`) has English text on it;
  PT has its own. DE/FR/ES keep the English image for now (making one is `_tools/og.mjs` and
  `images/`, outside the translators' folders). Assumed: TR5 or a later step makes three more.
- The confirmation pages' "Back to home" nav link is hidden below 600 px on every language,
  English and Portuguese included. Assumed: fine (the logo and the card's button remain).

## Session prompt

TR1 (no section in `_docs/SESSION_PROMPTS.md`: the Dispatcher's message carried the prompt; none
removed).

## Brief for TR2 (de/), TR3 (fr/), TR4 (es/)

Translate from the English page on `test` (v1.64 text). Read `_docs/GLOSSARY.md` first, and
`_docs/VOICE.md` §1–3 for the voice.

**You own** every file in your folder: `de/` (TR2), `fr/` (TR3) or `es/` (TR4), and
`_docs/notes/TR2.md` / `TR3.md` / `TR4.md`. Translate all visitor text in those files, including
the nav, mobile menu and footer **words**, `<title>`, meta description, `og:`/`twitter:` titles,
descriptions and image `alt` text, JSON-LD text (`headline`, `description`; `inLanguage` becomes `de-DE`, `fr-FR` or
`es-ES`), and `aria-label`s that are still English ("Skip to main content", "Main navigation",
"Footer", "Navigation menu", "Lumen and Pixel — home").

**On each page you translate:**

1. Delete the line `<meta name="robots" content="noindex" /><!-- placeholder: … -->`. Keep the
   page's other robots line as it is (`index, follow`, or `noindex, nofollow` on the quiz, 404,
   thank-you, check-your-inbox and the article template).
2. Translate the `.no-form` block with the lines in GLOSSARY §3, and adjust the words around it
   ("Send a message", "Leave your email address to subscribe") so they fit. Keep the block's
   markup, `id`, class and link.

**Don't touch:**

- Any file outside your folder: English and Portuguese pages, `legal.html`, `base.css`,
  `site.css`, `site.js`, `fonts.css`, `sitemap.xml`, `_tools/`, `README.md`, `INTAKE.md`,
  `CHANGELOG.md`, `_docs/ROADMAP.md`, `PENDING.md`, `SESSION_PROMPTS.md`, `GLOSSARY.md` (put new
  terms in your notes file).
- The structure: element order, `id`s, classes, `href`s and `src`s, the `hreflang`/canonical
  block, the language switcher (already in the right language), the menu button's
  `aria-label`/`data-label-close` (already translated), the `?v=1.65` URLs, the page `<style>` and
  `<script>` (the `parity` check compares them with English character for character, apart from
  string contents). Strings inside the quiz's JavaScript are translated; its logic is not.
- No `<form>` anywhere (D19; `parity` fails on one). The footer's Privacy, Terms and Cookies links
  stay on `../legal.html` (D20).
- Option values, `?service=` codes and anchors stay in English.

**Keep nav labels short.** Between 901 and 1180 px the bar is tight: the four nav links plus the
"Get started" button should not run longer than the German stress test in TR1 ("Leistungen",
"Über uns", "Field Notes", "Finden Sie Ihr Angebot", "Jetzt anfragen" fits at 901 px with 16 px
to spare). Look at 920 px.

**Before your PR:** `cd _tools && npm ci && CHROMIUM_PATH=/opt/pw-browsers/chromium npm run check`;
the browser check from CLAUDE.md on your pages (375 and 1440 px, menu open, once without
JavaScript).
