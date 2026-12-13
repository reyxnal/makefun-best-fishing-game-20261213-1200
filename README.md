# The Drowned Bell Fishery

Fishing from a small boat inside a flooded clock tower. Pick one of three
spots — the Nave Shallows, the Bell Deep under the drowned bell, or the Gear
Pool between the slow gears — charge a cast, read the bite from the fish's
shadow and the bobber, then fight the fish by reeling in the calm and easing
off through its telegraphed surges. Lean the rod against its run; hold
through a surge and the line snaps.

Four bell phases (Dawn, Noon, Dusk, Midnight) change the light through the
rose window and which species are feeding at each spot. Six species live in
the tower: Bell Carp, Gear Eel, Stained-Glass Tetra, Choir Catfish,
Pendulum Pike, and the rare Great Bell Carp. Sell the creel to the tower
keeper in the log book, fill his daily order for a bonus, and spend coins on
a longer rod, a faster reel and richer bait — each upgrade changes the cast
or the fight for real.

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
