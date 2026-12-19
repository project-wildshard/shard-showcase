# The MMO trailer: shot list, grid survey and bar changes

> Written by: Claude

Support for the
[MMO trailer plan](../../2026-12-18-opus-mmo-trailer-PLAN.md) (A59).
Read 2026-12-18.

## The squares

North is up. "Live" is the square the zone holds in the online game
today, from `api.wildshard.io/api/catalogue.json?channel=production`.

| Square | Zone         | Live square            | Same? |
|--------|--------------|------------------------|-------|
| NW     | Cratefall    | none (Glowfen's)       | new   |
| N      | Pine Hollow  | (0,1), north           | yes   |
| NE     | Mossgate     | (1,1), north-east      | yes   |
| W      | Signal Dunes | (-1,0), west           | yes   |
| Centre | The village  | none (Driftwood's)     | new   |
| E      | Nalati       | (1,0), east            | yes   |
| SW     | Brasscap     | (-1,-1), south-west    | yes   |
| S      | Sky Reach    | (0,-1), south          | yes   |
| SE     | Driftwood    | (0,0); here Nine's     | moved |

**Copy the names, not the numbers.** The engine puts north at +z, which
mirrors its map (`engine src/shared/game/grid/roadLayout.ts`). The rooms
put north at -z. Place the rooms by their own axes.

## What each room gives the fly-over

Every room is x and z in a 500 m square. "Road" is the height of its
road level, which is lined up across all nine. "Draws to" is the
camera's far limit in its code. The path needs about 3,000 m.

| Zone         | Road y | Draws to | Watch for                     |
|--------------|--------|----------|-------------------------------|
| Cratefall    | 0      | 840 m    | Small things culled by size   |
| Pine Hollow  | 0      | 900 m    | Heavy fog; dense trees        |
| Brasscap     | 250    | 1,600 m  | WebGPU; x and z run 0 to 500  |
| Mossgate     | 250    | 2,400 m  | Detail drops with distance    |
| Sky Reach    | 250    | 6,000 m  | Cloud floor must go           |
| Nalati       | 0      | 9,000 m  | Painted far mountains         |
| Driftwood    | 0      | 9,500 m  | Sea to the horizon            |
| Signal Dunes | 0      | 6,000 m  | Far dunes past the edge       |

- Brasscap's desert also runs on past its edge.
- Squares sit on the live 562.5 m spacing, with broken rock edges from
  the hub's scene and light in the gaps. Cloud covers their undersides.
- Keep only the square: use the depth where a room has it, or else cut
  along the square's outline at road height. The sea is flat, so the
  outline is exact for Driftwood.
- Masks are saved lossless. The kit saves JPEG, which frays an edge.
- Hold each room's level of detail fixed, or trees pop as the lens
  moves (Pine Hollow's lesson in [lane-brief.md](lane-brief.md)).

## The shots

100 bpm, 18 frames a beat. "Hub" is our own scene.

| Beats   | Time      | Shot                    | From          |
|---------|-----------|-------------------------|---------------|
| 0-5     | 0.0-3.0   | Half spirit, gunslinger | Dunes, Brass. |
| 5-9     | 3.0-5.4   | The crossing, rain      | Hub           |
| 9-15    | 5.4-9.0   | The puddle; it cracks   | Hub, Sky R.   |
| 15-23   | 9.0-13.8  | Falling through cloud   | Hub, Sky R.   |
| 23-33   | 13.8-19.8 | Waking in the grass     | Hub           |
| 33-39   | 19.8-23.4 | Walking in, fields      | Hub           |
| 39-46   | 23.4-27.6 | The elder at the table  | Hub           |
| 46-51   | 27.6-30.6 | Eight shapes in the sky | Hub           |
| 51-70   | 30.6-42.0 | Stones, land, all nine  | Eight rooms   |
| 70-80   | 42.0-48.0 | Village to Pine Hollow  | Hub, Pine     |
| 80-108  | 48.0-64.8 | Seven borders           | Eight rooms   |
| 108-113 | 64.8-67.8 | Mossgate; the light     | Mossgate, hub |
| 113-129 | 67.8-77.4 | Eight blows             | Eight rooms   |
| 129-135 | 77.4-81.0 | The gods' eyes open     | Hub           |
| 135-140 | 81.0-84.0 | The crowd; they scatter | Hub           |
| 140-150 | 84.0-90.0 | The grid alight; card   | Eight rooms   |

The cold open shows the Dunes to Brasscap border, closer and slower than
the lap does, so it is a second recording and not a repeat.

## The eight zone takes (MT12)

Each lasts 2.4 s between two borders (Pine Hollow also holds the first
border). The lens is level, outside the ring, looking in at the column
of light over the village. Everyone travels left to right. Seven of the
moves were recorded for that room's 30 s trailer, so the game can do
them, and Pine Hollow's sprint is in its code. Each is shot new from
this lens.

| Row   | Zone         | Hero and move           | Based on        |
|-------|--------------|-------------------------|-----------------|
| MT12a | Pine Hollow  | Hunter, flat sprint     | new             |
| MT12b | Cratefall    | Rook, on the zipline    | `t30-zip`       |
| MT12c | Signal Dunes | Dune slide              | `t30-slide`     |
| MT12d | Brasscap     | Gunslinger at a gallop  | `t30-gallop`    |
| MT12e | Sky Reach    | Dive, board caught      | `t30-dive`      |
| MT12f | Driftwood    | Manta under the sea     | `t30-skimmer`   |
| MT12g | Nalati       | Rider in the wild herd  | `t30-herd`      |
| MT12h | Mossgate     | Boar charge             | `t30-boar`      |

- The lens stays on the traveller's right the whole way. From the
  village the run goes north, then turns left at Pine Hollow and at each
  corner zone, and the lens turns with it. That is what keeps everyone
  moving left to right with the village behind them.
- The take starts and ends mid-move: the body is already moving when the
  wall reaches it.
- Keep 25 m of clear, level ground on both sides of each wall. Nothing
  tall may stand between the lens and the hero.
- The dive and the manta have no ground. Match the body's line and speed
  there instead of the horizon.
- The column of light is added to the room's scene while recording, at
  the village's true direction and distance, so the room's own haze and
  hills cover it properly.
- The places are chosen for the picture, not for standing at that edge
  of the zone. That is staging, and is counted as such in the plan.

## The eight blows (MT14)

2 beats each: the first body swings, the next one lands it. Directions
match across each cut, left to right.

| Zone         | Against                    |
|--------------|----------------------------|
| Pine Hollow  | The Hollow King            |
| Cratefall    | The Titan                  |
| Signal Dunes | The Sleeper                |
| Brasscap     | The Silver Queen           |
| Sky Reach    | Zephra                     |
| Driftwood    | Old Hunger                 |
| Nalati       | Altyn Khan                 |
| Mossgate     | Old Hush                   |

Start from unused frames in each room's `tmp/trailer30/frames`. Use no
range that is in `src/scripts/showcase-reel/edit.json`, and no moment
listed in [blind/](blind/). Shoot again where nothing is left.
Brasscap's Queen was dressed up for its own trailer, and Jake has not
ruled on that, so show her as the game does.

## The bar, changed for this trailer

[TRAILER-BAR.md](TRAILER-BAR.md) holds, except:

- **B1:** 90.0 s. The master is about 110 MB at 10 Mbps. The web copy
  must stay under 24 MB, which leaves about 2 Mbps. If 1080p blocks at
  that rate, the web copy is 720p.
- **B6:** four shots may pass 4.2 s: waking, the grid, the first border
  and the lap. Each needs a new thing to see every 2.5 s. Give
  `review.mjs` the cut times, and treat each border as a cut. Its length
  check will still flag the grid, waking and first-border shots: list
  those as allowed, and nothing else.
- **B7:** the lap is in profile, with the face clear.
- **B12:** the nine-square mark and zone names are allowed, small and
  low on the left, never over a body.
- **B16:** the Dunes to Brasscap border and the wide grid may each
  appear twice, as the opening and its payoff.
- **B19:** everything on the lap goes left to right.
- **B21:** the beat sheet replaces the 30 s shape.
- **B24:** six lines of text, not three. Under six words still holds.
- **B26-B27:** each zone needs its hero, one way to move and one boss.
  The wow is the joined world, not the list.

New lines, for this trailer only:

- **M1** Someone told nothing can retell the story.
- **M2** At each border the same traveller goes in and comes out.
- **M3** All nine squares are seen at once, for 3 s or longer.
- **M4** With the sound off, M1 still holds.
- **M5** The card says what is playable and what is a concept.

## Sources

Room commits, the ones to record from:

| Room                        | Commit    |
|-----------------------------|-----------|
| `driftwood-clean-room`      | `b91469c` |
| `showcase-zone-clean-room`  | `1ddfee5` |
| `brasscap-clean-room`       | `55053d5` |
| `sky-reach-clean-room`      | `22604e8` |
| `nalati-clean-room`         | `0d90fa4` |
| `pine-hollow-clean-room`    | `66974ee` |
| `mossgate-clean-room`       | `7631c878`|
| `signal-dunes-clean-room`   | `9df8bc2` |

- **The shape of a room:** each `ZONE-DESCRIPTION.md`, "Shape", and the
  size constants in each `src/world/layout.ts` (Signal Dunes:
  `src/world/zone.ts`).
- **Draw limits:** the `PerspectiveCamera` line in each room's render
  engine file.
- **The fixed clock and seed:** any room's `tools/media/init.js` and
  `tools/media/trailer/capture.js`.
- **Adding our script to a room's page:** done already for sound, in
  `src/scripts/showcase-reel/sound.mjs` (`serveRoom`).
- **The live grid:** the API, read 2026-12-18; spacing and roads in
  `www.wildshard.io` `bac0815`, `src/site/facts.json`.
- **Crossing a border live:** meta `f6b1554a5`,
  `docs/plans-adam/support/seamless-traversal/survey.md`, sections 1
  and 2 (surveyed 2026-12-01).
- **The border shimmer:** engine `065988e49`,
  `src/client/game/grid/borderShimmer.ts`.
- **The earlier idea of seams and light columns:** meta
  `docs/vision/VISION.md`, "Art direction"; the painting closest to this
  fly-over is `assets/concept-art/frontier-atlas.png`.
- **No story found:** searched meta, the engine, the shards and the two
  sites for isekai, shapeshift, mad god, spirit form and fractured. The
  only hits were an engine test for creatures with two looks.
- **The voice model and its licence:**
  `~/projects/localai/docs/speech-models.md`.
