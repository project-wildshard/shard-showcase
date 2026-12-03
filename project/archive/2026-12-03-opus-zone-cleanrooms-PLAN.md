# Implement the eight zone clean rooms (ZC)

> Written by: Claude

> **State:** done, 2026-12-03, archived on Jake's word (A33: *"Do
> you think zone cleanroom is done ?"*, then *"Yes, archive"*). All
> eight zone rooms are implemented: each plays from level 1 to its
> final boss, Brasscap last (ZC5, 2026-12-01); with Cratefall that
> makes nine. ZC-F's site half landed (`format.wildshard.io` is
> named in the master plan); its explainer-artifact half is dropped.
> The `support/` paths below are under
> `docs/plans-jake/CLEANROOM-SAGA/`. Ask: A19, A27, A33.

Saga: [cleanroom saga](../../docs/plans-jake/CLEANROOM-SAGA/2026-11-26-opus-cleanroom-saga-master-PLAN.md),
phase 1. Rules: D31–D36 in `docs/decisions.md`. Research §5 lists
each zone's sources.

## Why

Jake, 2026-11-26: *"in the saga we need to make cleanrooms of the
other 8 zones"*, and on the wrap-up: *"the 8 starter packs for the 8
cleanrooms"*, *"you can make the 9 draft concept arts for the 8
cleanrooms + the art refresh of brashwick"*.

## Rows

| Row | Work | Done when | State |
|---|---|---|---|
| ZC1 | **Starter packs for all eight.** Each zone gets a folder, `~/projects/game-demos/<slug>-clean-room`, after `git init` and with no GitHub. It holds: |  | done (no sha recorded) |
| ZC2 | **Concept candidates** |  | dropped: by D40, 2026-11-26 |
| ZC3 | **Jake's review page** |  | dropped: by D40, 2026-11-26 |
| ZC2 | **One shared brief.** No concept images (D40). All eight `README.md` files are the same brief, `support/zones/BRIEF.md`, under a `# <zone name>` title, stamped by `support/zones/stamp-briefs.py` (`--check` says if any drifted). Anything zone-specific lives in `ZONE-DESCRIPTION.md`: the brief says "the main quest's final boss" and points its art bullet at the description's Look section. Jake, 2026-11-26: *"make the README.md the same in all 8 repos ( minus the title line )"*. |  | done (no sha recorded) |
| ZC4 | **Signal Dunes one-shot (pilot).** Jake runs Fable in the folder. | it is implemented (D33, amended 11-30): the room's own `NEXT.md` says it plays from level 1 to the main boss the description names, and a bot has shown it. | done (no sha recorded) |
| ZC5 | **The other seven.** Same done-when as ZC4, for each of Nalati, Sky Reach, Driftwood, Pine Hollow, Nine Dragon, Mossgate and Brasscap. | Brasscap's `NEXT.md` says it plays to its final boss. **Done** 2026-12-01: Brasscap's `NEXT.md` (`61b5ae6`) plays from level 1 to the Silver Queen at level 20, its media landed (`6bb9a5f`) and its zone review scored it 6.17. | done 6bb9a5f |
| ZC-F | **Phase 2 link.** The shard-format docs site at `format.wildshard.io` and the explainer artifacts are linked from the master plan. | both URLs resolve. Half done, 2026-11-30: the site answers 200 and the master plan's State names it. No explainer artifact is linked yet. | done (site); explainer half dropped (A33, 2026-12-03) |

### ZC1 Starter packs for all eight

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
`Raynos/<slug>-clean-room` (D34, amended 2026-11-30). The
descriptions were renovated in passes at Jake's steer, the last
ones (Mossgate, Brasscap) on 11-30; journals
`2026-11-27-pine-nine-second-pass.md` and
`2026-11-30-brasscap-mossgate-go-big.md`. Each copy here matches its
room's `ZONE-DESCRIPTION.md` on disk, and
`stamp-briefs.py --check` passes.

### ZC4 Signal Dunes one-shot (pilot)

- Done, 2026-11-30: V1 at `aa92536`, now `5c25392`. A bot finishes
  the main quest, and a fair-fight bot beats all three bosses.
- The pilot order was overtaken: Jake started the other rooms
  side by side before it finished, so its lessons never went into
  the other briefs (D33, amended 2026-11-30).

### Where each room stands (2026-11-30)

Read from each room's git (after a fetch) and its own `NEXT.md`, at
about 22:15 on 11-30. Rooms are
`~/projects/game-demos/<slug>-clean-room` and `Raynos/<slug>-clean-room`
on GitHub.

| Room         | Build       | Commits | HEAD      | vs origin |
|--------------|-------------|--------:|-----------|-----------|
| Signal Dunes | V1          |     125 | `5c25392` | level     |
| Nalati       | V1          |     234 | `62b9bfe` | level     |
| Sky Reach    | V1          |     155 | `7dfbbcf` | level     |
| Driftwood    | V1          |      95 | `8e44c79` | level     |
| Pine Hollow  | V1          |      74 | `3602db8` | level     |
| Nine Dragon  | V1          |      56 | `344f9b5` | level     |
| Mossgate     | V1          |     114 | `3fa7f64` | level     |
| Brasscap     | almost done |     168 | `1b767a2` | GitHub    |

- **V1** means the room's own `NEXT.md` says it plays from level 1
  to the final boss, shown by a bot in a headless, phone-sized
  browser. Mossgate's walker passed all 129 legs of its main quest.
- **Brasscap** has no folder in `~/projects/game-demos/` any more.
  Its numbers are read from GitHub, where Jake's Fable session was
  still pushing at 22:12 on 11-30.
- **Every room is clean and level with `origin`**, Signal Dunes
  included (its 9 commits and description edit were pushed).
- **After this plan:** every `NEXT.md` still lists "play it on a real
  iPhone" first. Only Nalati has golden frames (17, CM2), and no room
  has an audit. These are no longer this plan's done-when.

## Seams

- **Owns:** `support/zones/` here and the eight game-demos folders,
  until Jake takes each one over for its Fable run.
- **Media packages** ([CM
  plan](2026-11-30-opus-cleanroom-media-PLAN.md))
  add `tools/media/` and `docs/media/` to each room while it is idle. A
  room's `golden/` from there counts toward ZC4/ZC5 only once Jake has
  called that build done.
- **Stats:** `support/cleanroom-stats.md` and
  `support/fable-usage.md` count each room's code, commits, spend and
  hours.
- **Jake's sessions** own each room's code. An agent touches a room
  only for the CM plan's media lane, and only while the room is idle.

## Verification

ZC1–ZC3 are checked by reading the files and the review page. ZC4 and
ZC5 are checked by each room's `NEXT.md` and its bot run to the final
boss.

## Sync

- `docs/decisions.md`: D31–D36 hold the rules. D33 and D34 were amended
  2026-11-30 to match what happened: the rooms ran side by side, and
  each is on GitHub. D33 was amended again the same day (A27): a room
  is done when it is implemented.
- `AGENTS.md`: none.

## Open decisions for Jake

None. Jake settled what "done" takes on 2026-11-30 (A27): a room is
implemented.
