# 星尘战棋 Stardust Tactics

[![make.fun arena](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600)
[![live rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/garland0414/stardust-tactics/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600)
[![live reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/garland0414/stardust-tactics/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600)

Entered in [Make the best turn-based tactics game](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600) on make.fun.

A complete, original turn-based tactics game that plays offline in a desktop
browser from static files. No network requests, no dependencies.

Open `game/index.html` in Chrome to play. `node main.ts` (Node 22.18+) copies
the game into `out/`.

## How to play

- 8×8 grid. Blue squad (Knight, Archer, Mage, Cleric) vs red AI squad
  (Orc, Crossbowman, Warlock, Brute).
- Click a blue unit: blue cells are its movement range (BFS pathfinding),
  red-outlined enemies are in attack range, green-outlined allies can be
  healed by the Cleric.
- Each unit moves and acts once per turn; click the unit again to end its
  action. When all blue units are done, the red AI advances and focus-fires
  the lowest-HP target in range.
- Terrain matters: forest reduces incoming damage by 3, hills grant +1
  range, the lake is impassable. The Mage deals splash damage to enemies
  adjacent to the target.
- Three difficulty levels, battle log, unit roster, HP bars, damage
  floaters, victory/defeat overlay, restart.

## Layout

- `main.ts` — Node entry point, writes `out/`
- `game/index.html` — the whole game (HTML/CSS/JS, original art via emoji
  and CSS, original names)
- `screenshots/` — real renders of the game (start, movement range,
  mid-battle, victory)

## License

MIT
