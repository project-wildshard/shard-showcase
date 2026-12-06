# Polish Brasswick

> Written by: Claude

> **State:** overtaken, archived 2026-12-05 on Jake's word (A41:
> *"do you think it's still relevant, brasswick had 3 major versions
> now"*, then *"ok archive it"*). Never reviewed and no row was ever
> split. Cratefall's own sessions did all four headings in its repo
> from 12-01 to 12-03: the Highland Foundry art direction (PB4), the
> round-two alignment rows (PB1, PB3) and the graphics remaster (PB2).
> PB5's media items are stale: the stills were re-shot on 12-03 and
> `docs/media/` is now 153 MB. The open work is in Cratefall's own
> `docs/NEXT.md`, `docs/REVIEW-R3.md` and `docs/BORROW-R3.md`. The
> open decision answered itself: the polish landed in Cratefall.
> Ask: A27, A41.

Saga: [cleanroom saga](../../docs/plans-jake/CLEANROOM-SAGA/2026-11-26-opus-cleanroom-saga-master-PLAN.md),
phase 0. It replaces the [showcase cleanroom
plan](2026-11-26-opus-showcase-cleanroom-PLAN.md),
closed the same day.

## Why

Jake, 2026-11-30 (A27): *"Close showcase cleanroom plan and make a
new plan called 'Polish brasswick'. Polish brasswick is draft / for
review and it's mostly just a placeholder"*, with four points:

- Improve the HUD.
- Improve the graphics.
- Improve the gameplay loop.
- Improve the art style and graphics theme.

## Context a fresh executor needs

- **What Brasswick is.** It is the showcase zone's town. Its clean
  room is Cratefall: `~/projects/game-demos/showcase-zone-clean-room`
  (`Raynos/showcase-zone-clean-room`), at `26d30fc` on 2026-11-30 and
  live at <https://raynos.github.io/showcase-zone-clean-room/>.
- **Its own docs:** `docs/HUD.md`, `docs/HUD-STUDY.md`, `docs/LOOK.md`,
  `docs/COMBAT.md`, `docs/AAA-PLAN.md` and `docs/PLAYTEST.md` in that
  repo, plus 25 golden frames and the media library in `docs/media/`.
- **A standing steer** from the closed plan (2026-11-26): *"I
  appreciate and like the 'quality of the work' but not the art
  direction"*. Keep its geometry, detail and density; its neon and
  palette are not the target. The look is set in words only (D40).
- **Who builds:** Jake runs Fable in the room himself (D34). Agents
  prepare inputs and never edit its code.

## Rows

Placeholders, one per point. Each is split into lane-sized rows,
with done-when lines, once Jake reviews it.

| Row | Work | Done when | State |
|---|---|---|---|
| PB1 | Improve the HUD | set at review | open |
| PB2 | Improve the graphics | set at review | open |
| PB3 | Improve the gameplay loop | set at review | open |
| PB4 | Improve the art style and graphics theme | set at review | open |
| PB5 | Cratefall media: what the three-view | see below | open |
|     | re-shoot (MV9) left                      |                 |

PB5 holds what the MV plan's Cratefall row
([archived](2026-12-01-opus-cleanroom-media-three-views-PLAN.md))
left when Jake called it done on 2026-12-01: *"push those and then
call it done"*. Shoot from the MacBook clone only, never the mini.

- **The title frame:** golden 01's landscape take was shot from
  `511d70c`, where "ENTER BRASSWICK" overlaps the CRATEFALL title.
  Round two's `9e5f0c9` looks like the fix. Done when the landscape
  take is re-shot from a newer HEAD, the overlap is gone and the site
  pin carries it.
- **Two weak wide takes:** a dark post covers the left fifth of the
  riding course (zone and golden 19, landscape and desktop), and
  foliage fills the right of the rock lookout (zone and golden 18).
  Done when both have a clear landscape and desktop take.
- **One-view sections:** HUD, combat and features are one view
  (`asShot` in `floors.json`). Done when they are shot in three views
  and `asShot` is gone, or Jake keeps them one view.
- **Size:** the library is about 131 MB, over the 120 MB cap; clips
  and trailers are about 85 MB of it. Done when `docs/media/` is
  under 120 MB.

## Seams

- **Owns:** this file only.
- **Cratefall's repo** is Jake's Fable session's. Its own `docs/`
  plans (`AAA-PLAN.md`, `UI-ENGINE-PLAN.md`) may already cover parts
  of PB1–PB4, so review them before splitting rows.
- **Media plan:** Cratefall's `docs/media/` is the reference every
  zone room is checked against. A polish that changes the look makes
  that package stale.

## Verification

None yet: nothing is built from a draft. Each row gets its check when
it is split.

## Sync

- `docs/prd.md`: none, because it is a placeholder with no product
  change yet.
- `docs/decisions.md`: none yet.
- `AGENTS.md`: none.
- Saga master: phase 0 now points here.

## Open decisions for Jake

- **Where the polish lands:** in Cratefall (the clean room), or in
  this repo's shard. This draft assumes Cratefall, because the
  "art refresh of brashwick" was its restyle.
