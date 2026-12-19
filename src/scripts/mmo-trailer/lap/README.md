# The lap: borders between worlds

> Written by: Claude (lane MT2)

Makes the moment the trailer is about: a runner goes through a wall of
light and is someone else on the other side, at the same stride, with no
cut. `border-1` (the village into Pine Hollow) is finished. The seven
borders after it are made from the same files.

## Make one

```bash
cd src/scripts/mmo-trailer/lap
node border.mjs border-1                 # everything, then a silent clip
node border.mjs border-1 --takes         # only the recordings
node border.mjs border-1 --before        # only who runs before the change
node border.mjs border-1 --near          # only our own land, from the hub
node border.mjs border-1 --join --frames 100-130   # only the joining
node take.mjs border-1/hunter --frames 20          # a short try of a take
python3 measure.py border-1              # do the two halves meet?
```

- A border is one sheet, `borders/<name>.json`. Copy
  `borders/dive-manta.json` for a zone into a zone.
- Recordings go to `tmp/mmo-trailer/lap/<border>/`, finished frames to
  `tmp/mmo-trailer/shots/<border>/`, the clip to
  `tmp/mmo-trailer/mt2/<border>.mp4`.
- `--work <dir>` (also `measure.py`) reads and writes the layers
  somewhere else, to try a new lens beside a set another lane is using.
- Pine Hollow's 216 frames take 4 to 6 minutes to record. The hub's 180
  frames take about 25. Joining takes under a second a frame, so tune
  there first.

## How it works

1. `take.mjs` plays the room once with MT1's recorder and saves each
   frame as played, as light, as a mask, and as **depth**: how far off
   the room is without the hero, and how far off the hero is.
2. It plays it again without the hero (`bare/`), for what is behind.
3. The hub renders our own land under the same lens, with its depth.
4. `page/border.js` joins them. Worlds stand one behind the other along
   the way in, with walls between. Each pixel's ray starts in the world
   the lens is in and goes from world to world through the walls until
   it hits something. The wall is a real plane: trees stand in front of
   it, and it cuts the body where the body really meets it.

Both halves of the body come from one instant of one play, so they meet
by themselves. The rooms are drawn with no motion blur, so the join adds
it to the background from the depth and the lens's path. The hero stays
sharp.

## The sheet

All frame numbers are the shot's own.

| Field | What |
| --- | --- |
| `hit` | first touch: the ring, the flash, the sparks |
| `half` | the body is halfway |
| `through` | the last foot is out |
| `sparkGone` | the spark in the chest has died |
| `takes` | one entry a recording, below |
| `camera` | the take whose lens is used, or `[old, new]` |
| `mid` | with two: the frame they change over |
| `near` | the hub shot for our own land, if there is any |
| `worlds` | in order along the way in |
| `walls` | one fewer, below |
| `sunlight` | daylight that comes through behind the runner |
| `fall` | m/s the world rushes up, for a dive |
| `before` | another body before the change, below; leave it out |
| `ease` | frames the flash at `hit` takes to come; without it, one |
| `ribbon` | frames a limb's trail is smoothed over; without it, none |

A wall: `at` metres along the way in, `tint`, `height`, `power`, its own
`hit` and `through` when there are two, and `shut`, `[from, to]`: the
frames over which the curtain sinks behind the runner and the new world
closes round them.

A take:

| Field | What |
| --- | --- |
| `zone`, `base` | the room, and its take in `layers/page/rooms.js` |
| `start` | the shot's frame on which the take's frame 0 falls |
| `frames` | how many |
| `way` | the way they travel in the room, `[x, z]` |
| `cross` | the take's own frame on which they are at 0 metres |
| `edge` | where that is in the village's space |
| `speed` | `[[frame, v], ...]`: the game's clock against the film's |
| `lens` | below; a number, or keys `[[frame, value], ...]` |
| `soft` | 1 for anything that falls, dives or climbs |
| `tall` | metres that fill `lens.fill` of the frame |
| `skeleton` | true: keep every joint of every frame, for `before` |
| `defs` | a file in `page/`, or a list, to load before the takes |
| `hood` | keys, with `"defs": "hood.js"`: 1 blown back, 0 as it was |

