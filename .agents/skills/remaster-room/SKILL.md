---
name: remaster-room
description: Remaster one clean room's graphics to the maximum look and feel by running docs/graphics/REMASTER-MANUAL.md on it. One render base, every asset made in code, 92 techniques, a blind critic, then the phone fit. Use for "remaster <room>", "max the graphics of <room>", "run the remaster manual", "make <room> look AAA" or "PS5 graphics for <room>". Not for an engine zone or a mockup match (look-loop), a render bug, or a HUD reskin.
---

# Remaster a clean room

> Written by: Claude (fable-gfx, 2026-12-02). Jake, 2026-12-02: *"i
> really want to truly maxx to the maxx the graphics of everything"*
> and *"Im worried about blender and really think maxxing the
> procedural mathematical approach is king"*.

The method is [the remaster
manual](../../../docs/graphics/REMASTER-MANUAL.md). This skill is the
way in: when a remaster runs, what to read, where the work goes and
when it is done. The 92 techniques live in the manual only.

## When it runs

A remaster runs when Jake names the room and says to remaster it, in
plain words (J281). Until then the manual is documentation: answer
from it and build nothing. One room at a time; Jake's pick for the
first is Brasscap (2026-12-02).

## Read first, in this order

1. Manual §1 to §3: the intent, the six reads, the facts to hold.
2. Manual §10 for the room's row, and [the
   audit](../../../docs/graphics/2026-12-02-graphics-audit.md) for its
   score and gaps.
3. The room itself, `~/projects/game-demos/<slug>-clean-room`:
   `README.md`, `ZONE-DESCRIPTION.md`, `NEXT.md`, `docs/media/README.md`
   and its render folder.
4. A note in `docs/graphics/reference/` only when a technique sends you
   there.

*Done when* you can say which of the six reads the room fails in each
hero view, before any code changes.

## Where the work goes

- **The plan** is a member of the clean-room saga here:
  `docs/plans-jake/CLEANROOM-SAGA/`, written with `write-plan`. Its
  rows are the manual's loop: steps 1 to 4, stage 0 split by §4.1 to
  §4.4, then one row per group A to L of §7, the critic, the phone fit
  and the proof.
- **The code** goes in the room's own repo, in small commits by
  pathspec. The showcase shows a room only after a pin bump; that bump
  is the plan's last row.
- **The room's copy.** A session started inside a room sees nothing
  here, so the room gets its own copy before work starts: write
  `docs/graphics/room/rooms/<room>.md` (the room's starting point, 400
  words at most), then run `node docs/graphics/room/room-copy.mjs <room>
  <room checkout>`. It writes the room's `docs/REMASTER.md`,
  `docs/REMASTER-MANUAL.md`, the audit, every note under
  `docs/reference/` and this skill's room edition, so a room session on
  any machine has all of it.
  `docs/graphics/` here stays the one source: after any change to the
  manual, re-run the copy for every room that has one (Brasscap and
  Cratefall today).
- **The look doc** is the room's `docs/LOOK.md`; stills and clips go in
  its `docs/media/`, shot by its own capture kit (`tools/media/`).
- **Boards** go to Jake as claude.ai artifacts. The camera, board and
  orbit-walk mechanics are `look-loop`'s.
- **Phone numbers** go through the engine's phone queue (manual §3).
  Jake is never asked to measure.

## The loop

Manual §6, eight steps, in order: baseline, declare, references,
cameras, stage 0 then the groups of §7 on the desktop tier, the blind
critic, the phone fit, the proof. Each step carries its own done-when
there. Three rules decide most arguments:

- **Stage 0 first.** No technique is built on the room's old
  hand-written shaders (§4).
- **Code only.** The build loads no outside model, image, environment,
  animation or sound file; one licensed font family is the exception
  (§5).
- **Look first, then fit.** Build every rung on desktop, then drop
  rungs for the phone; never drop one of the six reads (§1).

## Done

The remaster is done when two fresh critics in a row name nothing from
the manual's hunt list (§8), the phone tier holds 60 fps in the worst
view, and Jake signs the before-and-after board (§6 step 8).

## When the manual is wrong

The manual was written before any room was remastered with it. Where a
step fails in practice, fix the manual in the same commit as the
workaround, and say what failed in the plan row.
