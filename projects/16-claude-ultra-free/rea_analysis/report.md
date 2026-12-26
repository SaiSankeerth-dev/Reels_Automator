# How this video was made: DgSYV3TGbEE.mp4

**How it was made**: Mixed production: code / template render 62% + 3D render 38%

- 0:34 · vertical 9:16 · 17 shots, 2.0s each on average
- Confidence 57%, based on: tool measurements
- ⚠️ **Nobody has looked at the picture yet**: live action / AI / 3D / code render come from pixel statistics only and are often wrong across the board after platform transcoding. Turn on a VLM or have an agent review the shots (`rea-video review`) before remaking from this report
- ⚠️ 13 points are uncertain, see “Open questions”

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | code / template render 10 shots (62%), 3D render 7 shots (38%) | AI in 2 generations; screen recording / motion graphics in code |
| **Packaging** | SFX hits on: cut ×2 | export `packaging/timeline.json` for timeline alignment |
| **Sound** | voice（TTS voice-over）, 9 distinct effects (17 hits) | voice: TTS voice-over; effects: add from a library at the listed times |

## Content and structure

- The whole video's content was not analysed this time (needs AI image reading); subtitle text is under “Packaging layer”

- No narrative line this time (what each shot is doing in the story needs AI image reading); the “Picture” column of the shot list is a start

## Shot list