A world is `{ "near": true }` (the hub), `{ "take": ... }`, or
`{ "strip": "stone" }` / `{ "strip": "air" }`, the bit between two
walls, which the join draws itself. `body` names the take whose hero is
seen in it and `as` is `light` or `played`. In a strip, `body` is
`[old, new]`: the old one's light comes apart and is the new one's. A
world can also have `clear` and `haze` (metres until its air hides it,
seen through a wall, and the colour), `gain` for the picture, `lift` for
the hero once through, `sun`, how much `sunlight` falls in it, and
`feather`, how wide a streak of the background is against its length
(0.07 takes the comb out of ferns that rush by; without it, none).

## Pine Hollow's hood

The room's hood is up and drawn forward: from the side, a tube with no
face in it. `page/hood.js` moves the points of that cloth as the take is
recorded, back to the hairline and behind the cheek, so light, cloth,
outline and shadow are all of the one shape. In `border-1` it is back
until 128 and forward again by 150, where the lap takes over with the
room's own.

## One body becoming another in mid-run

In `border-1` the runner is the spirit of `waking` until frame 66, and
the hunter's outline from 101. Both run in one stride, so there is only
ever one body. It is off unless the sheet asks for it.

1. `"skeleton": true` on the take, and record it.
2. `"before": true` on the world it happens in, whose `as` is `light`.
3. The sheet's own `before`:

| Field | What |
| --- | --- |
| `shot` | the hub shot that draws the first body |
| `to` | the frame by which it is gone |
| `limbs` | at most 16: `[joint, joint, frame, frame]` |
| `over` | frames the change takes at any one place |
| `sparks` | how many fly off each limb |
| the rest | options of `hub/modules/runner`: `glance`, `eyes`... |

Each limb has its own time, from its first joint to its second: threads
where the new shape will be, then the new light behind them. A pixel
goes by the limbs nearest to it, so a cloak follows the back and a hood
the head. Start with what is nearest the wall. `stride.mjs` hands the
hero's joints to `hub/modules/runner`, which poses the spirit by them.

The names of the joints are the room's own rig's; `boneNames` in
`take.json` lists them. The runner asks for Pine Hollow's (`hips`,
`chest`, `head`, `thighL`, `footL`, `upperL`, `elbowL`, `handL`).
Another room's hero needs a table of names there. Only `border-1` uses
this yet. In a strip, where one hero's light becomes another's,
`[old, new]` still does it the plain way.

## Rules for every zone take

**The lens.** Always on the runner's right, level, moving with them.

| | Value |
| --- | --- |
| `fov` | 32, upright |
| `fill` | 0.5 of the frame's height, feet to crown |
| `at` | 0.465 across: a little room in front |
| Height | half the runner's own height, so about 0.9 m |
| Horizon | so it lies at the middle of the frame, at the waist |
| `ahead` | 40 degrees in the zone, 24 at a border |

- `ahead` is how far in front of square-on the lens stands. At 0 a hood
  or a hat hides the face. Above about 45 the wall no longer reads as a
  wall, and running reads as coming at you.
- **Both takes of a border must have the same lens values on the same
  film frame.** Only then do the two bodies stand in one place. Copy the
  `lens` block, and shift its frames by the difference in `start`.
- `border-1` alone begins close (`fill` 1.32) and in front (38), to show
  the spirit's face, and falls back before the wall comes in.
- Swing between 40 and 24 over 18 frames, and be at rest 8 frames before
  the first wall.
- `border-1` ends on `ahead` 40, `fill` 0.5, `at` 0.465. The lap starts
  there, so hold 40 through Cratefall's border, or record the hunter
  again with other keys after frame 150.

