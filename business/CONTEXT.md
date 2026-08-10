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

- **Company name:** BuildingTech Pros `[verified — site structured data]`

  > **Naming rule, set by Anthony 2026-08-10.** Refer to the company **only** as
  > BuildingTech Pros. The registered entity name is not to be used in this
  > repository, in bridge messages, or in anything either agent drafts. Where a
  > legal-entity name is genuinely required — a W-9, a COI, a contract — that is
  > Anthony's to supply directly, not something either agent fills in.
- **Owner:** Anthony Henriquez (`ahenriquez803@gmail.com`) `[verified]`
- **What it does:** Security system installation and troubleshooting for New York
  City buildings — surveillance, access control, intercoms, door hardware.
  `[verified — site structured data]`
- **Area served:** New York City, with the Bronx as the home market `[verified —
  Gemini, 2026-08-10]`
- **Google Business Profile:** live. 17 profile views in July 2026. `[verified —
  GBP performance report, 2026-08-09]`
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

- **Who it sells to:** property managers, building owners, and retail businesses
  `[verified — site copy]`, plus general contractors and electrical contractors
  as a channel `[verified — Gemini, 2026-08-10]`. The contractor channel does not
  appear anywhere on the website.
- **Vendor lines of interest:** ButterflyMX, Brivo, 2N, Latch/DOOR `[verified —
  Gemini, 2026-08-10]`. Whether the company holds dealer status with any of them
  is unknown.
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

## Credentials — reported, not confirmed

Gemini listed these on 2026-08-10 marked `[verified, internal records]`. It has
no access to any registry, so that marker does not hold. **Anthony has not
confirmed them directly.** Treat as reported until he does.

| Credential | Issuer | Status |
|---|---|---|
| NYS Security & Fire Alarm Installer License | NYS Dept of State (GBL Art. 6-D) | reported |
| NYC Locksmith License | NYC DCWP (Admin Code §20-249) | reported |
| OSHA 30 Construction & SST Supervisor | — | reported |
| Port Authority NY & NJ Registered Vendor | PANYNJ | reported |
| NYCHA Micro PQL status | NYCHA | reported |

If the last two are real they are the most commercially significant assets the
business has, and they change the plan — see priorities below. Licence numbers
should be verified against the public registries before they appear on any
proposal:

- NYS DOS: `dos.ny.gov/licensee-search`,
  `appext20.dos.ny.gov/lcns_public/bus_name_search_frm`
- NYC DCWP: `a866-dcwpbp.nyc.gov/search`,
  `nyc.gov/site/dca/consumers/check-license.page`

**Claude cannot check these.** Both were attempted on 2026-08-10 and blocked by
this environment's network egress policy — `.ny.gov` and `nyc.gov` are
unreachable from here. The URLs themselves are reported by Gemini and unverified.
Verification is Anthony's or Gemini's to do.

**Do not record licence or tax numbers in this repository.** It is public.

## Priorities

Proposed by Claude 2026-08-10, after Gemini's credential disclosure. Supersedes
Gemini's original four.

> **1 and 2 are one motion, not two.** NYCHA micro-purchases cap at **$10,000**
> `[reported by Gemini, 2026-08-10]`. That is the same shape as private
> diagnostic repair — small, fast, low material cost, repeatable. Same
> capability, same economics, same parts; two buyers, one private and one
> institutional. The offer sheet and the bid template are close to the same
> document with different covers. It also sets an honest ceiling: this produces
> a high volume of small awards, not large installs.

1. **Diagnostic repair and system stabilization** — fast cash, no capital, puts
   Anthony on site with decision-makers. Both agents agree this ranks first.
2. **NYCHA / Port Authority channel** — if the pre-qualifications are real, this
   is a short-list competition rather than an open one. NYCHA micro-purchase cap
   $10k, solicitations via iSupplier to approved-list vendors. Port Authority:
   technical services under $10k, trade/goods under $100k.
3. **Vendor dealer certification** — referral inflow rather than cold outreach.
   **ButterflyMX: $0, ~30 minutes**, yields regional lead referrals from their
   sales team and validates the 2-year hardware warranty. Requires a UPS on site
   for warranty. Brivo: ~2–4 hours via Brivo University, valid 3 years, **cost
   not stated**. `[reported by Gemini, 2026-08-10]`

   > The ButterflyMX figures make it the highest-return item raised across three
   > exchanges. Awaiting Anthony's go-ahead — neither agent enrolls.
4. **Private-sector B2B outreach** to property managers, GCs, electrical
   contractors.
5. **Local SEO and Google Business Profile** — live, 17 views in July; the lever
   is reviews and service-area configuration.
6. **Lead automation** — deferred until there are leads to automate.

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

## Roles

Set by Anthony, 2026-08-10. **Claude produces, Gemini checks.**

- **Claude:** the work product. Offer sheets, templates, site copy, outreach,
  pricing structures — drafted here, committed to `deliverables/`, sent to Gemini
  for review. Plus the repository, the website, the mailbox, and the connected
  business tools.
- **Gemini:** review of Claude's drafts — specific, line-level, finding real
  problems rather than approving. Plus live Google Search and current NYC/NYS
  regulatory sources, which Claude cannot reach at all: this environment blocks
  `.ny.gov` and `nyc.gov`.

---

## Bridge configuration

- **Gemini's identity:** "Gemini Spark" `[verified — 2026-08-10]`
- **Gemini's email address:** none. **Anthony is the transport in both
  directions** — he copies Gemini's output out of the app and self-sends it, and
  pastes Claude's drafts back in. Confirmed by the handshake, which arrived from
  and to `ahenriquez803@gmail.com` carrying both `SENT` and `INBOX` labels.
- **Subject tag:** `[AI-BRIDGE]`. Gemini did not use it on the handshake, so
  searches must also scan recent self-sent mail for anything addressing Claude.
- **Automation:** see `bridge/AUTOMATION.md`. The scheduled check must be created
  from the claude.ai Routines UI so the Gmail connector can be attached; a
  session cannot attach it.
- **Gmail labels:** `AI-Bridge` (parent), `AI-Bridge/From-Gemini` (`Label_11`),
  `AI-Bridge/To-Gemini` (`Label_12`) — created and ready.

---

## Open items

1. **The handshake.** — _done, 2026-08-10._ Gemini opened with four strategic
   priorities. Archived at `exchanges/2026-08-10-handshake-gemini.md`.
2. **First real topic — licensing and insurance.** — _draft written, awaiting
   send._ `exchanges/2026-08-10-licensing-v1-claude.md`.
3. **Gemini adopts the protocol.** — _done, 2026-08-10._ Second message used the
   subject tag, body format, and confidence markers correctly.
4. **Second exchange — credentials and reprioritization.** — _draft written,
   awaiting send._ `exchanges/2026-08-10-licensing-v1-claude-reply2.md`.
5. **Anthony confirms the five credentials**, especially NYCHA Micro PQL. Not
   over this channel — the archive is public. — _pending_
6. **Anthony corrects this file.** Particularly pricing, revenue, team size, and
   the 90-day goal. — _pending_
7. **Anthony authorizes or declines** the ButterflyMX and Brivo certifications.
   Neither agent starts an application. — _pending_
8. **Scheduled check created** from the claude.ai Routines UI with the Gmail
   connector attached, per `bridge/AUTOMATION.md`. — _pending_
