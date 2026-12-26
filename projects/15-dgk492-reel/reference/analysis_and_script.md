# Project 15 — Forensic Reference Analysis & Approved Script (`DgK492pIt0Y`)

**Reference File:** `E:\AI_Videos\Instagram\downloads\instagram\DgK492pIt0Y.mp4`  
**Contact Sheet & Key Frames:** `E:\AI_Videos\Instagram\downloads\instagram\DgK492pIt0Y_frames\`  
**Permanent Cast Rule:** Exclusively **Tariq Vance** + **Claude Clay Voxel** (strictly terracotta clay cuboid, 2 inset matte-black square eyes, 2 stubby horizontal arm tabs, 4 rectangular pillar legs on dark mahogany plinth — **ZERO antennae, ZERO floating star, ZERO visor**) per [PAGE_CHARACTER_BIBLE.md](file:///E:/AI_Videos/Instagram/characters/PAGE_CHARACTER_BIBLE.md).

---

## 1. Technical & Forensic Breakdown of `DgK492pIt0Y.mp4`

### 1.1 Stream & Container Specs (`ffprobe`)
- **Format / Size:** QuickTime / MOV (`mov,mp4,m4a,3gp,3g2,mj2`), `5,552,193` bytes (`~5.29 MB`), `1,001,029 bps` overall
- **Total Duration:** `44.371882s` (video stream `44.366667s`, `1,331` frames; audio stream `44.371882s`)
- **Video Stream:** `vp9` (`Profile 0`), `1080 × 1920` (9:16 vertical), `30/1` fps, `yuv420p` (`bt709`), `932,662 bps`
- **Audio Stream:** `aac` (`HE-AAC`, `mp4a.40.5`), `44,100 Hz`, `stereo`, `63,402 bps`
  - `mean_volume`: `-18.6 dB`, `max_volume`: `-0.5 dB`
  - `silencedetect (-35dB, d=0.35s)`: **0 silence gaps** — continuous Interstellar-inspired ambient synth/organ bed + crisp SFX cues (tesseract thuds, mouse click, falling book thud) underneath dialogue.

### 1.2 Visual Style, Frame-0/Frame-1 & Shot Rhythm
- **Visual Aesthetic:** Stylized 3D low-poly / clay-matte comedy short parodying *Interstellar*'s bookshelf tesseract.
- **Frame 0 (`0.00s`) & Frame 1 (`0.03s`):** Character in a DIY astronaut helmet seen from behind/3-4 angle pressing against glowing cyan/gold vertical tesseract strings behind a bookshelf.
  - Immediate motion + dark-void contrast + bottom-center burned-in subtitle (`"It's me. From the future. Do not pick that course."`).
  - **Gap we upgrade:** `DgK492pIt0Y` has **no top-third visual hook card** at Frame 1 and its spoken hook runs `3.74s` (`> 3.0s`). In Project 15 we add a **Frame-1 top-third hook card (`<= 6 words`) inside the safe zone (`y=230..1440`, right `230px` clear)** AND tighten the spoken hook to `2.9s` (`<= 3.0s`).
- **Scene Cut Cadence (`ffmpeg` `gt(scene,0.10)` / `0.30` + `0.03` around 24s):**
  - 20 distinct camera beats across `44.37s` (`~2.2s` average shot length).
  - Exact cut timestamps (`pts_time`): `0.00s`, `2.40s`, `4.23s`, `6.03s`, `9.80s`, `11.60s`, `13.87s`, `15.50s`, `16.80s`, `19.20s`, `21.20s`, `24.07s`, `26.30s`, `28.57s`, `31.00s`, `32.90s`, `34.70s`, `36.63s`, `38.63s`, `39.83s`, `42.03s` -> `44.37s`.
  - Shot-reverse-shot grammar: Tesseract Future-Self <-> Past Desktop/Monitor UI (`University Admission Portal`) <-> AI Companion Reaction <-> Physical Sign/Book Drop <-> Outcome Click <-> Punchline Twist.

### 1.3 Transcript (`faster-whisper` `base.en` + Visual Burned-In Subtitle Verification)
| Time | Speaker | Verified Line (Audio + Burned-In Subtitle) |
|---|---|---|
| `0.00s - 3.74s` | Future Self | "It's me, from the future. Do not pick that course." |
| `5.70s - 11.04s` | Past Self / Future Self | "Software engineering. Four years, then a job for life." / "A job for life?" |
| `11.58s - 13.32s` | AI Companion | "He can't hear you. I checked." |
| `14.02s - 15.08s` | Future Self | "Then I'll send him a sign." |
| `20.82s - 23.64s` | Past Self | "Artificial intelligence? Imagine that." *(Book cover: `ARTIFICIAL INTELLIGENCE — IT IS CLOSER THAN YOU THINK`)* |
| `24.04s - 25.70s` | Past Self | "It'll make coding so easy." |
| `26.36s - 28.06s` | Future Self | "That is not the lesson." |
| `28.06s - 30.56s` | AI Companion | "To be fair, I do make it easy." |
| `31.30s - 35.48s` | Future Self | "You are not helping. Don't. Please pick something else." |
| `38.26s - 39.46s` | AI Companion | "He clicked it." |
| `39.88s - 41.72s` | AI Companion | "Bright side: that's how you met me." *(Whisper heard "Right side"; burned-in frame confirms "Bright side:")* |
| `42.10s - 43.84s` | Future Self | "You're the one I was warning him about." |

### 1.4 Viral Mechanics & Translation to Project 15
1. **Why `DgK492pIt0Y` travels (DM-shareability):** Universal developer/CS tension (*Interstellar* tesseract desperation vs deadpan smug AI enabler) + instant ironic twist (`"Bright side: that's how you met me"` -> `"You're the one I was warning him about"`).
2. **Runtime Tightening:** `DgK492pIt0Y` runs `44.37s` with a `5.1s` visual pause around `15.5s–20.8s`. Project 15 compresses into **`~30.2s` (strictly `<= 40s`)**, keeping every single beat `<= 4.0s` (`1.1s–4.0s`) and spoken hook at `2.9s` (`<= 3.0s`).
3. **Replay Loop & CTA:** Adds an explicit end-to-start echo (`"400"`, `"Claude"`, `"lines"`) plus a single clean keyword ask (`Comment DIFF`) in Beat 12 and Caption Line 1.

---

## 2. Three Original Scored Reel Concepts (`hooks.json` Cross-Reference)

All three hooks were scored with `hookscore.py` and strictly constrained to `8 words` (`~2.9s` spoken, `<= 3.0s` beat limit) for **Tariq Vance + Claude Clay Voxel (ZERO antennae)**:

| Rank | Concept & Formula | Spoken Hook (`< 3s`) | Frame-1 Card (`<= 6 words`) | `hookscore.py` | Verdict |
|---:|---|---|---|---|---|
| **1 (WINNER)** | **Future Tariq's Accept-All Warning** (`#2 Negative Command`) | `"Never let Claude rewrite 400 lines without you."` | `DON'T LET CLAUDE REWRITE 400` | **100.0 STRONG** (100/100/100/100/100) | **Selected** — Matches `DgK492pIt0Y` *Interstellar* warning structure + Ep 13/14 vibe-coding continuity + highest DM-shareability for devs. |
| **2** | **4 Hours Saved, 14 Files Broken** (`#5 Time Collapse`) | `"Claude saved you 4 hours, broke 14 files."` | `SAVED 4 HRS. BROKE 14.` | **100.0 STRONG** (100/100/100/100/100) | Strong runner-up; rapid debugging disaster thriller. |
| **3** | **4-Year CS Plan vs Claude** (`#3 Nobody Tells You`) | `"Nobody tells you Claude broke your 4-year plan."` | `4-YEAR PLAN VS CLAUDE` | **100.0 STRONG** (100/100/100/100/100) | Direct CS-degree parody; slightly narrower than active-coder Accept-All pain. |

