---
videomd: 1
part: remake
tokens: 5240
---

## Remake plan

### Step by step

This is a 3D / animation. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: one picture of your own for each of the 18 shots in the shot list
2. **Fill in the prompts**: this run had no image reading, so the shot descriptions in the units are empty; have the agent read the shots first
3. **Generate**: 6 calls (49 s), several shots each. Each shot gets one source frame for composition (subtitles erased, in `remake/refs/`), the swapped-in people, animals and products get reference images, and the prompt lists the shots in order
4. **Adapt the prompts to your model**: each unit's draft is already laid out in MiniMax H3 / H3 Max's shot, tag and audio format; refine it against the model's prompt guide before generating (or run `rea-video plan <folder> --rewrite-prompts`)
5. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
6. **Voice**: where the original voice comes from is to confirm; record it yourself or use TTS
7. **Edit**: follow the order and lengths in the shot list; the original has 18 shots at 2.8s each; 13 transitions under “Edit”
8. **Subtitles and styled text**: timing and style under “Packaging layer”
9. **Music**: find a track at the same tempo and mood (source: to confirm, about 134 BPM, A minor, cuts land on the beat)
10. **Sound effects**: 25; place similar ones from a library at the times under “Sound”
11. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

**15 3D render shots + 2 AI video shots → 6 generation units, 6 MiniMax H3 / H3 Max calls; code render / screen capture 1 shot → 1 code project**

### Generation units

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #1, #2 | 0.0–7.3s | generate 8s, trim to 7.3s | reference images + reference audio |
| G2 | #3–#5 | 7.3–15.9s | 8.6s | reference images + reference audio |
| G3 | #6–#8 | 15.9–25.3s | generate 10s, trim to 9.4s | reference images + reference audio |
| G4 | #9–#11 | 25.3–34.7s | generate 10s, trim to 9.4s | reference images + reference audio |
| G5 | #12–#15 | 34.7–43.6s | 8.9s | reference images + reference audio |
| G6 | #16, #17 | 43.6–49.2s | 5.6s | reference images + reference audio |

**Why it is split this way**

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture; the voice was recorded by a person: record it separately and mix it in rather than having the video model speak, so copy and timing stay editable

**Frames to make first (17)**

When swapping people or products, or switching to shot-by-shot image-to-video, prepare each shot's first frame as below:

| Shot | Role | How | Reference images | Save as |
|---|---|---|---|---|
| #1 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_001_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot001.png` |
| #2 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_002_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot002.png` |
| #3 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_003_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot003.png` |
| #4 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_004_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot004.png` |
| #5 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_005_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot005.png` |
| #6 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_006_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot006.png` |
| #7 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_007_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot007.png` |
| #8 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_008_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot008.png` |
| #9 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_009_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot009.png` |
| #10 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_010_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot010.png` |
| #11 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_011_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot011.png` |
| #12 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_012_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot012.png` |
| #13 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_013_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot013.png` |
| #14 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_014_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot014.png` |
| #15 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_015_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot015.png` |
| #16 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_016_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot016.png` |
| #17 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_017_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot017.png` |

- **#1 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject in the lower left of the frame
- **#2 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the upper left of the frame
- **#3 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the upper middle of the frame
- **#4 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the lower left of the frame
- **#5 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the upper left of the frame
- **#6 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the lower left of the frame
- **#7 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame
- **#8 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the upper middle of the frame
- **#9 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the upper middle of the frame
- **#10 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the lower left of the frame
- **#11 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the upper middle of the frame
- **#12 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the upper middle of the frame
- **#13 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the lower left of the frame
- **#14 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. close-up, subject centred in frame
- **#15 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the upper middle of the frame
- **#16 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the upper middle of the frame
- **#17 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject in the upper middle of the frame

**G1 · shots #1, #2 · 7.3s**

- reference images: source frames of shots #1, #2 (subtitles erased)
- reference audio: music stem `stems/music.wav` (or your replacement track at the same BPM)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, neutral tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:02.133, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G2 · shots #3–#5 · 8.6s**

