# AI Video Studio (`@agent.talk`)

End-to-end automated Instagram Reels production studio powered by **HyperFrames** (`1080x1920` @ `30 fps`), **GSAP**, **FFmpeg**, **Edge-TTS**, **`rea-video`**, and **`instagram-agent-skill`** quality gates.

## Repository Structure

```text
.
├── .gitignore
├── README.md
└── Instagram/
    ├── README.md
    ├── agent-talk-content-system/   # Brand voice, skills & preflight Python gates
    ├── assets/                      # Shared reference images
    ├── characters/                  # Consistent 2D/3D character pose sheets
    ├── docs/                        # Setup architecture & demo showcase
    ├── exports/                     # Final verified master .mp4 reels, thumbnails & 4x4 contact sheets
    ├── logs/                        # Production work log & OpenCLI backups
    ├── projects/                    # 21 complete HyperFrames reel projects (01–21)
    └── scripts/                     # Automation helpers (ig-preflight.ps1, download-video.ps1, workspace-status.ps1)
```

## Prerequisites

- **Node.js** `v24+` and `npx hyperframes` (`0.9.56+` with Chromium cache)
- **Python** `3.14` (`yt-dlp`, `faster-whisper`, `edge-tts`)
- **FFmpeg & FFprobe** on `PATH`
- **rea-video** (optional for decomposing new reference URLs):
  ```bash
  git clone https://github.com/JuneYaooo/rea-video.git Instagram/rea-video
  py -3.14 -m pip install -e Instagram/rea-video
  ```

## Producing & Rendering a Real Video

1. **Validate Hook, Beats, Caption & Human Score:**
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\Instagram\scripts\ig-preflight.ps1 `
     -ScriptPath .\Instagram\projects\21-mcp-write-access-trap\script\spoken_beats.txt `
     -CaptionPath .\Instagram\projects\21-mcp-write-access-trap\publishing\caption.txt `
     -Keywords "ai agent security,mcp server" `
     -TargetSeconds 23.6 -MaxDuration 30
   ```
2. **Lint & Render with HyperFrames (`1080x1920`, `30 fps`):**
   ```powershell
   cd .\Instagram\projects\21-mcp-write-access-trap\project\hyperframes
   npx hyperframes lint
   npx hyperframes render --output ..\..\renders\21_mcp_write_access_trap_final.mp4 --fps 30 --workers 4
   ```
3. **Verify Audio, Black Frames & Contact Sheet:**
   ```powershell
   ffmpeg -i .\21_mcp_write_access_trap_final.mp4 -af volumedetect -f null NUL
   ffmpeg -i .\21_mcp_write_access_trap_final.mp4 -vf "blackdetect=d=0.1:pix_th=0.10" -f null NUL
   ffmpeg -y -i .\21_mcp_write_access_trap_final.mp4 -vf "fps=16/20.64,scale=360:-1,tile=4x4" -frames:v 1 -q:v 2 contact_sheet.jpg
   ```
