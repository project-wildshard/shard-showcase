# Eight zone clean rooms (ZC)

> Written by: Claude

> **State:** in progress, 2026-11-30: ZC1 and ZC2 done, and all
> eight descriptions are final. Six rooms have a V1 that a bot plays to
> the final boss: Signal Dunes, Nalati, Sky Reach, Driftwood, Pine
> Hollow and Nine Dragon. Mossgate and Brasscap are still building in
> Jake's sessions. No room has been played on a real phone, audited or
> called done by Jake, so ZC4 and ZC5 stay open. Ask: A19.

Saga: [cleanroom saga](2026-11-26-opus-cleanroom-saga-master-PLAN.md),
phase 1. Rules: D31–D36 in `docs/decisions.md`. Research §5 lists
each zone's sources.

## Why

Jake, 2026-11-26: *"in the saga we need to make cleanrooms of the
other 8 zones"*, and on the wrap-up: *"the 8 starter packs for the 8
cleanrooms"*, *"you can make the 9 draft concept arts for the 8
cleanrooms + the art refresh of brashwick"*.

## Rows

- [x] **ZC1 Starter packs for all eight.** Each zone gets a folder,
  `~/projects/game-demos/<slug>-clean-room`, after `git init` and
  with no GitHub. It holds:
  - `README.md`, the shared brief;
  - `ZONE-DESCRIPTION.md`, at the D32 bar, in the zone's own look and
    identity, naming nothing from Wildshard;
  - `concept/`, dropped by D40.

  Copies live in `support/zones/<slug>/` here, with a `SOURCES.md`
  that the clean room never sees. The slugs are `signal-dunes`,
  `sky-reach`, `mossgate`, `brasscap`, `driftwood`, `pine-hollow`,
  `nalati` and `nine-dragon`. Done when all eight folders and copies
  exist, and each description has a main-quest boss, a level range
  and elites.

  Since then (checked 2026-11-30): every room now has a GitHub repo,
  `Raynos/<slug>-clean-room`, against D34's "no GitHub". The
  descriptions were renovated in passes at Jake's steer, the last
  ones (Mossgate, Brasscap) on 11-30; journals
  `2026-11-27-pine-nine-second-pass.md` and
  `2026-11-30-brasscap-mossgate-go-big.md`. Each copy here matches its
  room's `ZONE-DESCRIPTION.md` on disk, and
  `stamp-briefs.py --check` passes.
- [x] ~~**ZC2 Concept candidates.**~~ ~~**ZC3 Jake's review page.**~~
  Dropped by D40, 2026-11-26. 81 candidates were made and put on a
  review page (`7b08cd6`); Jake: *"they just dont look like real game
  screenshots, its all that openai sloppy vibe"*. The candidates were
  removed from the tree; the scripts stay in
  `support/concept-art/` as a record.
- [x] **ZC2 One shared brief.** No concept images (D40). All eight
  `README.md` files are the same brief, `support/zones/BRIEF.md`,
  under a `# <zone name>` title, stamped by
  `support/zones/stamp-briefs.py` (`--check` says if any drifted).
  Anything zone-specific lives in `ZONE-DESCRIPTION.md`: the brief
  says "the main quest's final boss" and points its art bullet at
  the description's Look section. Jake, 2026-11-26: *"make the
  README.md the same in all 8 repos ( minus the title line )"*.
- [ ] **ZC4 Signal Dunes one-shot (pilot).** Jake runs Fable in the
  folder. Done when D33 holds: it plays on a phone to the main boss
  the description names, an Opus audit scores the D32 bar, and the
  golden frames are shot.
  - Built, 2026-11-30: V1 at `aa92536`, 116 commits. A bot finishes
    the main quest, and a fair-fight bot beats all three bosses.
  - Not yet: a real phone, the audit, golden frames, Jake's "done".
  - The pilot order was overtaken: Jake started the other rooms
    side by side before it finished, so its lessons never went into
    the other briefs (see Open decisions).
- [ ] **ZC5 The other seven.** Same done-when as ZC4, for each of
  Nalati, Sky Reach, Driftwood, Pine Hollow, Nine Dragon, Mossgate
  and Brasscap. Where each one stands is in the table below.
- [ ] **ZC-F Phase 2 link.** The shard-format docs site at
  `format.wildshard.io` and the explainer artifacts are linked from
  the master plan. Done when both URLs resolve. Half done,
  2026-11-30: the site answers 200 and the master plan's State names
  it. No explainer artifact is linked yet.

### Where each room stands (2026-11-30)

Read from each room's git and its own `NEXT.md` ("where V1 stands").

| Room         | Build    | Commits | HEAD      | vs origin            |
|--------------|----------|--------:|-----------|----------------------|
| Signal Dunes | V1       |     116 | `aa92536` | 9 ahead, 1 dirty     |
| Nalati       | V1       |     234 | `62b9bfe` | level                |
| Sky Reach    | V1       |     147 | `2b9ea44` | level                |
| Driftwood    | V1       |      86 | `42ac110` | level, 1 untracked   |
| Pine Hollow  | V1       |      66 | `132ff9f` | level                |
| Nine Dragon  | V1       |      46 | `401dbe5` | level                |
| Mossgate     | building |      49 | `aa406e6` | level, 2 dirty       |
| Brasscap     | building |      36 | `1ba13c0` | level, 2 dirty       |

- **V1** means the room's own `NEXT.md` says it plays from level 1
  to the final boss. Every one was shown by a bot in a headless,
  phone-sized browser. Every `NEXT.md` puts "play it on a real
  iPhone" first, and none has been.
- **Golden frames:** only Nalati has any, 17 "now" frames from its
  media package (CM2). They count for ZC5 only once Jake calls
  Nalati done.
- **Audit:** none yet for any room.
- **Signal Dunes** is 9 commits ahead of `origin` and its
  `ZONE-DESCRIPTION.md` has an uncommitted 7-line edit that matches
  the copy here. Both are Jake's; no agent pushes or commits them.
- **Mossgate and Brasscap** had live sessions and commits at about
  15:10 on 11-30. Their dirty files are that work.

## Seams

- **Owns:** `support/zones/` here and the eight game-demos folders,
  until Jake takes each one over for its Fable run.
- **Media packages**
  ([CM plan](2026-11-30-opus-cleanroom-media-PLAN.md)) add
  `tools/media/` and `docs/media/` to each room while it is idle. A
  room's `golden/` from there counts toward ZC4/ZC5 only once Jake has
  called that build done.
- **Stats:** `support/cleanroom-stats.md` and
  `support/fable-usage.md` count each room's code, commits, spend and
  hours.
- **Jake's sessions** own each room's code. An agent touches a room
  only for the CM plan's media lane, and only while the room is idle.

## Verification

ZC1–ZC3 are checked by reading the files and the review page. ZC4 and
ZC5 are checked by a phone playthrough, the audit and the frames.

## Sync

- `docs/decisions.md`: D31–D36 hold the rules. D33 (pilot, then one at
  a time) and D34 (no GitHub) no longer match what happened; see Open
  decisions.
- `AGENTS.md`: none.

## Open decisions for Jake

- **D33 and D34 drifted.** The rooms ran side by side, not one at a
  time after the Signal Dunes pilot, and every room is on GitHub.
  Should `docs/decisions.md` be amended to match, or do they still
  hold for what comes next (the audits, an AAA push)?
- **What "done" takes now.** D33's done-when needs a real-phone
  playthrough, an Opus audit and golden frames. Six rooms wait only
  on those. Jake picks which room goes first.
