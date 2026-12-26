---
videomd: 1
name: dgicd1bs6em
description: '“DgICD1bS6em”. Made with (inferred): 3D render 64%, AI-generated video 19%, code / template render 14%, live action 2%'
source:
  file: DgICD1bS6em.mp4
  sha256: 3d149efa0da4311caccaac61d2d4d13a11b4d1a0bbd6d661a9593605a9f6eb96
  duration: 37.633
  size: 1080x1920
  fps: 30.0
  aspect: '9:16'
shots: 11
lang: en
made_mix:
  cg_3d: 0.6404
  ai_video: 0.1949
  code_render: 0.1408
  live_action: 0.0239
confidence: 0.35
readers:
- tools
open_questions: 13
generator:
  name: rea-video
  version: 0.1.0
---

# DgICD1bS6em.mp4

**Verdict** (inferred): Mixed production: 3D render 64% + AI-generated video 19% + code / template render 14% + live action 2%; overlays: static graphics (composited in code / an editor); real material used: live footage (own footage or a film / drama clip, confirm by looking) (0.9s); audio: voice + 20 sound effects
**Made with** (inferred, by duration): 3D render 64%, AI-generated video 19%, code / template render 14%, live action 2%
**Remake**: 6 3D render shots + 3 AI video shots → 5 generation units, 5 MiniMax H3 / H3 Max calls; live action 1 shot → 1 scene, 1 camera setup; code render / screen capture 1 shot → 1 code project
**Real material to collect**: 1 shots (2% of the duration), list in `video/remake.md`

## Next steps

- No VLM ran: if you can see images, review first: `rea-video review <this dir>` → fill `review_answers.json` → `rea-video apply-review <this dir>`
- Remake: Capsule Cinema does the generation, assembly and checks. `rea-video remake <this dir>` hands over to it, does what can be done automatically and keeps the original elsewhere; `remake/status.md` says per shot what is left. Add incoming clips to `remake/mine.json` and run it again
- Code-rendered shots are best rebuilt in code by a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series), optionally on HyperFrames or Remotion, from the rhythm and key frames in `video/rhythm.md`; `rea-video code-remake <this dir>` only makes a quick draft for particles / data-visualisation pictures
- AI shots: prompts are in the generation units of `video/remake.md`; for automatic generation use Capsule Cinema: `scripts/remake_reference.py prepare <this dir>`, then `run <jobs.json> --dry-run` (paid: ask the user first)

## Open questions

- The VLM did not run (No VLM; live action / AI / 3D are told apart from pixel statistics only, so confidence is limited. An agent that can see images: run rea-vi…
- Shot #1 (0.0–2.9s): 3D render at only 33% confidence, runner-up AI-generated video
- Shot #2 (2.9–7.9s): AI or live action, to confirm: no 24fps-source duplicate frames and no AIGC / generator label, so the AI call rests on a clean picture with …
- Shot #3 (7.9–11.5s): 3D render at only 38% confidence, runner-up AI-generated video
- Shot #4 (11.5–12.8s): AI or live action, to confirm: no 24fps-source duplicate frames and no AIGC / generator label, so the AI call rests on a clean picture wit…
- Shot #5 (12.8–16.4s): 3D render at only 33% confidence, runner-up AI-generated video
- Shot #6 (16.4–17.3s): live action at only 35% confidence, runner-up 3D render
- Shot #7 (17.3–21.1s): 3D render at only 35% confidence, runner-up AI-generated video
- 5 more, see the `flag` lines in `video/timeline.md`

## Map

Read this page first; for detail, open only the file you need. Each line is `path | ~tokens | what is in it · when to read it`; paths are relative to this directory.

```videomd-map
video/timeline.md | 740 | Timeline: one line per shot · what a stretch says, which shots need review, how a shot was made
video/content.md | 87 | Content and structure · what it says, the narrative line, structure, the script
video/cast.md | 51 | Cast, scenes and props · reference images for characters, first-frame prompts
video/sound.md | 350 | Sound · voice, music, sound effects, beats and sources
video/rhythm.md | 541 | Rhythm and key frames · when cuts and transitions happen, shot lengths, the change curve, key frames of each shot
video/look.md | 687 | Camera, lighting and editing · for filmed shots: framing, camera, lighting, kit
video/remake.md | 3879 | Remake plan · generation units, shoots, code builds, real material to collect, acting and emotion
video/shots/*.md | 506 | Per-shot detail, tokens per file on average · checking one shot: what is seen, the inference and its basis, prompts, frames
breakdown.json | 34638 | Full raw data · for programs; a model rarely needs it
shots/ | - | contact sheet, first and last frame of each shot · checking by eye
storyboard.jpg | - | storyboard of the whole video · the whole video at a glance
stems/ | - | voice, music and effects stems · listening, remaking the sound
sfx/ | - | a clip of each sound effect · finding matching effects
frames/ | - | picture scenes: full-size frames, the drawn layer cut out and sampled, measurements · remaking rendered pictures
audio.png | - | waveform and beat chart · seeing the rhythm
```

## How to read

- One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
- `story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
- Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).
- What is “seen” can be checked against the frames; what is “inferred” is the tools' and image readers' judgement, with the basis in each shot file. When they disagree, trust the frames.
