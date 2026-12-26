# Quality Audit Report — Iteration 01 (`iteration_01.mp4`)

- **Project:** `14-git-part2-slowly` — *"Claude explains Git. Slowly."* (Part 2)
- **File:** `E:\AI_Videos\Instagram\projects\14-git-part2-slowly\renders\iteration_01.mp4`
- **Inspected Evidence:**
  - `ffprobe` JSON stream/container dump
  - `ffmpeg` `blackdetect=d=0.1:pix_th=0.10` & `volumedetect`
  - 16-frame contact sheet (`renders/audit_frames_v1/contact_sheet_4x4.jpg`) + targeted full-res frames (`00.0s`, `08.8s`, `15.5s`, `21.0s`, `40.5s`, `43.2s`, `45.2s`)
  - `faster-whisper` (`base.en`) transcription

## Technical Verification
- **Resolution & FPS:** `1080x1920` (9:16), `30/1` fps constant, `1,404` frames (`46.80s`)
- **Video Stream:** `H.264 High@L4.0` (`yuv420p`, BT.709, `4,047,409 bps`)
- **Audio Stream:** `AAC-LC`, `48,000 Hz`, stereo (`193,733 bps`, `2,195` packets, `46.80s`)
- **File Size:** `24,853,377 bytes` (`23.7 MB`)
- **Black Frames (`blackdetect`):** `0` hits
- **Loudness (`volumedetect`):** `mean_volume: -20.3 dB`, `max_volume: -1.9 dB` (no clipping)
- **Dialogue Intelligibility (`faster-whisper`):** All 16 lines (`L01`–`L16`) transcribed cleanly in sequence between `0.00s` and `45.58s` (`en`, prob `1.000`).

## Observed Visual Defects (Requiring Iteration 02)
1. **Cropped Conflict Board Bleed in `tariq_scared_cu` (`42.25s–44.55s`, observed in `frame_43_2s.jpg`):**
   - The `<<<<<<< HEAD vs >>>>>>> pls-work` red IDE card clipped off the top/left behind `#sub-box` and `#cta-endcard` (`D vs >>>>>>> pls-work`), creating background text clutter during the CTA close-up.
2. **Subtitle Touching Tariq's Beanie in Wide Diagrams (`frame_08_8s.jpg`, `frame_15_5s.jpg`, `frame_21_0s.jpg`):**
   - `#sub-layer.sub-bottom-safe` at `top: 755px` placed the bottom edge of 2–3 line pills against the top of Tariq's teal beanie despite empty vertical gap above (`y = 610..835px`).
3. **IDE Card Right-Border Clipping (`frame_08_8s.jpg`, `frame_21_0s.jpg`):**
   - `git_log`, `merge`, `pushpull`, and `fivewords` modal `drawCard` boxes (`width: 480–495`) clipped or crowded their right rounded border compared to `branch` (`drawCard(276, 138, 468, ...)`).
4. **Right-Edge Limb Intrusion on Claude Close-ups (`frame_00_0s.jpg`, `frame_40_5s.jpg`, `frame_45_2s.jpg`):**
   - Tariq's right fist/shoe entered the right edge of Claude's solo close-ups (`claude_hook_cu`, `claude_cta_cu`, `claude_ominous`).

## Score Breakdown (`iteration_01.mp4`)
| Criterion | Score | Notes |
|---|---:|---|
| 1. Hook & Pacing (0–4s) | 9.5 / 10 | Strong hook card (`"Claude explains Git. Slowly."`) + Part 1 continuity |
| 2. Character & Bible Adherence | 9.6 / 10 | Permanent Tariq Vance + Clay Voxel Claude (zero antennae) + crisp lighting |
| 3. Visual Cards & Safe-Zone Composition | 8.3 / 10 | Cropped conflict bleed at `43.2s`, card right-edge clipping, beanie subtitle touch |
| 4. Audio, Music & SFX Mix | 9.6 / 10 | Clean `-20.3 dB` mean / `-1.9 dB` peak, zero overlap, accurate SFX hits |
| 5. Retention, Series Bridge & CTA | 9.5 / 10 | Part 1 `git log` callback + 5-word payoff + `Comment MERGE` / `Part 3 tomorrow` |
| **Overall Score** | **9.10 / 10.00** | Below `9.50` threshold — fixes applied and verified in `snapshots_v2`, re-rendering `iteration_02.mp4` |
