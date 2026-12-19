# The hub: our own scene for the MMO trailer

> Written by: Claude

Everything that isn't a game zone is drawn here: the village land, its
people, the spirit, Earth, the gods and the border wall. One command
renders any shot to numbered frames, and a frame always comes out the
same.

It has its own small server and browser, instead of running inside Sky
Reach's: that room's light is written into every one of its materials,
and the hub needs a bright day. You can still borrow a room's code (see
[Borrowing from a room](#borrowing-from-a-room)).

## Render

```bash
node src/scripts/mmo-trailer/hub/render.mjs <shot> [options]

  --frames 0-179      a range or one frame; default is the whole shot
  --every 10          only every tenth
  --out <folder>      default tmp/mmo-trailer/hub/<shot>
  --draft             960x540 and 8 samples, to look at a move
  --samples 48        how many sub-samples make one frame
  --size 1920x1080
  --camera file.json  use a camera file in place of the shot's own camera
  --write-camera f    write the shot's camera as a camera file, and stop
  --sky dawn --sun dawn   another sky or sun than the shot's
  --session name      browser session (default mmo-hub-<pid>, closed after)

  layers:
  --no-sky            PNG with straight alpha, no sky behind the land
  --only spirit       PNG with alpha: just that module, cut where others
                      stand in front of it, still lit and shadowed by them
  --hide people       leave modules out altogether
  --mask spirit       white where that module shows, black elsewhere
  --pass depth        16-bit grey PNG: metres from the lens x 16 (along
                      the view axis); 65535 is sky
  --black             black behind everything, opaque (light on black)
  --png               PNG in place of JPEG
  --no-haze --no-bloom --no-lens --shutter 0
```

`--only` and `--mask` take several names with commas. A name is a
module, or any object in it with that `name` or `userData.mask`.
JPEG is the default for a whole picture; every layer is PNG. For a glow
to add in the cut, use `--black` with `--hide land,...`, since bloom has
no alpha.

## A shot

`shots/<name>.js`. A shot named as in `timeline.json` gets its length
from there, and its place on the clock, so wind and clouds run on from
one shot to the next.

```js
export default {
  modules: [...VILLAGE, { name: 'people', cast: 'green' }], // extra keys: ctx.options
  sun: 'day',   // 'day', 'dawn', or { base: 'day', az: 60, el: 30 }
  sky: 'day',   // 'day', 'dawn', or { base: 'day', exposure: 0.9 }
  camera: { hand: 0.02, keys: [
    { f: 0, p: [-95, 1.6, 110], look: [0, 4, 0], fov: 40, rest: true },
    { f: 180, p: [-90, 1.7, 104], look: [0, 4, 0], fov: 40 } ] },
  lens: { aperture: 0.02, focus: 6 }, // metres; focus may be [x, y, z] or f => n
  shadow: { near: 45, far: 400 },     // radius of the sharp and wide maps
  near: 0.1, far: 6000, shutter: 0.5, samples: 48, wind: 1,
};
```

`az` is degrees clockwise from north, `el` degrees up. Add your own shot
file; several shots may use the same land. Give `shadow.at: [x, y, z]`
to hold the sharp shadow map still on a subject.

## The village land

`import { VILLAGE } from '../core/sets.js'` gives a shot the whole land:

| Module | What it is | Options |
| --- | --- | --- |
| `sky` | air, sun, clouds; always there | `cover`, `drift`, `shift`, `shadow` |
| `mist` | sea of cloud below, wisps at the rim | `glow`, `wisps: false` |
| `land` | ground, roads, cracks, cliffs, shards | `glow`, `veil` |
| `grass` | grass, wheat, flax, flowers | `only: ['wheat']` |
| `trees` | woods, orchard, poplars, hedges | |
| `village` | houses, mill, fences, crops, animals | |
| `table` | the elder's stone table and seats | `wake: true`, `wake: 'all'` |
| `life` | smoke, birds, butterflies, motes | `motes: 0` |

To give `sky` options, list it yourself:
`modules: [{ name: 'sky', shadow: 0 }, ...VILLAGE]`. `shadow` is how
dark the clouds' shadows fall; set 0 when a shot must be in the sun.

Three shots to copy from: `waking`, `walk-in`, `wide`. `dawn` shows the
dawn light from four places, `look` eight close views by day.

## Places

Metres: x east, z south, y up, the crossroads 0, 0. Roads and the
village are within 0.1 m of y = 0; elsewhere ask `heightAt(x, z)`. All
of these are `PLACES` in `core/ground.js`.

| Place | x, z | |
| --- | --- | --- |
| Waking spot | -101.5, 111.5 | y 3.9; grass to 0.9 m |
| Walk-in path | -98, 114 to -13, 19 | nine points, `walkIn` |
| Stone table | -15, 13.5 | top at y 0.75, radius 0.95 |
| The oak over it | -25.5, 21.5 | |
| First border | 0, -225 | wall across the north road |
| Windmill | -104, -108 | on a knoll, 8 m up |

From the waking spot the village is to the north-east: look at
-60, 78. The sun of that shot is just right of it.

**The north road.** It runs from the crossroads to z = -312.5, 5.4 m
wide. The strip x -18 to 34, z -312 to -44 is level and has only short
grass on it, so a wall at z = -225 has more than 25 m clear each side.
West of the strip nothing taller than a bush stands before x = -50. A
lens at x 10 to 30, looking west at a runner on the road, sees the mill
and the woods behind.

**Crowds of 40**, in a circle of this radius:

| Where | x, z | radius |
| --- | --- | --- |
| Crossroads | 2, 0 | 9 |
| The green, round the table | -15, 13.5 | 10 |
| North meadow | 8, -74 | 13 |
| South meadow | 24, 74 | 13 |

**The eight ways out.** The square is 500 m; the next one is 562.5 m on.
On the four sides the road goes all the way to the next square's edge,
at 312.5. At the corners a path ends at the rim, and nine stones step
out over the gap.

| Way | x, z | Way | x, z |
| --- | --- | --- | --- |
| n | 0, -250 | s | 0, 250 |
| ne | 236, -236 | sw | -236, 236 |
| e | 250, 0 | w | -250, 0 |
| se | 236, 236 | nw | -236, -236 |

## People

The module `people` is not part of `VILLAGE`; add it to a shot's list.

```js
{ name: 'people', elder: true }        // the elder at the table (moves: score.js)
{ name: 'people', cast: 'walk-in' }    // a list in modules/people/casts.js
{ name: 'people', cast: [{ who: 'yoke', act: 'yoke', from: [0, 4],
  dir: [1, 0], speed: 1.1, step: 0.62 }, { who: 'washer', act: 'idle',
  at: [3, 2], yaw: 90 }] }             // or your own
{ name: 'people', crowd: { count: 40, at: [2, 0], radius: 9,
  face: [0, -60] } }                   // many, for 15 m away or more
```

- **`who`** (the body and clothes): `basket`, `yoke`, `hoe`, `water`,
  `mend`, `child`, `sheaf`, `washer`.
- **`act`** (what they do, and what they hold): `watch` (a basket on the
  hip; looks up at `see(f)` from frame `notice` and shades the eyes),
  `yoke`, `hoe`, `sheaf`, `mend`, `draw`, `hang`, `run`, `walk`, `idle`.
  Walkers take `from`, `dir`, `speed`, `step`; the rest take `at`, `yaw`
  (0 looks south, 90 east). Give each its own `seed`.
- **`crowd`** also takes `from`, `to`, `width` (people on a road, both
  ways), `spots`, `keep: (x, z) => bool`, or an array of several.
- `shots/people.js` shows all eight in a row with a crowd behind.

**The walk-in** leaves the middle of the path free from the lens down to
(-52, 69) for the spirit. The child runs up it from (-42, 58) and is at
(-49, 66) when the shot ends; keep the spirit on this side of that.

**The nine stones** lie on the table when it has `wake: true` (they wake
at the frames of the shot `elder`) or `wake: 'all'` (lit from the
start). Where they lie, their colours and their frames are `STONES`,
`PITCH` and `MIDDLE` in `modules/people/score.js`. Anything close by
can take their light with `modules/table/glow.js`.

To make the people again from MakeHuman's data on this Mac (15 minutes,
nearly all of it the elder's cloth):

```bash
bash src/scripts/mmo-trailer/hub/modules/people/make/make.sh [villagers|elder|cloth]
```

The elder's cloth is simulated on the movement in `score.js` and on the
robe in `elder.bin`: change how the elder moves, or the robe, and
`make.sh cloth` must be run again. The lens, the eyes, the face and the
stones can change without it.

Blender's cloth does not repeat itself: two runs on the same body put
the folds about 1 cm apart, and a corner of the mantle up to 14 cm. So
`elder-cloth.bin` is the original, not a copy to remake. Frames made from
it repeat. After a new run, look at the whole shot again.

## A module

`modules/<name>/index.js`. It is found by its folder; nothing to
register.

```js
export default {
  async build(scene, ctx) { /* add to scene; return what others may use */ },
  update(frame, ctx) { /* pose everything for this frame */ },
};
```

- **`frame` is often a fraction.** One picture is 48 sub-frames inside
  the shutter, which is what gives motion blur. So `update` must work
  everything out from `frame` alone: no adding up from the last call, no
  clock, no `Math.random`. Modules that don't move leave `update` out.
- **`ctx` has** `THREE`, `frames`, `camera(f)`, `heightAt(x, z)` (stand
  on this), `rng('name')` (seeded: `r()`, `r.range`, `r.pick`),
  `noise2`, `fbm`, `lerp`, `smooth`, `clamp`, `options`, `sun.dir`,
  `look`, `parts` (what earlier modules returned), `log` and `patch`.
- **Light comes free.** Use any stock three.js material (Standard is
  best). The hub lights it with the sun and the whole sky, with soft
  shadows, and fades it in the haze. Set `castShadow = true` on what
  should cast; nothing else is needed. Don't add a sun, a sky light or
  fog. Point lights for lamps work.
- **Material switches** go in `material.defines`: `HUB_TRANS: 0.6` light
  through leaves and cloth, `HUB_WRAP: 0.3` softer edge of light for
  skin, `HUB_NOFLIP: ''` keep your own normals on two-sided surfaces,
  `HUB_NOHAZE: ''`. Add to `defines`, don't replace it: Standard keeps
  its own there.
- **Your own hook** on a material: `ctx.patch(material, 'a-unique-key',
  (shader) => { ... })`, never `onBeforeCompile` directly, or it loses
  the light. `#include <hub_wind>` in a vertex shader gives
  `hubSway(root, phase)`, metres of push in x and z.
- **A `ShaderMaterial`** that should show in masks and depth starts its
  fragment with `#include <common>`, `#include <hub_pars>`, then in
  `main`: `if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; }`.
  `hubHaze(colour, hubWorldPos())` puts it in the air.
- **Light is in radiance.** A sunlit white wall is about 1.6. To glow,
  an emitter needs 3 or more.
- **Added light** (a glow, a beam) needs `blending: CustomBlending` with
  source and destination `OneFactor`, `blendSrcAlpha: ZeroFactor` and
  `blendDstAlpha: OneFactor`. Plain `AdditiveBlending` fills the alpha
  and leaves a black patch in layers without a sky.
- Transparent things are left out of masks and depth, unless
  `userData.maskSolid = true`.
- **Between sky and clouds** (the gods): give the object
  `userData.sky = true`, `renderOrder = -900`, and no depth test. Don't
  set `transparent`, or it is drawn after the land; set `blending`.

## Borrowing from a room

A read-only copy in `tmp/mmo-trailer/rooms/<room>` can be imported:
`import { B } from '@room/sky-reach-clean-room/entities/humanoid'`.
Take shapes and motion, and put a stock material on them: the rooms' own
materials carry their own sun and fog.
