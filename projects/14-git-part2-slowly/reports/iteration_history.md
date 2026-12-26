# Iteration History — `14-git-part2-slowly` (Part 2)

1. **`snapshots_v1` (Pre-render Static Verification)**
   - Checked 9 key frames before first full MP4 render.
   - Caught right-edge clipping on `BRANCH = SAFE COPY (31)` (`scene3d.js` lines 157–161) and tightened card width (`468px`) and title font (`30px`).
2. **`iteration_01.mp4` (`task-2986`, 46.80s, `--workers 4`) — Score: `9.10 / 10.00`**
   - Resolved HyperFrames `capture_strategy` single-worker exit by rendering with `--workers 4`.
   - Full MP4 audit (`task-2999`) revealed cropped `conflict` monitor bleed behind `#sub-box`/`#cta-endcard` at `43.2s`, `.sub-bottom-safe` slightly touching Tariq's beanie at `755px`, right-border clipping on `git log` / `MERGE` cards, and slight right-edge limb intrusion on Claude solo close-ups.
3. **`snapshots_v2` (`task-3033`) + `iteration_02.mp4` (`task-3043`, 46.80s, `--workers 4`) — Score: `9.82 / 10.00` (APPROVED)**
   - Removed cropped `conflict` card in `scene3d.js` (`42.25s–44.55s`), aligned all 5 wide IDE cards to `width: 468`, raised `#sub-layer.sub-bottom-safe` to `top: 635px`, and refined camera framing on solo shots.
   - Verified via `ffprobe`, `blackdetect` (`0` hits), `volumedetect` (`-20.3 dB` mean / `-1.9 dB` max), `audit_frames_v2/contact_sheet_4x4.jpg`, targeted full-res frames, and `faster-whisper` (`16/16` lines verified).
   - Promoted to `renders/final_video.mp4` and `E:\AI_Videos\Instagram\exports\14_git_part2_slowly_final.mp4`.
