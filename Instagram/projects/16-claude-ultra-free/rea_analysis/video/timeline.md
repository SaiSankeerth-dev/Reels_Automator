---
videomd: 1
part: timeline
shots: 17
tokens: 955
---

# Timeline

One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
`story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).

```videomd-timeline
#01 0.0-1.8 | camera smooth move | made~ code / template render 66% · runner-up 3D render 13% | material~ rendered by the creator | remake code render · Part 1
#02 1.8-3.5 | camera smooth move | made~ code / template render 67% · runner-up 3D render 20% | material~ rendered by the creator | remake code render · Part 1
#03 3.5-5.7 | camera smooth move | made~ code / template render 72% · runner-up 3D render 20% | material~ rendered by the creator | remake code render · Part 1
#04 5.7-7.4 | camera smooth move | overlay graphic | made~ 3D render 60% · runner-up code / template render 19% | material~ rendered by the creator | remake AI generation / 3D render · G1 | flag low confidence
#05 7.4-9.9 | camera handheld shake | transition wipe | made~ 3D render 50% · runner-up code / template render 23% | material~ rendered by the creator | remake AI generation / 3D render · G1 | flag low confidence
#06 9.9-11.6 | camera static | overlay graphic | made~ 3D render 45% · runner-up code / template render 39% | material~ rendered by the creator | remake AI generation / 3D render · G1 | flag low confidence
#07 11.6-12.9 | camera smooth move | overlay graphic | made~ 3D render 58% · runner-up code / template render 31% | material~ rendered by the creator | remake AI generation / 3D render · G1 | flag low confidence
#08 12.9-15.3 | camera handheld shake | made~ code / template render 42% · runner-up 3D render 38% | material~ rendered by the creator | remake code render · Part 2 | flag low confidence
#09 15.3-17.2 | camera smooth move | made~ 3D render 43% · runner-up code / template render 40% | material~ rendered by the creator | remake AI generation / 3D render · G2 | flag low confidence
#10 17.2-19.5 | camera static | overlay graphic | made~ 3D render 59% · runner-up code / template render 20% | material~ rendered by the creator | remake AI generation / 3D render · G2 | flag low confidence
#11 19.5-21.9 | camera static | made~ code / template render 44% · runner-up 3D render 34% | material~ rendered by the creator | remake code render · Part 3 | flag low confidence
#12 21.9-26.1 | camera static | made~ code / template render 63% · runner-up 3D render 18% | material~ rendered by the creator | remake code render · Part 3
#13 26.1-27.1 | camera smooth move | transition wipe 0.5s | made~ code / template render 38% · runner-up 3D render 31% | material~ rendered by the creator | remake code render · Part 3 | flag low confidence
#14 27.1-30.6 | camera static | made~ code / template render 70% · runner-up 3D render 13% | material~ rendered by the creator | remake code render · Part 3
#15 30.6-31.4 | camera static | made~ code / template render 60% · runner-up 3D render 16% | material~ rendered by the creator | remake code render · Part 3
#16 31.4-32.9 | camera smooth move | made~ 3D render 49% · runner-up code / template render 25% | material~ rendered by the creator | remake AI generation / 3D render · G2 | flag low confidence
#17 32.9-34.3 | camera static | transition wipe 0.6s | made~ code / template render 52% · runner-up 3D render 34% | material~ rendered by the creator | remake code render · Part 4 | flag low confidence
```
