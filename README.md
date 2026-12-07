# KEDAI HUJAN — Serve the soup that tastes like home

![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)
![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/dftaufiq/kedai-hujan/rank.svg)
![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/dftaufiq/kedai-hujan/reward.svg)

Bounty: [Make the best point and click game](https://make.fun/competitions/best-point-and-click-game-20261206-2000)
on [make.fun](https://make.fun) · referral: https://make.fun/r/bqc0tvks

A point and click game for make.fun's "Make the best point and click game"
bounty. One painted rainy-evening scene, one customer, one memory.

**The stall:** Nara keeps a small warung on a rainy street. Darman, an old
sailor, sits down with an empty bowl and one demand: *"One bowl. Like my wife
used to make — or don't bother."*

**The puzzle (story-driven, in order):**

1. Light the Cold Stove.
2. Listen to the Old Radio — the song remembers the recipe's order.
3. Open the Locked Recipe Tin with the Brass Key.
4. Cook in the song's order — ginger first, broth till it sings, chili **last** — then serve.

Throw the Dried Chili in early and Darman sends the bowl back: *"Too hot. No
memory in it."* Start the pot again.

## Play

Serve `game/` with any static server and open `game/index.html` in desktop
Chrome. No network requests, no build step.

```
python3 -m http.server 8080 --directory game
```

Click the glowing hotspots. Select an inventory item by clicking its slot.

## Files

- `game/index.html` — the stage, hotspots, dialogue and inventory strip
- `game/styles/main.css` — warm amber vs cold blue rain styling
- `game/scripts/state.js` — the story state machine
- `game/scripts/dialogue.js` — Darman's lines (he remembers what you did)
- `game/scripts/inventory.js` — the two-object pack strip
- `game/scripts/hotspots.js` — the three usable hotspots
- `game/scripts/render.js` — render entry point + `?shot=` screenshot states
- `game/scripts/sound.js` — WebAudio synth rain, chimes and the old song
- `main.ts` — hands the game in: copies `game/` + `screenshots/` to `/output`
  and writes `/output/dossier.json` via `vendor/makefun-game.ts`

## License

MIT — see `LICENSE`.
