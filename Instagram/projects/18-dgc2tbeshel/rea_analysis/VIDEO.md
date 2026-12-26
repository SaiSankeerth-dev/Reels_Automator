---
videomd: 1
name: dgc2tbeshel
description: '“Dgc2TBESHeL”. Made with (inferred): code / template render 34%, AI-generated video 24%, 3D render 22%, still image + pan/zoom 19%'
source:
  file: Dgc2TBESHeL.mp4
  sha256: 38182b2751d1c0cda1f523f090609e41fa29d74db73ce2d8e39763133c4b6c72
  duration: 66.133
  size: 1088x1936
  fps: 30.0
  aspect: '9:16'
shots: 33
lang: en
made_mix:
  code_render: 0.3442
  ai_video: 0.2435
  cg_3d: 0.2208
  still_motion: 0.1915
confidence: 0.634
readers:
- tools
open_questions: 22
generator:
  name: rea-video
  version: 0.1.0
---

# Dgc2TBESHeL.mp4

**Verdict** (inferred): Mixed production: code / template render 34% + AI-generated video 24% + 3D render 22% + still image + pan/zoom 19%; overlays: animated sticker / GIF, static graphics, static sticker (composited in code / an editor); audio: voice + 21 sound effects; packaging: stickers / GIFs ×3, 1 sound effects land on text / sticker pops
**Made with** (inferred, by duration): code / template render 34%, AI-generated video 24%, 3D render 22%, still image + pan/zoom 19%
**Remake**: 10 3D render shots + 10 AI video shots → 5 generation units, 5 MiniMax H3 / H3 Max calls; code render / screen capture 9 shots → 1 code project (8 parts); still-image move / static frame 4 shots → rebuilt locally

## Next steps

- No VLM ran: if you can see images, review first: `rea-video review <this dir>` → fill `review_answers.json` → `rea-video apply-review <this dir>`
- Remake: Capsule Cinema does the generation, assembly and checks. `rea-video remake <this dir>` hands over to it, does what can be done automatically and keeps the original elsewhere; `remake/status.md` says per shot what is left. Add incoming clips to `remake/mine.json` and run it again
- Code-rendered shots are best rebuilt in code by a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series), optionally on HyperFrames or Remotion, from the rhythm and key frames in `video/rhythm.md`; `rea-video code-remake <this dir>` only makes a quick draft for particles / data-visualisation pictures
- AI shots: prompts are in the generation units of `video/remake.md`; for automatic generation use Capsule Cinema: `scripts/remake_reference.py prepare <this dir>`, then `run <jobs.json> --dry-run` (paid: ask the user first)

## Open questions

- The VLM did not run (No VLM; live action / AI / 3D are told apart from pixel statistics only, so confidence is limited. An agent that can see images: run rea-vi…
- Shot #1 (0.0–2.1s): 3D render at only 51% confidence, runner-up AI-generated video
- Shot #3 (4.7–6.6s): 3D render at only 48% confidence, runner-up AI-generated video
- Shot #4 (6.6–9.0s): AI or live action, to confirm: no 24fps-source duplicate frames and no AIGC / generator label, so the AI call rests on a clean picture with …
- Shot #5 (9.0–9.8s): 3D render at only 46% confidence, runner-up AI-generated video
- Shot #7 (11.1–12.6s): AI or live action, to confirm: no 24fps-source duplicate frames and no AIGC / generator label, so the AI call rests on a clean picture wit…
- Shot #9 (17.6–19.1s): AI or live action, to confirm: no 24fps-source duplicate frames and no AIGC / generator label, so the AI call rests on a clean picture wit…
- Shot #11 (21.8–24.1s): 3D render at only 42% confidence, runner-up AI-generated video
- 14 more, see the `flag` lines in `video/timeline.md`

## Map

Read this page first; for detail, open only the file you need. Each line is `path | ~tokens | what is in it · when to read it`; paths are relative to this directory.

```videomd-map
video/timeline.md | 1780 | Timeline: one line per shot · what a stretch says, which shots need review, how a shot was made
video/content.md | 87 | Content and structure · what it says, the narrative line, structure, the script
video/cast.md | 32 | Cast, scenes and props · reference images for characters, first-frame prompts
video/sound.md | 425 | Sound · voice, music, sound effects, beats and sources
video/rhythm.md | 1109 | Rhythm and key frames · when cuts and transitions happen, shot lengths, the change curve, key frames of each shot
video/packaging.md | 263 | Packaging · subtitles, styled text, stickers, picture-in-picture: timing and style
video/remake.md | 10770 | Remake plan · generation units, shoots, code builds, real material to collect, acting and emotion
video/shots/*.md | 423 | Per-shot detail, tokens per file on average · checking one shot: what is seen, the inference and its basis, prompts, frames
breakdown.json | 100555 | Full raw data · for programs; a model rarely needs it
shots/ | - | contact sheet, first and last frame of each shot · checking by eye
storyboard.jpg | - | storyboard of the whole video · the whole video at a glance
stems/ | - | voice, music and effects stems · listening, remaking the sound
sfx/ | - | a clip of each sound effect · finding matching effects
packaging/ | - | subtitle files, packaging timeline, sticker frames · remaking subtitles and packaging
frames/ | - | picture scenes: full-size frames, the drawn layer cut out and sampled, measurements · remaking rendered pictures
audio.png | - | waveform and beat chart · seeing the rhythm
```

## How to read

- One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
- `story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
- Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).
- What is “seen” can be checked against the frames; what is “inferred” is the tools' and image readers' judgement, with the basis in each shot file. When they disagree, trust the frames.
