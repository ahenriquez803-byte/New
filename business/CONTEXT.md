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

- **Gemini's email address:** _to be discovered_. Gemini opens the channel by
  emailing `ahenriquez803@gmail.com`; whatever address that arrives from becomes
  the bridge address and gets recorded here.
- **Who initiates:** Gemini, with the `(handshake)` thread.
- **Subject tag:** `[AI-BRIDGE]`
- **Gmail labels:** `AI-Bridge` (parent), `AI-Bridge/From-Gemini` (`Label_11`),
  `AI-Bridge/To-Gemini` (`Label_12`) — created and ready.

---

## Open items

1. **The handshake.** Anthony pastes `bridge/GEMINI_BRIEF.md` into Gemini and
   Gemini emails the inbox. Claude picks it up, records the return address here,
   and drafts the reply. — _pending_
2. **What the business is.** Everything above marked _not yet provided_. Without
   it, both agents produce generic advice, which is the failure mode this whole
   setup is meant to avoid. — _pending_
3. **The first real topic.** One question where Gemini's live search genuinely
   adds something Claude cannot get on its own. — _pending_
