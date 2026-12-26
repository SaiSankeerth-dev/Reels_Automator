---
videomd: 1
name: dgsyv3tgbee
description: '“DgSYV3TGbEE”. Made with (inferred): code / template render 62%, 3D render 38%'
source:
  file: DgSYV3TGbEE.mp4
  sha256: 9cd14495162dddd6c4b25ed8c634ecdaf54f07e35c251596c1fcf741006ee74e
  duration: 34.283
  size: 1080x1920
  fps: 60.0
  aspect: '9:16'
shots: 17
lang: en
made_mix:
  code_render: 0.6208
  cg_3d: 0.3792
confidence: 0.566
readers:
- tools
open_questions: 13
generator:
  name: rea-video
  version: 0.1.0
---

# DgSYV3TGbEE.mp4

**Verdict** (inferred): Mixed production: code / template render 62% + 3D render 38%; overlays: static graphics (composited in code / an editor); audio: voice + 17 sound effects
**Made with** (inferred, by duration): code / template render 62%, 3D render 38%
**Remake**: 7 3D render shots → 2 generation units, 2 MiniMax H3 / H3 Max calls; code render / screen capture 10 shots → 1 code project (4 parts)

## Next steps

- No VLM ran: if you can see images, review first: `rea-video review <this dir>` → fill `review_answers.json` → `rea-video apply-review <this dir>`
- Remake: Capsule Cinema does the generation, assembly and checks. `rea-video remake <this dir>` hands over to it, does what can be done automatically and keeps the original elsewhere; `remake/status.md` says per shot what is left. Add incoming clips to `remake/mine.json` and run it again
- Code-rendered shots are best rebuilt in code by a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series), optionally on HyperFrames or Remotion, from the rhythm and key frames in `video/rhythm.md`; `rea-video code-remake <this dir>` only makes a quick draft for particles / data-visualisation pictures
- AI shots: prompts are in the generation units of `video/remake.md`; for automatic generation use Capsule Cinema: `scripts/remake_reference.py prepare <this dir>`, then `run <jobs.json> --dry-run` (paid: ask the user first)

## Open questions

- The VLM did not run (No VLM; live action / AI / 3D are told apart from pixel statistics only, so confidence is limited. An agent that can see images: run rea-vi…
- Shot #4 (5.7–7.4s): 3D render at only 60% confidence, runner-up code / template render
- Shot #5 (7.4–9.9s): 3D render at only 50% confidence, runner-up code / template render
- Shot #6 (9.9–11.6s): 3D render at only 45% confidence, runner-up code / template render
- Shot #7 (11.6–12.9s): 3D render at only 58% confidence, runner-up code / template render
- Shot #8 (12.9–15.3s): code / template render at only 42% confidence, runner-up 3D render
- Shot #9 (15.3–17.2s): 3D render at only 43% confidence, runner-up code / template render
- Shot #10 (17.2–19.5s): 3D render at only 59% confidence, runner-up code / template render
- 5 more, see the `flag` lines in `video/timeline.md`

## Map

Read this page first; for detail, open only the file you need. Each line is `path | ~tokens | what is in it · when to read it`; paths are relative to this directory.

```videomd-map
video/timeline.md | 970 | Timeline: one line per shot · what a stretch says, which shots need review, how a shot was made
video/content.md | 87 | Content and structure · what it says, the narrative line, structure, the script
video/cast.md | 50 | Cast, scenes and props · reference images for characters, first-frame prompts
video/sound.md | 397 | Sound · voice, music, sound effects, beats and sources
video/rhythm.md | 841 | Rhythm and key frames · when cuts and transitions happen, shot lengths, the change curve, key frames of each shot
video/remake.md | 6714 | Remake plan · generation units, shoots, code builds, real material to collect, acting and emotion
video/shots/*.md | 490 | Per-shot detail, tokens per file on average · checking one shot: what is seen, the inference and its basis, prompts, frames
breakdown.json | 55184 | Full raw data · for programs; a model rarely needs it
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
