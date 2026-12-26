---
videomd: 1
name: dew3kunm2v5
description: '“DeW3kuNM2v5”. Made with (inferred): 3D render 94%, AI-generated video 6%'
source:
  file: DeW3kuNM2v5.mp4
  sha256: 46a4cf3c1eea8ead120f2f6bc7a855b7bdae356a6cd950616a0f4b96ea96fa02
  duration: 84.5
  size: 1080x1920
  fps: 60.0
  aspect: '9:16'
shots: 16
lang: en
made_mix:
  cg_3d: 0.9387
  ai_video: 0.0613
confidence: 0.521
readers:
- tools
open_questions: 12
generator:
  name: rea-video
  version: 0.1.0
---

# DeW3kuNM2v5.mp4

**Verdict** (inferred): Mixed production: 3D render 94% + AI-generated video 6%; overlays: static graphics (composited in code / an editor); audio: voice
**Made with** (inferred, by duration): 3D render 94%, AI-generated video 6%
**Remake**: 15 3D render shots + 1 AI video shot → 8 generation units, 9 MiniMax H3 / H3 Max calls

## Next steps

- No VLM ran: if you can see images, review first: `rea-video review <this dir>` → fill `review_answers.json` → `rea-video apply-review <this dir>`
- Remake: Capsule Cinema does the generation, assembly and checks. `rea-video remake <this dir>` hands over to it, does what can be done automatically and keeps the original elsewhere; `remake/status.md` says per shot what is left. Add incoming clips to `remake/mine.json` and run it again
- AI shots: prompts are in the generation units of `video/remake.md`; for automatic generation use Capsule Cinema: `scripts/remake_reference.py prepare <this dir>`, then `run <jobs.json> --dry-run` (paid: ask the user first)

## Open questions

- The VLM did not run (No VLM; live action / AI / 3D are told apart from pixel statistics only, so confidence is limited. An agent that can see images: run rea-vi…
- Shot #1 (0.0–11.9s): 3D render at only 55% confidence, runner-up code / template render
- Shot #4 (19.2–23.4s): 3D render at only 36% confidence, runner-up live action
- Shot #5 (23.4–49.9s): 3D render at only 47% confidence, runner-up AI-generated video
- Shot #6 (49.9–60.8s): 3D render at only 49% confidence, runner-up AI-generated video
- Shot #8 (62.3–66.7s): 3D render at only 59% confidence, runner-up code / template render
- Shot #10 (67.4–72.6s): AI or live action, to confirm: only a sharpness rhythm, no duplicate frames (re-encodes leave it too) and no AIGC label, needs an image r…
- Shot #12 (73.7–74.5s): 3D render at only 54% confidence, runner-up AI-generated video
- 4 more, see the `flag` lines in `video/timeline.md`

## Map

Read this page first; for detail, open only the file you need. Each line is `path | ~tokens | what is in it · when to read it`; paths are relative to this directory.

```videomd-map
video/timeline.md | 986 | Timeline: one line per shot · what a stretch says, which shots need review, how a shot was made
video/content.md | 87 | Content and structure · what it says, the narrative line, structure, the script
video/cast.md | 32 | Cast, scenes and props · reference images for characters, first-frame prompts
video/sound.md | 189 | Sound · voice, music, sound effects, beats and sources
video/rhythm.md | 912 | Rhythm and key frames · when cuts and transitions happen, shot lengths, the change curve, key frames of each shot
video/remake.md | 3892 | Remake plan · generation units, shoots, code builds, real material to collect, acting and emotion
video/shots/*.md | 510 | Per-shot detail, tokens per file on average · checking one shot: what is seen, the inference and its basis, prompts, frames
breakdown.json | 48787 | Full raw data · for programs; a model rarely needs it
shots/ | - | contact sheet, first and last frame of each shot · checking by eye
storyboard.jpg | - | storyboard of the whole video · the whole video at a glance
stems/ | - | voice, music and effects stems · listening, remaking the sound
audio.png | - | waveform and beat chart · seeing the rhythm
```

## How to read

- One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
- `story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
- Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).
- What is “seen” can be checked against the frames; what is “inferred” is the tools' and image readers' judgement, with the basis in each shot file. When they disagree, trust the frames.
