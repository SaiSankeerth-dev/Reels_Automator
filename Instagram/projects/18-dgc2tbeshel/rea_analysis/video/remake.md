---
videomd: 1
part: remake
tokens: 10758
---

## Remake plan

### Step by step

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: one picture of your own for each of the 33 shots in the shot list
2. **Voice**: the original is TTS voice-over; record it yourself or use TTS
3. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
4. **Stills with moves**: swap in your images; the agent moves them the way the original does
5. **Subtitles and styled text**: timing and style under “Packaging layer”
6. **Sound effects**: 21; place similar ones from a library at the times under “Sound”
7. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

**10 3D render shots + 10 AI video shots → 5 generation units, 5 MiniMax H3 / H3 Max calls; code render / screen capture 9 shots → 1 code project (8 parts); still-image move / static frame 4 shots → rebuilt locally**

### Generation units

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #1, #3–#5 | 0.0–2.1s, 4.7–9.8s | generate 8s, trim to 7.2s | reference images |
| G2 | #7, #9, #11, #12 | 11.1–12.6s, 17.6–19.1s, 21.8–26.9s | generate 9s, trim to 8.1s | reference images |
| G3 | #15, #18, #20, #21 | 33.2–34.3s, 39.1–40.8s, 44.6–47.7s | 6.0s | reference images |
| G4 | #23, #24, #26, #27 | 51.6–53.6s, 55.7–59.4s | 5.6s | reference images |
| G5 | #29–#31, #33 | 60.7–63.0s, 64.7–66.1s | 3.8s | reference images |

**Why it is split this way**

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable
- Packaging: the sticker on the generated shots is post-production packaging: keep it out of the prompts (erased from source references) and lay it back on from the packaging timeline after generation

**Frames to make first (20)**

When swapping people or products, or switching to shot-by-shot image-to-video, prepare each shot's first frame as below:

| Shot | Role | How | Reference images | Save as |
|---|---|---|---|---|
| #1 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_001_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot001.png` |
| #3 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_003_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot003.png` |
| #4 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_004_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot004.png` |
| #5 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_005_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot005.png` |
| #7 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_007_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot007.png` |
| #9 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_009_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot009.png` |
| #11 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_011_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot011.png` |
| #12 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_012_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot012.png` |
| #15 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_015_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot015.png` |
| #18 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_018_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot018.png` |
| #20 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_020_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot020.png` |
| #21 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_021_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot021.png` |
| #23 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_023_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot023.png` |
| #24 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_024_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot024.png` |
| #26 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_026_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot026.png` |
| #27 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_027_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot027.png` |
| #29 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_029_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot029.png` |
| #30 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_030_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot030.png` |
| #31 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_031_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot031.png` |
| #33 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_033_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot033.png` |

- **#1 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#3 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#4 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject in the lower middle of the frame, camera push-in
- **#5 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera pull-out
- **#7 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject centred in frame, camera push-in
- **#9 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the upper middle of the frame, camera push-in
- **#11 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#12 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the upper middle of the frame, camera push-in
- **#15 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the upper middle of the frame, camera push-in
- **#18 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the upper middle of the frame, camera push-in
- **#20 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#21 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject centred in frame, camera push-in
- **#23 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#24 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the upper middle of the frame, camera push-in
- **#26 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera pull-out
- **#27 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the upper middle of the frame, camera push-in
- **#29 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the lower middle of the frame
- **#30 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject in the lower middle of the frame, camera pull-out
- **#31 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject centred in frame, camera push-in
- **#33 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject in the right of the frame, camera pull-out

**G1 · shots #1, #3–#5 · 7.2s**

