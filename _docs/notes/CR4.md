# CR4: Copy review, quiz and resources

## Changelog
#### Changed
- **Find your fit** (`quiz.html`, `pt/quiz.html`): the page title is now in sentence case, and the
  Portuguese page is called "Descubra o seu serviço" everywhere (title, sharing preview, no-JS
  message), as in the voice guide. The four result texts are shorter and plainer: no em-dash
  asides, no "actually", British spelling ("synchronisation", "pre-visualisation") and "program"
  as the verb. One filler line is gone from the Show Control result ("Real-time flexibility is
  what your situation demands."). In Portuguese, "Questão" is now "Pergunta", "show" is now
  "espetáculo" and "load-in" is now "montagem" in running text, and four mistranslations are
  fixed ("qualquer coisa que se movesse", "dotada de pessoal", "quantas vezes toca", "aterro").
  Two lines the Portuguese results had dropped are back ("not only contribute to it"; "for your
  suppliers and crew"). The questions, answers, scoring and result logic are unchanged.
- **Resources** (`resources.html`, `pt/resources.html`): one description for search and for
  sharing (they said two different things); a plainer hero ("Templates and training for live
  production"); the lead is one sentence instead of three fragments; labels in sentence case;
  "who want to go deeper, faster" removed. The "Coming soon" label and the "Academy launching
  soon" button are unchanged.

## Roadmap
CR4, built: quiz and Resources rewritten to `_docs/VOICE.md` (rows Q1–Q11, R1–R6 of
`_docs/COPY_REVIEW.md`), EN and PT.

## Pending: test lines (section 2)
- Take Find your fit to a result in English and in Portuguese, and read the result text: it
  should read as plainly as the answer cards.
- Open Resources in both languages and check the hero and the two cards.

## Pending: new questions (section 3)
- **Service mode names in Title Case and "Dia do Show".** The quiz shows the eight mode names
  that `services.html` uses ("On-Site Programming & Operation", PT "Direção no Dia do Show").
  They were left as they are so the quiz and Services keep matching. Options: sentence case and
  "Direção no Dia do Espetáculo" on both pages together (CR3/CR6), or keep them as proper names.
  Assumed: unchanged until both pages change together (issue #88).
- **Academy card says "soon" twice** (R6). Left: the "Coming soon" label is the card's text signal
  that it is not live (not only the dimmed colour), and the button was out of scope (D38).

## Session prompt
none (CR4 was run from the Dispatcher's message; `_docs/SESSION_PROMPTS.md` has no CR4 section)
