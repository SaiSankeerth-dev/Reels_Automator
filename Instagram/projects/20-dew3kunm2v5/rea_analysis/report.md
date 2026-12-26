# How this video was made: DeW3kuNM2v5.mp4

**How it was made**: Mixed production: 3D render 94% + AI-generated video 6%

- 1:24 · vertical 9:16 · 16 shots, 5.3s each on average
- Confidence 52%, based on: tool measurements
- ⚠️ **Nobody has looked at the picture yet**: live action / AI / 3D / code render come from pixel statistics only and are often wrong across the board after platform transcoding. Turn on a VLM or have an agent review the shots (`rea-video review`) before remaking from this report
- ⚠️ 12 points are uncertain, see “Open questions”

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | 3D render 15 shots (94%), AI-generated video 1 shot (6%) | AI in 9 generations |
| **Packaging** | graphic | export `packaging/timeline.json` for timeline alignment |
| **Sound** | voice（TTS voice-over） | voice: TTS voice-over |

## Content and structure

- The whole video's content was not analysed this time (needs AI image reading); subtitle text is under “Packaging layer”

- No narrative line this time (what each shot is doing in the story needs AI image reading); the “Picture” column of the shot list is a start

## Shot list

| # | Frame | Time | Picture | Camera | Made with |
|---|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 11.9s | — | smooth move | 3D render |
| 2 | ![#2](shots/shot_002_first.jpg) | 0:11.9 · 2.8s | — | smooth move | 3D render |
| 3 | ![#3](shots/shot_003_first.jpg) | 0:14.7 · 4.5s | — | static | 3D render |
| 4 | ![#4](shots/shot_004_first.jpg) | 0:19.2 · 4.2s | — | static | 3D render |
| 5 | ![#5](shots/shot_005_first.jpg) | 0:23.4 · 26.5s | — | smooth move | 3D render |
| 6 | ![#6](shots/shot_006_first.jpg) | 0:49.9 · 10.9s | — | smooth move | 3D render |
| 7 | ![#7](shots/shot_007_first.jpg) | 1:00.8 · 1.5s | — | smooth move | 3D render |
| 8 | ![#8](shots/shot_008_first.jpg) | 1:02.3 · 4.3s | — | static (subject moves) | 3D render |
| 9 | ![#9](shots/shot_009_first.jpg) | 1:06.7 · 0.8s | — | smooth move | 3D render |
| 10 | ![#10](shots/shot_010_first.jpg) | 1:07.4 · 5.2s | — | smooth move | AI-generated video |
| 11 | ![#11](shots/shot_011_first.jpg) | 1:12.6 · 1.1s | — | smooth move | 3D render |
| 12 | ![#12](shots/shot_012_first.jpg) | 1:13.7 · 0.8s | — | smooth move | 3D render |
| 13 | ![#13](shots/shot_013_first.jpg) | 1:14.5 · 2.3s | — | smooth move | 3D render |
| 14 | ![#14](shots/shot_014_first.jpg) | 1:16.8 · 2.8s | — | smooth move | 3D render |
| 15 | ![#15](shots/shot_015_first.jpg) | 1:19.7 · 4.0s | — | smooth move | 3D render |
| 16 | ![#16](shots/shot_016_first.jpg) | 1:23.7 · 0.8s | — | static | 3D render |

## Cast, scenes and props

- No cast extracted this time (needs AI image reading)

## Sound

**Voice**

- male-leaning
- Source: TTS voice-over
- Remake: TTS voice-over: CapCut text-to-speech or another TTS tool, with a similar voice and pace

**Listen to the tracks**

- voice: [stems/vocals.wav](stems/vocals.wav)

<details class="ref"><summary>Sound measurements and evidence</summary>

![audio](audio.png)

- Loudness -16.9 dBFS, peak -0.4 dBFS
- sound runs across cuts, laid in post as one bed (background changes 10.0dB at cuts vs 12.1dB within shots)
- Voice on 73% of the duration, pitch about 101.6Hz
- Voice source: TTS voice-over (TTS voice-over 64%, human recording 27%, native dialogue from the AI video model 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)

</details>

## Open questions

- The VLM did not run (No VLM; live action / AI / 3D are told apart from pixel statistics only, so confidence is limited. An agent that can see images: run rea-video review, look at each shot and merge with apply-review; otherwise configure a VLM: set GEMINI_API_KEY to use Gemini directly; for another multimodal model (GPT-4o, Doubao, Qwen-VL...), set REA_VLM_BASE_URL, REA_VLM_API_KEY and REA_VLM_MODEL. Then rerun with --vlm): live action / AI / 3D is decided by signal forensics alone; configure a multimodal model and rerun with --vlm, or have an agent review the frames
- Shot #1 (0.0–11.9s): 3D render at only 55% confidence, runner-up code / template render
- Shot #4 (19.2–23.4s): 3D render at only 36% confidence, runner-up live action
- Shot #5 (23.4–49.9s): 3D render at only 47% confidence, runner-up AI-generated video
- Shot #6 (49.9–60.8s): 3D render at only 49% confidence, runner-up AI-generated video
- Shot #8 (62.3–66.7s): 3D render at only 59% confidence, runner-up code / template render
- Shot #10 (67.4–72.6s): AI or live action, to confirm: only a sharpness rhythm, no duplicate frames (re-encodes leave it too) and no AIGC label, needs an image reader
- Shot #12 (73.7–74.5s): 3D render at only 54% confidence, runner-up AI-generated video
- Shot #13 (74.5–76.8s): 3D render at only 50% confidence, runner-up AI-generated video
- Shot #14 (76.8–79.7s): 3D render at only 52% confidence, runner-up AI-generated video
- Shot #16 (83.7–84.5s): 3D render at only 53% confidence, runner-up code / template render
- No AI listened to the soundtrack: real voice versus TTS is inferred from the waveform; the effects were found on the separated effects track and their types are estimated from the sound. Play the stems and each effect under “Sound” to check

# Part two · Remake plan

Planned for **MiniMax H3 / H3 Max**: ≤15 s per call, several shots per call, takes reference video (3 clips, ≤15 s in all), ≤9 reference images, first / last frame, native sound. Name another model and the split, lengths and prompts are redone for it.

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

This is a 3D / animation. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: one picture of your own for each of the 16 shots in the shot list
2. **Fill in the prompts**: this run had no image reading, so the shot descriptions in the units are empty; have the agent read the shots first
3. **Generate**: 9 calls (84 s), several shots each. Each shot gets one source frame for composition (subtitles erased, in `remake/refs/`), the swapped-in people, animals and products get reference images, and the prompt lists the shots in order
4. **Adapt the prompts to your model**: each unit's draft is already laid out in MiniMax H3 / H3 Max's shot, tag and audio format; refine it against the model's prompt guide before generating (or run `rea-video plan <folder> --rewrite-prompts`)
5. **Voice**: the original is TTS voice-over; record it yourself or use TTS
6. **Edit**: follow the order and lengths in the shot list; the original has 16 shots at 5.3s each; 10 transitions under “Edit”
7. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

### AI generation

**9 generations, 84 s in total**

> ⚠️ G1, G2, G3, G4, G5, G6, G7, G8: the prompts are the tool's drafts, already in MiniMax H3 / H3 Max's layout. Check them against the model's conventions and good prompts for similar shots, then put the finals into `remake/prompts.json`; `rea-video plan` then checks the format.

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #1 | 0.0–11.9s | 11.9s | reference images |
| G2 | #2, #3 | 11.9–19.2s | generate 8s, trim to 7.3s | reference images |
| G3 | #4 | 19.2–23.4s | generate 5s, trim to 4.2s | reference images |
| G4 | #5 | 23.4–49.9s | generate 14s, trim to 13.3s (2 calls) | reference images |
| G5 | #6 | 49.9–60.8s | 10.9s | reference images |
| G6 | #7, #8 | 60.8–66.7s | 5.9s | reference images |
| G7 | #9–#12 | 66.7–74.5s | 7.9s | reference images |
| G8 | #13–#16 | 74.5–84.5s | 10.0s | reference images |

<details class="ref"><summary>Why it is split this way</summary>

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable

</details>

<details><summary>Frames to make first (16)</summary>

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

- **#1 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#2 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject in the lower middle of the frame, camera pan / track
- **#3 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject in the lower middle of the frame
- **#4 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame
- **#5 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#6 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#7 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject in the lower middle of the frame, camera push-in
- **#8 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject in the lower middle of the frame
- **#9 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject in the lower right of the frame, camera pan / track
- **#10 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#11 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the lower middle of the frame, camera push-in
- **#12 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject centred in frame, camera push-in
- **#13 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#14 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#15 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#16 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame

</details>

<details><summary>G1 · shots #1 · 11.9s</summary>

- reference images: source frames of shots #1 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>G2 · shots #2, #3 · 7.3s</summary>

- reference images: source frames of shots #2, #3 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:02.800, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>G3 · shots #4 · 4.2s</summary>

- reference images: source frames of shots #4 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>G4 · shots #5 · 26.5s</summary>

- reference images: source frames of shots #5 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>G5 · shots #6 · 10.9s</summary>

- reference images: source frames of shots #6 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>G6 · shots #7, #8 · 5.9s</summary>

- reference images: source frames of shots #7, #8 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:01.533, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>G7 · shots #9–#12 · 7.9s</summary>

- reference images: source frames of shots #9, #10, #11, #12 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:00.750, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
[Shot 3] At 00:05.933, the camera cuts to: (no description: write one in the image review) (composition: <Picture 3>)
[Shot 4] At 00:07.033, the camera cuts to: (no description: write one in the image review) (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>G8 · shots #13–#16 · 10.0s</summary>

- reference images: source frames of shots #13, #14, #15, #16 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:02.317, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
[Shot 3] At 00:05.134, the camera cuts to: (no description: write one in the image review) (composition: <Picture 3>)
[Shot 4] At 00:09.151, the camera cuts to: (no description: write one in the image review) (composition: <Picture 4>)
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

### Edit

- Cut in the order and lengths of the shot list
- Rhythm: 5.3s per shot; transitions cut×5, dissolve×2, jump cut×1, spin transition×1, wipe×3, zoom transition×3

**Transitions**

| Time | Into shot | Transition |
|---|---|---|
| 11.8–12.0s | #2 | zoom transition, 0.2s |
| 19.2–20.0s | #4 | wipe, 0.8s |
| 23.4–23.6s | #5 | zoom transition, 0.2s |
| 49.8–49.9s | #6 | dissolve, 0.1s |
| 60.5–61.2s | #7 | wipe, 0.8s |
| 67.2–67.6s | #10 | spin transition, 0.4s |
| 73.7–73.7s | #12 | zoom transition |
| 74.4–74.6s | #13 | dissolve, 0.2s |
| 83.5–83.7s | #16 | wipe, downwards, 0.1s |

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:11.883 · 3D render</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); medium-soft; cool tone
- Motion beats within the shot: 1.43s, 8.22s

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 55%, code / template render 20%, AI-generated video 18% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 33% flat colour blocks, 95% of pixels use only 80 colours, 39% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#2 00:11.883–00:14.683 · 3D render + code / editor overlays (static graphics)</summary>

![shot_002](shots/shot_002.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium shot; centred; camera pan / track; key light frame right, three-quarter front; medium-soft; cool tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 60%, code / template render 21%, AI-generated video 12% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 44% flat colour blocks, 95% of pixels use only 16 colours, 28% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#3 00:14.683–00:19.200 · 3D render</summary>

![shot_003](shots/shot_003.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium shot; centred; key light frame right, three-quarter front; medium-soft; cool tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 70%, code / template render 20%, AI-generated video 3% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 37% flat colour blocks, 95% of pixels use only 36 colours, 47% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#4 00:19.200–00:23.383 · 3D render</summary>

![shot_004](shots/shot_004.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); cool tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 36%, live action 24%, AI-generated video 20% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Native 60fps with almost no duplicate frames: generators usually output 24/30fps, native high-frame-rate footage is mostly phone / camera captured

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#5 00:23.383–00:49.900 · 3D render</summary>

![shot_005](shots/shot_005.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); cool tone
- Motion beats within the shot: 24.23s, 25.73s, 26.83s, 33.70s, 43.22s

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 47%, AI-generated video 18%, live action 16% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Native 60fps with almost no duplicate frames: generators usually output 24/30fps, native high-frame-rate footage is mostly phone / camera captured

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#6 00:49.900–01:00.767 · 3D render</summary>

![shot_006](shots/shot_006.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (wide lit-to-shadow ramp); neutral tone
- Motion beats within the shot: 50.93s

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 49%, AI-generated video 17%, live action 15% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Native 60fps with almost no duplicate frames: generators usually output 24/30fps, native high-frame-rate footage is mostly phone / camera captured

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#7 01:00.767–01:02.300 · 3D render</summary>

![shot_007](shots/shot_007.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium shot; centred; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); hard light (sharp shadow edge); cool tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 66%, AI-generated video 14%, code / template render 14% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 40% flat colour blocks, 95% of pixels use only 40 colours, 29% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 6 frames, correlation 0.06) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#8 01:02.300–01:06.650 · 3D render</summary>

![shot_008](shots/shot_008.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium shot; centred; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); cool tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 59%, code / template render 18%, AI-generated video 16% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 40% flat colour blocks, 95% of pixels use only 46 colours, 27% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.09) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#9 01:06.650–01:07.400 · 3D render + code / editor overlays (static graphics)</summary>

![shot_009](shots/shot_009.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium shot; right of centre; camera pan / track; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (wide lit-to-shadow ramp); cool tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 64%, AI-generated video 15%, code / template render 13% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 39% flat colour blocks, 95% of pixels use only 40 colours, 21% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.19) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#10 01:07.400–01:12.583 · AI-generated video</summary>

![shot_010](shots/shot_010.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); medium-soft; neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: AI-generated video 49%, 3D render 34%, code / template render 7% (deterministic)
- ⚠️ To confirm: AI or live action, to confirm: only a sharpness rhythm, no duplicate frames (re-encodes leave it too) and no AIGC label, needs an image reader
- Material: AI-generated
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.14, 111 colours, 24% flat blocks
  - Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Source is AI-generated: remake it with a video model; which shots share a call and what it is fed (the source clip, keyframes or first / last frames) depend on the chosen model, see the generation units in the remake plan

</details>

<details class="ref"><summary>#11 01:12.583–01:13.683 · 3D render + code / editor overlays (static graphics)</summary>

![shot_011](shots/shot_011.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; right of centre; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); hard light (sharp shadow edge); cool tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 65%, AI-generated video 15%, code / template render 14% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 41% flat colour blocks, 95% of pixels use only 32 colours, 23% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#12 01:13.683–01:14.517 · 3D render + code / editor overlays (static graphics)</summary>

![shot_012](shots/shot_012.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium shot; centred; camera push-in; key light frame left, three-quarter front; medium-soft; neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 54%, AI-generated video 27%, code / template render 11% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.08) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#13 01:14.517–01:16.833 · 3D render</summary>

![shot_013](shots/shot_013.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); cool tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 50%, AI-generated video 23%, code / template render 21% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 41% flat colour blocks, 95% of pixels use only 139 colours, 43% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#14 01:16.833–01:19.650 · 3D render</summary>

![shot_014](shots/shot_014.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); medium-soft; cool tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 52%, AI-generated video 27%, code / template render 15% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 34% flat colour blocks, 95% of pixels use only 139 colours, 38% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.10) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#15 01:19.650–01:23.667 · 3D render + code / editor overlays (static graphics)</summary>

![shot_015](shots/shot_015.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera push-in; key light frame right, three-quarter front; soft light (wide lit-to-shadow ramp); cool tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 66%, code / template render 20%, AI-generated video 8% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 46% flat colour blocks, 95% of pixels use only 59 colours, 41% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.08) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#16 01:23.667–01:24.500 · 3D render</summary>

![shot_016](shots/shot_016.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; key light frame right, three-quarter front; medium-soft; cool tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 53%, code / template render 21%, AI-generated video 11% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 39% flat colour blocks, 95% of pixels use only 82 colours, 40% axis-aligned edges
  - Native 60fps with almost no duplicate frames: generators usually output 24/30fps, native high-frame-rate footage is mostly phone / camera captured

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

### Metadata clues

- Encoder: `Lavf63.1.100`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D needs image reading (a VLM or an AI assistant's review), and a look at the frames yourself.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; the package for models starts at `VIDEO.md`.

---

Made with [REA-VIDEO](https://github.com/JuneYaooo/rea-video) · https://github.com/JuneYaooo/rea-video
