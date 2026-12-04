# CR1: The yardstick (voice guide and copy inventory)

## Changelog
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
  only considered. Includes #38 (the Field Notes empty-filter message says different things in
  EN and PT) and #41 (three About lines off voice). No page changed.

## Roadmap
CR1, built: the voice guide (`_docs/VOICE.md`) and the copy inventory (`_docs/COPY_REVIEW.md`)
that CR2–CR5 rewrite to.

## Pending: test lines (section 2)
- Read `_docs/VOICE.md` §1 ("Meaning stays fixed") and say whether the frozen list is right
  before CR2–CR5 start.
- Skim `_docs/COPY_REVIEW.md`, "EN/PT mismatches in meaning": eight places where the English and
  Portuguese pages say different things.

## Pending: new questions (section 3)
- **English spelling.** The site mixes US and British spelling. Assumed: British with -ise
  (colour, organisation, synchronise), "program" as the verb for consoles and show files. Other
  option: US spelling throughout.
- **The quiz's Portuguese name.** Three names today. Assumed: "Descubra o seu serviço" for nav,
  page title and buttons (EN stays "Find your fit"). Other options: "Qual é o meu serviço?" or
  "Encontre o seu serviço".
- **Shared nav markup in this set.** The PT nav label above lives in every page. No worker owns
  the nav in this set. Assumed: the Dispatcher names one (CR2 is the natural fit) or it waits
  for CR6.
- **About, the founder's title.** The meta description says "creative director and technical
  director"; the social-share description says "creative director and lighting designer". Which
  is right? Assumed: neither is changed until the owner says.
- **Field Note in "tu".** The Portuguese article addresses the reader as "tu"; every other PT
  page uses the formal "você" form. Keep the informal voice for signed articles, or align?
  Assumed: keep (it is the author's voice), unless the owner says otherwise.
- **"load-in" in Portuguese.** Assumed: "montagem" by default, "load-in" kept where the trade
  sense matters, one choice per page.

## Session prompt
none (CR1 was run from the Dispatcher's message; `_docs/SESSION_PROMPTS.md` has no CR1 section
to remove, to be confirmed by the release worker)
