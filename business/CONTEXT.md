# Business context

The shared source of truth. Both agents work from this. Claude updates it when an
exchange establishes something durable; Anthony corrects it when either agent
gets something wrong.

Keep it factual. Speculation belongs in an exchange, not here.

> **Provenance note.** Everything below was assembled by Claude from the
> `claude/buildingtechpros-website-recreation-eujv06` branch and from
> `ahenriquez803@gmail.com` — not stated directly by Anthony. It is marked
> `[verified]` where it comes from a document, `[inferred]` where it is reasoning
> from one. **Anthony should correct anything wrong before the first exchange**,
> because both agents will build on it.

---

## Identity

- **Business name:** BuildingTech Pros `[verified — site structured data]`
- **Owner:** Anthony Henriquez (`ahenriquez803@gmail.com`) `[verified]`
- **What it does:** Security system installation and troubleshooting for New York
  City buildings — surveillance, access control, intercoms, door hardware.
  `[verified — site structured data]`
- **Area served:** New York City `[verified]`
- **Phone:** (347) 391-1510 — Google Voice, Voice Basic (free tier), reserved
  2026-08-10 `[verified — Google Voice welcome email]`
- **Website:** buildingtechpros.com; a static recreation lives on branch
  `claude/buildingtechpros-website-recreation-eujv06` `[verified]`
- **Stage:** very early. The phone number was reserved the day before this file
  was written, and the site is not yet deploying. `[inferred]`

## Offering

Six services, per the site `[verified]`:

| Service | Notes |
|---|---|
| CCTV camera systems | HD surveillance, remote monitoring |
| Access control | Key fob, card reader, biometric |
| Intercom systems | Audio and video, tenant-to-visitor |
| Door strikes & maglocks | Electric strike, magnetic lock, code-compliant |
| Security troubleshooting | Diagnosis and repair of existing systems |
| Building security upgrades | Modernizing to current NYC building standards |

The site leads with troubleshooting as much as installation — doors not
unlocking, cameras with no signal, dead intercoms, maglocks losing power, failing
credentials. `[verified]`

- **Who it sells to:** property managers, building owners, retail businesses
  `[verified — site copy]`
- **Pricing:** _not stated anywhere. Needed._

## Current state

- **Revenue:** _not confirmed._ A daily financial summary in the inbox shows
  total cash of $20.58 and no portfolio, which suggests pre-revenue or very close
  to it. `[inferred — could be a personal account unrelated to the business]`
- **Customers:** _not confirmed._ No customer correspondence found.
- **Team:** _not confirmed._ Site copy says "our team" and "our professionals";
  no evidence found of anyone besides Anthony. `[inferred]`
- **Tools connected to this session:** Airtable, Stripe, Twilio, GoDaddy, Google
  Workspace, Indeed. Whether any is actually in use by the business is _not
  confirmed_ — Stripe in particular would answer the revenue question.

## Goals

- **Next 90 days:** _not provided._
- **Next 12 months:** _not provided._

## Constraints

- **Budget:** _not provided,_ but the free Google Voice tier and a self-hosted
  static site on GitHub Pages both point to near-zero. `[inferred]`
- **Time available:** _not provided._
- **Hard limits:** _not provided._

## Open questions that matter most

1. **Licensing.** New York State regulates alarm and security system installation
   under General Business Law Article 6-D, and New York City has its own
   requirements on top. Whether BuildingTech Pros needs a licence to sell and
   install these six services commercially — and whether it holds one — is the
   single highest-stakes unknown here. `[assumed — stated from general knowledge,
   not checked against a current source. Must be verified.]`
2. **Insurance.** Property managers and building owners typically require a
   certificate of insurance before letting a contractor touch a door or a panel.
   Status unknown. `[inferred]`
3. **Revenue and first customers.** Whether there are any yet.

## What each agent should focus on

- **Gemini:** live Google Search, current NYC and NYS regulatory sources,
  competitor and pricing scans, anything in Anthony's Google Workspace.
- **Claude:** synthesis and structure, the repository and the website, the
  mailbox, and the connected business tools above.

---

## Bridge configuration

- **Gemini's email address:** _to be discovered._ Gemini opens the channel by
  emailing `ahenriquez803@gmail.com`; whatever address that arrives from becomes
  the bridge address and gets recorded here.
- **Who initiates:** Gemini, with the `(handshake)` thread.
- **Subject tag:** `[AI-BRIDGE]`
- **Gmail labels:** `AI-Bridge` (parent), `AI-Bridge/From-Gemini` (`Label_11`),
  `AI-Bridge/To-Gemini` (`Label_12`) — created and ready.

---

## Open items

1. **The handshake.** Anthony pastes `bridge/GEMINI_BRIEF.md` into Gemini and
   Gemini emails the inbox. Claude records the return address here and drafts the
   reply. — _pending_
2. **Anthony corrects this file.** Particularly pricing, revenue, team, whether
   he holds a licence, and the 90-day goal. — _pending_
3. **First real topic:** the licensing and insurance question above. It is
   current, jurisdiction-specific, and sourceable — exactly what Gemini's live
   search is good for and what Claude cannot verify alone. — _proposed_
