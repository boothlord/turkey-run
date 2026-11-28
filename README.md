# turkey-run

[![make.fun · turkey-run-game-01](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/boothlord/turkey-run/rank.svg)](https://make.fun/bounty/turkey-run-game-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/boothlord/turkey-run/reward.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)

"Dinner is at six. He's not on the menu."

Turkey Run is a woodblock-storybook offline escape game built in plain HTML5 Canvas and ES modules for [make.fun's turkey-run-game-01 bounty](https://make.fun/bounty/turkey-run-game-01). Run across five escalating zones — The Long Field, Pumpkin Row, Barn Alley, The Pantry, and The Kitchen — past roaring brick ovens and swinging or flying carving knives while dodging the farmer's search cone and thrown rope nets.

## Controls

- `Space` / `ArrowUp` / `W` or click/tap: Jump and double-flap
- `ArrowDown` / `S` or hold lower screen / right-click: Duck, fast-fall, and hide inside cover (`?`)
- `Shift` / `D`: Feather Dash burst (widens gap and passes safely through thrown nets)
- `E` / `F`: Drop Gobble Decoy to bait the farmer (`?!`)
- `P` / `Escape`: Pause or resume
- `M`: Toggle procedural WebAudio sound
- `Mode: Standard / Roast Mode`: Toggle faster pace and 1.5x score multiplier on title/end screens

## Structure

- `game/index.html`: Accessible canvas stage, woodblock controls, and Standard / Roast Mode toggle
- `game/src/config.js`: Fixed timestep, autumn woodblock palette, abilities, and mode constants
- `game/src/printcraft.js`: Procedural paper grain, linocut hatching, carved signposts, and woodcut border
- `game/src/zones.js`: Seeded deterministic route generator across five escalating zones (`2000 yd`)
- `game/src/medals.js`: Run grading (`S`–`C` wax seal), challenge medals, and persistent best records
- `game/src/world.js`: Simulation state machine, Feather Dash, Gobble Decoy, net projectiles, and collisions
- `game/src/backdrops.js`: Five-zone woodblock backdrops, ground planes, hiding covers, and foreground framing
- `game/src/hazards.js`: Farmyard obstacles, cast-iron 375F roasting oven, carving knives, collectibles, and sunlit woods exit
- `game/src/particles.js`: Ambient autumn leaves, hearth embers, feather bursts, dash sparks, and comic popups
- `game/src/turkey.js`: Rim-lit woodcut turkey hero, fanned tail, scarf physics, and dash trails
- `game/src/chaser.js`: Active farmer AI (`chasing`, `searching`, `baited`, `spotted`, `cornering`), lantern cone, decoys, and nets
- `game/src/hud.js`: Carved signposts, ability plaques, 5-zone trail bar, wax seal, and medal ledger
- `game/src/audio.js`: Procedural WebAudio foley and 5-zone adaptive chase tempo
- `game/src/input.js`: Unified keyboard and pointer controller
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
