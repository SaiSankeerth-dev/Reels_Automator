---
videomd: 1
part: timeline
shots: 11
tokens: 726
---

# Timeline

One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
`story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).

```videomd-timeline
#01 0.0-2.9 | camera static | overlay graphic | made~ 3D render 33% · runner-up AI-generated video 27% | material~ rendered by the creator | remake AI generation / 3D render · G1 | flag low confidence
#02 2.9-7.9 | camera smooth move | made~ AI-generated video 30% · runner-up 3D render 29% | material~ AI-generated | remake AI generation · G1 | flag low confidence,to confirm
#03 7.9-11.5 | camera smooth move | overlay graphic | made~ 3D render 38% · runner-up AI-generated video 23% | material~ rendered by the creator | remake AI generation / 3D render · G2 | flag low confidence
#04 11.5-12.8 | camera smooth move | overlay graphic | made~ AI-generated video 32% · runner-up 3D render 26% | material~ AI-generated | remake AI generation · G2 | flag low confidence,to confirm
#05 12.8-16.4 | camera static | overlay graphic | made~ 3D render 33% · runner-up AI-generated video 27% | material~ rendered by the creator | remake AI generation / 3D render · G2 | flag low confidence
#06 16.4-17.3 | camera smooth move | transition jump cut | overlay graphic | made~ live action 35% · runner-up 3D render 25% | material~ the user's real material (own footage or… | remake reshoot · S1 | flag low confidence
#07 17.3-21.1 | camera static | transition jump cut | overlay graphic | made~ 3D render 35% · runner-up AI-generated video 26% | material~ rendered by the creator | remake AI generation / 3D render · G3 | flag low confidence
#08 21.1-22.2 | camera smooth move | transition jump cut | overlay graphic | made~ AI-generated video 31% · runner-up 3D render 26% | material~ AI-generated | remake AI generation · G3 | flag low confidence,to confirm
#09 22.2-29.1 | camera static | transition jump cut | overlay graphic | made~ 3D render 33% · runner-up AI-generated video 28% | material~ rendered by the creator | remake AI generation / 3D render · G4 | flag low confidence
#10 29.1-32.3 | camera smooth move | transition jump cut | made~ 3D render 37% · runner-up AI-generated video 25% | material~ rendered by the creator | remake AI generation / 3D render · G5 | flag low confidence
#11 32.3-37.6 | camera static | made~ code / template render 42% · runner-up 3D render 32% | material~ rendered by the creator | remake code render · Part 1 | flag low confidence
```