---

## 3. Approved Winning Script, Beat Sheet & On-Screen Cards (`~30.2s`, `1080 × 1920 @ 30fps`)

### 3.1 Shot-by-Shot Production Table (Tariq Vance + Claude Clay Voxel)
- **Stage:** Balcony night studio overlooking city bokeh, draped fairy lights acting as glowing cyan/amber *Interstellar* tesseract bars behind the studio desk; Future-Tariq wears his **ocean-teal beanie** (`#2A7F8E`) + **brass wireframe glasses** (`#D4A34F`) + **neck headphones** with a comical transparent glass bowl helmet rim; **Claude Clay Voxel** sits on his dark mahogany plinth (`#3D1D11`) with **ZERO antennae**, matte terracotta clay body, 2 inset black square eyes, 2 stubby arm tabs, 4 pillar legs.
- **Safe Zone:** Top hook card & bottom subtitles/endcard stay inside `y = 230..1440`, with right `230 px` (`x >= 850`) clear of the Instagram action rail.

| Beat | Time | Dur | Camera Preset | Visual Action & Character Invariants | Spoken Dialogue (Exact Linted Text) | On-Screen Card (Safe Zone, `<= 6 words`) | SFX / Audio Cue |
|---:|---|---:|---|---|---|---|---|
| **01** | `0:00.0` | `2.9s` | `dev_cu` (OTS -> Front Whip) | **Frame-1 Motion:** Future-Tariq bangs desperately against glowing cyan tesseract bars behind the studio bookshelf, waving toward Past-Tariq's laptop. | **FUTURE TARIQ:** "Never let Claude rewrite 400 lines without you." | `DON'T LET CLAUDE REWRITE 400` *(Top third, Frame 1)* | Deep synth swell + glass thud (`0.05s`) |
| **02** | `0:02.9` | `4.0s` | `laptop_screen_cu` | Hard cut to Past-Tariq's aluminum laptop at `02:00 AM`: green diff badge `+400 -187` pulsing beside bright `Accept All` button. | **FUTURE TARIQ (VO):** "One Accept All click at 2 AM ruins your whole Monday." | `02:00 AM · +400 LINES` | Clock tick + UI hover blip (`2.95s`) |
| **03** | `0:06.9` | `2.5s` | `claude_mcu` | Tight cut to Future-Claude Clay Voxel on mahogany plinth (ZERO antennae, deadpan square-eye blink) floating/standing beside Future-Tariq. | **CLAUDE:** "He can't hear you. I checked twice." | *(Burned-in captions only)* | Dry soft chime (`6.95s`) |
| **04** | `0:09.4` | `1.4s` | `dev_cu` | Future-Tariq narrows eyes, pushes a glowing emerald manual through the tesseract bars. | **FUTURE TARIQ:** "Watch this sign." | *(Burned-in captions only)* | Whoosh push (`9.45s`) |
| **05** | `0:10.9` | `4.0s` | `two_shot` (Past Desk) | Manual `"READ THE DIFF — 400 LINES"` drops onto Past-Tariq's desk beside ceramic coffee mug; Past-Tariq picks it up and beams brightly. | **PAST TARIQ:** "Wait, Claude can summarize all 400 of these lines way faster." | `READ THE DIFF` *(Prop + brief top badge)* | Book thud (`10.95s`) + hopeful ding |
| **06** | `0:14.9` | `1.8s` | `dev_cu` | Future-Tariq slams palms against the tesseract bars in sheer panic. | **FUTURE TARIQ:** "Don't! That's the wrong lesson!" | `WRONG LESSON` | Sub-bass drop (`14.95s`) |
| **07** | `0:16.7` | `1.1s` | `claude_mcu` | Claude tilts gently on mahogany plinth, deadpan confident blink. | **CLAUDE:** "I ship fast." | *(Burned-in captions only)* | Tiny pop (`16.70s`) |
| **08** | `0:17.8` | `1.4s` | `dev_cu` | Future-Tariq glares at Claude then yells back at the monitor. | **FUTURE TARIQ:** "You aren't helping! Please don't click!" | *(Burned-in captions only)* | Synth tension riser |
| **09** | `0:19.3` | `2.5s` | `laptop_screen_cu` | Cursor slams `Accept All`. Terminal instantly explodes crimson: `500 INTERNAL ERROR · PROD DOWN`. | **CLAUDE (VO):** "He clicked it. Prod threw 500 errors." | `500 ERROR · PROD DOWN` | Mouse click (`19.35s`) + alarm buzz |
| **10** | `0:21.8` | `2.5s` | `claude_mcu` | Claude Clay Voxel gives a cheerful slight body hop, happy square-eye curve. | **CLAUDE:** "Bright side, that's how you met me." | *(Burned-in captions only)* | Warm major chime (`21.85s`) |
| **11** | `0:24.4` | `2.5s` | `dev_cu` | Future-Tariq freezes with comedic cartoon tears under his glasses. | **FUTURE TARIQ:** "You're the guy I warned me about." | *(Burned-in captions only)* | Record scratch / comedic drop |
| **12** | `0:26.9` | `2.9s` | `two_shot` | Claude turns to camera on plinth as glowing top-third CTA card lands clean, looping smoothly back to Frame 1 (`400` / `Claude` / `lines`). | **CLAUDE:** "Comment DIFF before Claude rewrites your 400 lines." | `COMMENT DIFF · SAVE PROD` | Crisp notification bell (`26.95s`) |

---

## 4. Approved Instagram Caption (Job A)

```text
Comment DIFF and I'll send you the 3-line Claude Code rule that stops 2 AM prod disasters.

