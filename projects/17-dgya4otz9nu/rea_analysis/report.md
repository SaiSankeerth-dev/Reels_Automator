# How this video was made: DgYA4OTz9Nu.mp4

**How it was made**: Mixed production: 3D render 82% + AI-generated video 15% + code / template render 3%

- 0:50 · vertical 9:16 · 18 shots, 2.8s each on average
- Confidence 44%, based on: tool measurements
- ⚠️ **Nobody has looked at the picture yet**: live action / AI / 3D / code render come from pixel statistics only and are often wrong across the board after platform transcoding. Turn on a VLM or have an agent review the shots (`rea-video review`) before remaking from this report
- ⚠️ 21 points are uncertain, see “Open questions”

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | 3D render 15 shots (82%), AI-generated video 2 shots (15%), code / template render 1 shot (3%) | AI in 6 generations; screen recording / motion graphics in code |
| **Packaging** | SFX hits on: cut ×15 | export `packaging/timeline.json` for timeline alignment |
| **Sound** | voice, music (134 BPM, to confirm), 15 distinct effects (25 hits) | music: find a track with the same tempo and mood; effects: add from a library at the listed times |

## Content and structure

- The whole video's content was not analysed this time (needs AI image reading); subtitle text is under “Packaging layer”

- No narrative line this time (what each shot is doing in the story needs AI image reading); the “Picture” column of the shot list is a start

## Shot list

