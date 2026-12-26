# PHASE 7 QUALITY ASSESSMENT — ITERATION 01

**Project:** `13-what-actually-is-git` ("What Actually Is Git?")  
**Evaluated File:** `renders/iteration_01.mp4` (`40.20s`, `1080 × 1920`, `30 FPS`, `H.264`, `AAC 48 kHz Stereo`, `21.9 MB`)  
**Pass Threshold:** $\ge 9.50 / 10.00$  

![Iteration 01 16-Frame Contact Sheet](file:///E:/AI_Videos/Instagram/projects/13-what-actually-is-git/renders/_iteration_01_frames/contact_sheet_4x4.jpg)

---

## Objective Stream & Audio Audit
- **FFprobe Check:** 1080×1920 progressive, 30.00 FPS, H.264 4,563 kb/s; Audio AAC 48,000 Hz stereo.
- **Blackframe Detection (`blackdetect`):** 0 black/corrupt frames detected across 1,206 frames.
- **Volume Audit (`volumedetect`):** `mean_volume: -22.0 dB`, `max_volume: -1.8 dB` (clean headroom, zero clipping).
- **Whisper Audio Verification:** All 17 dialogue cues transcribed verbatim with clean speaker pauses and `1.36s` silent comedic stare at `24.88s–26.24s`.

---

## Defects Identified in Rendered MP4 (`iteration_01.mp4`)
1. **Monitor Overlay Alpha Bleed (`check_ending_39.0s.png` & `check_branches_19.8s.png`):**
   - In Shot 19 (`39.0s`), the `"✓ build successful · git lesson initialized"` green banner used semi-transparent fill (`rgba(16, 185, 129, 0.16)`) directly over syntax code line 01 (`import { shipFast }...`), producing overlapping double-text.
   - Same faint ghost bleed behind the Branch Dropdown (`check_branches_19.8s.png`) and Commit Log popup.
2. **Subtitle Clearance on `ending_wide` (`check_ending_39.0s.png`):**
   - At `39.0s`, `"CLAUDE: Okay. Great question!"` (`top: 790px`) slightly touches the top edge of Tariq's teal beanie by ~12 px.
3. **Display Title Backdrop Contrast (`check_ending_39.0s.png`):**
   - `"Great question!"` container background (`rgba(11, 15, 25, 0.72)`) lets background code peek weakly behind the card edge.
4. **Tariq Chin Stubble & Neck Headphone Visibility (`shot_10.png`):**
   - Lower facial stubble band produces a sharp dark triangle under the mouth; black over-ear neck headphones sit slightly too deep behind jacket collar.

---

## Weighted Score Breakdown — Iteration 01

| Evaluation Category | Max Score | Awarded Score | Notes |
|:---|---:|---:|:---|
| Reference Storytelling & Narrative Match | 2.00 | **1.92** | Tight narrative match across all 19 beats & comedic stare. |
| Hook & Audience Retention | 1.50 | **1.44** | Instant whisper hook, chaotic 31-branch reveal, emotional flip. |
| Story Clarity & Emotional Impact | 1.50 | **1.44** | Sharp comedic pacing and supportive payoff. |
| Visual Quality & Art Direction | 1.50 | **1.25** | **(-0.25)** Overlapping code text bleeding through ending success banner & dropdown. |
| Editing, Transitions & Pacing | 1.00 | **0.95** | **(-0.05)** 12px subtitle touch on Tariq's beanie in wide finale. |
| Audio, Voiceover & Sound Design | 1.00 | **0.96** | Verified clear dialogue, lofi bed, crisp SFX, zero clipping. |
| Character Consistency | 0.75 | **0.70** | **(-0.05)** Chin stubble shading artifact & partially tucked neck headphones. |
| Technical Quality & Export | 0.75 | **0.74** | Crisp 1080×1920 30fps H.264 CRF 16 with 0 black frames. |
| **TOTAL** | **10.00** | **9.40** | **BELOW 9.50 THRESHOLD — REGENERATING ITERATION 02** |