- reference images: source frames of shots #1, #3, #4, #5 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, warm tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:02.100, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
[Shot 3] At 00:04.000, the camera cuts to: (no description: write one in the image review) (composition: <Picture 3>)
[Shot 4] At 00:06.367, the camera cuts to: (no description: write one in the image review) (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G2 · shots #7, #9, #11, #12 · 8.1s**

- reference images: source frames of shots #7, #9, #11, #12 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, warm tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:01.467, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
[Shot 3] At 00:02.934, the camera cuts to: (no description: write one in the image review) (composition: <Picture 3>)
[Shot 4] At 00:05.267, the camera cuts to: (no description: write one in the image review) (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G3 · shots #15, #18, #20, #21 · 6.0s**

- reference images: source frames of shots #15, #18, #20, #21 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, warm tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:01.167, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
[Shot 3] At 00:02.867, the camera cuts to: (no description: write one in the image review) (composition: <Picture 3>)
[Shot 4] At 00:04.334, the camera cuts to: (no description: write one in the image review) (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G4 · shots #23, #24, #26, #27 · 5.6s**

- reference images: source frames of shots #23, #24, #26, #27 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, warm tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:00.900, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
[Shot 3] At 00:02.000, the camera cuts to: (no description: write one in the image review) (composition: <Picture 3>)
[Shot 4] At 00:04.667, the camera cuts to: (no description: write one in the image review) (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G5 · shots #29–#31, #33 · 3.8s**

- reference images: source frames of shots #29, #30, #31, #33 (subtitles erased)

- these shots are separated by inserts in the cut: generate them together and put the inserts back in the edit

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, warm tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:01.600, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
[Shot 3] At 00:01.933, the camera cuts to: (no description: write one in the image review) (composition: <Picture 3>)
[Shot 4] At 00:02.333, the camera cuts to: (no description: write one in the image review) (composition: <Picture 4>)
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

- Part 1: shots #2 (2.1–4.7s)
- Part 2: shots #6 (9.8–11.1s)
- Part 3: shots #8 (12.6–17.6s)
- Part 4: shots #10 (19.1–21.8s)
- Part 5: shots #14 (30.3–33.2s)
- Part 6: shots #16, #17 (34.3–39.1s)
- Part 7: shots #25 (53.6–55.7s)
- Part 8: shots #28 (59.4–60.7s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- particles / point cloud: Three.js particle system (points sampled on the target shape, morph between shapes, bloom), rendered frame by frame with @remotion/three

Particle shots: what shape the particles form in each shot and how it moves decides whether the remake works; chapter cards, labels and counters go in an HTML layer on top. Build shot by shot from the table below, not one shared background.

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #2 | 2.1–4.7s | particles / point cloud | (to fill from the images: what the elements form and how they move) | static frame, elements move inside it | ground #05030d · #120f1c #29222a #473e44 #6a646c · drawn #e4d9d2 #c0a390 #816e68 #4d3f39 | — |
| #6 | 9.8–11.1s | particles / point cloud | (to fill from the images: what the elements form and how they move) | push in 4%/s, picture drifts up | ground #01020d · #040110 #080b1f #121a38 #382c34 · drawn #37324c #a5a3b2 #766b73 #e6e3ec | — |
| #8 | 12.6–17.6s | particles / point cloud | (to fill from the images: what the elements form and how they move) | push in 2%/s, picture drifts up | ground #08020e · #0d0b1f #2c1c25 #612f33 #c69c99 · drawn #4d3846 #e1beb8 #b96a63 #908d9f | — |
| #10 | 19.1–21.8s | particles / point cloud | (to fill from the images: what the elements form and how they move) | push in 2%/s, picture drifts up | ground #02020f · #050d18 #313a39 #35514b #1a2226 · drawn #859f95 #c9c1b1 #666f67 #374540 | — |
| #14 | 30.3–33.2s | particles / point cloud | (to fill from the images: what the elements form and how they move) | push in 3%/s, picture drifts up | ground #02020f · #080b1f #131922 #414f48 #2a363d · drawn #474a48 #729691 #b67a66 #cbc8cb | — |
| #16 | 34.3–37.0s | particles / point cloud | (to fill from the images: what the elements form and how they move) | push in 2%/s | ground #02020f · #14161b #090e20 #5c594d #374140 · drawn #a39c90 #3c3739 #d8c2b1 #746861 | — |
| #17 | 37.0–39.1s | particles / point cloud | (to fill from the images: what the elements form and how they move) | push in 4%/s, picture drifts up | ground #02020f · #090c20 #171a33 #3a3e46 #396159 · drawn #2f394b #637978 #99a9ae #d5d5de | — |
| #25 | 53.6–55.7s | particles / point cloud | (to fill from the images: what the elements form and how they move) | push in 2%/s, picture drifts up | ground #02020f · #070a1e #1e0f12 #6f4e48 #161734 · drawn #d0bab6 #a0807b #5d382f #363654 | — |
| #28 | 59.4–60.7s | particles / point cloud | (to fill from the images: what the elements form and how they move) | push in 6%/s, picture drifts up | ground #03030f · #19121f #302533 #4b3f4c #6a3537 · drawn #dcc4bf #8a7881 #6c3f40 #be6864 | — |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #2 | 2.1–4.7s | #02020a | #685755, centre (0.20, 0.33), radius 0.20 | #e2d9ce #ad927f #524843 | 132 | 0.04 0.09 0.97 0.87 | near still |
| scene_02 | #6 | 9.8–11.1s | #02020a | #1a1d30, centre (0.45, 0.29), radius 0.35 | #3e3a4f #9d99a4 #e6e6ec | 57 | 0.05 0.15 0.96 0.88 | zoom in 11%/s, pans (-0.2%, -0.8%)/s |
| scene_03 | #8 | 12.6–17.6s | #02030b | #2c2532, centre (0.42, 0.34), radius 0.34 | #4e3848 #d2b2ae #8e838d | 124 | 0.04 0.12 0.97 0.90 | zoom in 3%/s |
| scene_04 | #10 | 19.1–21.8s | #02020a | #1d2b2b, centre (0.42, 0.33), radius 0.43 | #bac5b0 #6f887a #32423b | 107 | 0.04 0.10 0.96 0.87 | near still |
| scene_05 | #14 | 30.3–33.2s | #02020a | #253035, centre (0.47, 0.37), radius 0.43 | #a3a495 #4c4e4a #e3e4e4 | 123 | 0.03 0.15 0.97 0.87 | zoom in 4%/s, pans (-0.7%, -0.4%)/s |
| scene_06 | #16 | 34.3–37.0s | #02020a | #2b2d3b, centre (0.23, 0.30), radius 0.21 | #cfbfb3 #383441 #887977 | 112 | 0.06 0.12 0.93 0.88 | zoom in 2%/s, points wander |
| scene_07 | #17 | 37.0–39.1s | #02020a | #293143, centre (0.32, 0.37), radius 0.36 | #c1cece #36424e #738e87 | 131 | 0.03 0.15 0.98 0.88 | zoom in 7%/s, pans (-0.4%, -0.6%)/s |
| scene_08 | #25 | 53.6–55.7s | #02020a | #281c1e, centre (0.39, 0.34), radius 0.41 | #4c3942 #d5bfb9 #a8847e | 106 | 0.04 0.12 0.97 0.88 | near still |
| scene_09 | #28 | 59.4–60.7s | #04040c | #5f515a, centre (0.37, 0.33), radius 0.26 | #ad797d #e0c9c2 #704f56 | 79 | 0.03 0.15 0.98 0.88 | zoom in 6%/s |

When built, score it with `rea-video compare original remake --scenes frames/scenes.json -o dir` (each side's drawn layer is taken against its own ground, so a new ground colour still compares) and fix the lowest-scoring scenes first, from `compare_worst.jpg`.

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

**Motion #2 2.1–4.7s · 7 events**

- Ground #05030d; other main colours #120f1c #29222a #473e44 #6a646c; drawn layer #e4d9d2 #c0a390 #816e68 #4d3f39
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 14%–32%, y 8%–10% · #d4d5db · [crop](shots/shot_002_st_01.jpg)
- S2. never moves: shape / text block · x 62%–86%, y 8%–11% · #c4c4c8 · [crop](shots/shot_002_st_02.jpg)
- S3. never moves: shape / text block · x 33%–52%, y 8%–10% · #d7d7db · [crop](shots/shot_002_st_03.jpg)
- S4. never moves: shape / text block · x 61%–77%, y 11%–14% · #d1cfd5 · [crop](shots/shot_002_st_04.jpg)
- S5. never moves: shape / text block · x 23%–39%, y 11%–14% · #e5e4e8 · [crop](shots/shot_002_st_05.jpg)
- S6. never moves: shape / text block · x 51%–74%, y 14%–18% · #cbc8ce · [crop](shots/shot_002_st_06.jpg)
- S7. never moves: shape / text block · x 14%–42%, y 15%–18% · #cfced4 · [crop](shots/shot_002_st_07.jpg)
- S8. never moves: shape / text block · x 43%–57%, y 94%–100% · #0f1329 · [crop](shots/shot_002_st_08.jpg)
- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 22% of the frame moves through the whole shot (x 0%–100%, y 20%–96%), e.g. drifting gradients, particle flow, breathing glow
1. 2.43–3.17s · top (x 31%–91%, y 28%–29%) · disappears, moves rightward, linear · #5f472a · [crop](shots/shot_002_el_01.jpg)
2. 2.50–3.10s · middle (x 7%–78%, y 38%–39%) · disappears, moves rightward, ease-in · #8c7a69 · [crop](shots/shot_002_el_02.jpg)
3. 2.77–3.50s · bottom left (x 0%–33%, y 82%–86%) · disappears, moves leftward, ease-in · #130f27 · [crop](shots/shot_002_el_03.jpg)
4. 2.83–3.50s · bottom right (x 76%–100%, y 82%–85%) · disappears, moves rightward, ease-in-out · #121129 · [crop](shots/shot_002_el_04.jpg)
5. 3.10–3.50s · middle (x 9%–91%, y 51%–52%) · disappears, moves leftward, ease-in-out · #80643e · [crop](shots/shot_002_el_05.jpg)
6. 3.10–4.37s · bottom right (x 58%–98%, y 88%–91%) · appears, unfolds downward (draw-on / grow / wipe), ease-in-out · #040210 · [crop](shots/shot_002_el_06.jpg)
7. 4.17–4.43s · top right (x 76%–98%, y 19%–20%) · appears, linear · #62413d · [crop](shots/shot_002_el_07.jpg)

**Motion #6 9.8–11.1s · 5 events**

- Ground #01020d; other main colours #040110 #080b1f #121a38 #382c34; drawn layer #37324c #a5a3b2 #766b73 #e6e3ec
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 13%–47%, y 14%–18% · #dfdde5 · [crop](shots/shot_006_st_01.jpg)
- S2. never moves: shape / text block · x 47%–87%, y 14%–18% · #dcdae1 · [crop](shots/shot_006_st_02.jpg)
- S3. never moves: shape / text block · x 42%–58%, y 95%–100% · #0e1226 · [crop](shots/shot_006_st_03.jpg)
- [crop L1](shots/shot_006_ly_01.jpg) [crop L2](shots/shot_006_ly_02.jpg) · Continuous layer: 26% of the frame moves through the whole shot (x 0%–100%, y 6%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 9.90–10.43s · middle (x 4%–96%, y 38%–39%) · changes, moves rightward, ease-in-out · #050310 · [crop](shots/shot_006_el_01.jpg)
2. 10.10–10.43s · bottom (x 22%–96%, y 82%–86%) · disappears, moves leftward, linear · #0d0e25 · [crop](shots/shot_006_el_02.jpg)
3. 10.30–10.50s · top (x 0%–89%, y 10%–11%) · disappears, moves leftward, linear · #111022 · [crop](shots/shot_006_el_03.jpg)
4. 10.37–10.90s · bottom right (x 62%–98%, y 89%–91%) · appears, slides leftward, ease-out · #04020f · [crop](shots/shot_006_el_04.jpg)
5. 10.37–10.63s · bottom left (x 2%–31%, y 89%–91%) · appears, slides rightward, linear · #04020f · [crop](shots/shot_006_el_05.jpg)

**Motion #8 12.6–17.6s · 10 events**

- Ground #08020e; other main colours #0d0b1f #2c1c25 #612f33 #c69c99; drawn layer #4d3846 #e1beb8 #b96a63 #908d9f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 44%–56%, y 95%–100% · #0f1229 · [crop](shots/shot_008_st_01.jpg)
- [crop L1](shots/shot_008_ly_01.jpg) [crop L2](shots/shot_008_ly_02.jpg) · Continuous layer: 30% of the frame moves through the whole shot (x 0%–100%, y 8%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 13.37–16.70s · bottom right (x 76%–100%, y 82%–90%) · changes, moves downward, ease-in-out · #04020f · [crop](shots/shot_008_el_01.jpg)
2. 15.30–15.37s · top (x 0%–100%, y 6%–9%) · changes, instant · #03000c · [crop](shots/shot_008_el_02.jpg)
3. 15.30–15.70s · top (x 13%–87%, y 11%–17%) · changes, unfolds downward (draw-on / grow / wipe), ease-out · #05030f · [crop](shots/shot_008_el_03.jpg)
4. 15.30–15.63s · top (x 22%–71%, y 21%–24%) · changes, moves rightward, ease-in-out · #050411 · [crop](shots/shot_008_el_04.jpg)
5. 15.30–15.43s · middle (x 16%–87%, y 34%–38%) · disappears, instant · #080c21 · [crop](shots/shot_008_el_05.jpg)
6. 15.30–17.03s · middle (x 42%–84%, y 40%–44%) · appears, slides leftward, linear · #13050d · [crop](shots/shot_008_el_06.jpg)
7. 15.30–16.30s · middle (x 4%–93%, y 51%–55%) · changes, unfolds leftward (draw-on / grow / wipe), ease-out · #5e4754 · [crop](shots/shot_008_el_07.jpg)
8. 15.30–15.50s · bottom (x 0%–100%, y 92%–100%) · changes, moves downward, ease-out · #030109 · [crop](shots/shot_008_el_08.jpg)
9. 16.03–16.43s · bottom (x 24%–71%, y 84%–85%) · disappears, linear · #0c0b22 · [crop](shots/shot_008_el_09.jpg)
10. 17.10–17.37s · top right (x 76%–98%, y 19%–20%) · appears, slides leftward, ease-out · #664543 · [crop](shots/shot_008_el_10.jpg)

**Motion #10 19.1–21.8s · 4 events**

- Ground #02020f; other main colours #050d18 #313a39 #35514b #1a2226; drawn layer #859f95 #c9c1b1 #666f67 #374540
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 13%–46%, y 9%–12% · #d3b29d · [crop](shots/shot_010_st_01.jpg)
- S2. never moves: shape / text block · x 46%–86%, y 10%–13% · #cead9e · [crop](shots/shot_010_st_02.jpg)
- S3. never moves: shape / text block · x 19%–31%, y 12%–16% · #d1b6a1 · [crop](shots/shot_010_st_03.jpg)
- S4. never moves: shape / text block · x 57%–81%, y 12%–16% · #bf9e8d · [crop](shots/shot_010_st_04.jpg)
- S5. never moves: shape / text block · x 32%–43%, y 13%–16% · #d8b6a2 · [crop](shots/shot_010_st_05.jpg)
- S6. never moves: shape / text block · x 43%–56%, y 13%–16% · #c7a493 · [crop](shots/shot_010_st_06.jpg)
- S7. never moves: shape / text block · x 39%–60%, y 16%–19% · #d1ae9c · [crop](shots/shot_010_st_07.jpg)
- S8. never moves: shape / text block · x 43%–57%, y 94%–100% · #0f1329 · [crop](shots/shot_010_st_08.jpg)
- [crop L1](shots/shot_010_ly_01.jpg) [crop L2](shots/shot_010_ly_02.jpg) · Continuous layer: 30% of the frame moves through the whole shot (x 0%–100%, y 8%–96%), e.g. drifting gradients, particle flow, breathing glow
1. 19.47–20.20s · middle (x 9%–96%, y 36%–41%) · appears, slides leftward, linear · #5c6f66 · [crop](shots/shot_010_el_01.jpg)
2. 19.80–20.53s · bottom (x 0%–100%, y 82%–86%) · disappears, moves rightward, ease-in-out · #12132c · [crop](shots/shot_010_el_02.jpg)
3. 20.13–21.33s · bottom right (x 58%–96%, y 88%–91%) · appears, unfolds downward (draw-on / grow / wipe), ease-in-out · #040210 · [crop](shots/shot_010_el_03.jpg)
4. 20.80–21.47s · top (x 0%–100%, y 19%–20%) · appears, slides rightward, linear · #494438 · [crop](shots/shot_010_el_04.jpg)

**Motion #14 30.3–33.2s (blur in) · 16 events**

- Ground #02020f; other main colours #080b1f #131922 #414f48 #2a363d; drawn layer #474a48 #729691 #b67a66 #cbc8cb
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 43%–57%, y 94%–100% · #0f1229 · [crop](shots/shot_014_st_01.jpg)
- [crop L1](shots/shot_014_ly_01.jpg) [crop L2](shots/shot_014_ly_02.jpg) · Continuous layer: 31% of the frame moves through the whole shot (x 0%–100%, y 8%–95%), e.g. drifting gradients, particle flow, breathing glow
1. 30.40–30.47s · top (x 13%–87%, y 8%–18%) · changes, instant · #050312 · [crop](shots/shot_014_el_01.jpg)
2. 30.73–31.80s · bottom (x 24%–71%, y 84%–85%) · disappears, moves rightward, linear · #646272 · [crop](shots/shot_014_el_02.jpg)
3. 30.87–31.47s · top (x 24%–49%, y 28%–29%) · disappears, moves leftward, linear · #062924 · [crop](shots/shot_014_el_03.jpg)
4. 30.87–31.47s · top right (x 67%–87%, y 28%–29%) · disappears, moves leftward, linear · #062a24 · [crop](shots/shot_014_el_04.jpg)
5. 30.87–31.40s · middle (x 24%–87%, y 32%–34%) · disappears, moves rightward, linear · #467162 · [crop](shots/shot_014_el_05.jpg)
6. 30.93–31.73s · middle (x 7%–96%, y 48%–51%) · appears, slides rightward, ease-in-out · #0a0a1f · [crop](shots/shot_014_el_06.jpg)
7. 31.13–31.53s · bottom right (x 76%–100%, y 82%–84%) · disappears, moves rightward, ease-in-out · #0f0e22 · [crop](shots/shot_014_el_07.jpg)
8. 31.20–31.47s · middle (x 33%–87%, y 38%–40%) · disappears, moves rightward, ease-in-out · #598b7e · [crop](shots/shot_014_el_08.jpg)
9. 31.33–31.93s · top (x 13%–82%, y 9%–14%) · changes, unfolds upward (draw-on / grow / wipe), ease-in · #070718 · [crop](shots/shot_014_el_09.jpg)
10. 31.40–32.67s · bottom right (x 60%–91%, y 88%–91%) · appears, unfolds downward (draw-on / grow / wipe), ease-in-out · #04020f · [crop](shots/shot_014_el_10.jpg)
11. 31.60–32.73s · bottom (x 20%–56%, y 89%–95%) · appears, unfolds rightward (draw-on / grow / wipe), ease-in · #0c0e21 · [crop](shots/shot_014_el_11.jpg)
12. 32.07–32.60s · top (x 27%–49%, y 29%–30%) · appears, linear · #0c2d2c · [crop](shots/shot_014_el_12.jpg)
13. 32.07–32.60s · top right (x 67%–84%, y 29%–30%) · appears, linear · #336858 · [crop](shots/shot_014_el_13.jpg)
14. 32.20–32.40s · middle (x 44%–84%, y 45%–46%) · appears, ease-out · #463a35 · [crop](shots/shot_014_el_14.jpg)
15. 32.40–32.67s · middle (x 2%–100%, y 57%–59%) · appears, slides rightward, ease-out · #4f1c21 · [crop](shots/shot_014_el_15.jpg)
16. 32.60–32.87s · top right (x 76%–98%, y 19%–20%) · appears, ease-out · #684342 · [crop](shots/shot_014_el_16.jpg)

**Motion #16 34.3–37.0s · 5 events**

- Ground #02020f; other main colours #14161b #090e20 #5c594d #374140; drawn layer #a39c90 #3c3739 #d8c2b1 #746861
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 48%–86%, y 11%–17% · #d3af9b · [crop](shots/shot_016_st_01.jpg)
- S2. never moves: shape / text block · x 14%–24%, y 11%–14% · #c09e90 · [crop](shots/shot_016_st_02.jpg)
- S3. never moves: shape / text block · x 25%–59%, y 11%–14% · #c5a79a · [crop](shots/shot_016_st_03.jpg)
- S4. never moves: shape / text block · x 22%–36%, y 14%–17% · #c8a597 · [crop](shots/shot_016_st_04.jpg)
- S5. never moves: shape / text block · x 37%–47%, y 14%–17% · #d5b2a5 · [crop](shots/shot_016_st_05.jpg)
- S6. never moves: shape / text block · x 42%–58%, y 94%–100% · #10132b · [crop](shots/shot_016_st_06.jpg)
- [crop L1](shots/shot_016_ly_01.jpg) [crop L2](shots/shot_016_ly_02.jpg) · Continuous layer: 24% of the frame moves through the whole shot (x 0%–100%, y 8%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 35.13–36.27s · bottom (x 0%–78%, y 84%–89%) · disappears, unfolds leftward (draw-on / grow / wipe), ease-in-out · #111128 · [crop](shots/shot_016_el_01.jpg)
2. 35.20–36.00s · top (x 0%–100%, y 25%–34%) · changes, moves leftward, ease-in-out · #151529 · [crop](shots/shot_016_el_02.jpg)
3. 36.33–36.67s · top right (x 76%–98%, y 19%–20%) · appears, slides leftward, ease-out · #664440 · [crop](shots/shot_016_el_03.jpg)
4. 36.33–36.53s · middle (x 20%–100%, y 42%–44%) · appears, linear · #102223 · [crop](shots/shot_016_el_04.jpg)
5. 36.33–36.53s · middle (x 0%–100%, y 45%–51%) · appears, linear · #07151d · [crop](shots/shot_016_el_05.jpg)

**Motion #17 37.0–39.1s · 11 events**

- Ground #02020f; other main colours #090c20 #171a33 #3a3e46 #396159; drawn layer #2f394b #637978 #99a9ae #d5d5de
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 44%–56%, y 94%–100% · #0f1329 · [crop](shots/shot_017_st_01.jpg)
- [crop L1](shots/shot_017_ly_01.jpg) [crop L2](shots/shot_017_ly_02.jpg) · Continuous layer: 30% of the frame moves through the whole shot (x 0%–100%, y 8%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 37.03–37.10s · top (x 13%–87%, y 12%–18%) · changes, instant · #141325 · [crop](shots/shot_017_el_01.jpg)
2. 37.03–37.17s · middle (x 24%–69%, y 48%–52%) · appears, slides rightward, instant · #10132c · [crop](shots/shot_017_el_02.jpg)
3. 37.37–37.83s · middle right (x 58%–96%, y 38%–42%) · disappears, moves leftward, linear · #2b5750 · [crop](shots/shot_017_el_03.jpg)
4. 37.37–37.83s · middle left (x 9%–29%, y 38%–39%) · disappears, linear · #325e53 · [crop](shots/shot_017_el_04.jpg)
5. 37.50–38.37s · bottom (x 0%–100%, y 82%–91%) · changes, unfolds downward (draw-on / grow / wipe), ease-in-out · #050311 · [crop](shots/shot_017_el_05.jpg)
6. 37.70–37.97s · top (x 13%–84%, y 10%–14%) · changes, moves rightward, linear · #04020e · [crop](shots/shot_017_el_06.jpg)
7. 37.77–38.77s · bottom right (x 60%–96%, y 88%–91%) · appears, unfolds downward (draw-on / grow / wipe), ease-out · #040211 · [crop](shots/shot_017_el_07.jpg)
8. 38.03–38.10s · middle (x 9%–91%, y 55%–56%) · changes, instant · #090c23 · [crop](shots/shot_017_el_08.jpg)
9. 38.30–38.83s · top (x 0%–100%, y 19%–20%) · appears, slides rightward, linear · #051412 · [crop](shots/shot_017_el_09.jpg)
10. 38.37–38.43s · middle right (x 53%–100%, y 34%–36%) · appears, instant · #242853 · [crop](shots/shot_017_el_10.jpg)
11. 38.37–38.43s · middle left (x 0%–31%, y 34%–36%) · appears, instant · #262852 · [crop](shots/shot_017_el_11.jpg)

**Motion #25 53.6–55.7s · 5 events**

- Ground #02020f; other main colours #070a1e #1e0f12 #6f4e48 #161734; drawn layer #d0bab6 #a0807b #5d382f #363654
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 13%–34%, y 11%–14% · #cca892 · [crop](shots/shot_025_st_01.jpg)
- S2. never moves: shape / text block · x 34%–55%, y 11%–14% · #c09e92 · [crop](shots/shot_025_st_02.jpg)
- S3. never moves: shape / text block · x 56%–77%, y 11%–14% · #c9a393 · [crop](shots/shot_025_st_03.jpg)
- S4. never moves: shape / text block · x 78%–87%, y 11%–14% · #c6a9a1 · [crop](shots/shot_025_st_04.jpg)
- S5. never moves: shape / text block · x 27%–55%, y 14%–17% · #c5a797 · [crop](shots/shot_025_st_05.jpg)
- S6. never moves: shape / text block · x 56%–73%, y 15%–17% · #cfa799 · [crop](shots/shot_025_st_06.jpg)
- S7. never moves: shape / text block · x 42%–58%, y 94%–100% · #0f132a · [crop](shots/shot_025_st_07.jpg)
- [crop L1](shots/shot_025_ly_01.jpg) [crop L2](shots/shot_025_ly_02.jpg) · Continuous layer: 27% of the frame moves through the whole shot (x 0%–100%, y 8%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 53.67–53.80s · top left (x 4%–51%, y 28%–29%) · appears, instant · #070a1e · [crop](shots/shot_025_el_01.jpg)
2. 53.67–54.47s · middle (x 4%–91%, y 35%–36%) · changes, ease-in-out · #04020f · [crop](shots/shot_025_el_02.jpg)
3. 54.07–55.20s · bottom (x 0%–73%, y 84%–89%) · disappears, unfolds leftward (draw-on / grow / wipe), ease-in · #12112d · [crop](shots/shot_025_el_03.jpg)
4. 54.53–55.00s · top (x 0%–89%, y 9%–11%) · changes, unfolds upward (draw-on / grow / wipe), ease-in-out · #03010c · [crop](shots/shot_025_el_04.jpg)
5. 55.27–55.47s · top right (x 76%–98%, y 19%–20%) · appears, linear · #604340 · [crop](shots/shot_025_el_05.jpg)

**Motion #28 59.4–60.7s · 3 events**

- Ground #03030f; other main colours #19121f #302533 #4b3f4c #6a3537; drawn layer #dcc4bf #8a7881 #6c3f40 #be6864
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 11%–20%, y 14%–17% · #ccaa9c · [crop](shots/shot_028_st_01.jpg)
- S2. never moves: shape / text block · x 21%–49%, y 14%–18% · #c6a493 · [crop](shots/shot_028_st_02.jpg)
- S3. never moves: shape / text block · x 49%–58%, y 14%–17% · #c39f8f · [crop](shots/shot_028_st_03.jpg)
- S4. never moves: shape / text block · x 58%–88%, y 14%–18% · #c9a493 · [crop](shots/shot_028_st_04.jpg)
- S5. never moves: shape / text block · x 44%–56%, y 95%–99% · #0f1229 · [crop](shots/shot_028_st_05.jpg)
- [crop L1](shots/shot_028_ly_01.jpg) [crop L2](shots/shot_028_ly_02.jpg) · Continuous layer: 36% of the frame moves through the whole shot (x 0%–100%, y 6%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 59.50–60.23s · bottom (x 33%–69%, y 85%–86%) · disappears, moves rightward, linear · #2b2b3c · [crop](shots/shot_028_el_01.jpg)
2. 59.83–60.30s · bottom right (x 73%–100%, y 85%–91%) · changes, linear · #04010f · [crop](shots/shot_028_el_02.jpg)
3. 59.90–60.23s · top (x 0%–100%, y 8%–12%) · changes, moves leftward, linear · #080819 · [crop](shots/shot_028_el_03.jpg)

### Local rebuild

- #13 still image + pan/zoom 3.4s; #19 still image + pan/zoom 3.8s; #22 still image + pan/zoom 3.9s; #32 still image + pan/zoom 1.6s: one image + the measured zoom / pan parameters, rendered straight from ffmpeg
