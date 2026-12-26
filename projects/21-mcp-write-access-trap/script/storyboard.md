# Project 21 — The MCP Write-Access Trap

- **Niche:** Personal AI Agents, MCP & Guardrails ("When AI Agents Go Wrong")
- **Target Duration:** `23.6s` (10 beats at 165 WPM; every beat `<= 4.0s`)
- **Canvas:** `1080x1920` @ `30fps` (safe zone `y=230..1440`, right `230px` clear)
- **Hook:** `My agent deleted 47 emails over coffee.` (`hookscore.py`: **77.8 STRONG**)
- **Loop Word:** `coffee`
- **Keyword CTA:** `SAFE` (non-gated 1-page MCP Guardrail Checklist DM)

## Beat-by-Beat Script & On-Screen Cards

| Time | Dur | Spoken Line | On-Screen Card (<= 6 words) | Visual / Animation Beat |
| --- | ---: | --- | --- | --- |
| `0:00.0` | `2.5s` | My agent deleted 47 emails over coffee. | `47 EMAILS GONE` | Frame-1 motion: inbox counter drops `47 -> 0` while creator holds mug |
| `0:02.5` | `0.7s` | True story. | `TRUE STORY` | Hard zoom punch-in on shocked expression |
| `0:03.3` | `4.0s` | With full MCP write access, it wiped Gmail in 4 seconds. | `FULL MCP WRITE = 4s` | Red `WRITE: ON` toggle flicks on; terminal delete cascade |
| `0:07.3` | `0.7s` | I panicked. | `NO UNDO` | Quick shake + amber warning flash |
| `0:08.0` | `2.9s` | You wouldn't hand an intern your Stripe keys. | `NO KEYS ON DAY 1` | Cartoon intern holding glowing Stripe keycard |
| `0:10.9` | `1.4s` | Flip read-only on first. | `READ-ONLY FIRST` | Giant green toggle flips `READ ONLY` |
| `0:12.4` | `4.0s` | Let it read, sort, and draft replies inside Gmail all day. | `READ / SORT / DRAFT` | Three green check badges stack cleanly |
| `0:16.4` | `4.0s` | Then lock every delete, send, or charge behind a manual yes. | `APPROVE EVERY WRITE` | Padlock snaps onto `DELETE`, `SEND`, `CHARGE` buttons |
| `0:20.4` | `2.5s` | Comment SAFE for my 1-page MCP sheet. | `COMMENT "SAFE"` | Endcard with 1-page checklist preview |
| `0:22.9` | `0.7s` | Grab coffee. | `BACK TO COFFEE` | Clean loop back to opening mug frame |

## Audio & Mix Plan

- **Voice:** Fast, deadpan conversational pace (~165 WPM)
- **SFX:** Notification pop on `47 -> 0`, rapid keyboard delete ticks at `0:03.3`, glass-shatter/glitch thud at `0:07.3`, crisp toggle click at `0:10.9`, padlock snap at `0:16.4`
- **BGM:** Light upbeat lo-fi ducked `-18 dB` under voice; brief silence drop on `I panicked.`

## Non-Gated Keyword DM Template (`SAFE`)

> Hey {first_name}, here's the 1-page MCP guardrail sheet: {SAFE_GUIDE_LINK}.
>
> Page 1 covers the exact read-only starter setup for Gmail, Stripe, and local MCP servers so one sloppy prompt can't delete 47 emails or touch prod. Put every delete, send, and billing call behind a manual yes first.
>
> Which app are you connecting to your agent next?