| # | Frame | Time | Picture | Camera | Made with |
|---|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 1.8s | — | smooth move | code / template render |
| 2 | ![#2](shots/shot_002_first.jpg) | 0:01.8 · 1.7s | — | smooth move | code / template render |
| 3 | ![#3](shots/shot_003_first.jpg) | 0:03.5 · 2.1s | — | smooth move | code / template render |
| 4 | ![#4](shots/shot_004_first.jpg) | 0:05.7 · 1.7s | — | smooth move | 3D render |
| 5 | ![#5](shots/shot_005_first.jpg) | 0:07.4 · 2.5s | — | handheld shake | 3D render |
| 6 | ![#6](shots/shot_006_first.jpg) | 0:09.9 · 1.7s | — | static | 3D render |
| 7 | ![#7](shots/shot_007_first.jpg) | 0:11.6 · 1.3s | — | smooth move | 3D render |
| 8 | ![#8](shots/shot_008_first.jpg) | 0:12.9 · 2.4s | — | handheld shake | code / template render |
| 9 | ![#9](shots/shot_009_first.jpg) | 0:15.3 · 1.9s | — | smooth move | 3D render |
| 10 | ![#10](shots/shot_010_first.jpg) | 0:17.2 · 2.3s | — | static | 3D render |
| 11 | ![#11](shots/shot_011_first.jpg) | 0:19.5 · 2.4s | — | static | code / template render |
| 12 | ![#12](shots/shot_012_first.jpg) | 0:21.9 · 4.2s | — | static | code / template render |
| 13 | ![#13](shots/shot_013_first.jpg) | 0:26.1 · 1.0s | — | smooth move | code / template render |
| 14 | ![#14](shots/shot_014_first.jpg) | 0:27.1 · 3.6s | — | static | code / template render |
| 15 | ![#15](shots/shot_015_first.jpg) | 0:30.6 · 0.8s | — | static | code / template render |
| 16 | ![#16](shots/shot_016_first.jpg) | 0:31.4 · 1.5s | — | smooth move | 3D render |
| 17 | ![#17](shots/shot_017_first.jpg) | 0:32.9 · 1.4s | — | static | code / template render |

## Cast, scenes and props

- No cast extracted this time (needs AI image reading); shots where the face detector saw a face (person or character): #1–#17

## Sound

**Voice**

- male-leaning
- Source: TTS voice-over
- Remake: TTS voice-over: CapCut text-to-speech or another TTS tool, with a similar voice and pace

**Sound effects** (17 hits, 9 distinct sounds)

| Sound | Listen | Type | Times used | At | On screen |
|---|---|---|---|---|---|
| F1 | [listen](sfx/sfx_01.wav) | whoosh | 1 | 2.9s | — |
| F2 | [listen](sfx/sfx_02.wav) | other | 4 | 4.0s, 15.7s, 21.5s, 22.8s | — |
| F3 | [listen](sfx/sfx_03.wav) | click | 1 | 6.1s | — |
| F4 | [listen](sfx/sfx_04.wav) | click | 5 | 6.8s, 7.2s, 18.3s, 23.4s, 27.4s | cut |
| F5 | [listen](sfx/sfx_05.wav) | click | 1 | 8.2s | — |
| F6 | [listen](sfx/sfx_06.wav) | whoosh | 1 | 8.9s | — |
| F7 | [listen](sfx/sfx_07.wav) | other | 2 | 10.5s, 24.1s | — |
| F8 | [listen](sfx/sfx_08.wav) | click | 1 | 12.0s | — |
| F9 | [listen](sfx/sfx_09.wav) | other | 1 | 26.2s | cut |

- Remake: play each sound, find a similar one in your editor's library and place it at the times under “At”

**Listen to the tracks**

- voice: [stems/vocals.wav](stems/vocals.wav)

<details class="ref"><summary>Sound measurements and evidence</summary>

![audio](audio.png)

- Loudness -17.1 dBFS, peak -3.2 dBFS
- sound runs across cuts, laid in post as one bed (background changes 7.1dB at cuts vs 6.7dB within shots)
- Voice on 54% of the duration, pitch about 132.0Hz
- Voice source: TTS voice-over (TTS voice-over 64%, human recording 27%, native dialogue from the AI video model 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)

</details>

## Open questions

- The VLM did not run (No VLM; live action / AI / 3D are told apart from pixel statistics only, so confidence is limited. An agent that can see images: run rea-video review, look at each shot and merge with apply-review; otherwise configure a VLM: set GEMINI_API_KEY to use Gemini directly; for another multimodal model (GPT-4o, Doubao, Qwen-VL...), set REA_VLM_BASE_URL, REA_VLM_API_KEY and REA_VLM_MODEL. Then rerun with --vlm): live action / AI / 3D is decided by signal forensics alone; configure a multimodal model and rerun with --vlm, or have an agent review the frames
- Shot #4 (5.7–7.4s): 3D render at only 60% confidence, runner-up code / template render
- Shot #5 (7.4–9.9s): 3D render at only 50% confidence, runner-up code / template render
- Shot #6 (9.9–11.6s): 3D render at only 45% confidence, runner-up code / template render
- Shot #7 (11.6–12.9s): 3D render at only 58% confidence, runner-up code / template render
- Shot #8 (12.9–15.3s): code / template render at only 42% confidence, runner-up 3D render
- Shot #9 (15.3–17.2s): 3D render at only 43% confidence, runner-up code / template render
- Shot #10 (17.2–19.5s): 3D render at only 59% confidence, runner-up code / template render
- Shot #11 (19.5–21.9s): code / template render at only 44% confidence, runner-up 3D render
- Shot #13 (26.1–27.1s): code / template render at only 38% confidence, runner-up 3D render
- Shot #16 (31.4–32.9s): 3D render at only 49% confidence, runner-up code / template render
- Shot #17 (32.9–34.3s): code / template render at only 52% confidence, runner-up 3D render
- No AI listened to the soundtrack: real voice versus TTS is inferred from the waveform; the effects were found on the separated effects track and their types are estimated from the sound. Play the stems and each effect under “Sound” to check

# Part two · Remake plan

Planned for **MiniMax H3 / H3 Max**: ≤15 s per call, several shots per call, takes reference video (3 clips, ≤15 s in all), ≤9 reference images, first / last frame, native sound. Name another model and the split, lengths and prompts are redone for it.

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below. 38% of the time is a 3D / animation; its steps are included.

1. **Write the content**: one picture of your own for each of the 17 shots in the shot list
2. **Fill in the prompts**: this run had no image reading, so the shot descriptions in the units are empty; have the agent read the shots first
3. **Generate**: 2 calls (13 s), several shots each. Each shot gets one source frame for composition (subtitles erased, in `remake/refs/`), the swapped-in people, animals and products get reference images, and the prompt lists the shots in order
4. **Adapt the prompts to your model**: each unit's draft is already laid out in MiniMax H3 / H3 Max's shot, tag and audio format; refine it against the model's prompt guide before generating (or run `rea-video plan <folder> --rewrite-prompts`)
5. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
6. **Voice**: the original is TTS voice-over; record it yourself or use TTS
7. **Edit**: follow the order and lengths in the shot list; the original has 17 shots at 2.0s each; 3 transitions under “Edit”
8. **Subtitles and styled text**: timing and style under “Packaging layer”
9. **Sound effects**: 17; place similar ones from a library at the times under “Sound”
10. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

### AI generation

**2 generations, 13 s in total**

> ⚠️ G1, G2: the prompts are the tool's drafts, already in MiniMax H3 / H3 Max's layout. Check them against the model's conventions and good prompts for similar shots, then put the finals into `remake/prompts.json`; `rea-video plan` then checks the format.

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #4–#7 | 5.7–12.9s | generate 8s, trim to 7.2s | reference images |
| G2 | #9, #10, #16 | 15.3–19.5s, 31.4–32.9s | 5.8s | reference images |

<details class="ref"><summary>Why it is split this way</summary>

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable

</details>

<details><summary>Frames to make first (7)</summary>

When swapping people or products, or switching to shot-by-shot image-to-video, prepare each shot's first frame as below:

| Shot | Role | How | Reference images | Save as |
|---|---|---|---|---|
| #4 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_004_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot004.png` |
| #5 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_005_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot005.png` |
| #6 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_006_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot006.png` |
| #7 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_007_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot007.png` |
| #9 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_009_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot009.png` |
| #10 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_010_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot010.png` |
| #16 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_016_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot016.png` |

- **#4 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject in the lower right of the frame, camera push-in
- **#5 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject in the lower right of the frame
- **#6 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject in the lower right of the frame
- **#7 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject centred in frame, camera pan / track
- **#9 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame
- **#10 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject in the lower right of the frame
- **#16 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject in the lower right of the frame

</details>

<details><summary>G1 · shots #4–#7 · 7.2s</summary>

- reference images: source frames of shots #4, #5, #6, #7 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; backlit / background brighter than subject, soft light, warm tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:01.733, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
[Shot 3] At 00:04.216, the camera cuts to: (no description: write one in the image review) (composition: <Picture 3>)
[Shot 4] At 00:05.916, the camera cuts to: (no description: write one in the image review) (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>G2 · shots #9, #10, #16 · 5.8s</summary>

- reference images: source frames of shots #9, #10, #16 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; backlit / background brighter than subject, soft light, warm tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:01.933, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
[Shot 3] At 00:04.233, the camera cuts to: (no description: write one in the image review) (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>Prompt guides for MiniMax H3 / H3 Max</summary>

- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_base_en.md
- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_ref_en.md
- https://platform.minimax.io/docs/api-reference/video-generation-v2-create
- https://docs.comfy.org/tutorials/video/minimax/minimax-h3-prompt-guide.md

</details>

### Code build

Have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code as one project, optionally on an HTML video framework such as HyperFrames or Remotion: cuts, transitions and each shot's key frames from "Rhythm and key frames", layout, colours and elements from the scenes below. Text and UI are 100% controllable, changing copy is a data change.

`rea-video code-remake <breakdown folder>` only makes a quick draft: it renders `code/remake.mp4` from each scene's sampled points / cut-out, motion and background glow and scores it. Particles, point clouds and data visualisations on a dark ground come close; an illustrated character's acting and morph transitions do not.

- Part 1: shots #1–#3 (0.0–5.7s)
- Part 2: shots #8 (12.9–15.3s)
- Part 3: shots #11–#15 (19.5–31.4s)
- Part 4: shots #17 (32.9–34.3s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- gradients / colour fields: CSS linear / radial gradients, or a few large circles with filter: blur() drifting slowly; glass cards with backdrop-filter
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame
- UI / document: HTML / CSS cards and layout matched to the frame (radius, shadow, type sizes), elements enter with spring(); a real UI can be screen-recorded

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–1.8s | gradients / colour fields | (to fill from the images: what the elements form and how they move) | static frame, elements move inside it | ground #d27454 · #fcfcfc #191618 #e2cdc6 #c39d90 · drawn #fdfbfa #20191b #0d080a | — |
| #2 | 1.8–3.5s | gradients / colour fields | (to fill from the images: what the elements form and how they move) | static frame, elements move inside it | ground #d47352 · #fcfdff #191618 #cfc5c4 #b78d80 · drawn #fefeff #171214 | — |
| #3 | 3.5–5.7s | gradients / colour fields | (to fill from the images: what the elements form and how they move) | static frame, elements move inside it | ground #d17351 · #fafdff #f1f3f6 #0084fc #181416 · drawn #fbfafc #171113 #0b83fd | — |
| #8 | 12.9–15.3s | vector shapes | (to fill from the images: what the elements form and how they move) | static frame, elements move inside it | ground #181818 · #fcfdff #ede2dc #c0b0aa #cc7146 · drawn #fefdfe #ec8829 | — |
| #11 | 19.5–21.9s | vector shapes | (to fill from the images: what the elements form and how they move) | static | ground #191919 · #fcfdff #eeeaed #d3c1c0 #cc6c4b · drawn #fcfcfd #e97e2a | — |
| #12 | 21.9–26.1s | UI / document | (to fill from the images: what the elements form and how they move) | static | ground #19191b · #0b0d16 #373a47 #59392f #6b6d79 · drawn #e4812f #524950 #ececf1 #8c8b9e | — |
| #13 | 26.1–27.1s | vector shapes | (to fill from the images: what the elements form and how they move) | static frame, elements move inside it | ground #191919 · #f6f5f3 #0f0f0f #c9c5c2 #929290 · drawn #f8f7f4 #f08928 | — |
| #14 | 27.1–30.6s | UI / document | (to fill from the images: what the elements form and how they move) | static | ground #d27454 · #f7f5f1 #d2c6c1 #161215 #b05b3c · drawn #f8f7f4 #0f0a0c #211b1c | — |
| #15 | 30.6–31.4s | gradients / colour fields | (to fill from the images: what the elements form and how they move) | static | ground #d37555 · #161215 #f5f1ee #daa28d #eb8929 · drawn #fbf5f1 #0d090b #231a1c #e5bdad | — |
| #17 | 32.9–34.3s | vector shapes | (to fill from the images: what the elements form and how they move) | static | ground #181818 · #d4d1cc #623e32 #fbfcfd #30221d · drawn #d5d0cc #fefdfe #ed8931 | — |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #1 | 0.0–1.8s | #cd6d54 | #35251d, centre (0.81, 0.90), radius 0.19 | #161212 #f9f6ef | 28 | 0.20 0.16 0.96 0.99 | near still |
| scene_02 | #2 | 1.8–3.5s | #cd6d54 | #fcffff, centre (0.55, 0.49), radius 0.47 | #fcfefe #161313 | 66 | 0.07 0.16 0.94 0.98 | points wander |
| scene_03 | #3 | 3.5–5.7s | #cd6d54 | #f6f9fb, centre (0.52, 0.53), radius 0.47 | #fafbfb #131010 | 100 | 0.06 0.16 0.94 0.97 | pans (-0.8%, -0.5%)/s |
| scene_04 | #8 | 12.9–15.3s | #1b1c17 | #f5f3f2, centre (0.50, 0.47), radius 0.49 | #fcfefe #d9802b | 66 | 0.06 0.17 0.94 0.90 | near still |
| scene_05 | #11 | 19.5–21.9s | #1b1c17 | #f8f9fa, centre (0.50, 0.47), radius 0.47 | #fafdfc #df7e29 | 80 | 0.06 0.17 0.94 0.96 | pans (-0.8%, -0.1%)/s |
| scene_06 | #12 | 21.9–26.1s | #1b1c17 | #525451, centre (0.58, 0.41), radius 0.18 | #edf1f3 #676a7a #df842d | 205 | 0.12 0.14 0.95 0.93 | near still |
| scene_07 | #13 | 26.1–27.1s | #1b1c17 | #e8e9e3, centre (0.51, 0.46), radius 0.43 | #f8f9f3 #dd802a | 150 | 0.07 0.16 0.93 0.96 | turns clockwise 0.7°/s, pans (+2.9%, +0.3%)/s |
| scene_08 | #14 | 27.1–30.6s | #cd6d54 | #eeece5, centre (0.56, 0.51), radius 0.48 | #f8f9f3 #161312 | 149 | 0.06 0.17 0.94 0.97 | near still |
| scene_09 | #15 | 30.6–31.4s | #cd6d54 | #6b3d28, centre (0.78, 0.88), radius 0.23 | #171313 #faf8f2 #e1bcad | 46 | 0.27 0.15 0.96 0.99 | zoom out 2%/s, pans (-2.7%, -0.2%)/s |
| scene_10 | #17 | 32.9–34.3s | #1b1c17 | #ded4cf, centre (0.50, 0.55), radius 0.37 | #d3d2ca #fcfefd #d38138 | 66 | 0.10 0.24 0.90 0.90 | near still |

When built, score it with `rea-video compare original remake --scenes frames/scenes.json -o dir` (each side's drawn layer is taken against its own ground, so a new ground colour still compares) and fix the lowest-scoring scenes first, from `compare_worst.jpg`.

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details class="ref"><summary>Motion #1 0.0–1.8s · 2 events</summary>

![#1 0.0–1.8s](shots/shot_001_strip.jpg)

- Ground #d27454; other main colours #fcfcfc #191618 #e2cdc6 #c39d90; drawn layer #fdfbfa #20191b #0d080a
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–1.8s](shots/shot_001_elements.jpg)

- S1. never moves: shape / text block · x 80%–82%, y 82%–85% · #f78f2b · [crop](shots/shot_001_st_01.jpg)
- S2. never moves: shape / text block · x 84%–98%, y 94%–98% · #1d191d · [crop](shots/shot_001_st_02.jpg)
- S3. never moves: shape / text block · x 67%–76%, y 95%–100% · #1e1a1e · [crop](shots/shot_001_st_03.jpg)
- S4. never moves: shape / text block · x 78%–80%, y 95%–99% · #1f1b1f · [crop](shots/shot_001_st_04.jpg)
- [crop L1](shots/shot_001_ly_01.jpg) [crop L2](shots/shot_001_ly_02.jpg) · Continuous layer: 17% of the frame moves through the whole shot (x 16%–100%, y 15%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 1.33–1.73s · middle (x 4%–96%, y 29%–65%) · changes, moves rightward, ease-in-out · #fdfeff · [crop](shots/shot_001_el_01.jpg)
2. 1.40–1.47s · bottom (x 9%–89%, y 68%–73%) · changes, instant · #d3714f · [crop](shots/shot_001_el_02.jpg)

</details>

<details class="ref"><summary>Motion #2 1.8–3.5s · 3 events</summary>

![#2 1.8–3.5s](shots/shot_002_strip.jpg)

- Ground #d47352; other main colours #fcfdff #191618 #cfc5c4 #b78d80; drawn layer #fefeff #171214
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 1.8–3.5s](shots/shot_002_elements.jpg)

- S1. never moves: shape / text block · x 58%–62%, y 14%–15% · #fdfefe · [crop](shots/shot_002_st_01.jpg)
- S2. never moves: shape / text block · x 60%–64%, y 91%–92% · #f68e2a · [crop](shots/shot_002_st_02.jpg)
- S3. never moves: shape / text block · x 82%–93%, y 94%–96% · #1d191d · [crop](shots/shot_002_st_03.jpg)
- S4. never moves: shape / text block · x 69%–76%, y 95%–100% · #1e1a1e · [crop](shots/shot_002_st_04.jpg)
- S5. never moves: shape / text block · x 78%–87%, y 95%–100% · #1b191c · [crop](shots/shot_002_st_05.jpg)
- S6. never moves: shape / text block · x 96%–98%, y 95%–99% · #1e1a1e · [crop](shots/shot_002_st_06.jpg)
- S7. never moves: shape / text block · x 58%–62%, y 96%–100% · #1d191d · [crop](shots/shot_002_st_07.jpg)
- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 21% of the frame moves through the whole shot (x 4%–100%, y 14%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 1.90–2.23s · middle (x 4%–96%, y 25%–66%) · changes, moves leftward, ease-out · #fdfeff · [crop](shots/shot_002_el_01.jpg)
2. 1.90–2.03s · bottom (x 7%–96%, y 68%–78%) · changes, moves rightward, instant · #d0704e · [crop](shots/shot_002_el_02.jpg)
3. 2.70–3.43s · middle (x 9%–93%, y 29%–66%) · changes, moves downward, ease-in · #d07e71 · [crop](shots/shot_002_el_03.jpg)

</details>

<details class="ref"><summary>Motion #3 3.5–5.7s · 2 events</summary>

![#3 3.5–5.7s](shots/shot_003_strip.jpg)

- Ground #d17351; other main colours #fafdff #f1f3f6 #0084fc #181416; drawn layer #fbfafc #171113 #0b83fd
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 3.5–5.7s](shots/shot_003_elements.jpg)

- S1. never moves: shape / text block · x 87%–93%, y 94%–96% · #1d191d · [crop](shots/shot_003_st_01.jpg)
- S2. never moves: shape / text block · x 69%–73%, y 95%–100% · #1a181b · [crop](shots/shot_003_st_02.jpg)
- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 28% of the frame moves through the whole shot (x 4%–100%, y 14%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 3.57–5.03s · middle (x 0%–98%, y 22%–72%) · changes, moves rightward, ease-out · #f4f2fe · [crop](shots/shot_003_el_01.jpg)
2. 3.97–4.03s · bottom right (x 60%–82%, y 92%–100%) · disappears, instant · #e28923 · [crop](shots/shot_003_el_02.jpg)

</details>

<details class="ref"><summary>Motion #8 12.9–15.3s · 3 events</summary>

![#8 12.9–15.3s](shots/shot_008_strip.jpg)

- Ground #181818; other main colours #fcfdff #ede2dc #c0b0aa #cc7146; drawn layer #fefdfe #ec8829
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#8 12.9–15.3s](shots/shot_008_elements.jpg)

- [crop L1](shots/shot_008_ly_01.jpg) [crop L2](shots/shot_008_ly_02.jpg) · Continuous layer: 20% of the frame moves through the whole shot (x 4%–98%, y 15%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 12.97–13.43s · middle (x 7%–93%, y 24%–78%) · appears, slides upward, ease-out · #fdfeff · [crop](shots/shot_008_el_01.jpg)
2. 12.97–13.30s · bottom (x 49%–58%, y 94%–100%) · disappears, linear · #e98226 · [crop](shots/shot_008_el_02.jpg)
3. 13.30–15.17s · bottom right (x 89%–100%, y 89%–98%) · disappears, unfolds leftward (draw-on / grow / wipe), ease-out · #602309 · [crop](shots/shot_008_el_03.jpg)

</details>

<details class="ref"><summary>Motion #11 19.5–21.9s · 3 events</summary>

![#11 19.5–21.9s](shots/shot_011_strip.jpg)

- Ground #191919; other main colours #fcfdff #eeeaed #d3c1c0 #cc6c4b; drawn layer #fcfcfd #e97e2a
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#11 19.5–21.9s](shots/shot_011_elements.jpg)

- [crop L1](shots/shot_011_ly_01.jpg) [crop L2](shots/shot_011_ly_02.jpg) · Continuous layer: 20% of the frame moves through the whole shot (x 4%–98%, y 15%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 19.57–19.83s · middle (x 0%–93%, y 26%–69%) · appears, slides leftward, ease-out · #fdfeff · [crop](shots/shot_011_el_01.jpg)
2. 20.23–21.83s · top left (x 13%–44%, y 24%–25%) · appears, slides leftward, linear · #bc4211 · [crop](shots/shot_011_el_02.jpg)
3. 20.23–21.63s · top right (x 62%–93%, y 24%–25%) · appears, slides rightward, ease-in-out · #972758 · [crop](shots/shot_011_el_03.jpg)

</details>

<details class="ref"><summary>Motion #12 21.9–26.1s · 3 events</summary>

![#12 21.9–26.1s](shots/shot_012_strip.jpg)

- Ground #19191b; other main colours #0b0d16 #373a47 #59392f #6b6d79; drawn layer #e4812f #524950 #ececf1 #8c8b9e
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#12 21.9–26.1s](shots/shot_012_elements.jpg)

- [crop L1](shots/shot_012_ly_01.jpg) [crop L2](shots/shot_012_ly_02.jpg) · Continuous layer: 20% of the frame moves through the whole shot (x 7%–96%, y 15%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 21.93–22.40s · middle (x 7%–93%, y 29%–68%) · appears, slides rightward, ease-in-out · #0b0e16 · [crop](shots/shot_012_el_01.jpg)
2. 22.07–22.27s · top (x 9%–91%, y 25%–28%) · changes, moves rightward, ease-in-out · #0c0e16 · [crop](shots/shot_012_el_02.jpg)
3. 24.20–25.87s · middle (x 7%–93%, y 29%–71%) · changes, unfolds downward (draw-on / grow / wipe), ease-in-out · #766252 · [crop](shots/shot_012_el_03.jpg)

</details>

<details class="ref"><summary>Motion #13 26.1–27.1s (wipe in) · 2 events</summary>

![#13 26.1–27.1s (wipe in)](shots/shot_013_strip.jpg)

- Ground #191919; other main colours #f6f5f3 #0f0f0f #c9c5c2 #929290; drawn layer #f8f7f4 #f08928
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#13 26.1–27.1s (wipe in)](shots/shot_013_elements.jpg)

- S1. never moves: shape / text block · x 42%–70%, y 14%–19% · #fdfeff · [crop](shots/shot_013_st_01.jpg)
- S2. never moves: shape / text block · x 29%–42%, y 15%–19% · #f5f4f3 · [crop](shots/shot_013_st_02.jpg)
- [crop L1](shots/shot_013_ly_01.jpg) [crop L2](shots/shot_013_ly_02.jpg) · Continuous layer: 11% of the frame moves through the whole shot (x 4%–96%, y 28%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 26.15–26.68s · middle (x 7%–100%, y 29%–66%) · appears, slides leftward, ease-out · #f8f7f4 · [crop](shots/shot_013_el_01.jpg)
2. 26.55–26.95s · middle (x 9%–93%, y 28%–65%) · changes, moves leftward, ease-in-out · #c2b6b2 · [crop](shots/shot_013_el_02.jpg)

</details>

<details class="ref"><summary>Motion #14 27.1–30.6s · 3 events</summary>

![#14 27.1–30.6s](shots/shot_014_strip.jpg)

- Ground #d27454; other main colours #f7f5f1 #d2c6c1 #161215 #b05b3c; drawn layer #f8f7f4 #0f0a0c #211b1c
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#14 27.1–30.6s](shots/shot_014_elements.jpg)

- [crop L1](shots/shot_014_ly_01.jpg) [crop L2](shots/shot_014_ly_02.jpg) · Continuous layer: 24% of the frame moves through the whole shot (x 2%–100%, y 15%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 27.12–27.45s · middle (x 7%–96%, y 28%–74%) · changes, unfolds upward (draw-on / grow / wipe), ease-out · #f8f7f4 · [crop](shots/shot_014_el_01.jpg)
2. 29.25–30.32s · middle (x 0%–100%, y 25%–74%) · changes, moves downward, ease-out · #e9d4cb · [crop](shots/shot_014_el_02.jpg)
3. 30.58–30.65s · bottom right (x 58%–100%, y 91%–100%) · changes, instant · #ba611f · [crop](shots/shot_014_el_03.jpg)

</details>

<details class="ref"><summary>Motion #15 30.6–31.4s · 1 events</summary>

![#15 30.6–31.4s](shots/shot_015_strip.jpg)

- Ground #d37555; other main colours #161215 #f5f1ee #daa28d #eb8929; drawn layer #fbf5f1 #0d090b #231a1c #e5bdad
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#15 30.6–31.4s](shots/shot_015_elements.jpg)

- S1. never moves: shape / text block · x 25%–75%, y 14%–19% · #fdfeff · [crop](shots/shot_015_st_01.jpg)
- S2. never moves: shape / text block · x 73%–78%, y 85%–86% · #f6912a · [crop](shots/shot_015_st_02.jpg)
- S3. never moves: shape / text block · x 80%–84%, y 95%–100% · #1b171b · [crop](shots/shot_015_st_03.jpg)
- S4. never moves: shape / text block · x 73%–78%, y 99%–100% · #181619 · [crop](shots/shot_015_st_04.jpg)
- [crop L1](shots/shot_015_ly_01.jpg) [crop L2](shots/shot_015_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 20%–93%, y 38%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 30.68–31.22s · middle (x 4%–80%, y 32%–61%) · changes, moves rightward, ease-in-out · #e6ab94 · [crop](shots/shot_015_el_01.jpg)

</details>

<details class="ref"><summary>Motion #17 32.9–34.3s (wipe in) · 2 events</summary>

![#17 32.9–34.3s (wipe in)](shots/shot_017_strip.jpg)

- Ground #181818; other main colours #d4d1cc #623e32 #fbfcfd #30221d; drawn layer #d5d0cc #fefdfe #ed8931
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#17 32.9–34.3s (wipe in)](shots/shot_017_elements.jpg)

- S1. never moves: shape / text block · x 7%–62%, y 21%–41% · #6f4132 · [crop](shots/shot_017_st_01.jpg)
- S2. never moves: shape / text block · x 36%–42%, y 30%–31% · #b99e95 · [crop](shots/shot_017_st_02.jpg)
- S3. never moves: shape / text block · x 9%–91%, y 41%–52% · #d67452 · [crop](shots/shot_017_st_03.jpg)
- S4. never moves: shape / text block · x 80%–82%, y 82%–85% · #f79333 · [crop](shots/shot_017_st_04.jpg)
- S5. never moves: shape / text block · x 53%–58%, y 88%–91% · #f89131 · [crop](shots/shot_017_st_05.jpg)
- [crop L1](shots/shot_017_ly_01.jpg) [crop L2](shots/shot_017_ly_02.jpg) · Continuous layer: 19% of the frame moves through the whole shot (x 4%–98%, y 15%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 32.97–33.10s · middle (x 9%–91%, y 52%–70%) · changes, moves downward, instant · #d6d1cc · [crop](shots/shot_017_el_01.jpg)
2. 34.03–34.10s · top (x 38%–69%, y 16%–19%) · disappears, instant · #b9bab9 · [crop](shots/shot_017_el_02.jpg)

</details>

### Edit

- Cut in the order and lengths of the shot list
- Rhythm: 2.0s per shot; transitions cut×13, wipe×3

**Transitions**

| Time | Into shot | Transition |
|---|---|---|
| 7.3–7.4s | #5 | wipe, upwards, a few frames |
| 26.1–26.5s | #13 | wipe, 0.5s |
| 32.4–33.0s | #17 | wipe, downwards, 0.6s |

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:01.833 · code / template render</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 66%, 3D render 13%, AI-generated video 12% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The picture is large saturated colour fields with almost no material texture (7% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 86% flat colour blocks, 95% of pixels use only 5 colours, 20% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#2 00:01.833–00:03.500 · code / template render</summary>

![shot_002](shots/shot_002.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 67%, 3D render 20%, screen recording / screenshot 5% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The picture is large saturated colour fields with almost no material texture (8% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 72% flat colour blocks, 95% of pixels use only 13 colours, 37% axis-aligned edges
  - Native 60fps with almost no duplicate frames: generators usually output 24/30fps, native high-frame-rate footage is mostly phone / camera captured

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#3 00:03.500–00:05.650 · code / template render</summary>

![shot_003](shots/shot_003.jpg)

**Visible on screen** (check against the frames)
- Motion beats within the shot: 4.83s

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 72%, 3D render 20%, screen recording / screenshot 3% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The picture is large saturated colour fields with almost no material texture (9% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 72% flat colour blocks, 95% of pixels use only 21 colours, 41% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#4 00:05.650–00:07.383 · 3D render + code / editor overlays (static graphics)</summary>

![shot_004](shots/shot_004.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium shot; right of centre; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 60%, code / template render 19%, AI-generated video 8% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 25% flat colour blocks, 95% of pixels use only 16 colours, 37% axis-aligned edges
  - Native 60fps with almost no duplicate frames: generators usually output 24/30fps, native high-frame-rate footage is mostly phone / camera captured

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#5 00:07.383–00:09.867 · 3D render</summary>

![shot_005](shots/shot_005.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium shot; right of centre; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 50%, code / template render 23%, live action 11% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 29% flat colour blocks, 95% of pixels use only 11 colours, 28% axis-aligned edges
  - Native 60fps with almost no duplicate frames: generators usually output 24/30fps, native high-frame-rate footage is mostly phone / camera captured

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#6 00:09.867–00:11.567 · 3D render + code / editor overlays (static graphics)</summary>

![shot_006](shots/shot_006.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium shot; right of centre; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 45%, code / template render 39%, screen recording / screenshot 11% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 71% flat colour blocks, 95% of pixels use only 10 colours, 44% axis-aligned edges
  - Native 60fps with almost no duplicate frames: generators usually output 24/30fps, native high-frame-rate footage is mostly phone / camera captured
  - 67% of sampled frames show a frontal face on a fixed camera, voice on the audio track

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#7 00:11.567–00:12.900 · 3D render + code / editor overlays (static graphics)</summary>

![shot_007](shots/shot_007.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium shot; centred; camera pan / track; key light frontal (from the camera side; both sides of the subject about equally bright); medium-soft; cool tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 58%, code / template render 31%, screen recording / screenshot 6% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 79% flat colour blocks, 95% of pixels use only 5 colours, 42% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.01) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#8 00:12.900–00:15.267 · code / template render</summary>

![shot_008](shots/shot_008.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 42%, 3D render 38%, screen recording / screenshot 14% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 70% flat colour blocks, 95% of pixels use only 10 colours, 40% axis-aligned edges
  - Native 60fps with almost no duplicate frames: generators usually output 24/30fps, native high-frame-rate footage is mostly phone / camera captured
  - Temporal noise 0.12, 91% of pixels unchanged frame to frame: sensor noise is present, consistent with live action

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#9 00:15.267–00:17.200 · 3D render</summary>

![shot_009](shots/shot_009.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 43%, code / template render 40%, screen recording / screenshot 12% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 69% flat colour blocks, 95% of pixels use only 10 colours, 43% axis-aligned edges
  - Native 60fps with almost no duplicate frames: generators usually output 24/30fps, native high-frame-rate footage is mostly phone / camera captured

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#10 00:17.200–00:19.500 · 3D render + code / editor overlays (static graphics)</summary>

![shot_010](shots/shot_010.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium shot; right of centre; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 59%, code / template render 20%, AI-generated video 7% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 32% flat colour blocks, 95% of pixels use only 14 colours, 33% axis-aligned edges
  - Native 60fps with almost no duplicate frames: generators usually output 24/30fps, native high-frame-rate footage is mostly phone / camera captured
  - 100% of sampled frames show a frontal face on a fixed camera, voice on the audio track

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#11 00:19.500–00:21.867 · code / template render</summary>

![shot_011](shots/shot_011.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 44%, 3D render 34%, screen recording / screenshot 17% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 66% flat colour blocks, 95% of pixels use only 13 colours, 40% axis-aligned edges
  - Native 60fps with almost no duplicate frames: generators usually output 24/30fps, native high-frame-rate footage is mostly phone / camera captured
  - 83% of sampled frames show a frontal face on a fixed camera, voice on the audio track

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#12 00:21.867–00:26.083 · code / template render</summary>

![shot_012](shots/shot_012.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 63%, 3D render 18%, screen recording / screenshot 11% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 64% flat colour blocks, 95% of pixels use only 16 colours, 38% axis-aligned edges
  - Dense fine high-frequency detail on a flat background (small text / UI), looks like a screenshot or document
  - 67% of sampled frames show a frontal face on a fixed camera, voice on the audio track

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#13 00:26.083–00:27.050 · code / template render</summary>

![shot_013](shots/shot_013.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 38%, 3D render 31%, screen recording / screenshot 23% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 70% flat colour blocks, 95% of pixels use only 8 colours, 37% axis-aligned edges
  - Native 60fps with almost no duplicate frames: generators usually output 24/30fps, native high-frame-rate footage is mostly phone / camera captured

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#14 00:27.050–00:30.617 · code / template render</summary>

![shot_014](shots/shot_014.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 70%, 3D render 13%, screen recording / screenshot 8% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The picture is large saturated colour fields with almost no material texture (9% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 68% flat colour blocks, 95% of pixels use only 23 colours, 36% axis-aligned edges
  - Dense fine high-frequency detail on a flat background (small text / UI), looks like a screenshot or document
  - Native 60fps with almost no duplicate frames: generators usually output 24/30fps, native high-frame-rate footage is mostly phone / camera captured
  - 100% of sampled frames show a frontal face on a fixed camera, voice on the audio track

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#15 00:30.617–00:31.383 · code / template render</summary>

![shot_015](shots/shot_015.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 60%, 3D render 16%, AI-generated video 11% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The picture is large saturated colour fields with almost no material texture (7% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 81% flat colour blocks, 95% of pixels use only 11 colours, 27% axis-aligned edges
  - 100% of sampled frames show a frontal face on a fixed camera, voice on the audio track

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

<details class="ref"><summary>#16 00:31.383–00:32.900 · 3D render</summary>

![shot_016](shots/shot_016.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium shot; right of centre; key light frontal (from the camera side; both sides of the subject about equally bright); medium-soft; cool tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 49%, code / template render 25%, screen recording / screenshot 9% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 71% flat colour blocks, 95% of pixels use only 10 colours, 29% axis-aligned edges
  - Native 60fps with almost no duplicate frames: generators usually output 24/30fps, native high-frame-rate footage is mostly phone / camera captured

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#17 00:32.900–00:34.283 · code / template render</summary>

![shot_017](shots/shot_017.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 52%, 3D render 34%, screen recording / screenshot 8% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 58% flat colour blocks, 95% of pixels use only 23 colours, 43% axis-aligned edges
  - 83% of sampled frames show a frontal face on a fixed camera, voice on the audio track

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

### Metadata clues

- Encoder: `Lavf63.1.100`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D needs image reading (a VLM or an AI assistant's review), and a look at the frames yourself.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; the package for models starts at `VIDEO.md`.

---

Made with [REA-VIDEO](https://github.com/JuneYaooo/rea-video) · https://github.com/JuneYaooo/rea-video
