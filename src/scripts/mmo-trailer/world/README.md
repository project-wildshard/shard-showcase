# One world, really walked

> Written by: Claude (lane MT19)

A shot that plays through several games without a cut: a hero runs out
of one, over the road, and into the next, with the others standing on
the horizon. Every land in the picture is its own game, recorded under
the one lens of the shot.

## Make one

```bash
R="node src/scripts/mmo-trailer/world/record.mjs dunes-brasscap"
$R path      # play both heroes; where their feet go decides the lens
$R sky       # the two lands' skies, all round (once)
$R lens      # only the lens again, after a change to its keys
$R all       # every land and hero, every frame; resumes where it stopped
$R rooms --only brasscap --frames 120-150 --again     # a part again
node src/scripts/mmo-trailer/hub/render.mjs world-dunes-brasscap \
  --camera tmp/mmo-trailer/mt19/layers/dunes-brasscap/camera.json \
  --frames 0-263 --out tmp/mmo-trailer/mt19/frames
```

A new lens (or a new path) makes all recordings old: use `--again`.

## The sheet (`sheets/<name>.mjs`)

Who plays where, the road, the frame of the change, which lands are in
the picture and when, and the lens as keys on the hero's path: the way
it looks, metres behind and above him, degrees down, width. Places are
village metres: x east, z south, 0 is road level; a hero's own path is in
his room's.

- `change.frame`: one body becomes the next. `step: { left, frames, off,
  lean }` puts our spirit in the first one's stride: the frame his left
  foot is foremost, frames to a stride, his hips from the path (left, up,
  ahead), radians forward. `lift`: metres up into a saddle.
- `heroes[0].spirit`: the first one is our spirit himself, on the line
  `run`; the hub draws him, so there is nothing to record.
- `lens.fly`: begins in another shot's last place and motion, so that
  there is no cut between the two (`village-pine` goes on with `grid`).
- `page`: more takes for this sheet, beside `page/heroes.js`.
- `near`: `{ zone: metres }`, the nearest a room's lens clips at least.
  Flat water on flat sand fights in depth when it is too near.

## How it works

1. `page/heroes.js` plays a hero in his own game, with its own motor, on
   a set path. The edge of the square is no wall, and the road over the
   gap is a solid in both games, so each one really runs on it.
2. `lens.mjs` makes one lens from the two paths.
3. `record.mjs` runs each game again under that lens. A land: its square
   without the hero. A hero: only he, cut out of his whole game. Each
   frame is a picture and a depth (16 bits, 1 to 4000 m, near plane by
   distance to the square). It grafts its changes onto `layers/` as that
   is read, so a change there that breaks them stops with a message.
4. `hub/modules/world` puts every pixel back where it stood, in the hub's
   picture. The hub draws the village, cloud and light, and
   `hub/modules/roads` the ground and roads between the squares: the
   alpha's, at its measures, for the whole 3 x 3.

| file in hub/modules/world | what it does                      |
| ------------------------- | --------------------------------- |
| `layers.js`               | recorded pictures, put back       |
| `air.js`                  | one sky out of two, and the haze  |
| `border.js`               | the sheet of light                |
| `trail.js`                | a hero's shadow and dust          |
| `wipe.js`                 | one body for another, by height   |
| `own.js`                  | a game's own air, far to near     |
| `spark.js`                | the spirit as a light far off     |

Options of the module, all off unless named: `fill` (light on a hero's
face), `trail.more` (dust), `salt` (a white flat takes the colour of
sand). Of `roads`: `ends`, `banks`, `near`, `calm`, `meadow`.

Also of the module: `own` (from a distance inwards, the picture becomes
the hero's own game with its air and sky), `spark`, `warm` (the light on
the lands), `low` (the same for what stands under 26 m), `lamps` (the far
lights), `rim` by frame. Of `land` and
`grass`: `square` (they end at the village's square and leave the road
free). Of a shot: `shutter` may be a function of the frame, and
`day(f, sun, look)` sets sun and sky on every frame.

## Traps

- A page script that asks for the hero must bear his not being there yet:
  Pine Hollow draws shadows while it loads, and an error there stops the
  game for good, without a word.
- Outside her square the hunter counts as lost and is put back, so
  `village-pine` carries her along its line. Her stride is her own.

- On a slope the land behind a hero is higher than he is. Keep the lens
  above it, or sand hides him.
- Both suns must stand on one side. Brasscap's is fixed; the sheet turns
  the dunes' one to it.
- A game's own puffs are clear and carry its sky with them, so they are
  switched off in both runs, and the hub makes the dust.