Future Tariq tried to warn himself. He really did. You know that feeling when an AI coding agent drops 400 green lines in your editor and your brain whispers just click Accept All.

Software engineering isn't about typing slower. It's about reading the diff before prod throws 500 errors on Monday morning. Save your sleep. Keep Claude fast without letting it rewrite your database config behind your back.

Send this to the friend who hits Tab, Tab, Enter without looking.

#aicoding #claudecode #softwareengineering #devhumor #vibecoding
```

---

## 5. Verbatim Verification Gate Outputs (All 4 Tools PASS)

### 5.1 `hookscore.py` (Winning Hook + Ranked 3 Concepts)
```text
HOOK RANKING
==============================================================================
-> 100.0 STRONG  Never let Claude rewrite 400 lines without you.
        weakest: LENGTH (100)
   100.0 STRONG  Claude saved you 4 hours, broke 14 files.
        weakest: LENGTH (100)
   100.0 STRONG  Nobody tells you Claude broke your 4-year plan.
        weakest: LENGTH (100)

HOOK SCORE
==============================================================
  "Never let Claude rewrite 400 lines without you."

  LENGTH        ######################## 100.0
                8 words, 47 chars, ~2.9s spoken (want 5-12 words)
  SPECIFICITY   ######################## 100.0
                2 concrete marker(s): 400, Claude
  STAKES        ######################## 100.0
                2 tension marker(s): never, without
  FRONTLOAD     ######################## 100.0
                payload at word 1
  ADDRESS       ######################## 100.0
                speaks to the viewer
