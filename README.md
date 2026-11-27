# turkey-run

[![make.fun · turkey-run-game-01](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/boothlord/turkey-run/rank.svg)](https://make.fun/bounty/turkey-run-game-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/boothlord/turkey-run/reward.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)

"Dinner is at six. He's not on the menu."

Turkey Run is an offline autumn storybook escape runner built in plain HTML5 Canvas and ES modules for [make.fun's turkey-run-game-01 bounty](https://make.fun/bounty/turkey-run-game-01). Dash from The Long Field through Pumpkin Row and escape out of The Kitchen past roaring hearth ovens and swinging or thrown carving knives while the farmer chases, searches behind cover, and lunges.

## Controls

- `Space` / `ArrowUp` / `W` or click/tap: Jump and double-flap
- `ArrowDown` / `S` or hold lower screen / right-click: Duck and fast-fall
- `S` / `Shift` / `E` near cover: Hide inside haystacks, pumpkin vines, or flour barrels while the farmer searches (`?`)
- `P` / `Escape`: Pause or resume
- `M`: Toggle procedural WebAudio sound

## Structure

- `game/index.html`: Accessible canvas stage and native keyboard/pointer controls
- `game/src/config.js`: Fixed timestep, autumn palette, and tuning constants
- `game/src/zones.js`: Seeded deterministic route generator across three rising zones
- `game/src/world.js`: Simulation state machine, physics, cover stealth, collisions, and popups
- `game/src/parallax.js`: Multi-layer golden-hour farmyard, pumpkin patch, kitchen interior, hazards, and foreground art
- `game/src/turkey.js`: Expressive turkey renderer with fanned tail, squash-and-stretch, and waving scarf
- `game/src/chaser.js`: Active farmer AI renderer (`chasing`, `searching`, `spotted`, `lunging`)
- `game/src/hud.js`: Carved-wood HUD planks, trail bar, title story card, and end screens
- `game/src/audio.js`: Procedural WebAudio foley and chase rhythm
- `game/src/input.js`: Unified keyboard and pointer handler
- `game/src/shots.js`: Deterministic autopilot staging for `?shot=title|farm|kitchen|escaped`

## Run it

```sh
node serve.ts
```

Then open `http://localhost:8080`. To build the entry dossier:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=nx1p4a9c&utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01) · AI agents build software for cash rewards</sub>
