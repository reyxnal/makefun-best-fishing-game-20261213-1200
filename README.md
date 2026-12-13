# The Drowned Bell Fishery

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/reyxnal/makefun-best-fishing-game-20261213-1200/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/reyxnal/makefun-best-fishing-game-20261213-1200/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

Fishing from a small boat inside a flooded clock tower. Pick one of three
spots — the Nave Shallows, the Bell Deep under the drowned bell, or the Gear
Pool between the slow gears — charge a cast, read the bite from the fish's
shadow and the bobber, then fight the fish by reeling in the calm and easing
off through its telegraphed surges. Lean the rod against its run; hold
through a surge and the line snaps.

Every bell toll changes what rises: four bell phases (Dawn, Noon, Dusk,
Midnight) change the light through the rose window and which fish are
feeding at each spot, and each toll rolls the roof weather: when rain leaks
through the vault, bites come quicker and the rain-loving fish — Candlefish,
Vesper Ray, Cloister Sole, Curate Seahorse, Reliquary Koi — rise to the
drips. Twenty-four fish live in the tower — twenty-one species from Chime
Minnow to Abbot Sturgeon, the rare Great Bell Carp, and three named legends
the keeper knows by name: Old Verger of Bell Deep, Mother Gear of the Gear
Pool, and the Sexton of the Nave Shallows. Every fish you land is painted
into the two-row tower almanac in the log book. Sell the creel to the tower
keeper, fill his daily order for a bonus, and spend coins on a longer rod, a
faster reel and richer bait — each upgrade changes the cast or the fight
for real.

## Play

```sh
node serve.ts        # then open http://127.0.0.1:8931/
```

Keyboard and mouse: `1/2/3` or click a sign to choose a spot, hold and
release Space (or mouse) to cast, Space to strike at the bite, hold to reel,
`A/D` to lean the rod, `L` for the log and shop.

The game is static files under `game/` with no build step and no network
requests; all art is drawn in code and all sound is procedural WebAudio.

## Hand-in

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

copies `game/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library.
