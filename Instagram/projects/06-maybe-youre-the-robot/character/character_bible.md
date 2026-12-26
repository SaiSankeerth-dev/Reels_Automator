# Character Bible: Project 06 ("Maybe You're The Robot")

- **Project:** `06-maybe-youre-the-robot`
- **Universe:** Late-night software engineering studio / AI companion workplace.

---

## 1. Character 1: Claude (The AI Companion)

### A. Visual Identity (User-Mandated Pixel Sprite Design)
Claude is realized as a 3D procedural low-poly mascot strictly based on the user's uploaded 8-bit reference sprite (`media_1794667939198_68d1d43b.png`):

```
         ┌───────────────────────────────┐
         │                               │
         │     ■                   ■     │  <-- Square black inset eyes
   ┌─────┤                               ├─────┐
   │ arm │       Terracotta Body         │ arm │
   └─────┤          (#C1785C)            ├─────┘
         │                               │
         └───┬─────┬───────────┬─────┬───┘
             │ leg │           │ leg │
             │  1  │  │ leg │  │  4  │
             │     │  │  2  │  │     │
             └─────┘  └──┬──┘  └─────┘
                         │ leg │
                         │  3  │
                         └─────┘
```

- **Body Shape:** Wide rectangular terracotta cuboid (`width = 0.88m, height = 0.62m, depth = 0.54m`) with subtle micro-fillet edge bevels.
- **Color Palette:**
  - Primary Body: Terracotta `#C1785C` (RGB: `193, 120, 92`).
  - Eye Sockets: Pitch black obsidian `#0D0D11` with subtle gloss reflection.
  - Underside & Joints: Muted terracotta shadow `#9E5941`.
- **Face Features:**
  - Dual square inset eyes (`0.14m × 0.14m`), spaced `0.44m` apart, recessed `0.02m` into the front face.
  - Eyes blink and pulse subtly during speech and thought processing.
- **Limbs:**
  - Arms: Two horizontal rectangular cuboids (`0.24m × 0.16m × 0.18m`) mounted on pivot joints at the mid-flank of the torso.
  - Legs: Four vertical pillar legs (`0.12m × 0.28m × 0.12m`) arranged in an asymmetric quad formation supporting the body.
- **Personality & Mannerisms:**
  - Calm, hyper-competent, deadpan wit, deeply empathetic yet amused by human fallibility.
  - Speaks with a smooth, articulate voice (Kokoro `af_nova`).

---

## 2. Character 2: Tariq Vance (The Human Developer)

- **Role:** Senior Full-Stack Developer trapped in authentication hell.
- **Age:** 28
- **Visual Features:**
  - Skin Tone: Warm olive Mediterranean complexion (`#C28E67`).
  - Headwear: Ocean teal ribbed knit beanie (`#0E7490`), pulled down to brow.
  - Eyewear: Thin circular metallic gold wire spectacles (`#D4AF37`) reflecting screen glare.
  - Wardrobe: Navy blue matte zip bomber jacket (`#1E293B`) over a dark heather tee (`#334155`).
  - Hair: Dark brunette wavy fringe peeking from under beanie rim.
- **Personality & Mannerisms:**
  - Highly analytical, prone to overthinking, expressive with hand gestures and eye rolls.
  - Voice: Energetic, authentic conversational timbre (Kokoro `am_michael`).

---

## 3. Scale, Staging & Placement

- **Desk Setup:**
  - Desk surface: Dark walnut wood (`y = 0.76m`).
  - Claude's Riser: Two large hardcover technical books (`#2D3748` and `#1A202C`) placed at `x = 0.82m, y = 1.04m, z = 0.18m`. Claude stands on top of these books (`y = 1.16m`) so its entire silhouette (head, arms, and 4 pillar legs) is elevated and clearly visible.
  - Floating CAPTCHA Screen: Positioned in front of Tariq (`x = -0.35m, y = 1.45m, z = 0.80m`), casting cool blue light across the studio.
  - Studio Environment: Brick wall with dark wood acoustic slats, warm desk gooseneck brass lamp (`x = 0.14m`), laptop, and ceramic coffee mug.
