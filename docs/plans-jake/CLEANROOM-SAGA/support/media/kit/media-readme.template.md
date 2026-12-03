# THE GAME media library

Pictures and short videos of the game as it is, organised so an agent
arriving cold can see what the game is, how it looks and plays, and why
it is built that way, before reading any code.

## The game in one paragraph

What it is, who the hero is, the shape of the zone, the platforms and
layouts, the stack, and where the brief and the zone spec live.

## How it is organised

Each folder has a README that shows its pictures inline. Every caption
says what is in the frame, where it is in the game (a place,
coordinates, or how to reach it) and why it is like that, pointing at
the doc or code that holds the reason. Where something is weak, the
caption says so and starts "Weak:".

| Section                         | What is in it                         |
|---------------------------------|---------------------------------------|
| [zone/](zone/README.md)         | Every part of the map                 |
| [golden/](golden/README.md)     | The fixed golden frames, as they are  |
| [hud/](hud/README.md)           | The HUD in three layouts; every panel |
| [combat/](combat/README.md)     | Weapons, skills, enemies, elites      |
| [features/](features/README.md) | One showcase per system               |
| [clips/](clips/README.md)       | Gameplay videos, 10 s or less         |
| [trailer/](trailer/README.md)   | Two trailers, landscape and portrait  |

In all: N stills (zone N, golden N, HUD N, combat N, features N), N
clips with their posters and 4 trailers, about N MB.

## What is not here yet

- What was tried and dropped, and why. What is missing and where it
  would come from.

## Below the floor

One bullet per lowered floor (`tools/media/floors.json`): the key, the
new floor, the reason. Delete the example when there is none.

- `hud.l`: 0. The game has no landscape layout.

## Single-view shots

Every still is shot in portrait, landscape and desktop. A still shot in
fewer views is listed here, its id then the same reason as its `single`
field in `tools/media/shots.js`. Delete the example when there is none.

- `hud/touch-stick`: The stick is touch only; desktop has keys.

## Hooks added

Every dev-only hook added to the game for this library, with its flag
and file, or "None".

## How it was shot

Everything here was shot from the production build of commit `0000000`,
served locally, on <date>.

- **Stills** are shot three times, once per layout, each with that
  layout's own HUD: 402x874 portrait and 874x402 landscape (both
  rendered at device ratio 2 and scaled down), and 1440x900 desktop,
  JPEG quality 80. Each section README shows a shot's three takes in
  one row; click a take for its full size.
- **Clips** are frame-stepped: the page runs on a fixed 60 Hz clock
  (`tools/media/init.js`), the shooter freezes the game every two
  simulation frames, takes a screenshot and thaws it, and ffmpeg
  assembles the frames at 30 fps (libx264, CRF 28, `+faststart`, no
  audio). CSS animations are paused with the game between frames;
  timers on the wall clock are not, so say where they show.
- Every shot starts from a fresh save with `?media` and the phone
  quality tier, a seeded RNG, tutorials and the dev drawer hidden. Most
  stage the scene directly (teleport, set the hour and weather, spawn
  enemies, make the hero invulnerable, hold the camera). That is
  staging, not play: the frames show what a player would see at that
  moment, but the moment was set up by script.

## Re-shooting it

The scripts are in `tools/media/` (its `README.md` lists each file).

```sh
# 1. build a committed HEAD in a scratch copy, outside the repo
mkdir -p "$TMPDIR/media-build"
git archive HEAD | tar -x -C "$TMPDIR/media-build"
ln -s "$PWD/node_modules" "$TMPDIR/media-build/node_modules"
(cd "$TMPDIR/media-build" && npx vite build)
node tools/media/serve.mjs --dir "$TMPDIR/media-build/dist" \
  --out "$TMPDIR/media-frames" --port 5211 &

# 2. shoot (--workers N browsers, default 8, closed at the end)
node tools/media/shoot.mjs list            # every id
node tools/media/shoot.mjs zone/ hud/bag   # sections and/or ids
node tools/media/shoot.mjs --view d zone/  # one view of a section
node tools/media/shoot.mjs all             # everything, trailer cut too

# 3. captions: edit shots.js / clips.js after looking, then
node tools/media/readme.mjs

# 4. trailers: record both aspects, the card, the sound, then cut
node tools/media/trailer/shoot.mjs l all
node tools/media/trailer/shoot.mjs p all
node tools/media/trailer/shoot.mjs l --frames "$TMPDIR/media-frames" card
node tools/media/trailer/shoot.mjs p --frames "$TMPDIR/media-frames" card
node tools/media/trailer/render.mjs
node tools/media/trailer/cut.mjs "$TMPDIR/media-frames" docs/media/trailer

# 5. check, then clean up
node tools/media/check.mjs
kill %1; rm -rf "$TMPDIR/media-build" "$TMPDIR/media-frames"
```

Judge every picture before committing it: reject a black or loading
frame, a clipped hero, debug overlays, or a frame that does not show
what its caption says.

Sizes: this folder is in git, so keep stills at phone resolution (JPEG
q80), clips under about 3 MB each, trailers under 15 MB, and the whole
folder under 120 MB.
