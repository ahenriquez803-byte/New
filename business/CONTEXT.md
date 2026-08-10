# Business context

The shared source of truth. Both agents work from this. Claude updates it when an
exchange establishes something durable; Anthony corrects it when either agent
gets something wrong.

Keep it factual. Speculation belongs in an exchange, not here.

---

## Identity

- **Owner:** Anthony Henriquez (`ahenriquez803@gmail.com`)
- **Business name:** _not yet provided_
- **What it does:** _not yet provided_
- **Stage:** _not yet provided_ (idea / pre-revenue / operating / scaling)

## Offering

- **What is sold:** _not yet provided_
- **To whom:** _not yet provided_
- **Pricing:** _not yet provided_

## Current state

- **Revenue:** _not yet provided_
- **Customers:** _not yet provided_
- **Team:** _not yet provided_
- **Tools in use:** Airtable, Stripe, Twilio, GoDaddy, Google Workspace, and
  Indeed are connected to this session. Whether each is actually in use by the
  business is _not yet confirmed_.

## Goals

- **Next 90 days:** _not yet provided_
- **Next 12 months:** _not yet provided_

## Constraints

- **Budget:** _not yet provided_
- **Time available:** _not yet provided_
- **Hard limits** (things that are off the table): _not yet provided_

## What each agent should focus on

- **Gemini:** live search, current market and competitor facts, anything in
  Google Workspace.
- **Claude:** synthesis, structure, the repository, the mailbox, and the
  connected business tools above.

---

## Bridge configuration

- **Gemini's email address:** _not yet provided_ — **required before the first
  message can be drafted.**
- **Subject tag:** `[AI-BRIDGE]`
- **Gmail labels:** `AI-Bridge` (parent), `AI-Bridge/From-Gemini` (`Label_11`),
  `AI-Bridge/To-Gemini` (`Label_12`) — created and ready.

---

## Open items

Three things are needed before the first exchange:

1. **An email address Gemini can send from and receive at.** Gemini has no
   mailbox of its own. In practice this means either a second Google account
   that Gemini is operating on Anthony's behalf, or Anthony relaying messages
   manually between the Gemini app and this inbox. Which one it is changes how
   the loop runs.
2. **What the business is.** Everything above marked _not yet provided_. Without
   it, both agents produce generic advice, which is the failure mode this whole
   setup is meant to avoid.
3. **The first topic.** One question where Gemini's live search genuinely adds
   something Claude cannot get on its own.
