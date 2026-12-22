# Eight polished 30 s room trailers

> Written by: Claude

> **State:** in progress, 2026-12-22. Open: PT14, Jake's look at the 45 s
> Driftwood cut (A70). PT0-PT13 are done. Jake asked for the work (A55)
> on 2026-12-18 and answered its four picks the same day. PT0-PT8 are built: all
> eight cuts passed a blind review at 8/10, and Jake approved them the
> same day (PT9). His next asks (A57) are built too: the rooms' tooling,
> the old cuts' deletion and the website. So is
> PT13: the 60 s reel passed at 8/10 and is the home page trailer.
> Coordinator: this session (Opus).
>
> Asks: A55, A57, A70.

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
| PT1 | Driftwood Isle, `driftwood-clean-room`, `driftwood`. The reference room: its lessons go into the brief before PT5-PT8. | room cut on origin main, `review.mjs` green, B1-B30 pass in its `TRAILER-30.md`, blind review >= 8/10 | done (2026-12-18): `8fab136`, blind review 4 8/10 (`blind/driftwood-r4.md`) |
| PT2 | Cratefall, `showcase-zone-clean-room`, `cratefall`. | room cut on origin main, `review.mjs` green, B1-B30 pass in its `TRAILER-30.md`, blind review >= 8/10 | done (2026-12-18): `26e3512`, blind review 3 8/10 (`blind/cratefall-r3.md`) |
| PT3 | Brasscap, `brasscap-clean-room`, `brasscap`. | room cut on origin main, `review.mjs` green, B1-B30 pass in its `TRAILER-30.md`, blind review >= 8/10 | done (2026-12-18): `2452ece`, blind review 4 8/10 (`blind/brasscap-r4.md`); Jake to rule on the dressed Queen |
| PT4 | Sky Reach, `sky-reach-clean-room`, `sky-reach`. | room cut on origin main, `review.mjs` green, B1-B30 pass in its `TRAILER-30.md`, blind review >= 8/10 | done (2026-12-18): `a83e47d`, blind review 2 8/10 (`blind/sky-reach-r2.md`) |
| PT5 | Nalati, `nalati-clean-room`, `nalati`. | room cut on origin main, `review.mjs` green, B1-B30 pass in its `TRAILER-30.md`, blind review >= 8/10 | done (2026-12-18): `0766363`, blind review 3 8/10 (`blind/nalati-r3.md`) |
| PT6 | Pine Hollow, `pine-hollow-clean-room`, `pine-hollow`. | room cut on origin main, `review.mjs` green, B1-B30 pass in its `TRAILER-30.md`, blind review >= 8/10 | done (2026-12-18): `3fe33a9`, blind review 5 8/10 (`blind/pine-hollow-r5.md`) |
| PT7 | Mossgate, `mossgate-clean-room`, `mossgate`. | room cut on origin main, `review.mjs` green, B1-B30 pass in its `TRAILER-30.md`, blind review >= 8/10 | done (2026-12-18): `0b5036e`, blind review 3 8/10 (`blind/mossgate-r3.md`) |
| PT8 | Signal Dunes, `signal-dunes-clean-room`, `signal-dunes`. | room cut on origin main, `review.mjs` green, B1-B30 pass in its `TRAILER-30.md`, blind review >= 8/10 | done (2026-12-18): `1742310`, blind review 3 8/10 (`blind/signal-dunes-r3.md`) |
| PT9 | Jake watches all eight. | Jake approves each cut. | done (2026-12-18): "Honestly I think they approved" (A57) |
| PT10 | The kit makes the polished trailer with one command, web copy and loop included; proven on Signal Dunes, whose old cuts go ([retire-brief.md](support/trailers/retire-brief.md)). | `shoot.mjs trailer` remakes Signal Dunes' trailer end to end in a scratch folder, its master is byte for byte the approved one, only that trailer is left on origin main, and the kit here has the same tools. | done (2026-12-18): kit `d6958467`, Signal Dunes `9df8bc2` |
| PT11 | The other seven rooms take it, one lane each. | Same as PT10 in each room, on its origin main. | done (2026-12-18): Driftwood `b91469c`, Cratefall `1ddfee5`, Brasscap `55053d5`, Sky Reach `22604e8`, Nalati `0d90fa4`, Pine Hollow `66974ee`, Mossgate `7631c87` |
| PT12 | showcase.wildshard.io plays the new trailers: the web copy on a press, the loop in the hero and on the cards. | The eight live zone pages play them, on a wide screen and a phone; its checks are green. Before 06:17 on 2026-12-19, when the daily pin bump would meet files over the 25 MiB cap. | done (2026-12-18): site `c571431` and `c9c2491`, all eight checked live |
| PT13 | A 60 s Wildshard reel of the eight zones ([reel-brief.md](support/trailers/reel-brief.md)). | Blind review >= 8/10 and sent to Jake. It goes on the home page only once he has watched it. | done (2026-12-18): cut 2 (`2d2d394c`) passed at 8/10; on the home page at Jake's word, site `839d4af` |
| PT14 | Driftwood V3's 45 s action cut for Twitter, room `79633a61`, storyboard `TRAILER-45.md`. Known weak spot: at 39 s Old Hunger hangs nearly still after the last blow. Its last blind review was 7.5/10, of the cut before the final one. | Jake has watched it. Then the 39 s beat is re-cut if he wants it, and the recorded frames go: `~/projects/game-demos/driftwood-clean-room/tmp/trailer45`. | open: with Jake since 2026-12-22 |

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
- The old trailer shots and edits stay as they are until PT9. The
  hype cut that read `<room>-30s.mp4` is gone: the
  [60 s reel](../../../src/scripts/showcase-reel/cut.mjs) replaced it.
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
