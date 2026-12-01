# Review the zones: one rubric, twelve zones

> Written by: Claude

> **State:** ready for review, 2026-11-30. The rubric comes first
> (Jake: *"we need to make a review rubric plan first"*). Jake has
> ruled on every open decision and all seven conflicts (Decided,
> below). No zone is reviewed until he says go on ZR1. Ask: A28.

Saga: [cleanroom saga](2026-11-26-opus-cleanroom-saga-master-PLAN.md),
beside phase 1. Surveyed 2026-11-30 against this repo at `c2d1d85`.
The ground it stands on, from meta, singleplayer and this repo, is
[support/zone-review/WHAT-GOOD-LOOKS-LIKE.md](support/zone-review/WHAT-GOOD-LOOKS-LIKE.md).

## Why

Jake, 2026-11-30 (A28): *"what I actually wanted to do was to do a
full review: The 4 main zones of wildshard ( pine , driftwood ,
nalati , nine dragon ) and the 8 cleanrooms ( brasscap is not done
yet )"*, with up to 5 Codex lanes (GPT 6.2 sol). Then, in order:

- *"we need to make a review hubric plan first"*, *"like we should
  plan how do we review the zone"*;
- review it *"against the goal of the kitchen sink"*, *"against the
  goal of a fun zone"*, *"against the expected standards"*;
- read the parked plans first (PS5 feel, prototype to MMO, the Guild
  Wars 2 fun zone, WorldClaw), *"to kind of understand 'WTF is a good
  zone' lol."*, *"and also wtf is a good MMO"*, *"and also wtf is a
  good HUD"*, *"and also wtf is polished & finished"*.

His four questions are the rubric's four lenses. His three goals map
onto them: the fun zone is lens Z, the Kitchen Sink's goal is lens M,
and the expected standards are lenses H and P.

## The twelve zones

Wildshard shards are `~/projects/games/wildshard/shard-<slug>`; clean
rooms are `~/projects/game-demos/<slug>-clean-room`.

| #  | Zone         | Side       | Repo folder                    |
|----|--------------|------------|--------------------------------|
| 1  | Pine Hollow  | Wildshard  | `shard-pine-hollow`            |
| 2  | Driftwood    | Wildshard  | `shard-driftwood`              |
| 3  | Nalati       | Wildshard  | `shard-nalati`                 |
| 4  | Nine Dragon  | Wildshard  | `shard-nine-dragon`            |
| 5  | Cratefall    | clean room | `showcase-zone-clean-room`     |
| 6  | Signal Dunes | clean room | `signal-dunes-clean-room`      |
| 7  | Nalati       | clean room | `nalati-clean-room`            |
| 8  | Sky Reach    | clean room | `sky-reach-clean-room`         |
| 9  | Driftwood    | clean room | `driftwood-clean-room`         |
| 10 | Pine Hollow  | clean room | `pine-hollow-clean-room`       |
| 11 | Nine Dragon  | clean room | `nine-dragon-clean-room`       |
| 12 | Mossgate     | clean room | `mossgate-clean-room`          |

Brasscap joins as a 13th when its `NEXT.md` says it plays to its
final boss (ZC5). Four zones exist on both sides (Pine Hollow,
Driftwood, Nalati, Nine Dragon), so they also get a paired
comparison.

## The rubric

The rubric, and how a lane plays and scores a zone, is in
[support/zone-review/RUBRIC.md](support/zone-review/RUBRIC.md):
four lenses (a good zone, a good MMO, a good HUD, polished and
finished), 47 criteria, each scored out of 10 with evidence or `?`.

## Rows

Each row is one Codex lane's job, under an hour.

- [ ] **ZR1 Freeze the rubric.** Jake reviews RUBRIC.md and
  answers the open decisions; it is frozen into
  `support/zone-review/RUBRIC.md`. Done when he approves and the
  file matches.
- [ ] **ZR2 Launch lines.** For each of the 12 zones, one verified
  command that serves it and one that plays it to the boss. Done when
  each line has run once and its output is noted in
  `support/zone-review/LAUNCH.md`.
- [ ] **ZR3 Calibrate.** Two lanes score Cratefall alone, without seeing
      each other's work. Done when every criterion where they differ by
      3 or more (out of 10) has a sharper anchor in RUBRIC.md, and the
      lane's time is noted (over an hour splits ZR4 and ZR5 by lens).
- [ ] **ZR4 Review the four Wildshard zones,** one lane each. Done
  when four review files exist, every score with evidence or `?`.
- [ ] **ZR5 Review the eight clean rooms,** one lane each, in two
  waves of four. Done when eight review files exist, same bar.
- [ ] **ZR6 Paired comparisons.** Pine Hollow, Driftwood, Nalati and
  Nine Dragon, Wildshard against clean room. Done when each pair has
  one page: where each side wins, criterion by criterion.
- [ ] **ZR7 The board.** All 12 zones by 47 criteria as an artifact
  for Jake, with the gaps ranked across zones. Done when it is
  published and linked from this plan.

ZR4 and ZR5 are 12 lanes in three waves of at most 5.

## Seams

- **Read-only:** no lane edits a zone's repo. Captures and scratch go
  to `tmp/zone-review/` in this repo, and review files to
  `support/zone-review/`. This plan owns both.
- **Clean rooms** belong to Jake's Fable sessions (D34). A lane only
  runs a room that is idle and level with origin; all seven were on
  2026-11-30. Brasscap waits for ZC5.
- **Wildshard shards** have their own agents. Before ZR4, run `hc ls`
  for each repo and don't review one that is mid-change.
- **Ports:** each lane serves on its own port, so lanes never share a
  dev server.
- **Polish Brasswick**
  ([plan](2026-11-30-opus-polish-brasswick-PLAN.md)) takes
  Cratefall's review as the input for PB1–PB4.
- **Not read yet:** Cratefall's `docs/HUD-STUDY.md`, `HUD.md` and
  `AAA-PLAN.md`. ZR1 reads them before the rubric is frozen.

## Verification

ZR3's calibration is this plan's check: if two lanes can't score the
same zone within 2 points out of 10, the rubric isn't sharp enough to
use.
After that, Jake spot-checks one review against his own play of that
zone.

## Sync

- `docs/prd.md`: none, because a review isn't a product change.
- `docs/decisions.md`: the rubric becomes a decision only if Jake
  makes it the standing bar for zones.
- `AGENTS.md`: none.
- Saga master: this plan is listed beside phase 1.

## Decided (Jake, 2026-11-30)

- **The bar:** a style nailed, not AAA realism (the score table).
- **Kitchen Sink lens:** player-facing only, *"plays like an MMO
  zone"*. Its authoring goal (0 % custom TypeScript) isn't scored.
- **Play depth:** 15 minutes by hand, then one fight per band, an
  elite and the boss, with the bots doing the walk.
- **Weighting:** the four lenses count equally; gaps rank by lens Z.
- **The seven conflicts** (WHAT-GOOD-LOOKS-LIKE, last section):
  1. Camera: D35 (third person, first person for a drawn ranged
     weapon), and on macOS *"right click for aiming should be a
     toggle"*.
  2. Landscape counts: portrait and landscape phone HUDs.
  3. Done: *"Assume the fucking agents made the zone done, but yeah
     sure we should sanity check done lol"*. P9 is that check.
  4. Fun: lanes score lens Z with evidence; Jake's own play overrules
     any of it.
  5. The bar: as above.
  6. Loading screens: detailed is good (OB8, H11).
  7. Levels are required (M1).

## Open decisions for Jake

None. ZR1 waits only on his go.
