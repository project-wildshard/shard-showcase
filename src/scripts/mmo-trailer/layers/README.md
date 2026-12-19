# The layer recorder

> Written by: Claude (lane MT1)

Plays one take in one of the eight rooms and saves the same frames several
ways: as the game draws them, the hero alone as light on black, and masks. It
also flies a room's lens along a camera file, and cuts a room's 500 m square
out for the fly-over. The rooms are only read: everything is added to the page
from outside.

**Every room can do it.** All eight draw their hero alone, line up with the
played picture, and give up their square.

## Commands

```sh
cd src/scripts/mmo-trailer/layers
node build-rooms.mjs [zone ...]             # builds the pinned commits, once
node record.mjs <zone> <take> --secs 6      # all layers of one take
node record.mjs <zone> fly --camera f.json --layers played,mask
node record.mjs --restyle <take folder>     # new light look, no recording
./check.sh [zone ...]                       # the whole test below, 20 minutes
```

Options: `--runs 2`, `--layers`, `--out`, `--session`, `--side '{json}'`. They
are explained at the top of `record.mjs`. Run one recording at a time in a
session: two would share one page. Output goes to
`tmp/mmo-trailer/mt1/<zone>/<take>/`:

| File                 | What                                           |
|----------------------|------------------------------------------------|
| `played/`            | The canvas, HUD hidden, JPEG 0.94              |
| `light/`             | The hero as light on black, PNG                |
| `mask/`              | The hero's whole outline; in `fly`, the square |
| `seen/`              | The part of the hero nothing stands in front of|
| `lit/`, `normal/`    | What the light look is made from               |
| `camera.json`        | The lens, in village space                     |
| `camera-border.json` | The same lens, moved to the border (below)     |
| `take.json`          | Hero's place in the frame and the world, notes |

## The test

1 s a room, two plays on one seed; Pine Hollow 6 s. Differences are out of
255. "Outline" is the share of the hero's edge (3 px each side) that differs
clearly between the plays, in the worst frame.

| Room         | Same frames | Mean | Worst | Outline |
|--------------|-------------|------|-------|---------|
| Pine Hollow  | 180 of 180  | 0    | 0     | 0       |
| Brasscap     | 2 of 30     | 0.02 | 0.04  | 0.003 % |
| Sky Reach    | 13 of 30    | 0.15 | 0.55  | 5 %     |
| Mossgate     | 0 of 30     | 0.85 | 1.6   | 5 %     |
| Driftwood    | 0 of 30     | 0.86 | 1.1   | 2 %     |
| Signal Dunes | 1 of 30     | 1.3  | 1.8   | 7 %     |
| Cratefall    | 0 of 30     | 1.4  | 1.5   | 1 %     |
| Nalati       | 0 of 30     | 5.1  | 7.1   | 13 %    |

The hero's path and the lens were the same in both plays in every room, to the
last digit saved. What differs is scarves, sparks, dust and, in Nalati, the
herd behind him. **So take all layers of a shot from one play**, which is what
the recorder does. Don't cut between two plays.

Mossgate slipped once in eight plays: the hero was two game frames (0.5 m)
late, on a play that loaded slowly.

| Room         | Hero alone | Off by   | Square | Seconds per second |
|--------------|------------|----------|--------|--------------------|
| Pine Hollow  | yes        | -0.17 px | yes    | 8 to 12 (4)        |
| Cratefall    | yes        | -0.35 px | yes    | 14 (8)             |
| Signal Dunes | yes        | -0.32 px | yes    | 13 (8)             |
| Brasscap     | yes        | -0.27 px | yes    | 12 (8)             |
| Sky Reach    | yes        | -0.30 px | yes    | 11 (8)             |
| Driftwood    | yes        | 0.22 px  | yes    | 12 (7)             |
| Nalati       | yes        | -0.02 px | yes    | 16 (9)             |
| Mossgate     | yes        | 0.32 px  | yes    | 11 (7)             |

- "Off by" is the middle of 20,000 to 55,000 edge points a room: where the
  played hero ends against where the mask does. It is measured with a take that
  leaves the hero out (`--layers bare`). The outline comes from the same
  triangles, so what is left is the games' own edge softening.
