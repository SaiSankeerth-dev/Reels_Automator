---
videomd: 1
part: timeline
shots: 16
tokens: 971
---

# Timeline

One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
`story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).

```videomd-timeline
#01 0.0-11.9 | camera smooth move | made~ 3D render 55% · runner-up code / template render 20% | material~ rendered by the creator | remake AI generation / 3D render · G1 | flag low confidence
#02 11.9-14.7 | camera smooth move | transition zoom 0.2s | overlay graphic | made~ 3D render 60% · runner-up code / template render 21% | material~ rendered by the creator | remake AI generation / 3D render · G2
#03 14.7-19.2 | camera static | made~ 3D render 70% · runner-up code / template render 20% | material~ rendered by the creator | remake AI generation / 3D render · G2
#04 19.2-23.4 | camera static | transition wipe 0.8s | made~ 3D render 36% · runner-up live action 24% | material~ rendered by the creator | remake AI generation / 3D render · G3 | flag low confidence
#05 23.4-49.9 | camera smooth move | transition zoom 0.2s | made~ 3D render 47% · runner-up AI-generated video 18% | material~ rendered by the creator | remake AI generation / 3D render · G4 | flag low confidence
#06 49.9-60.8 | camera smooth move | transition dissolve 0.1s | made~ 3D render 49% · runner-up AI-generated video 17% | material~ rendered by the creator | remake AI generation / 3D render · G5 | flag low confidence
#07 60.8-62.3 | camera smooth move | transition wipe 0.8s | made~ 3D render 66% · runner-up AI-generated video 14% | material~ rendered by the creator | remake AI generation / 3D render · G6
#08 62.3-66.7 | camera static (subject moves) | made~ 3D render 59% · runner-up code / template render 18% | material~ rendered by the creator | remake AI generation / 3D render · G6 | flag low confidence
#09 66.7-67.4 | camera smooth move | overlay graphic | made~ 3D render 64% · runner-up AI-generated video 15% | material~ rendered by the creator | remake AI generation / 3D render · G7
#10 67.4-72.6 | camera smooth move | transition spin 0.4s | made~ AI-generated video 49% · runner-up 3D render 34% | material~ AI-generated | remake AI generation · G7 | flag low confidence,to confirm
#11 72.6-73.7 | camera smooth move | overlay graphic | made~ 3D render 65% · runner-up AI-generated video 15% | material~ rendered by the creator | remake AI generation / 3D render · G7
#12 73.7-74.5 | camera smooth move | transition zoom | overlay graphic | made~ 3D render 54% · runner-up AI-generated video 27% | material~ rendered by the creator | remake AI generation / 3D render · G7 | flag low confidence
#13 74.5-76.8 | camera smooth move | transition dissolve 0.2s | made~ 3D render 50% · runner-up AI-generated video 23% | material~ rendered by the creator | remake AI generation / 3D render · G8 | flag low confidence
#14 76.8-79.7 | camera smooth move | transition jump cut | made~ 3D render 52% · runner-up AI-generated video 27% | material~ rendered by the creator | remake AI generation / 3D render · G8 | flag low confidence
#15 79.7-83.7 | camera smooth move | overlay graphic | made~ 3D render 66% · runner-up code / template render 20% | material~ rendered by the creator | remake AI generation / 3D render · G8
#16 83.7-84.5 | camera static | transition wipe 0.1s | made~ 3D render 53% · runner-up code / template render 21% | material~ rendered by the creator | remake AI generation / 3D render · G8 | flag low confidence
```
