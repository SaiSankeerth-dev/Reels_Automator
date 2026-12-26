# PHASE 4 — VISUAL STORYBOARD & SHOT DESIGN

**Project:** `13-what-actually-is-git` ("What Actually Is Git?")  
**Total Shots:** 21 (`45.60s`, `1,368 frames @ 30fps`)  

## Key Storyboard Concept Frames
- **Concept 01 — OTS Whisper:** [scene_01_whisper_ots.png](file:///E:/AI_Videos/Instagram/projects/13-what-actually-is-git/storyboard/scene_reference_images/scene_01_whisper_ots.png)
- **Concept 02 — Wide Branch Reveal:** [scene_02_wide_branches_ui.png](file:///E:/AI_Videos/Instagram/projects/13-what-actually-is-git/storyboard/scene_reference_images/scene_02_wide_branches_ui.png)
- **Concept 03 — Wide Finale:** [scene_03_ending_great_question.png](file:///E:/AI_Videos/Instagram/projects/13-what-actually-is-git/storyboard/scene_reference_images/scene_03_ending_great_question.png)

---

## Camera Presets & Continuity Map (Three.js Stage Coordinates)
- **Keyboard Surface Plane:** `y = 0.00` (Matte sculpted beveled keycaps + trackpad deck).
- **Claude Clay Voxel:** `x = -0.56, y = 0.00, z = 0.22`, facing right toward Tariq (`rotY = +0.42 rad`).
- **Tariq Vance (Seated Cross-Knee):** `x = +0.58, y = 0.00, z = 0.18`, facing left toward Claude (`rotY = -0.46 rad`). Beanie top height `y = 1.88`.
- **Giant Glowing IDE Monitor:** `z = -1.35`, vertical span `y = 0.05` to `y = 4.65`, width `6.8m`.

| Shot | Dur | Camera Angle | Camera Movement | Char Position & Motion | Environment / Backdrop | Lighting & Palette | Sound | Transition | 3D / Visual Prompt Summary |
|---:|---:|:---|:---|:---|:---|:---|:---|:---|:---|
| 01 | 3.65s | `ots_tariq` (FOV 35°, past Claude's right flank) | Subtle forward drift (`0.08m`) | Tariq hunched slightly forward gesturing quietly; Claude OTS blurred left | Giant dark mechanical keycaps + out-of-focus IDE code window behind | Cool cyan rim (`#60A5FA`), warm key (`#FFBE76`), `#0B0E17` night | `L01` + key click | Hard cut | Stylized 3D OTS past foreground terracotta clay cube onto beanie-wearing dev with round gold glasses & neck headphones sitting on dark laptop keys |
| 02 | 2.65s | `claude_mcu` (FOV 34°, eye-level 3/4) | Micro push (`0.05m`) | Claude deadpan standing on 4 pillar legs, micro-blink | Blurred IDE sidebar & keyboard rows | Terracotta `#C87B55` lit warmly front-left | `L02` + chime | Hard cut | 3D MCU of terracotta pixel-block mascot on dark keycaps, two square black eyes, no antennae, bokeh IDE code screen behind |
| 03 | 2.25s | `ots_tariq` (FOV 35°) | Static w/ breath sway | Tariq slight defensive shrug, arms open slightly | Keycaps + IDE glow | Cool blue + warm key | `L03` + whoosh | Hard cut | Same OTS framing, Tariq shrugging defensively while seated on giant laptop keys |
| 04 | 1.25s | `claude_mcu` (FOV 33°) | Crisp static hold | Claude steady, tiny head tilt | Blurred IDE background | Terracotta warm highlight | `L04a` | Hard cut | Deadpan tight MCU on terracotta block mascot |
| 05 | 1.20s | `wide_stage` (FOV 44°, full laptop width) | Slight upward tilt reveal | Both tiny figures on giant keycaps | Giant IDE reveals **`commit e8a1c: "fix" (x300)`** alert strip | Screen cyan glow illuminates deck | `L04b` + key-press | Hard cut | Wide 9:16 shot revealing tiny Tariq and Claude on mechanical keys below glowing `"DONT_TOUCH"` code screen |
| 06 | 2.35s | `tariq_cu` (FOV 35°, generous headroom) | Subtle push (`0.06m`) | Tariq centered with teal beanie uncropped, squinting puzzled | Dark blurred monitor | Soft cool blue shadow, warm face key | `L05` | Hard cut | Clean vertical CU of Tariq Vance (teal beanie, curly fringe, gold glasses, neck headphones), puzzled expression |
| 07 | 2.50s | `claude_mcu` (FOV 34°) | Static | Claude subtle explanatory lean & mouth slit sync | Blurred IDE | Terracotta warm clay + cyan rim | `L06` | Hard cut | MCU of Claude explaining branches deadpan |
| 08 | 1.45s | `tariq_cu` (FOV 34°) | Crisp hold | Tariq quick double blink | Dark monitor bokeh | Moody blue/amber contrast | `L07` | Hard cut | Tight portrait of confused Tariq |
| 09 | 1.95s | `claude_mcu` (FOV 34°) | Micro tilt | Claude calm deadpan delivery | IDE screen starting subtle amber flash | Terracotta clay contrast | `L08` + UI pop | Hard cut | MCU of Claude delivering "thirty-one" deadpan |
| 10 | 1.90s | `wide_branches_ui` (FOV 46°, centered high) | Wide architectural hold | Both miniature figures small below massive branch list | **Branch Dropdown Open:** `* main`, `test-final`, `fix-plz`, `pls-work`, `broke-it-again`, `v9-backup`, `... 25 more` | Bright crisp UI slate & amber highlights | `L09` + glitch blip | Hard cut | Dramatic wide vertical shot showing chaotic branch list menu looming over tiny characters |
| 11 | 2.25s | `claude_mcu` (FOV 34°) | Static | Claude deadpan stare + subtle localhost pill on monitor | Terminal pill `localhost:3000` glowing softly behind | Cool cyan rim | `L10` | Hard cut | MCU of Claude explaining localhost |
| 12 | 1.90s | `tariq_cu` (FOV 33°) | Micro hold | Tariq stunned expression, mouth slightly tight | Dark background | Cool somber fill | `L11` + error blip | Hard cut | Tight emotional beat on stunned Tariq |
| 13 | 0.95s | `claude_stare` (FOV 32°) | Deadpan static | Claude stares silently, 1 deliberate square-eye blink | Still dark bokeh | Minimal ambient | Silent comedic beat | Hard cut | 0.95s comedic pause on blankly staring Claude |
| 14 | 3.05s | `tariq_warm_cu` (FOV 35°) | Slow empathetic push | Warm golden front light brightens Tariq as he confesses sincerely | Soft warm glow behind | Warm golden `#FFBE76` emotional shift | `L12` + warm pad | Hard cut | Warmly lit CU of Tariq confessing imposter syndrome |
| 15 | 2.65s | `claude_mcu` (FOV 34°) | Subtle lift | Claude cheerful arm-tab wave + soft mini-hop | Warm glowing IDE backdrop | Golden-coral bounce light | `L13` | Hard cut | Encouraging MCU of Claude waving stubby arm tab |
| 16 | 0.95s | `tariq_cu` (FOV 35°) | Quick beat | Tariq hopeful blink & gentle smile | Warm glow | Warm golden key light | `L14` | Hard cut | Hopeful Tariq reaction shot |
| 17 | 2.55s | `claude_mcu` (FOV 34°) | Gentle sway | Claude playful tilt & bounce | Warm IDE code glow | Warm coral/teal palette | `L15` + click | Hard cut | Playful Claude teasing docs readers |
| 18 | 2.55s | `ots_tariq` (FOV 35°) | Slight lean in | Humbled Tariq leans slightly closer toward Claude whispering | Giant dark keys & glowing screen | Cozy low-key night warmth | `L16` + soft riser | Hard cut | Intimate OTS return as Tariq asks to learn Git quietly |
| 19 | 2.20s | `ending_wide` (FOV 49° -> 51.5°) | Smooth wide pull-back | Tariq smiles relieved beside bouncing joyful Claude on keycaps | Giant IDE lights up warmly (`✓ build successful · git 101`) + **bold `"Great question!"`** frosted card | Bright warm golden celebratory halo | `L17` + sparkle chime | Hard cut | Wide celebratory beat showing miniature duo under `"DONT_TOUCH"` screen & `"Great question!"` title |
| 20 | 3.60s | `claude_cta_cu` (FOV 38°, 4th-wall angle) | Gentle push (`0.08m`) | Claude turns gently toward audience, stubby arm tab waving | CTA Endcard (`Comment GIT` / `Part 2 tomorrow 👀`) + dark bokeh monitor | Warm coral/gold accent light | `L18` + notification chime | Hard cut | 4th-wall close-up of Claude addressing viewers directly under CTA card |
| 21 | 1.95s | `tariq_scared_cu` (FOV 42°, generous upper CTA clearance) | Micro push | Wide-eyed nervous Tariq blinking under CTA card | Persistent CTA Endcard (`Comment GIT` / `Part 2 tomorrow 👀`) above beanie | Cool/warm contrast | `L19` | Crisp final hold | Tight scared reaction shot on Tariq ending the reel on a comedic CTA cliffhanger |