- reference images: source frames of shots #3, #4, #5 (subtitles erased)
- reference audio: music stem `stems/music.wav` (or your replacement track at the same BPM)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, neutral tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:03.167, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
[Shot 3] At 00:04.067, the camera cuts to: (no description: write one in the image review) (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G3 · shots #6–#8 · 9.4s**

- reference images: source frames of shots #6, #7, #8 (subtitles erased)
- reference audio: music stem `stems/music.wav` (or your replacement track at the same BPM)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, neutral tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:04.233, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
[Shot 3] At 00:06.666, the camera cuts to: (no description: write one in the image review) (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G4 · shots #9–#11 · 9.4s**

- reference images: source frames of shots #9, #10, #11 (subtitles erased)
- reference audio: music stem `stems/music.wav` (or your replacement track at the same BPM)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, neutral tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:03.567, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
[Shot 3] At 00:05.267, the camera cuts to: (no description: write one in the image review) (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G5 · shots #12–#15 · 8.9s**

- reference images: source frames of shots #12, #13, #14, #15 (subtitles erased)
- reference audio: music stem `stems/music.wav` (or your replacement track at the same BPM)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, neutral tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:02.633, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
[Shot 3] At 00:04.533, the camera cuts to: (no description: write one in the image review) (composition: <Picture 3>)
[Shot 4] At 00:07.966, the camera cuts to: (no description: write one in the image review) (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G6 · shots #16, #17 · 5.6s**

- reference images: source frames of shots #16, #17 (subtitles erased)
- reference audio: music stem `stems/music.wav` (or your replacement track at the same BPM)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, neutral tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:01.667, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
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

- Part 1: shots #18 (49.2–50.7s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- gradients / colour fields: CSS linear / radial gradients, or a few large circles with filter: blur() drifting slowly; glass cards with backdrop-filter

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #18 | 49.2–50.7s | gradients / colour fields | (to fill from the images: what the elements form and how they move) | static frame, elements move inside it | ground #fbd19e · #f1c4a2 #a6aecd #d4bec0 #cf9775 · drawn #d17f58 #faf5f2 #9e5238 #412118 | — |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #18 | 49.2–50.7s | #edc4a8 | #d58e68, centre (0.50, 0.12), radius 0.32 | #bf714b #faf8f4 #3c2319 | 62 | 0.20 0.28 0.76 0.70 | zoom out 4%/s, turns clockwise 0.5°/s, pans (+0.4%, +0.6%)/s |

When built, score it with `rea-video compare original remake --scenes frames/scenes.json -o dir` (each side's drawn layer is taken against its own ground, so a new ground colour still compares) and fix the lowest-scoring scenes first, from `compare_worst.jpg`.

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

**Motion #18 49.2–50.7s (zoom in) · 3 events**

- Ground #fbd19e; other main colours #f1c4a2 #a6aecd #d4bec0 #cf9775; drawn layer #d17f58 #faf5f2 #9e5238 #412118
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 0%–100%, y 0%–42% · #9dabd1 · [crop](shots/shot_018_st_01.jpg)
- S2. never moves: shape / text block · x 43%–55%, y 42%–44% · #f4d7c0 · [crop](shots/shot_018_st_02.jpg)
- S3. never moves: horizontal line · x 0%–33%, y 69%–71% · #f6c38e · [crop](shots/shot_018_st_03.jpg)
- S4. never moves: horizontal line · x 67%–100%, y 69%–71% · #f6c38e · [crop](shots/shot_018_st_04.jpg)
- S5. never moves: horizontal line · x 0%–100%, y 99%–100% · #fddba7 · [crop](shots/shot_018_st_05.jpg)
- [crop L1](shots/shot_018_ly_01.jpg) [crop L2](shots/shot_018_ly_02.jpg) · Continuous layer: 11% of the frame moves through the whole shot (x 11%–91%, y 22%–71%), e.g. drifting gradients, particle flow, breathing glow
1. 49.30–49.63s · middle (x 33%–60%, y 30%–36%) · appears, slides leftward, ease-in-out · #e07647 · [crop](shots/shot_018_el_01.jpg)
2. 49.43–49.77s · top (x 36%–60%, y 20%–28%) · appears, scales up, ease-in-out · #e8be63 · [crop](shots/shot_018_el_02.jpg)
3. 49.50–50.17s · middle (x 9%–91%, y 46%–59%) · changes, moves rightward, linear · #cc8f75 · [crop](shots/shot_018_el_03.jpg)
