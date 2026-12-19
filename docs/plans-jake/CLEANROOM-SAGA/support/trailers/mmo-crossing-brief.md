# Lane brief: one crossing of the MMO trailer

> Written by: Claude

Read [the lane brief](mmo-lane-brief.md) first, then
`src/scripts/mmo-trailer/world/README.md`. This page says what a
crossing must be.

## Why

Jake, after the third cut: "I'm missing the really hype zone
transitions. Like playing in dunes and the. Going to the edge walking
over the road and walking into another zone and seeing it all in engine
in 3D." and "I'm missing the hype of seeing zones from other zones on the
horizon." On the first stills: "The real crossing is missing the 62.5m
road of the grid from the current alpha mmo."

The measure is `tmp/mmo-trailer/mt19/dunes-brasscap-480p.mp4`: look at
it in single frames before you start. Yours should be as good and
different.

## The four, and their places in the film

| Shot                    | Film frames | Length |
| ----------------------- | ----------- | ------ |
| `world-village-pine`    | 1062-1242   | 180    |
| `world-dunes-brasscap`  | 1242-1476   | 234    |
| `world-sky-driftwood`   | 1476-1656   | 180    |
| `world-nalati-mossgate` | 1656-1836   | 180    |

A beat is 18 frames, and every shot starts on one. The change of body
falls on a beat of the shot (a multiple of 18).

## What each must have

1. One take: the hero plays in his zone, crosses the alpha's road from
   kerb to kerb, and plays on in the next. No cut, no flash that hides
   a join.
2. The hero moves as his game moves him (a run, a leap, a glide, a
   gallop), leaning into it, feet on the ground, facing where he goes.
   Jake's word on older trailers: "the main character is facing the
   wrong way".
3. A moment on the road when the lens looks down its length: lamps,
   yellow lines, the green sign with the next zone's name, sharp for at
   least 15 frames.
4. At least two other zones on the horizon, big enough to know on a
   phone.
5. The change: old body, our spirit, new body, in about 20 frames. Never
   two bodies with four legs at once: one fades in the place and pose of
   the other.
6. The first second shows at once where we are; the last second shows the
   new hero at home in the new zone.
7. Its own camera idea, so that four crossings aren't one shot four
   times.

## How to work

- Everything through `world/record.mjs` with your own sheet and your own
  hub shot. `world/`, `hub/modules/world` and `hub/modules/roads` are
  shared: small changes only, behind a setting of your sheet, committed
  at once, and never breaking `dunes-brasscap`. Tell the lane that owns
  them (`a698afaeacc83ca24`) when you change a shared file.
- Your recordings and tests go in `tmp/mmo-trailer/<lane>/`; final frames
  in `tmp/mmo-trailer/shots/<shot>/` (1920x1080 jpg, from 00000).
- One browser at a time. Draft first (few samples, 480p), then look at
  every frame on sheets, fix, then the final at 32 samples.
- Start long runs from the repo's root, never from inside
  `tmp/mmo-trailer`: a hook kills what runs there when a lane stops.
- Send "main" one still when the idea stands, then the draft clip, then
  the report. Ship the whole shot in one go.
- At the end: commit by path with a journal line, delete your scratch,
  and report the marks for the sound: each footfall or hoof beat on the
  road, the kerb, the change, the landing, the gate.
