# aether-tide

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/tdjzzw/aether-tide/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/tdjzzw/aether-tide/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

A duel of deep-sea alchemy — an original turn-based card game built for
make.fun's "Make the best card game" bounty.

You are the Tidecaller. Across the drowned vault sits the Mother of Pearls.
Summon leviathans, bottle lightning, and reduce her from 24 HP to 0 before
her tide breaks you.

## Play

Open `game/index.html` in a desktop browser (fully offline, no network
requests), or:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/dossier.json
```

Requires Node.js 22.18 or later for `main.ts`; the game itself is plain
HTML/CSS/JS with WebAudio-synthesised sound and no external assets.

## How to play

- Each turn your mana grows by 1 (up to 8) and refills; you draw a card.
- Click a glowing card in your hand (or press keys `1`–`7`) to play it.
  Creatures join your board (max 5); spells resolve immediately.
- Creatures wake the turn after they arrive, unless they are **Swift**.
- Click a ready (green-glowing) creature, then click an enemy creature or
  the enemy hero to attack. Attacking creatures take damage back.
- **Guard** creatures must be attacked before the hero behind them.
- Press **END TURN** (or `E`) and the Mother of Pearls plays her turn with
  her own hand, mana and board.

Cards include Brine Sprites, Coral Golems, Pearl Witches, an Abyssal Shark,
the Kraken Herald, Bottled Lightning, Healing Tide, Sunken Relics and the
board-clearing Maelstrom.

## Screenshots

See `screenshots/` — title screen, mid-duel board, victory and defeat.

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=s6gqqn38&utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
