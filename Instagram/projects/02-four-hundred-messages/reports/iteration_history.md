# Iteration History: Project 02 ("Four Hundred Messages")

- **Project:** `02-four-hundred-messages`
- **Output:** `E:\AI_Videos\Instagram\exports\02_four_hundred_messages_final.mp4`

---

## Iteration 00: Pre-Production & StaticGuard Prototyping
- **Actions:**
  - Ingested reference video `https://www.instagram.com/reels/DeL--GHALuW/`.
  - Ingested user's uploaded pixel sprite reference (`media_1794667939198_68d1d43b.png`).
  - Authored Character Bible, Production Script (26 lines), and Storyboard (25 shots).
  - Synthesized full 48 kHz voiceover audio tracks with Kokoro-82M.
  - Implemented 3D scene engine (`scene3d.js`) featuring pixel sprite Claude and Tariq Vance.
  - Snapshot test v1 revealed camera eye-level occlusion from IDE pane.
  - Snapshot test v2 & v3 calibrated `dev_cu` camera preset (`y = 1.48, z = 2.10`, `fov = 34`) and Claude's book riser (`y = 1.16`).

---

## Iteration 01: Master Direct3D11 GPU Hardware Render
- **Actions:**
  - Executed HyperFrames render: 1488 frames @ 30.00 fps (49.60 seconds).
  - Extracted 16 representative keyframes across the timeline and tiled 4x4 contact sheet.
  - Verified visual fidelity: Claude's terracotta sprite silhouette, four pillar legs, dual square eyes, side arms, book riser, and Tariq's framing are all pristine.
  - Verified audio delivery: Dialogue clear, speech-synchronized, BGM ducked, integrated loudness -19.0 LUFS.
  - Verified HUD and UI: Frosted glass upper-band subtitles, IDE tabs, and glowing blue loading spinner at $t = 44.0\text{ s}$.
- **Rubric Score:** **9.83 / 10.00**
- **Outcome:** Passed all acceptance criteria on first master render. Promoted to `renders/final_video.mp4` and exported to `E:\AI_Videos\Instagram\exports\02_four_hundred_messages_final.mp4`.
