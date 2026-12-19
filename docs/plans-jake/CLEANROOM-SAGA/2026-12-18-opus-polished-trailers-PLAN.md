# Eight polished 30 s room trailers

> Written by: Claude

> **State:** in progress, 2026-12-18. Jake asked for the work (A55)
> and answered its four picks the same day. PT0 is built. PT1-PT4
> (Driftwood, Cratefall, Brasscap, Sky Reach) are in lanes; PT5-PT8
> follow as those land. Coordinator: this session (Opus).
>
> Ask: A55.

## Why

Jake, 2026-12-18 (A55): *"can we make 8 brand new 30s trailers for the
8 V2/V3 zones that are not nine dragon ? Basically I want a trailer that
is really polished and good looking for the games, the existing
trailers work but are too sloppy."* Then: *"like the main character is
facing the wrong way"*, *"or it just makes bad clips and stuff"*,
*"like each trailer must be 10/10 on polish of the trailer itself"*,
*"and showcase the world & gameplay and all the cool shit."*,
*"like it should be a 'wow you made this with a three shot wow' kind of
trailer"*.

His picks (question tool, 2026-12-18):

- **Landscape only.** Portrait can be a later row.
- **About 10 Mbps, about 40 MB** per cut, past PARITY's 15 MB cap,
  for these cuts only.
- **The new cut sits beside the old ones.** The old cuts are retired
  only after he has watched the new ones.
- **The game's own audio plus a synthesized sound-design layer.**

## Context a fresh executor needs

- The bar:
  [support/trailers/TRAILER-BAR.md](support/trailers/TRAILER-BAR.md)
  (B1-B30). The lane brief:
  [support/trailers/lane-brief.md](support/trailers/lane-brief.md).
- **The kit** ([support/media/kit/](support/media/kit/)) already
  records trailer shots on a fixed 60 Hz clock, frame by frame, from
  the 1920x1080 canvas, with scripted cameras (`move`, `orbit`) and
  staged fights. It renders each edit's score offline from the game's
  own audio code, and cuts on a beat grid (surveyed 2026-12-18 in
  `driftwood-clean-room` `6a298f6`). The tooling was never the
  problem.
- **What is sloppy in the old cuts** (review.mjs and contact sheets of
  Driftwood, Mossgate and Brasscap, 2026-12-18):
  - 3.5 Mbps video;
  - a white flash frame into Driftwood's card;
  - Mossgate opens on a pale mist wash;
  - many shots from behind the hero;
  - target rings and foe health bars in fights;
  - empty underwater blue;
  - a near-plane clipped deck shot;
  - flash cuts.
- **The rooms** are in `~/projects/game-demos/<dir>`, all clean and
  level with origin on 2026-12-18. Each `cut.mjs` has drifted from the
  kit's, so a lane edits its own.

## Rows

Each room row (PT1-PT8) is one lane, with
[the lane brief](support/trailers/lane-brief.md). Its done-when, for
`<name>`, is the same in every row, spelled out:

1. `docs/media/trailer/<name>-trailer-30s.mp4` and its poster are on
   the room's origin main.
