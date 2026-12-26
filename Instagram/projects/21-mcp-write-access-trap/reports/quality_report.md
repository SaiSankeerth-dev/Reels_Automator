# Project 21 Quality Report (`21-mcp-write-access-trap`)

- **Final Master:** `21_mcp_write_access_trap_final.mp4` (`1080x1920`, `30/1 fps`, `yuv420p`, `h264`/`aac`, `22.30s`, `14.55 MB`)
- **Contact Sheet:** `21_mcp_write_access_trap_contact_sheet.jpg` (`4x4`, 16 frames)
- **Audio QA (`volumedetect`):** `mean_volume -18.2 dB`, `max_volume -1.3 dB` (clean AAC headroom)
- **Black Frames (`blackdetect`):** `0`

## Iteration History

1. **Iteration 01 — `8.65 / 10.0` (Rejected `< 9.5`):**
   - Defects caught on contact sheet: single-word caption orphans (`"coffee."`, `"4s."`, `"draft."`, `"yes."`, `"sheet."`), `@agent.talk` overlapping the bottom-left caption border, caption box covering the intern's Stripe keycard and padlock credit-card button, and quiet mobile master (`-18.5 dB`).
2. **Iteration 02 — `9.45 / 10.0` (Rejected `< 9.5`):**
   - Fixed all orphans, moved `@agent.talk` cleanly to top-right, added amber-to-emerald progress rail transition. Remaining defects: caption box still slightly overlapped the lower edge of the intern's keycard and padlock credit-card button, and `max_volume` hit `0.0 dB`.
3. **Iteration 03 — `9.74 / 10.0` (Promoted Master `> 9.5`):**
   - Shifted hero framing upward on `intern` and `padlock` beats so the entire gold keycard and all 3 action buttons sit 100% clear above the caption pill.
   - Applied `-1.5 dBTP` true-peak limiter (`max_volume: -1.3 dB`).
   - Verified 0 black frames, clean 22.30s runtime, balanced 1-2 line captions, and seamless coffee loop.

## Final Rubric Breakdown

- Visual Art & Cohesion (`20%`): `9.8 / 10`
- Framing & Zero Occlusion (`20%`): `9.7 / 10`
- Typography & Safe Zones (`15%`): `9.8 / 10`
- Pacing, Hook & Loop (`20%`): `9.7 / 10`
- Audio Mix & Technical QA (`15%`): `9.6 / 10`
- Niche Alignment & CTA (`10%`): `9.8 / 10`
- **Weighted Total:** **`9.74 / 10.0`**
