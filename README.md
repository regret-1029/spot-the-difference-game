# Twin Lanterns — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/regret-1029/spot-the-difference-game/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/regret-1029/spot-the-difference-game/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

An original spot-the-difference game built for the
[make.fun best spot the difference game bounty](https://make.fun/c/best-spot-the-difference-game-20261215-0400).
Two near-identical pictures sit side by side; a handful of quiet changes hide
in the twin. Click either picture to ring a difference on **both** panels,
watch the big REMAINING counter fall, and clear the scene before the lantern
timer burns down.

![Night Market mid-hunt](screenshots/1-night-market.jpg)

![Coral Reef with hint ring and magnifier](screenshots/3-coral-reef.jpg)

## Play

Open `game/index.html` in a desktop browser, or serve it locally:

```sh
node serve.ts        # http://localhost:8080
```

No build step, no network, no external assets — every scene is painted in
code on canvas and every sound is synthesised with WebAudio.

## The hunt

Six hand-painted scenes of rising difficulty, 49 differences in all:

| Scene | Differences | Time |
| --- | ---: | ---: |
| Night Market | 7 | 2:30 |
| Harbor Dawn | 7 | 2:30 |
| Pine Cabin | 8 | 2:45 |
| Bakery Lane | 8 | 2:45 |
| Coral Reef | 9 | 3:00 |
| Star Observatory | 10 | 3:15 |

Differences mix missing and extra objects, colour changes, moved, flipped
and resized details, pattern and count changes, and repainted signs.

- **Scoring** — 100 points per find, multiplied by a combo (up to x5) for
  finds chained within 8 seconds; +2 per second left at completion.
- **Mistakes** — a wrong mark costs 25 points and 5 seconds and breaks the combo.
- **Hints** — three hint lanterns per scene; one breathes a ring around an
  unfound difference for 150 points.
- **Magnifier** — hold `Z` (or toggle the button) for a 2x lens over either picture.
- **Stars** — up to three per scene for a clean, quick hunt; best scores are
  kept on the scene-select cards.
- **Keyboard** — arrows/WASD move the crosshair, `Tab` switches picture,
  `Enter` marks, `H` hint, `P` pause, `R` restart, `L` scenes, `M` mute.

## Layout

- `game/index.html` + `game/style.css` — stage shell
- `game/src/art.js` — canvas drawing primitives
- `game/src/scenes-a.js` / `scenes-b.js` / `scenes-c.js` — the six scene painters and their differences
- `game/src/engine.js` — state, scoring, timer, hints, win/lose
- `game/src/render.js` — HUD, panels, markers, magnifier, overlays
- `game/src/input.js` — mouse and keyboard play
- `game/src/audio.js` — WebAudio synth effects
- `game/src/main.js` — boot, frame loop, `?shot=1..4` screenshot states
- `main.ts` — deterministic hand-in: verifies the scene table and scoring
  simulation, copies `game/` + `screenshots/`, writes `dossier.json`
- `screenshots/` — four real renders of the game (`shots.json` lists their states)

## License

MIT — see [LICENSE](LICENSE).
