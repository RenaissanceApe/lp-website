# Intake contract

The site's only cross-system contract: what its forms send to n8n, and what
they expect back. If a form changes, this file changes in the same PR.

## Endpoint

```
POST https://lumenandpixel.app.n8n.cloud/webhook/inbound-lead
Content-Type: application/x-www-form-urlencoded
```

- Every form on the site posts here. `form_type` tells them apart.
- Submission is a **native HTML form POST**. No JavaScript sends anything.
- The browser enforces `required` fields and `type="email"` before posting.
- The endpoint is public by design (see *Posture* below).

## Forms

| `form_type` | Pages |
|---|---|
| `contact` | `about.html`, `pt/about.html` |
| `newsletter` | `index.html`, `pt/index.html` |
| `academy_interest` | `resources.html`, `pt/resources.html` (the Academy card) |

`quiz` and `download` are reserved `form_type` values. No form uses them yet:
the quiz hands off to the contact form through `?service=`, and there are no
gated downloads.

## Fields

| Field | `contact` | `newsletter` | `academy_interest` | Notes |
|---|---|---|---|---|
| `form_type` | `contact` | `newsletter` | `academy_interest` | hidden |
| `lang` | `en` or `pt` | `en` or `pt` | `en` or `pt` | hidden, matches the page language; picks the redirect and the consent wording |
| `source_page` | `/about.html` or `/pt/about.html` | `/` or `/pt/` | `/resources.html` or `/pt/resources.html` | hidden; the homepage sends its canonical path |
| `email` | required | required | required | `type="email"` |
| `academy_lang` | — | — | required | radio: `en` or `pt`, the language the person wants the Academy in. English values in both languages; the page's own language is pre-selected. Not the same as `lang` |
| `name` | required | — | — | |
| `company` | optional | — | — | |
| `service` | optional | — | — | one of: `Show Design`, `Show Control & Automation`, `System Architecture`, `Technical Direction`, `Not sure yet`, or empty. English values in both languages. |
| `message` | required | — | — | up to 4000 characters |
| `quiz_result` | hidden | — | — | empty unless the visitor came from the quiz; then one of the four service names above, mapped from `?service=SD\|SC\|SA\|TD` |
| `consent` | optional | **required** | **required** | checkbox, `value="yes"`. **Absent** when unticked. Never pre-ticked. |
| `lp_ref_code` | honeypot | honeypot | honeypot | must arrive **empty** |

Field names are identical in both languages.

## Consent wording

The `contact` and `newsletter` forms share one consent label. Rendered text, exactly:

- **EN:** `Send me occasional emails from Lumen and Pixel. Unsubscribe at any time. See our Privacy Policy.`
- **PT:** `Enviem-me emails ocasionais da Lumen and Pixel. Pode cancelar a subscrição a qualquer momento. Consulte a nossa Política de Privacidade.`

The `academy_interest` form has its own, because it asks for one thing:

- **EN:** `Email me when Academy applications open. Unsubscribe at any time. See our Privacy Policy.`
- **PT:** `Enviem-me um email quando abrirem as candidaturas à Academia. Pode cancelar a subscrição a qualquer momento. Consulte a nossa Política de Privacidade.`

"Privacy Policy" / "Política de Privacidade" links to `legal.html#privacy`.
The form sends only `consent=yes`; the receiver records which wording was
agreed to from `form_type` and `lang`. Changing a label means updating this file and the
record of wording in the same PR.

## Honeypot

`lp_ref_code` is a text input hidden from people by `.hp-field` in `site.css`
(off-screen, not `type="hidden"`), with `tabindex="-1"` and
`autocomplete="off"`. People never fill it; many bots do. **The receiver must
discard any submission where it is not empty.** The page does no screening of
its own.

It is deliberately not named `website`: browsers autofill fields with that
name, which would discard real visitors.

## Response

The endpoint answers with a **303 redirect**:

| `form_type` | `lang=en` | `lang=pt` |
|---|---|---|
| `contact` | `/thank-you.html` | `/pt/thank-you.html` |
| `newsletter` | `/check-your-inbox.html` | `/pt/check-your-inbox.html` |
| `academy_interest` | `/check-your-inbox.html` | `/pt/check-your-inbox.html` |

The site does not inspect the response beyond following the redirect.

## Posture

Public endpoint, native form POST, honeypot `lp_ref_code`, **no shared
secret**: a public form cannot hold one, because anything in the page is
readable by anyone. Screening happens on the n8n side.

## Downstream (outside this repo)

Recorded so a reader knows where the data goes; the site depends only on the
contract above.

- Newsletter signups go to **Brevo** via n8n workflow v2-01. Brevo runs
  double opt-in (its confirmation email, in the visitor's language) and
  records the confirmation. n8n also sends Brevo the language, source page,
  consent wording and time as contact attributes.
- Academy interest sign-ups (`academy_interest`) go to **Brevo** the same
  way, into their own list, with `academy_lang` as a contact attribute; Brevo
  runs the double opt-in. They are not newsletter sign-ups and must not join
  the newsletter list. *(Proposed in the PR that added the form; the n8n
  route is the owner's to build.)*
- Consent wording and timestamp are stored on the **Notion** contact.
- The site never implements email logic.
