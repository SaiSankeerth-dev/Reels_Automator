---
videomd: 1
part: timeline
shots: 18
tokens: 1140
---

# Timeline

One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
`story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).

```videomd-timeline
#01 0.0-2.1 | camera static | overlay graphic | made~ 3D render 48% · runner-up code / template render 17% | material~ rendered by the creator | remake AI generation / 3D render · G1 | flag low confidence
#02 2.1-7.3 | camera static | transition jump cut | overlay graphic | made~ 3D render 48% · runner-up AI-generated video 20% | material~ rendered by the creator | remake AI generation / 3D render · G1 | flag low confidence
#03 7.3-10.5 | camera static | transition wipe 0.4s | overlay graphic | made~ 3D render 46% · runner-up AI-generated video 18% | material~ rendered by the creator | remake AI generation / 3D render · G2 | flag low confidence
#04 10.5-11.4 | camera smooth move | transition jump cut | overlay graphic | made~ 3D render 32% · runner-up AI-generated video 28% | material~ rendered by the creator | remake AI generation / 3D render · G2 | flag low confidence
#05 11.4-15.9 | camera static | transition jump cut | overlay graphic | made~ 3D render 46% · runner-up AI-generated video 18% | material~ rendered by the creator | remake AI generation / 3D render · G2 | flag low confidence
#06 15.9-20.1 | camera static | transition jump cut | overlay graphic | made~ AI-generated video 30% · runner-up 3D render 23% | material~ AI-generated | remake AI generation · G3 | flag low confidence,to confirm
#07 20.1-22.6 | camera static | transition wipe 0.3s | overlay graphic | made~ 3D render 32% · runner-up AI-generated video 25% | material~ rendered by the creator | remake AI generation / 3D render · G3 | flag low confidence
#08 22.6-25.3 | camera static | transition jump cut | overlay graphic | made~ 3D render 47% · runner-up AI-generated video 18% | material~ rendered by the creator | remake AI generation / 3D render · G3 | flag low confidence
#09 25.3-28.9 | camera static | transition wipe 0.2s | overlay graphic | made~ 3D render 48% · runner-up AI-generated video 17% | material~ rendered by the creator | remake AI generation / 3D render · G4 | flag low confidence
#10 28.9-30.6 | camera static | overlay graphic | made~ 3D render 31% · runner-up AI-generated video 25% | material~ rendered by the creator | remake AI generation / 3D render · G4 | flag low confidence
#11 30.6-34.7 | camera static | overlay graphic | made~ 3D render 48% · runner-up AI-generated video 17% | material~ rendered by the creator | remake AI generation / 3D render · G4 | flag low confidence
#12 34.7-37.4 | camera static | transition jump cut | overlay graphic | made~ 3D render 46% · runner-up AI-generated video 18% | material~ rendered by the creator | remake AI generation / 3D render · G5 | flag low confidence
#13 37.4-39.3 | camera static | overlay graphic | made~ 3D render 37% · runner-up AI-generated video 21% | material~ rendered by the creator | remake AI generation / 3D render · G5 | flag low confidence
#14 39.3-42.7 | camera static | transition jump cut | overlay graphic | made~ AI-generated video 40% · runner-up live action 26% | material~ AI-generated | remake AI generation · G5 | flag low confidence,to confirm
#15 42.7-43.6 | camera static | transition jump cut | overlay graphic | made~ 3D render 47% · runner-up AI-generated video 17% | material~ rendered by the creator | remake AI generation / 3D render · G5 | flag low confidence
#16 43.6-45.3 | camera static | overlay graphic | made~ 3D render 47% · runner-up AI-generated video 17% | material~ rendered by the creator | remake AI generation / 3D render · G6 | flag low confidence
#17 45.3-49.2 | camera static | transition jump cut | overlay graphic | made~ 3D render 47% · runner-up AI-generated video 18% | material~ rendered by the creator | remake AI generation / 3D render · G6 | flag low confidence
#18 49.2-50.7 | camera static (subject moves) | transition zoom 0.6s | made~ code / template render 62% · runner-up 3D render 23% | material~ rendered by the creator | remake code render · Part 1
```