| # | Frame | Time | Picture | Camera | Made with |
|---|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 2.1s | — | static | 3D render |
| 2 | ![#2](shots/shot_002_first.jpg) | 0:02.1 · 5.2s | — | static | 3D render |
| 3 | ![#3](shots/shot_003_first.jpg) | 0:07.3 · 3.2s | — | static | 3D render |
| 4 | ![#4](shots/shot_004_first.jpg) | 0:10.5 · 0.9s | — | smooth move | 3D render |
| 5 | ![#5](shots/shot_005_first.jpg) | 0:11.4 · 4.5s | — | static | 3D render |
| 6 | ![#6](shots/shot_006_first.jpg) | 0:15.9 · 4.2s | — | static | AI-generated video |
| 7 | ![#7](shots/shot_007_first.jpg) | 0:20.1 · 2.4s | — | static | 3D render |
| 8 | ![#8](shots/shot_008_first.jpg) | 0:22.6 · 2.8s | — | static | 3D render |
| 9 | ![#9](shots/shot_009_first.jpg) | 0:25.3 · 3.6s | — | static | 3D render |
| 10 | ![#10](shots/shot_010_first.jpg) | 0:28.9 · 1.7s | — | static | 3D render |
| 11 | ![#11](shots/shot_011_first.jpg) | 0:30.6 · 4.1s | — | static | 3D render |
| 12 | ![#12](shots/shot_012_first.jpg) | 0:34.7 · 2.6s | — | static | 3D render |
| 13 | ![#13](shots/shot_013_first.jpg) | 0:37.4 · 1.9s | — | static | 3D render |
| 14 | ![#14](shots/shot_014_first.jpg) | 0:39.3 · 3.4s | — | static | AI-generated video |
| 15 | ![#15](shots/shot_015_first.jpg) | 0:42.7 · 0.9s | — | static | 3D render |
| 16 | ![#16](shots/shot_016_first.jpg) | 0:43.6 · 1.7s | — | static | 3D render |
| 17 | ![#17](shots/shot_017_first.jpg) | 0:45.3 · 4.0s | — | static | 3D render |
| 18 | ![#18](shots/shot_018_first.jpg) | 0:49.2 · 1.5s | — | static (subject moves) | code / template render |

## Cast, scenes and props

- No cast extracted this time (needs AI image reading); shots where the face detector saw a face (person or character): #4, #6, #7, #10, #13, #14

## Sound

**Voice**

- male-leaning
- Source: to confirm
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window; follow each line's delivery in the script, add tone tags only on the lines where the emotion turns, and write lines the way they are spoken (pauses, fillers), not as written copy

**Music**

- Tempo: 134 BPM; A minor; cuts land on the beat; ending: ends_with_video
- Source: to confirm
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (25 hits, 15 distinct sounds)

<details class="ref"><summary>all 15 distinct effects (with audio)</summary>

| Sound | Listen | Type | Times used | At | On screen |
|---|---|---|---|---|---|
| F1 | [listen](sfx/sfx_01.wav) | ding | 3 | 0.5s, 3.5s, 39.3s | cut |
| F2 | [listen](sfx/sfx_02.wav) | other | 1 | 2.2s | cut |
| F3 | [listen](sfx/sfx_03.wav) | ding | 6 | 5.8s, 19.3s, 25.4s, 31.9s, 42.8s, 45.3s | cut |
| F4 | [listen](sfx/sfx_04.wav) | ding | 2 | 7.4s, 14.6s | cut |
| F5 | [listen](sfx/sfx_05.wav) | ding | 1 | 9.4s | — |
| F6 | [listen](sfx/sfx_06.wav) | whoosh | 1 | 11.5s | cut |
| F7 | [listen](sfx/sfx_07.wav) | whoosh | 1 | 13.4s | — |
| F8 | [listen](sfx/sfx_08.wav) | ding | 3 | 16.0s, 20.2s, 49.2s | cut |
| F9 | [listen](sfx/sfx_09.wav) | pop | 1 | 22.6s | cut |
| F10 | [listen](sfx/sfx_10.wav) | pop | 1 | 27.3s | — |
| F11 | [listen](sfx/sfx_11.wav) | whoosh | 1 | 28.2s | — |
| F12 | [listen](sfx/sfx_12.wav) | click | 1 | 30.7s | cut |
| F13 | [listen](sfx/sfx_13.wav) | pop | 1 | 34.8s | cut |
| F14 | [listen](sfx/sfx_14.wav) | pop | 1 | 37.4s | cut |
| F15 | [listen](sfx/sfx_15.wav) | ding | 1 | 43.7s | cut |

</details>

- Remake: play each sound, find a similar one in your editor's library and place it at the times under “At”

**Listen to the tracks**

- voice: [stems/vocals.wav](stems/vocals.wav)
- music: [stems/music.wav](stems/music.wav)

<details class="ref"><summary>Sound measurements and evidence</summary>

![audio](audio.png)

- Loudness -17.2 dBFS, peak -0.7 dBFS
- each clip carries its own sound (background jumps 16.9dB at cuts vs 9.9dB within shots)
- Voice on 49% of the duration, pitch about 133.6Hz
- Voice source: to confirm (TTS voice-over 43%, human recording 43%, native dialogue from the AI video model 14%)
- tempo may also be 67.1/268.5 BPM; music on 69% of the duration (1.5–50.0s); section changes at 7.0s, 11.5s, 25.0s, 29.5s, 36.5s, 43.0s; 59% of cuts land on a beat (chance: about 22%)
- Music source: to confirm (stock library music 52%, AI-generated music 30%, well-known song 17%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - The voice is speech / narration, not singing (sustained-pitch ratio 0.08): a regular "voice-over + music bed" video
  - Music and video end together: edited to length or custom-made (either source possible, weak evidence)
  - Nothing about this track beyond the format prior and weak cues like the ending (no source heard, no platform music tag): source to confirm; an AI-generated bed cannot be told from a library bed here
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song

</details>

## Open questions

- The VLM did not run (No VLM; live action / AI / 3D are told apart from pixel statistics only, so confidence is limited. An agent that can see images: run rea-video review, look at each shot and merge with apply-review; otherwise configure a VLM: set GEMINI_API_KEY to use Gemini directly; for another multimodal model (GPT-4o, Doubao, Qwen-VL...), set REA_VLM_BASE_URL, REA_VLM_API_KEY and REA_VLM_MODEL. Then rerun with --vlm): live action / AI / 3D is decided by signal forensics alone; configure a multimodal model and rerun with --vlm, or have an agent review the frames
- Shot #1 (0.0–2.1s): 3D render at only 48% confidence, runner-up code / template render
- Shot #2 (2.1–7.3s): 3D render at only 48% confidence, runner-up AI-generated video
- Shot #3 (7.3–10.5s): 3D render at only 46% confidence, runner-up AI-generated video
- Shot #4 (10.5–11.4s): 3D render at only 32% confidence, runner-up AI-generated video
- Shot #5 (11.4–15.9s): 3D render at only 46% confidence, runner-up AI-generated video
- Shot #6 (15.9–20.1s): AI or live action, to confirm: no 24fps-source duplicate frames and no AIGC / generator label, so the AI call rests on a clean picture with little sensor noise; live footage downloaded from a platform or re-compressed looks the same, needs an image reader
- Shot #7 (20.1–22.6s): 3D render at only 32% confidence, runner-up AI-generated video
- Shot #8 (22.6–25.3s): 3D render at only 47% confidence, runner-up AI-generated video
- Shot #9 (25.3–28.9s): 3D render at only 48% confidence, runner-up AI-generated video
- Shot #10 (28.9–30.6s): 3D render at only 31% confidence, runner-up AI-generated video
- Shot #11 (30.6–34.7s): 3D render at only 48% confidence, runner-up AI-generated video
- Shot #12 (34.7–37.4s): 3D render at only 46% confidence, runner-up AI-generated video
- Shot #13 (37.4–39.3s): 3D render at only 37% confidence, runner-up AI-generated video
- Shot #14 (39.3–42.7s): AI or live action, to confirm: no 24fps-source duplicate frames and no AIGC / generator label, so the AI call rests on a clean picture with little sensor noise; live footage downloaded from a platform or re-compressed looks the same, needs an image reader
- Shot #15 (42.7–43.6s): 3D render at only 47% confidence, runner-up AI-generated video
- Shot #16 (43.6–45.3s): 3D render at only 47% confidence, runner-up AI-generated video
- Shot #17 (45.3–49.2s): 3D render at only 47% confidence, runner-up AI-generated video
- No AI listened to the soundtrack: real voice versus TTS is inferred from the waveform; the effects were found on the separated effects track and their types are estimated from the sound. Play the stems and each effect under “Sound” to check
- music source to confirm: most likely stock library music (52%); how to check is under “Sound”
- voice source to confirm: most likely TTS voice-over (43%); how to check is under “Sound”

# Part two · Remake plan

Planned for **MiniMax H3 / H3 Max**: ≤15 s per call, several shots per call, takes reference video (3 clips, ≤15 s in all), ≤9 reference images, first / last frame, native sound. Name another model and the split, lengths and prompts are redone for it.

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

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

### AI generation

**6 generations, 49 s in total**

> ⚠️ G1, G2, G3, G4, G5, G6: the prompts are the tool's drafts, already in MiniMax H3 / H3 Max's layout. Check them against the model's conventions and good prompts for similar shots, then put the finals into `remake/prompts.json`; `rea-video plan` then checks the format.

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #1, #2 | 0.0–7.3s | generate 8s, trim to 7.3s | reference images + reference audio |
| G2 | #3–#5 | 7.3–15.9s | 8.6s | reference images + reference audio |
| G3 | #6–#8 | 15.9–25.3s | generate 10s, trim to 9.4s | reference images + reference audio |
| G4 | #9–#11 | 25.3–34.7s | generate 10s, trim to 9.4s | reference images + reference audio |
| G5 | #12–#15 | 34.7–43.6s | 8.9s | reference images + reference audio |
| G6 | #16, #17 | 43.6–49.2s | 5.6s | reference images + reference audio |

<details class="ref"><summary>Why it is split this way</summary>

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture; the voice was recorded by a person: record it separately and mix it in rather than having the video model speak, so copy and timing stay editable

</details>

<details><summary>Frames to make first (17)</summary>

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

</details>

<details><summary>G1 · shots #1, #2 · 7.3s</summary>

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

</details>

<details><summary>G2 · shots #3–#5 · 8.6s</summary>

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

</details>

<details><summary>G3 · shots #6–#8 · 9.4s</summary>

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

</details>

<details><summary>G4 · shots #9–#11 · 9.4s</summary>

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

</details>

<details><summary>G5 · shots #12–#15 · 8.9s</summary>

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

</details>

<details><summary>G6 · shots #16, #17 · 5.6s</summary>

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

<details class="ref"><summary>Motion #18 49.2–50.7s (zoom in) · 3 events</summary>

![#18 49.2–50.7s (zoom in)](shots/shot_018_strip.jpg)

- Ground #fbd19e; other main colours #f1c4a2 #a6aecd #d4bec0 #cf9775; drawn layer #d17f58 #faf5f2 #9e5238 #412118
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#18 49.2–50.7s (zoom in)](shots/shot_018_elements.jpg)

- S1. never moves: shape / text block · x 0%–100%, y 0%–42% · #9dabd1 · [crop](shots/shot_018_st_01.jpg)
- S2. never moves: shape / text block · x 43%–55%, y 42%–44% · #f4d7c0 · [crop](shots/shot_018_st_02.jpg)
- S3. never moves: horizontal line · x 0%–33%, y 69%–71% · #f6c38e · [crop](shots/shot_018_st_03.jpg)
- S4. never moves: horizontal line · x 67%–100%, y 69%–71% · #f6c38e · [crop](shots/shot_018_st_04.jpg)
- S5. never moves: horizontal line · x 0%–100%, y 99%–100% · #fddba7 · [crop](shots/shot_018_st_05.jpg)
- [crop L1](shots/shot_018_ly_01.jpg) [crop L2](shots/shot_018_ly_02.jpg) · Continuous layer: 11% of the frame moves through the whole shot (x 11%–91%, y 22%–71%), e.g. drifting gradients, particle flow, breathing glow
1. 49.30–49.63s · middle (x 33%–60%, y 30%–36%) · appears, slides leftward, ease-in-out · #e07647 · [crop](shots/shot_018_el_01.jpg)
2. 49.43–49.77s · top (x 36%–60%, y 20%–28%) · appears, scales up, ease-in-out · #e8be63 · [crop](shots/shot_018_el_02.jpg)
3. 49.50–50.17s · middle (x 9%–91%, y 46%–59%) · changes, moves rightward, linear · #cc8f75 · [crop](shots/shot_018_el_03.jpg)

</details>

### Edit

- Cut in the order and lengths of the shot list
- Rhythm: 2.8s per shot; transitions cut×4, jump cut×9, wipe×3, zoom transition×1

**Transitions**

| Time | Into shot | Transition |
|---|---|---|
| 7.2–7.6s | #3 | wipe, upwards, 0.4s |
| 20.1–20.5s | #7 | wipe, upwards, 0.3s |
| 25.3–25.6s | #9 | wipe, upwards, 0.2s |
| 49.2–49.8s | #18 | zoom transition, 0.6s |

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:02.133 · 3D render + code / editor overlays (static graphics)</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium shot; left of centre; key light frontal (from the camera side; both sides of the subject about equally bright); hard light (sharp shadow edge); neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 48%, code / template render 17%, AI-generated video 17% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 32% flat colour blocks, 95% of pixels use only 125 colours, 48% axis-aligned edges
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#2 00:02.133–00:07.300 · 3D render + code / editor overlays (static graphics)</summary>

![shot_002](shots/shot_002.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; left of centre; key light frame left, three-quarter front; soft light (wide lit-to-shadow ramp); neutral tone
- Motion beats within the shot: 3.43s

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 48%, AI-generated video 20%, live action 14% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#3 00:07.300–00:10.467 · 3D render + code / editor overlays (static graphics)</summary>

![shot_003](shots/shot_003.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; key light frame left (side light); soft light (wide lit-to-shadow ramp); neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 46%, AI-generated video 18%, code / template render 16% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#4 00:10.467–00:11.367 · 3D render + code / editor overlays (static graphics)</summary>

![shot_004](shots/shot_004.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; left of centre; key light frame left, three-quarter front; unclear; neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 31%, AI-generated video 28%, live action 20% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Low-light shot: 59% of the frame is near-black but grainy (not a solid fill), flat blocks cover only 12% of the lit part, and there is a face: the flat blocks / small palette come from crushed shadows, not counted as rendered texture
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#5 00:11.367–00:15.900 · 3D render + code / editor overlays (static graphics)</summary>

![shot_005](shots/shot_005.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; left of centre; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (wide lit-to-shadow ramp); neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 46%, AI-generated video 18%, code / template render 17% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#6 00:15.900–00:20.133 · AI-generated video + code / editor overlays (static graphics)</summary>

![shot_006](shots/shot_006.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; left of centre; key light frame left, three-quarter front; soft light (wide lit-to-shadow ramp); neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: AI-generated video 30%, 3D render 23%, live action 21% (deterministic)
- ⚠️ To confirm: AI or live action, to confirm: no 24fps-source duplicate frames and no AIGC / generator label, so the AI call rests on a clean picture with little sensor noise; live footage downloaded from a platform or re-compressed looks the same, needs an image reader
- Material: AI-generated
- Basis (tool measurements, not necessarily visible to the eye):
  - Low-light shot: 54% of the frame is near-black but grainy (not a solid fill), flat blocks cover only 6% of the lit part, and there is a face: the flat blocks / small palette come from crushed shadows, not counted as rendered texture
  - Photographic texture: noise σ=0.09, 167 colours, 26% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps
  - 100% of sampled frames show a frontal face on a fixed camera, voice on the audio track

- Remake: Source is AI-generated: remake it with a video model; which shots share a call and what it is fed (the source clip, keyframes or first / last frames) depend on the chosen model, see the generation units in the remake plan

</details>

<details class="ref"><summary>#7 00:20.133–00:22.567 · 3D render + code / editor overlays (static graphics)</summary>

![shot_007](shots/shot_007.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; key light frame left, three-quarter front; hard light (sharp shadow edge); neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 32%, AI-generated video 25%, live action 17% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Low-light shot: 55% of the frame is near-black but grainy (not a solid fill), flat blocks cover only 14% of the lit part, and there is a face: the flat blocks / small palette come from crushed shadows, not counted as rendered texture
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps
  - 67% of sampled frames show a frontal face on a fixed camera, voice on the audio track

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#8 00:22.567–00:25.333 · 3D render + code / editor overlays (static graphics)</summary>

![shot_008](shots/shot_008.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; key light frame left, three-quarter front; hard light (sharp shadow edge); neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 47%, AI-generated video 18%, code / template render 17% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#9 00:25.333–00:28.900 · 3D render + code / editor overlays (static graphics)</summary>

![shot_009](shots/shot_009.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (wide lit-to-shadow ramp); neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 48%, AI-generated video 17%, code / template render 17% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 33% flat colour blocks, 95% of pixels use only 149 colours, 49% axis-aligned edges
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#10 00:28.900–00:30.600 · 3D render + code / editor overlays (static graphics)</summary>

![shot_010](shots/shot_010.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; left of centre; key light frame left, three-quarter front; medium-soft; neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 31%, AI-generated video 25%, live action 18% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Low-light shot: 46% of the frame is near-black but grainy (not a solid fill), flat blocks cover only 14% of the lit part, and there is a face: the flat blocks / small palette come from crushed shadows, not counted as rendered texture
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps
  - 100% of sampled frames show a frontal face on a fixed camera, voice on the audio track

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#11 00:30.600–00:34.733 · 3D render + code / editor overlays (static graphics)</summary>

![shot_011](shots/shot_011.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (wide lit-to-shadow ramp); neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 48%, AI-generated video 17%, code / template render 17% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 32% flat colour blocks, 95% of pixels use only 143 colours, 50% axis-aligned edges
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#12 00:34.733–00:37.367 · 3D render + code / editor overlays (static graphics)</summary>

![shot_012](shots/shot_012.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 46%, AI-generated video 18%, code / template render 16% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#13 00:37.367–00:39.267 · 3D render + code / editor overlays (static graphics)</summary>

![shot_013](shots/shot_013.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; left of centre; key light frame left, three-quarter front; medium-soft; neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 37%, AI-generated video 21%, live action 15% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Low-light shot: 51% of the frame is near-black but grainy (not a solid fill), flat blocks cover only 16% of the lit part, and there is a face: the flat blocks / small palette come from crushed shadows, not counted as rendered texture
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps
  - 100% of sampled frames show a frontal face on a fixed camera, voice on the audio track

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#14 00:39.267–00:42.700 · AI-generated video + code / editor overlays (static graphics)</summary>

![shot_014](shots/shot_014.jpg)

**Visible on screen** (check against the frames)
- Framing / light: close-up; centred; key light frame left, three-quarter front; medium-soft; neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: AI-generated video 40%, live action 26%, 3D render 19% (deterministic)
- ⚠️ To confirm: AI or live action, to confirm: no 24fps-source duplicate frames and no AIGC / generator label, so the AI call rests on a clean picture with little sensor noise; live footage downloaded from a platform or re-compressed looks the same, needs an image reader
- Material: AI-generated
- Basis (tool measurements, not necessarily visible to the eye):
  - Low-light shot: 55% of the frame is near-black but grainy (not a solid fill), flat blocks cover only 17% of the lit part, and there is a face: the flat blocks / small palette come from crushed shadows, not counted as rendered texture
  - A face covers 11% of the frame and appears in 50% of sampled frames: a close-up of a person, flat colour blocks mostly come from walls / clothing, rendered-texture cues down-weighted
  - Photographic texture: noise σ=0.05, 124 colours, 31% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: Source is AI-generated: remake it with a video model; which shots share a call and what it is fed (the source clip, keyframes or first / last frames) depend on the chosen model, see the generation units in the remake plan

</details>

<details class="ref"><summary>#15 00:42.700–00:43.600 · 3D render + code / editor overlays (static graphics)</summary>

![shot_015](shots/shot_015.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; key light frontal (from the camera side; both sides of the subject about equally bright); medium-soft; warm tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 47%, AI-generated video 17%, code / template render 16% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 30% flat colour blocks, 95% of pixels use only 161 colours, 52% axis-aligned edges
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#16 00:43.600–00:45.267 · 3D render + code / editor overlays (static graphics)</summary>

![shot_016](shots/shot_016.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); warm tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 47%, AI-generated video 17%, code / template render 16% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#17 00:45.267–00:49.233 · 3D render + code / editor overlays (static graphics)</summary>

![shot_017](shots/shot_017.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium shot; centred; key light frame left, three-quarter front; soft light (wide lit-to-shadow ramp); neutral tone

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 47%, AI-generated video 18%, code / template render 17% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 31% flat colour blocks, 95% of pixels use only 138 colours, 50% axis-aligned edges
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): typical of straight-from-phone footage, generators mostly output 24fps

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#18 00:49.233–00:50.733 · code / template render</summary>

![shot_018](shots/shot_018.jpg)

**Visible on screen** (check against the frames)
- No image description (no VLM or agent image review in this run)

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 62%, 3D render 23%, AI-generated video 8% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The picture is smooth colour gradients with almost no material texture (4% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 69% flat colour blocks, 95% of pixels use only 29 colours, 33% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.53) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

### Metadata clues

- Encoder: `Lavf63.1.102`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D needs image reading (a VLM or an AI assistant's review), and a look at the frames yourself.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; the package for models starts at `VIDEO.md`.

---

Made with [REA-VIDEO](https://github.com/JuneYaooo/rea-video) · https://github.com/JuneYaooo/rea-video
