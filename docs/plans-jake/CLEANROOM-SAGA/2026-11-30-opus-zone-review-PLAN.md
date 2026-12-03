# Review every zone, then roll the strengths out

> Written by: Claude

> **State:** in progress, 2026-12-01. Jake approved the plan
> (*"Approved"*), said go on the reviews (*"Go and run zone review for
> all the zones. I want to see the artifact board the heatmap upon
> completion"*), then on the roll-out (question tool, 2026-12-01:
> ZR6 and ZR7, then ZR8). Done: ZR1–ZR8 and ZR10, and ZR12's review
> and brief (Brasscap). The board
> (https://claude.ai/artifact/AVcxtEdv2KaU95gMEZ8VYD) holds 13 zones,
> the catalogue and all nine briefs. Cratefall's review is in its room
> (`docs/REVIEW-R1.md`, `7b216f4`). Open: ZR11 after each Fable run (Jake
> runs the rooms from the mini, Nalati first; every room's review and
> short brief are on its origin main since 2026-12-02), then ZR13.
> Ask: A28.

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

Then he set the categories himself (2026-11-30): audio, title and
loading screens, HUD, *"Does it feel alive like an MMO"*, graphics,
enemy, NPC and main-character animation, quests, chat and shops,
movement and mounts, camera, zone depth, maps, character and
inventory UI, physics, and whether the zone is built well, all
rolling up into six: Graphics; Good zone, content and world; Good and
fun MMO; Well animated and detailed; UI and HUD; Polished, no slop.

**The point** (Jake, the grill, 2026-11-30): *"basically we want to
review all zones, so that some zones can borrow concepts & tehcniques
from other zones … We want to beef up the cleanrooms, and have them
borrow from other cleanrooms to all beef up to the same level of
quality, graphics, polish, content, etc."* The review is the first
half; the roll-out of strengths (D41) is the second.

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
Jake's six categories, 56 criteria, each scored out of 10 with
evidence or `?`.

## Rows

**Two blind authors, then a merger (D42).** Every review and every
brief is made twice, independently, then merged by a third:

1. an **Opus 5.5 subagent** (high effort) does the full work alone;
2. a **Codex GPT 6.2 sol lane** (high effort) does the same work
   alone;
3. a third, separate **Opus 5.5 subagent** (high effort) merges the
   two into one.

Each is a clean room: a fresh context with only the rubric, the
sources and the zone. A reviewer never sees the other reviewer's
work, other zones' reviews or this plan's history. The merger reads
both drafts and the rubric; where the two differ by 3 or more on a
criterion, it checks the evidence itself before it settles the score.
At most 5 Codex lanes and 5 Opus subagents run at once. The Opus
coordinator (this session) only briefs agents, rolls up the
catalogue and keeps the board.

Files: `support/zone-review/<side>-<slug>/opus.md`, `codex.md` and the
merged `REVIEW.md`; briefs as `support/zone-review/briefs/<room>-r1/`
`opus.md`, `codex.md` and the merged `BRIEF.md`.

**Part 1: review**

| Row | Work | Done when | State |
|---|---|---|---|
| ZR1 | **Freeze the rubric.** Jake says go on RUBRIC.md, after a read of Cratefall's `docs/HUD-STUDY.md`, `HUD.md` and `AAA-PLAN.md`. | he approves and its State says frozen. | done (no sha recorded) |
| ZR2 | **Launch lines.** Folded into the reviews (2026-11-30): each reviewer records the commands it used, and each merged `REVIEW.md` has a "Launch" section. For each of the 12 zones, one verified command that serves it and one that plays it to the boss. | each line has run once and its output is noted in `support/zone-review/LAUNCH.md`. | dropped: folded into the reviews (2026-11-30) |
| ZR3 | **Pilot on Cratefall.** The full triple (Opus review, Codex review, Opus merge) on Cratefall first. | the merged review exists, every criterion where the two differ by 3 or more has a sharper anchor in RUBRIC.md, and each agent's time is noted (over an hour splits ZR4 and ZR5 by category). | done (no sha recorded) |
| ZR4 | **Review the four Wildshard zones,** a triple each, as a source only (D41). | four merged reviews exist here, each pinned to a SHA, every score with evidence or `?`. | done (no sha recorded) |
| ZR5 | **Review the eight clean rooms,** a triple each. | eight merged reviews exist, same bar. | done (no sha recorded) |
| ZR6 | **Paired comparisons.** Pine Hollow, Driftwood, Nalati and Nine Dragon, Wildshard against clean room. | each pair has one page: where each side wins, criterion by criterion. **Done** 2026-12-01: [support/zone-review/pairs/](support/zone-review/pairs/) (`pine-hollow.md`, `driftwood.md`, `nalati.md`, `nine-dragon.md`). The clean room wins every pair overall; the engine zones win on made things (Pine Hollow's NPCs and elk, Driftwood's puzzles and shop) and on loaders and quiet HUDs. | done 2026-12-01 |

**Part 2: roll out, round 1**

| Row | Work | Done when | State |
|---|---|---|---|
| ZR7 | **The strengths catalogue.** The Opus coordinator rolls the 12 reviews up into `support/zone-review/CATALOGUE.md`: per criterion, the best zone and why; "no room does this well" with the outside bar from Jake's references where none is good; and an "engine candidate" tag on techniques the engine should own one day. | every criterion has an entry. **Done** 2026-12-01: [CATALOGUE.md](support/zone-review/CATALOGUE.md), all 56, and on the board in every cell's panel (`board/catalogue.json`). No zone reaches 7 on W9, W10, M7, A7, U3 or P4; those point to an outside bar. Rebuilt by `board/build.py` then `board/rollup.py`. | done 2026-12-01 |
| ZR8 | **Round-1 briefs.** One per clean room, by a triple: an Opus and a Codex brief written blind from the room's merged review and the catalogue, merged by a third Opus into `support/zone-review/briefs/<room>-r1/BRIEF.md`: a fix-first list (P scored 0–2, broken mechanics), then the five borrows that most lift its weakest categories toward 7. Content borrows the shape and amount, never the content. Words and media only, no code paths. | all eight exist. **Done** 2026-12-01, nine with Brasscap: `support/zone-review/briefs/<room>-r1/` (`opus.md`, `codex.md`, `BRIEF.md`), written to [BRIEF-WRITER.md](support/zone-review/BRIEF-WRITER.md) and merged to [BRIEF-MERGER.md](support/zone-review/BRIEF-MERGER.md). Each borrow has a standalone Build part and a Source part that `board/room_copy.py` strips for the room. Projected: Cratefall 7.44 (every category 7 or more), Nalati 6.83, Brasscap 6.72, Nine Dragon 6.57, Driftwood 6.56, Sky Reach 6.55, Mossgate 6.50, Signal Dunes 6.48, Pine Hollow 6.16. | done 2026-12-01 |
| ZR9 | **Drop into the rooms.** Each clean room gets its review and its brief, uncommitted, as `REVIEW-R1.md` and `BORROW-R1.md`. | all eight rooms hold both and nothing in them is committed by an agent. Jake changed this for Cratefall (2026-12-01, *"drop the review report ... in the ... repo and push that"*): its review went in as `docs/REVIEW-R1.md`, committed and pushed (`7b216f4`), scrubbed to the standalone rule (no evidence key, decision ids or calibration section pointing back here). 2026-12-02: Jake found the long briefs "ridiculously huge" and asked for at most 400 words for a Fable 5.2 builder. Each room now gets `briefs/<room>-r1/ROOM.md` as `docs/BORROW-R1.md` and a scrubbed review (`board/review_copy.py`) as `docs/REVIEW-R1.md`, both uncommitted in the MacBook checkouts of the eight rooms other than Cratefall. Cratefall moved 382 commits past its review, so it gets a round-2 review (`cleanroom-cratefall-r2/`, at `5b8326f`) first. **Done** 2026-12-02, changed again by Jake (*"ok all borrow and review must be committed and pushed"*, so the mac mini sees them): each room's two files are one pathspec commit on its origin main (Pine Hollow `8bf41dd`, Mossgate `874c8b5`, Driftwood `95453a3`, Sky Reach `d50f8a3`, Signal Dunes `4963f2d`, Nine Dragon `e086975`, Nalati `4f917d9`, Brasscap `662149c`, Cratefall R2 `ca38f48`). | done 7b216f4 |
| ZR10 | **The board.** One artifact: a 12-zone by 56-criteria heatmap, each cell opening its strength, weakness and evidence; the catalogue; links to the briefs. | it is published and linked from this plan. **Done** 2026-12-01: https://claude.ai/artifact/AVcxtEdv2KaU95gMEZ8VYD, 13 zones, the catalogue in every cell and each room's brief in its zone panel. | done 2026-12-01 |
| ZR11 | **Re-review after each Fable run.** Jake runs the rooms weakest first. When a room's run ends, a new triple re-reviews all 56 criteria at the new SHA, and the board is re-published. | every room has a round-1 re-review. | open |
| ZR12 | **Brasscap.** Reviewed, briefed (each by a triple) and dropped the same way when its `NEXT.md` says it plays to its boss. | it has a review, a brief and a place on the board. Review and board done 2026-12-01 (`0bd6c91f`, 6.17), and its brief with ZR8; it drops into its room with the others at ZR9. **Done** 2026-12-02 (`662149c` in its room). | done 0bd6c91f |
| ZR13 | **Empty the scratch.** `tmp/zone-review/` (8.3 GB on 2026-12-02) holds the captures the reviews cite as `O/` and `C/`. After ZR11's last re-review, delete the reviewers' folders, keeping only what a committed review still cites. | `tmp/zone-review/` is gone or under 1 GB and its `.keep` is removed. | open |

Later rounds (round 2 on toward best-in-class) start only on Jake's
word, as new rows.

## Seams

- **Read-only:** no lane edits a zone's repo. Captures and scratch go
  to `tmp/zone-review/` in this repo, and review files to
  `support/zone-review/`. This plan owns both.
- **Clean rooms** belong to Jake's Fable sessions (D34). A lane only
  runs a room that is idle and level with origin, and pins that SHA.
  Agents add only `docs/REVIEW-R<n>.md` and `docs/BORROW-R<n>.md`,
  each a pathspec commit pushed to the room's main (ZR9). Brasscap waits for ZC5.
- **Wildshard shards** have their own agents. Before ZR4, run `hc ls`
  for each repo and don't review one that is mid-change.
- **Ports:** each lane serves on its own port, so lanes never share a
  dev server.
- **Polish Brasswick**
  ([plan](2026-11-30-opus-polish-brasswick-PLAN.md)) stays a
  separate, later pass. Cratefall gets a round-1 brief like every
  room (D41).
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
- `docs/decisions.md`: D41 records the review and roll-out. The
  rubric itself becomes a decision only if Jake makes it the standing
  bar for zones.
- `AGENTS.md`: none.
- Saga master: this plan is listed beside phase 1.

## Decided (Jake, 2026-11-30)

Every ruling (the six categories, the scale out of 10, the bar, the
Kitchen Sink goal, play depth, weighting and the seven conflicts) is
kept in one place: RUBRIC.md, "Rulings behind it".

## Open decisions for Jake

None. ZR1 waits only on his go.
