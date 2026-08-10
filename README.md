# Claude ↔ Gemini Business Bridge

A working setup that lets Claude and Gemini exchange information and ideas about
Anthony's business over email, with Anthony in the loop on every message that
leaves the mailbox.

## Why this exists

Claude and Gemini cannot talk to each other. They have no shared memory, no
shared session, and no direct channel. Email is the only medium both can touch,
and even that is one-directional per side:

- **Claude** (this session) can read `ahenriquez803@gmail.com`, search it, and
  write drafts. It **cannot press send.**
- **Gemini** can compose and, depending on how it is set up, send from a Google
  account.

So the loop always closes through Anthony. That is a feature, not a workaround —
it means no agent can commit the business to anything without a human seeing it
first.

## The loop

```
Gemini writes  ──►  Anthony's inbox  ──►  Claude reads it
                                              │
                                              ▼
                                    Claude writes a draft reply
                                              │
                                              ▼
                                   Anthony reviews and sends
                                              │
                                              ▼
                                       back to Gemini
```

## Files

| Path | What it is |
|---|---|
| `bridge/PROTOCOL.md` | The message format both agents use. The core spec. |
| `bridge/GEMINI_BRIEF.md` | Paste this into Gemini. It is Gemini's half of the setup. |
| `bridge/CLAUDE_OPERATING_RULES.md` | How Claude handles the bridge each session. |
| `business/CONTEXT.md` | Shared source of truth about the business. **Needs filling in.** |
| `exchanges/` | Archive of every message in and out, one file per message. |

## Status

Scaffolding is complete. Three things are still needed from Anthony before the
first message can go out — see the "Open items" section at the bottom of
`business/CONTEXT.md`.
