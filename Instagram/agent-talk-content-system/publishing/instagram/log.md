# Instagram Production & Export Log (`log.md`)

Persistent log read by `ig-plan`, `ig-reel`, `ig-audit`, and `ig-comment`.
All durations, resolutions, and file sizes below were verified directly via `ffprobe` on `E:\AI_Videos\Instagram\exports\*.mp4`, and opening lines were extracted from each project's `assets/audio/dialogue_manifest.json`.

---

## Produced Episodes (Exports 01–14)

| Ep | Export File | Duration | Spec | Size | Opening Line (`dialogue_manifest.json`) | Status |
|---:|---|---:|---|---:|---|---|
| 01 | `01_one_small_fix_final.mp4` | `79.03s` | `1080x1920 @ 30fps` | `28.66 MB` | **Tariq:** "Claude. I asked you to change one button color." | Exported (ready) |
| 02 | `02_four_hundred_messages_final.mp4` | `49.60s` | `1080x1920 @ 30fps` | `15.61 MB` | **Tariq:** "Claude. ... I tried Codex." | Exported (ready) |
| 03 | `03_claude_on_phone_final.mp4` | `68.50s` | `1080x1920 @ 30fps` | `23.66 MB` | **Tariq:** "Claude, I am heading to the kitchen for coffee. If you freeze up waiting for permission while I am gone..." | Exported (ready) |
| 04 | `04_openshorts_gta6_final.mp4` | `88.23s` | `1080x1920 @ 30fps` | `30.52 MB` | **Tariq:** "Claude, GTA 6 comes out soon, and every influencer on my feed claims you can make twenty grand clipping live streams with AI. Is that actually real?" | Exported (ready) |
| 05 | `05_twitch_chat_clipping_master.mp4` | `49.70s` | `1080x1920 @ 30fps` | `12.56 MB` | **Tariq:** "GTA 6 drops Thursday. Streamers are doing eight-hour broadcasts." | Exported (ready) |
| 06 | `06_maybe_youre_the_robot_final.mp4` | `83.20s` | `1080x1920 @ 30fps` | `27.20 MB` | **Tariq:** "Traffic lights... easy. Does the tip count? It counts." | Exported (ready) |
| 07 | `07_army_of_ai_employees_final.mp4` | `50.37s` | `1080x1920 @ 30fps` | `12.47 MB` | **Tariq:** "Claude... I stepped out for lunch for twenty minutes." | Exported (ready) |
| 08 | `08_server_in_romania_final.mp4` | `70.00s` | `1080x1920 @ 30fps` | `32.79 MB` | **Tariq:** "Claude, why is a server in Romania downloading our entire database?" | Exported (ready) |
| 09 | `09_gta6_stream_clipper_final.mp4` | `52.80s` | `1080x1920 @ 30fps` | `21.79 MB` | **Tariq:** "Someone's clipping GTA 6 in their sleep, and it isn't me." | Exported (ready) |
| 10 | `10_prove_the_fix_final.mp4` | `21.20s` | `1080x1920 @ 30fps` | `9.75 MB` | **Tariq:** "My AI said it fixed the bug." | Exported (ready) |
| 11 | `11_burned_847_api_key_final.mp4` | `53.00s` | `1080x1920 @ 30fps` | `21.13 MB` | **Tariq:** "Claude, someone just burned eight hundred dollars on my API key!" | Exported (ready) |
| 12 | `12_pricing_page_free_forever_final.mp4` | `58.50s` | `1080x1920 @ 30fps` | `25.21 MB` | **Tariq:** "Claude, why does our pricing page say free forever?!" | Exported (ready) |
| 13 | `13_what_actually_is_git_final.mp4` | `45.60s` | `1080x1920 @ 30fps` | `24.36 MB` | **Tariq:** "Claude... promise you won't laugh. What actually is Git?" | Exported (Git Part 1; CTA `GIT`) |
| 14 | `14_git_part2_slowly_final.mp4` | `46.80s` | `1080x1920 @ 30fps` | `23.57 MB` | **Claude:** "Okay. Git. Slowly. A commit is a save point. Like in a game." | Exported (Git Part 2; CTA `MERGE`) |

---

## Additional Export Variants / Backups in `E:\AI_Videos\Instagram\exports\`

| Export File | Duration | Spec | Size | Notes |
|---|---:|---|---:|---|
| `02_four_hundred_messages_final_v2.mp4` | `49.60s` | `1080x1920 @ 30fps` | `16.65 MB` | Alternate v2 render of Ep 02 |
| `02_four_hundred_messages_final_matched.mp4` | `49.60s` | `1080x1920 @ 30fps` | `11.60 MB` | Reference-matched render of Ep 02 |
| `final_matched_video.mp4` | `49.60s` | `1080x1920 @ 30fps` | `11.60 MB` | Duplicate matched copy of Ep 02 (`11.60 MB`, `49.60s`) |
| `10_prove_the_fix_preview.mp4` | `21.20s` | `1080x1920 @ 30fps` | `9.75 MB` | Preview export of Ep 10 |
| `10_prove_the_fix_v1_backup.mp4` | `22.00s` | `1080x1920 @ 30fps` | `7.92 MB` | Earlier v1 backup of Ep 10 |

---

## Runtime & Topic Notes for `ig-plan` / `ig-audit`

- **Pacing observation:** 11 of 14 master exports exceed 49s (`49.60s`–`88.23s`); only Ep 10 (`21.20s`), Ep 13 (`45.60s`), and Ep 14 (`46.80s`) sit near or inside the 15s–45s `ig-reel` target window. Future Reels (starting with Project 15+) are gated through `E:\AI_Videos\Instagram\scripts\ig-preflight.ps1` (`hookscore.py`, `beats.py`, `caption.py`, `detect.py`) before rendering.
- **Recent themes (avoid repeating back-to-back):** Git fundamentals (`13`, `14`), pricing page bug (`12`), leaked `$847` API key (`11`), AI bug-fix proof (`10`).
- **Engagement & Posting Log:** No live Instagram post metrics recorded yet. Append published date, hook formula ID, and 7-day insights (`views`, `non_follower_reach%`, `hold@3s`, `avg_watch_time`, `sends`, `follows`) as episodes go live.
