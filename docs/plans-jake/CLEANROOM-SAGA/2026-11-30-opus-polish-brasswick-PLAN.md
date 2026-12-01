# Polish Brasswick

> Written by: Claude

> **State:** draft, for review, 2026-11-30. A placeholder: four
> headings from Jake, with no rows sized and nothing built until he
> reviews it. Ask: A27.

Saga: [cleanroom saga](2026-11-26-opus-cleanroom-saga-master-PLAN.md),
phase 0. It replaces the [showcase cleanroom
plan](../../../project/archive/2026-11-26-opus-showcase-cleanroom-PLAN.md),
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

| Row | Work                                     | Done when       |
|-----|------------------------------------------|-----------------|
| PB1 | Improve the HUD                          | set at review   |
| PB2 | Improve the graphics                     | set at review   |
| PB3 | Improve the gameplay loop                | set at review   |
| PB4 | Improve the art style and graphics theme | set at review   |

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
