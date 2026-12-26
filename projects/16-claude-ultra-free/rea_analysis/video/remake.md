---
videomd: 1
part: remake
tokens: 6702
---

## Remake plan

### Step by step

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

**7 3D render shots → 2 generation units, 2 MiniMax H3 / H3 Max calls; code render / screen capture 10 shots → 1 code project (4 parts)**

### Generation units

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #4–#7 | 5.7–12.9s | generate 8s, trim to 7.2s | reference images |
| G2 | #9, #10, #16 | 15.3–19.5s, 31.4–32.9s | 5.8s | reference images |

**Why it is split this way**

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable

**Frames to make first (7)**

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

**G1 · shots #4–#7 · 7.2s**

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

**G2 · shots #9, #10, #16 · 5.8s**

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

**Prompt guides for MiniMax H3 / H3 Max**

- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_base_en.md
- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_ref_en.md
- https://platform.minimax.io/docs/api-reference/video-generation-v2-create
- https://docs.comfy.org/tutorials/video/minimax/minimax-h3-prompt-guide.md

### Code composition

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

**Motion #1 0.0–1.8s · 2 events**

- Ground #d27454; other main colours #fcfcfc #191618 #e2cdc6 #c39d90; drawn layer #fdfbfa #20191b #0d080a
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 80%–82%, y 82%–85% · #f78f2b · [crop](shots/shot_001_st_01.jpg)
- S2. never moves: shape / text block · x 84%–98%, y 94%–98% · #1d191d · [crop](shots/shot_001_st_02.jpg)
- S3. never moves: shape / text block · x 67%–76%, y 95%–100% · #1e1a1e · [crop](shots/shot_001_st_03.jpg)
- S4. never moves: shape / text block · x 78%–80%, y 95%–99% · #1f1b1f · [crop](shots/shot_001_st_04.jpg)
- [crop L1](shots/shot_001_ly_01.jpg) [crop L2](shots/shot_001_ly_02.jpg) · Continuous layer: 17% of the frame moves through the whole shot (x 16%–100%, y 15%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 1.33–1.73s · middle (x 4%–96%, y 29%–65%) · changes, moves rightward, ease-in-out · #fdfeff · [crop](shots/shot_001_el_01.jpg)
2. 1.40–1.47s · bottom (x 9%–89%, y 68%–73%) · changes, instant · #d3714f · [crop](shots/shot_001_el_02.jpg)

**Motion #2 1.8–3.5s · 3 events**

- Ground #d47352; other main colours #fcfdff #191618 #cfc5c4 #b78d80; drawn layer #fefeff #171214
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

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

**Motion #3 3.5–5.7s · 2 events**

- Ground #d17351; other main colours #fafdff #f1f3f6 #0084fc #181416; drawn layer #fbfafc #171113 #0b83fd
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 87%–93%, y 94%–96% · #1d191d · [crop](shots/shot_003_st_01.jpg)
- S2. never moves: shape / text block · x 69%–73%, y 95%–100% · #1a181b · [crop](shots/shot_003_st_02.jpg)
- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 28% of the frame moves through the whole shot (x 4%–100%, y 14%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 3.57–5.03s · middle (x 0%–98%, y 22%–72%) · changes, moves rightward, ease-out · #f4f2fe · [crop](shots/shot_003_el_01.jpg)
2. 3.97–4.03s · bottom right (x 60%–82%, y 92%–100%) · disappears, instant · #e28923 · [crop](shots/shot_003_el_02.jpg)

**Motion #8 12.9–15.3s · 3 events**

- Ground #181818; other main colours #fcfdff #ede2dc #c0b0aa #cc7146; drawn layer #fefdfe #ec8829
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- [crop L1](shots/shot_008_ly_01.jpg) [crop L2](shots/shot_008_ly_02.jpg) · Continuous layer: 20% of the frame moves through the whole shot (x 4%–98%, y 15%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 12.97–13.43s · middle (x 7%–93%, y 24%–78%) · appears, slides upward, ease-out · #fdfeff · [crop](shots/shot_008_el_01.jpg)
2. 12.97–13.30s · bottom (x 49%–58%, y 94%–100%) · disappears, linear · #e98226 · [crop](shots/shot_008_el_02.jpg)
3. 13.30–15.17s · bottom right (x 89%–100%, y 89%–98%) · disappears, unfolds leftward (draw-on / grow / wipe), ease-out · #602309 · [crop](shots/shot_008_el_03.jpg)

**Motion #11 19.5–21.9s · 3 events**

- Ground #191919; other main colours #fcfdff #eeeaed #d3c1c0 #cc6c4b; drawn layer #fcfcfd #e97e2a
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- [crop L1](shots/shot_011_ly_01.jpg) [crop L2](shots/shot_011_ly_02.jpg) · Continuous layer: 20% of the frame moves through the whole shot (x 4%–98%, y 15%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 19.57–19.83s · middle (x 0%–93%, y 26%–69%) · appears, slides leftward, ease-out · #fdfeff · [crop](shots/shot_011_el_01.jpg)
2. 20.23–21.83s · top left (x 13%–44%, y 24%–25%) · appears, slides leftward, linear · #bc4211 · [crop](shots/shot_011_el_02.jpg)
3. 20.23–21.63s · top right (x 62%–93%, y 24%–25%) · appears, slides rightward, ease-in-out · #972758 · [crop](shots/shot_011_el_03.jpg)

**Motion #12 21.9–26.1s · 3 events**

- Ground #19191b; other main colours #0b0d16 #373a47 #59392f #6b6d79; drawn layer #e4812f #524950 #ececf1 #8c8b9e
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- [crop L1](shots/shot_012_ly_01.jpg) [crop L2](shots/shot_012_ly_02.jpg) · Continuous layer: 20% of the frame moves through the whole shot (x 7%–96%, y 15%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 21.93–22.40s · middle (x 7%–93%, y 29%–68%) · appears, slides rightward, ease-in-out · #0b0e16 · [crop](shots/shot_012_el_01.jpg)
2. 22.07–22.27s · top (x 9%–91%, y 25%–28%) · changes, moves rightward, ease-in-out · #0c0e16 · [crop](shots/shot_012_el_02.jpg)
3. 24.20–25.87s · middle (x 7%–93%, y 29%–71%) · changes, unfolds downward (draw-on / grow / wipe), ease-in-out · #766252 · [crop](shots/shot_012_el_03.jpg)

**Motion #13 26.1–27.1s (wipe in) · 2 events**

- Ground #191919; other main colours #f6f5f3 #0f0f0f #c9c5c2 #929290; drawn layer #f8f7f4 #f08928
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 42%–70%, y 14%–19% · #fdfeff · [crop](shots/shot_013_st_01.jpg)
- S2. never moves: shape / text block · x 29%–42%, y 15%–19% · #f5f4f3 · [crop](shots/shot_013_st_02.jpg)
- [crop L1](shots/shot_013_ly_01.jpg) [crop L2](shots/shot_013_ly_02.jpg) · Continuous layer: 11% of the frame moves through the whole shot (x 4%–96%, y 28%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 26.15–26.68s · middle (x 7%–100%, y 29%–66%) · appears, slides leftward, ease-out · #f8f7f4 · [crop](shots/shot_013_el_01.jpg)
2. 26.55–26.95s · middle (x 9%–93%, y 28%–65%) · changes, moves leftward, ease-in-out · #c2b6b2 · [crop](shots/shot_013_el_02.jpg)

**Motion #14 27.1–30.6s · 3 events**

- Ground #d27454; other main colours #f7f5f1 #d2c6c1 #161215 #b05b3c; drawn layer #f8f7f4 #0f0a0c #211b1c
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- [crop L1](shots/shot_014_ly_01.jpg) [crop L2](shots/shot_014_ly_02.jpg) · Continuous layer: 24% of the frame moves through the whole shot (x 2%–100%, y 15%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 27.12–27.45s · middle (x 7%–96%, y 28%–74%) · changes, unfolds upward (draw-on / grow / wipe), ease-out · #f8f7f4 · [crop](shots/shot_014_el_01.jpg)
2. 29.25–30.32s · middle (x 0%–100%, y 25%–74%) · changes, moves downward, ease-out · #e9d4cb · [crop](shots/shot_014_el_02.jpg)
3. 30.58–30.65s · bottom right (x 58%–100%, y 91%–100%) · changes, instant · #ba611f · [crop](shots/shot_014_el_03.jpg)

**Motion #15 30.6–31.4s · 1 events**

- Ground #d37555; other main colours #161215 #f5f1ee #daa28d #eb8929; drawn layer #fbf5f1 #0d090b #231a1c #e5bdad
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 25%–75%, y 14%–19% · #fdfeff · [crop](shots/shot_015_st_01.jpg)
- S2. never moves: shape / text block · x 73%–78%, y 85%–86% · #f6912a · [crop](shots/shot_015_st_02.jpg)
- S3. never moves: shape / text block · x 80%–84%, y 95%–100% · #1b171b · [crop](shots/shot_015_st_03.jpg)
- S4. never moves: shape / text block · x 73%–78%, y 99%–100% · #181619 · [crop](shots/shot_015_st_04.jpg)
- [crop L1](shots/shot_015_ly_01.jpg) [crop L2](shots/shot_015_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 20%–93%, y 38%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 30.68–31.22s · middle (x 4%–80%, y 32%–61%) · changes, moves rightward, ease-in-out · #e6ab94 · [crop](shots/shot_015_el_01.jpg)

**Motion #17 32.9–34.3s (wipe in) · 2 events**

- Ground #181818; other main colours #d4d1cc #623e32 #fbfcfd #30221d; drawn layer #d5d0cc #fefdfe #ed8931
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 7%–62%, y 21%–41% · #6f4132 · [crop](shots/shot_017_st_01.jpg)
- S2. never moves: shape / text block · x 36%–42%, y 30%–31% · #b99e95 · [crop](shots/shot_017_st_02.jpg)
- S3. never moves: shape / text block · x 9%–91%, y 41%–52% · #d67452 · [crop](shots/shot_017_st_03.jpg)
- S4. never moves: shape / text block · x 80%–82%, y 82%–85% · #f79333 · [crop](shots/shot_017_st_04.jpg)
- S5. never moves: shape / text block · x 53%–58%, y 88%–91% · #f89131 · [crop](shots/shot_017_st_05.jpg)
- [crop L1](shots/shot_017_ly_01.jpg) [crop L2](shots/shot_017_ly_02.jpg) · Continuous layer: 19% of the frame moves through the whole shot (x 4%–98%, y 15%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 32.97–33.10s · middle (x 9%–91%, y 52%–70%) · changes, moves downward, instant · #d6d1cc · [crop](shots/shot_017_el_01.jpg)
2. 34.03–34.10s · top (x 38%–69%, y 16%–19%) · disappears, instant · #b9bab9 · [crop](shots/shot_017_el_02.jpg)