**Size.** `tall` is the body with what it rides: hunter 1.75, horse and
rider 2.6, boar and rider 2. The manta is the exception: its wings are
wider than the frame, so use 3.4, and the rider is what the eye follows.

**Speed across the frame.** The runner doesn't move across it; the
ground does. At `fill` 0.5 it passes at 309 pixels a metre, so 7.6 m/s
is 78 pixels a frame. Faster than 12 m/s is a smear: use a larger `tall`
or slow the take with `speed`.

**When.** The lap is 504 frames. The score has a border on every fourth
beat, so the runner is between the two walls on these lap frames:

| Border | Frame | Film |
| --- | --- | --- |
| Pine Hollow to Cratefall | 0 | 1440 |
| Cratefall to Signal Dunes | 72 | 1512 |
| Signal Dunes to Brasscap | 144 | 1584 |
| Brasscap to Sky Reach | 216 | 1656 |
| Sky Reach to Driftwood | 288 | 1728 |
| Driftwood to Nalati | 360 | 1800 |
| Nalati to Mossgate | 432 | 1872 |

- Mossgate then runs on to 504 and into `breath`.
- **The first one starts inside `border-1`.** With the lens 24 to 40
  degrees ahead, a wall comes into the frame 10 to 15 frames before it
  is reached, and the first wall is reached 8 frames before the border's
  own. So whoever makes Cratefall's border also makes the last 24
  frames of `border-1` again, with the third and fourth world added to
  its sheet. Pine Hollow's take already runs 36 frames past the end for
  this.
- Record each zone from 24 frames before its first wall to 24 after its
  second: 72 + 48 = 120 frames.

**The walls.** Two, at -2 and +2 metres. At 7.6 m/s the body takes 5
frames for one, and 16 from the first to the second. Tint a wall with
the light of the world behind it. Slow time only in `border-1`: its one
long breath is what makes the other seven feel fast.

**Shut every wall.** A lens that stands ahead looks back, so nearly all
it sees past a few metres is through the wall just crossed. Left open,
the old world is the backdrop of the whole next zone. Let both walls
sink over 14 frames, from 3 frames after the body is through. `border-1`
takes 32, because the mill in the sun behind her is worth seeing.

**Sun.** `sunlight` is for a dark world next to a bright one. A room
that is sunny already (Mossgate) burns out with more than 0.1.

**The ground.** 25 m clear and level each side of the wall, nothing tall
between lens and runner. It may lie at any height in its own room: every
height here is measured from the runner's own feet.

**The column of light** over the village stands 562.5 m from a side
zone's centre and 795 m from a corner's, always on the lens's far side,
behind the runner. Add it to the room's scene while recording, not in
the join, so the room's own haze and hills cover it: at the village's
true place, `origin - centre` from `layers/rooms.json`, 12 m wide,
1,500 m tall, pale (0.55, 0.8, 1). With `ahead` at 40 the lens looks 40
degrees back, so the column stands right of the runner when they are
early in a zone and behind them when they leave. Where a room's far view
would hide it (Pine Hollow, Driftwood under water), leave it out. I have
not tried any of this yet.

**No ground (the dive, the manta).** Set `soft` to 1, so the lens falls
with them, and `"ground": false` on their worlds. Then there is no road,
no shadow and no foot of light, and the walls are sheets 500 m tall.
Match the body's line instead of a horizon: the head leads to the right,
and the spine is within 25 degrees in both. Set `fall` to the dive's
speed, so the threads in the wall rush upward past the diver.

## Before you call it done

- Step through every frame from the first wall's appearance to the last
  wall's exit, at full size.
- `measure.py` under 4 pixels on every frame.
- One body in the frame, always. A second one means `lens` differs
  between the takes, or `cross` is wrong.
- Small bright squares in the air are a room's motes that have got into
  the depth: hide them in `page/takes.js`.

## If `layers/` changes

`take.mjs` puts the depth pass into MT1's recorder as it loads it, by
finding two lines of its text, and stops with an error if they have
moved. It would be better inside `layers/`.