- In Sky Reach one of six frames fits best one pixel off. The scarf moves
  differently in the take without the hero; the rest lines up.
- Seconds per second: recording with all layers, and in brackets `played`
  alone. Add 10 to 25 s to load. About 6 s is start-up, so longer takes are
  cheaper a second.

## Settings the rooms needed

| Room         | Setting                                              |
|--------------|------------------------------------------------------|
| Pine Hollow  | Light x1.5; trees hold one level of detail; twigs    |
|              | between lens and path moved away; foot shadows out   |
| Cratefall    | The cable trolley counts as the hero                 |
| Signal Dunes | Cloak, scarves and reins are separate from the body  |
| Brasscap     | `?gl`, the room's own WebGL switch; terrain bake     |
| Sky Reach    | The dive starts 120 m up, or it lands within it      |
| Driftwood    | The underwater wobble (7 px) is off in its last pass |
| Nalati       | In the saddle he is another body than on foot        |
| Mossgate     | None for takes; the story is finished for the flight |

The takes are short tests but Pine Hollow's. The later lanes set the real ones
in `page/rooms.js`: a take is a room's own `t30-` shot or a `setup`, plus the
way the hero travels.

## The fly-over

`fly` is one take for all rooms. The square is cut in the shaders, sky and far
country go, and the haze drops to a tenth (Pine Hollow: 3 %). The game's own
camera stays 420 m above the middle, so detail is chosen once and nothing pops
as the lens moves; a moving 1 s path was checked in Pine Hollow and Nalati.
Stills from 1,500 m out and 900 m up are in `tmp/mmo-trailer/mt1/fly/`:

| Room         | Holds up? | Watch for                                |
|--------------|-----------|------------------------------------------|
| Sky Reach    | Superb    | Islands above and below road height      |
| Signal Dunes | Superb    | The salt flat is very white              |
| Driftwood    | Superb    | A flat green patch by the volcano's foot,|
|              |           | on the south-east edge                   |
| Nalati       | Very well | Ground is soft, no grass at this size    |
| Cratefall    | Very well | Lamps stay bright white dots             |
| Pine Hollow  | Well      | Dark; light is doubled already           |
| Mossgate     | Well      | Much yellow; peak nearly fills the frame |
| Brasscap     | Well      | Dark; crumbs of caves hang under it      |

- Use the mask, not the black. Some rooms' last pass lifts black a little.
- Brasscap's, Mossgate's and Cratefall's masks have hairlines inside, where one
  cut edge stands before land. Close them with a one-pixel fill.
- Driftwood's sea is 96 % solid in its mask.

## The light look

One look for all rooms: `light.json`, drawn by `page/light.js`. Blue body with
the hero's own light and dark, a bright edge, a warm core at the chest. Nothing
is drawn outside the outline; a halo belongs to the cut. Change the file, then
`--restyle` each take.

## For the first border

`pine-hollow/sprint` is 6 s at a flat 7.6 m/s, level to 0.4 m. Her feet stay
at half the width and 0.73 to 0.76 of the height, and she is half the frame
tall. `camera.json` is the lens as flown, on the room's west track.
`camera-border.json` is the same lens turned and lowered to flat ground, so
that she crosses the zone's south edge at (0, 0, -312.5), going north, on frame
90: render the hub with that one. In either, her place in the frame is the
same.

Two things the plan has wrong about Pine Hollow: its road ends are not at 0 but
at 19.6 (south), 5.4 (north), 8.6 (east) and 8.5 (west); and the hunter's hood
hides her face from the side.

## How it works

- `page/hook.js` runs before the game. It adds a tail to each fragment shader,
  switched by one number: 0 while the game draws, else white, black, normal,
  tamed colour, or the cut square. Same triangles, same cut-outs, same cloth:
  the outline is the game's.
- `page/recorder.js` lets the game draw a frame, copies it, and draws the same
  instant again for each layer. With these extra passes on, Pine Hollow's 180
  frames were the same to the bit as without.
- The fixed clock is set to one number when the game reports ready, and the
  random numbers start again there and once more when the take is staged.
- Village space to a room's own: add `origin - centre` from `rooms.json`.
