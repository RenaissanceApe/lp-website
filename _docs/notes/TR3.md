# TR3: French (fr/)

## Changelog

For `## v1.65 — December 2026`, set heading "Languages: German, French and Spanish (TR1–TR5)",
section "TR3: French":

#### Changed

- Every page in `fr/` (home, services, about, Find your fit, resources, Field Notes hub and the
  Portugal Events article, the article template, thank-you, check-your-inbox, 404) is now in
  French (fr-FR, "vous"), translated from the v1.64 English: visible text, titles, meta and social
  descriptions, JSON-LD text (`inLanguage` `fr-FR`), alt text, aria-labels, the quiz's questions,
  answers and results, the Field Notes filter labels and empty message, and the no-form blocks.
- The placeholder `noindex` line is gone from every French page; search engines can now index the
  French home, services, about, resources, Field Notes hub and article.
- French typography: no-break space before `; : ! ?` and inside « » (U+00A0, as GLOSSARY §1).

## Roadmap

TR3 built (v1.65): `fr/` translated, every non-legal page; terms from `_docs/GLOSSARY.md`, new
terms listed below for TR5.

New terms (for TR5 to add to GLOSSARY.md): Get started → Nous contacter · Start a conversation →
Prendre contact · Read more → En savoir plus · Back to home → Retour à l’accueil · operator →
pupitreur · comms → intercom · go-button → bouton GO · click track → piste de clic · run-through →
filage · rigging → accroche · sight lines → lignes de visibilité · CAD → CAO · site visit → visite
technique · wrap → clôture · scenic → décor · pre-viz → prévisu · automation cue sheet → conduite
d’automatisation · motion design (kept) · Production Manager → directeur de production · business
day → jour ouvré · discovery call → appel découverte · eligible base → assiette éligible · uplifts
→ majorations · Case studies → Études de cas. Engagement modes: Design Lead → Conception complète ·
Design Support → Appui à la conception · On-Site Programming & Operation → Programmation &
exploitation sur place · Pre-Production Programming → Programmation en préproduction · Full
Architecture → Architecture complète · Audit & Review → Audit & revue · Full Production Cycle →
Cycle de production complet · Show-Day Direction → Direction le jour J. Services tab labels
shortened to Conception / Contrôle / Architecture / Direction technique.

## Pending: test lines (section 2)

- Languages (TR3): on a phone, open the French home page, open the menu, tap "Trouvez votre
  service", answer the four questions: the result names a French service and "Prendre contact"
  lands on the About notice.
- Languages (TR3): on the French Field Notes page, tap "Études de cas": the line "Rien dans cette
  catégorie pour l’instant." appears; tap "Tout": the article returns.

## Pending: new questions (section 3)

- The About client quote ("We've never had a load-in this clean.") is frozen in English by
  VOICE.md. The French page gives it in French (« Nous n’avons jamais eu un montage aussi propre. »).
  Options: keep French; keep the English original. Assumed: French.
- "Directeur de production" (Production Manager) is masculine; the glossary has no neutral form.
  Options: keep; "direction de production". Assumed: keep.
- The OG/Twitter descriptions of About say "lighting designer" where the meta description says
  "technical director" (the English page has the same mismatch). Translated as they stand.
- The Field Note date is "23 AOÛT 2026" in capitals, following the EN/PT source (GLOSSARY wants
  lower-case months in running text). Assumed: fine as a label.

## Session prompt

TR3 (no section in `_docs/SESSION_PROMPTS.md`: the Dispatcher's message carried the prompt; none
removed).