2. `review.mjs` passes on it.
3. Its `TRAILER-30.md` shows all of B1-B30 passing.
4. A **blind review** scores it 8/10 or better (Jake, 2026-12-18: *"let
   the blind review finish at 8/10"*): a fresh agent that did not make
   the cut scores every B line on it.

| Row | Work | Done when | State |
|-----|------|-----------|-------|
| PT0 | The bar, the lane brief, kit `trailer/review.mjs` and `trailer/polish.mjs`, tried on the old cuts. | On shard-showcase main, and `review.mjs` flags the old cuts' known faults (bitrate, Driftwood's white frame, Mossgate's pale cover). | done (2026-12-18) |
| PT1 | Driftwood Isle, `driftwood-clean-room`, `driftwood`. The reference room: its lessons go into the brief before PT5-PT8. | room cut on origin main, `review.mjs` green, B1-B30 pass in its `TRAILER-30.md`, blind review >= 8/10 | open: blind review 2 6/10 on `efeb233` (`blind/driftwood-r2.md`), lane 1 on round 3 |
| PT2 | Cratefall, `showcase-zone-clean-room`, `cratefall`. | room cut on origin main, `review.mjs` green, B1-B30 pass in its `TRAILER-30.md`, blind review >= 8/10 | open: blind review 2 7.5/10 on `bc09e37` (`blind/cratefall-r2.md`), round 3 queued |
| PT3 | Brasscap, `brasscap-clean-room`, `brasscap`. | room cut on origin main, `review.mjs` green, B1-B30 pass in its `TRAILER-30.md`, blind review >= 8/10 | open: blind review 3 7/10 on `58a1ff7` (`blind/brasscap-r3.md`), lane 3 on round 4 |
| PT4 | Sky Reach, `sky-reach-clean-room`, `sky-reach`. | room cut on origin main, `review.mjs` green, B1-B30 pass in its `TRAILER-30.md`, blind review >= 8/10 | done (2026-12-18): `a83e47d`, blind review 2 8/10 (`blind/sky-reach-r2.md`) |
| PT5 | Nalati, `nalati-clean-room`, `nalati`. | room cut on origin main, `review.mjs` green, B1-B30 pass in its `TRAILER-30.md`, blind review >= 8/10 | done (2026-12-18): `0766363`, blind review 3 8/10 (`blind/nalati-r3.md`) |
| PT6 | Pine Hollow, `pine-hollow-clean-room`, `pine-hollow`. | room cut on origin main, `review.mjs` green, B1-B30 pass in its `TRAILER-30.md`, blind review >= 8/10 | open: blind review 3 7/10 on `6bc4acc` (`blind/pine-hollow-r3.md`), lane 6 on round 4 |
| PT7 | Mossgate, `mossgate-clean-room`, `mossgate`. | room cut on origin main, `review.mjs` green, B1-B30 pass in its `TRAILER-30.md`, blind review >= 8/10 | open: blind review 2 7/10 on `68d3295` (`blind/mossgate-r2.md`); round 3 shipped `0b5036e`, blind review 3 running |
| PT8 | Signal Dunes, `signal-dunes-clean-room`, `signal-dunes`. | room cut on origin main, `review.mjs` green, B1-B30 pass in its `TRAILER-30.md`, blind review >= 8/10 | open: blind review 7/10 on `4747421` (`blind/signal-dunes-r1.md`), lane 8 on round 2 |
| PT9 | Jake watches all eight; his notes become fixes in the same lanes; then each room's old trailers are retired, one commit per room (README lists, `floors.json`). | Jake approves each cut and the old cuts are gone from each room's origin main. | waiting on Jake |

Load: four lanes at once (each with at most two browsers), plus one
blind reviewer. That is five Opus agents, Jake's cap
(2026-12-15).

## Seams

- **This plan owns:**
  - `support/trailers/`;
  - `support/media/kit/trailer/review.mjs` and `polish.mjs`;
  - in each room: the `t30-` shots, the `trailer-30` edit,
    `design-30.json`, `TRAILER-30.md` and the new files in
    `docs/media/trailer/`.
- The old trailer shots and edits stay as they are until PT9, so
  [the hype cut](../../../src/scripts/hype-trailer/cut.mjs), which
  reads `<room>-30s.mp4`, is untouched.
- **FrankenThreeD** (A53) and **HundredX** touch room render and sim
  code. Neither is built yet. The lanes shoot from a committed HEAD,
  so a later change to a room changes nothing already shot.
- Jake's mini sessions push to the same room origins. Lanes commit
  only their own paths, and pull with `--rebase` first.

## Verification

- `review.mjs` on each cut. It is the machine half of the bar (format,
  bitrate, cover, flat or frozen frames, shot lengths, loudness), and
  goes red if any of these regress.
- The blind reviewer's B1-B30 table, written into the lane's
  `TRAILER-30.md` beside the lane's own.
- Jake watching the cuts is the real check (PT9).

## Sync

- **PRD:** none. Media is not in the product spec.
- **Living docs:**
  - [support/media/kit/README.md](support/media/kit/README.md) gains
    `review.mjs` and `polish.mjs` in its trailer table.
  - [support/media/PARITY.md](support/media/PARITY.md) notes the
    `trailer-30` exception: landscape only, about 10 Mbps, design
    layer allowed.
- **decisions.md:** none. Jake's picks are recorded here and in A55.
  They are media rules for one deliverable, not repo decisions.
- **AGENTS.md:** none, as no working rule changed.

## Open decisions for Jake

None open. All four were answered on 2026-12-18.