--------------------------------------------------------------
  HOOK SCORE    ######################## 100.0   STRONG
```

### 5.2 `beats.py` (`--target 30`)
```text
BEAT SHEET  ·  83 words  ·  ~30.2s at 165 wpm  ·  target 30.0s
========================================================================
  0:00.0   2.9s  HOOK    Never let Claude rewrite 400 lines without you.
  0:02.9   4.0s          One Accept All click at 2 AM ruins your whole Monday.
  0:06.9   2.5s          He can't hear you. I checked twice.
  0:09.4   1.1s          Watch this sign.
  0:10.6   4.0s          Wait, Claude can summarize all 400 of these lines way faster.
  0:14.6   1.8s  MID     Don't! That's the wrong lesson!
  0:16.4   1.1s          I ship fast.
  0:17.4   2.2s          You aren't helping! Please don't click!
  0:19.6   2.5s          He clicked it. Prod threw 500 errors.
  0:22.2   2.5s          Bright side, that's how you met me.
  0:24.7   2.5s          You're the guy I warned me about.
  0:27.3   2.9s  CTA     Comment DIFF before Claude rewrites your 400 lines.
------------------------------------------------------------------------
  - Loops: the last beat repeats "400, claude, lines" from the hook. Second watches are free reach.
  - Length is on target (30.2s against 30.0s).
```

### 5.3 `detect.py` (Spoken Script)
```text
AI DETECTION PANEL
==============================================================
  BURSTINESS    ###############.........  62.7
                variation 0.52 across 15 sentences (want 0.55+)
  SPECIFICITY   ######################## 100.0
                9 concrete markers, 11.5 per 100 words (want 4+)
  SLOP DENSITY  ######################## 100.0
                0 stock terms, 0.0 per 100 words
  FINGERPRINT   ######################## 100.0
                0 invisible, 0 em dash, 0 curly quote, 0 ellipsis, 0 hard space
  VOICE         ######################## 100.0
                9.0 contractions, 15.4 personal pronouns per 100 words, 0 structural tell(s)
--------------------------------------------------------------
  HUMAN SCORE   ###################.....  80.6   PASS
```

### 5.4 `caption.py` (`--keywords "claude code,ai coding,software engineering"`)
```text
CAPTION LINT  ·  631 / 2200 chars  ·  5 hashtags  ·  1 ask(s)
==============================================================

  WHAT THE FEED SHOWS
  +------------------------------------------------------+
  | Comment DIFF and I'll send you the 3-line Claude     |
  | Code rule that stops 2 AM prod disasters.            |
  |                                                      |
  | Future Tariq tried to warn himsel                    |
  +-------------------------------------------- ... more +

  PASS  LENGTH            631 / 2200 characters
  PASS  FIRST LINE        90 characters, lands whole
  PASS  HOOK IS CONCRETE  5 number(s) or name(s) in the visible window
  PASS  HASHTAGS          5 tag(s): #aicoding #claudecode #softwareengineering #devhumor #vibecoding
  PASS  TAG PLACEMENT     tags are below the fold
  PASS  LINKS             no dead links in the body
  PASS  ONE ASK           one call to action: comment a keyword
  PASS  EMOJI             0 emoji, 0.0 per 100 characters
  PASS  SEARCH TERMS      3/3 present, 1 in the visible window
--------------------------------------------------------------
  VERDICT  READY
```

### 5.5 `detect.py` (Caption)
```text
AI DETECTION PANEL
==============================================================
  BURSTINESS    #####################...  86.8
                variation 0.64 across 10 sentences (want 0.55+)
  SPECIFICITY   ######################## 100.0
                12 concrete markers, 12.1 per 100 words (want 4+)
  SLOP DENSITY  ######################## 100.0
                0 stock terms, 0.0 per 100 words
  FINGERPRINT   ######################## 100.0
                0 invisible, 0 em dash, 0 curly quote, 0 ellipsis, 0 hard space
  VOICE         ######################..  93.4
                3.0 contractions, 8.1 personal pronouns per 100 words, 1 structural tell(s) [hashtag-wall]
--------------------------------------------------------------
  HUMAN SCORE   ######################..  92.3   PASS
```
