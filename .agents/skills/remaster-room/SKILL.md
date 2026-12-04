---
name: remaster-room
description: Remaster one clean room's graphics to a top-tier look by building from docs/graphics/HOW-TO-GRAPHICS-BIBLE.md, the one graphics document - proven three.js techniques with code, values, costs and traps, and the process. Use for "remaster <room>", "max the graphics of <room>", "make <room> look AAA", "PS5 graphics for <room>", or a question about which graphics techniques work. Not for an engine zone or a mockup match (look-loop), or a HUD reskin.
---

# Remaster a clean room

> Written by: Claude. Jake, 2026-12-03: *"Its one fucking document bro,
> combine them"*.

Everything is in one file:
[the graphics bible](../../../docs/graphics/HOW-TO-GRAPHICS-BIBLE.md).
This skill says how to read it and how a room gets its copy.

## When it runs

A remaster runs when Jake names the room and says to remaster it, in
plain words. Until then the bible is documentation: answer from it and
build nothing. One room at a time.

## Read, in this order

1. The room's starting note,
   [docs/graphics/room/rooms/](../../../docs/graphics/room/rooms/)`<room>.md`.
2. The bible's top screen: the ten laws, how to read it, the index.
   The bible is longer than one `Read`: find sections with
   `grep -n '^## \|^### '` and read by offset; cite § numbers.
3. The bible's §11, running a remaster: the staffing, the spikes, the
   critic, the target loop (§11.9) and the Codex worker (§11.10).
4. Before an area's first commit: that area's section, whole. Then add
   one line per technique to the read receipt at the top of
   the room's `docs/LOOK.md` (`§2.8 | API | starting values`). No receipt, no
   build. Every look commit names its entry: `look(§6.11): …`, or
   `look(no entry): …`.
5. A note in `docs/graphics/reference/` when an entry's *Source* line
   sends you there.

A lane brief names its entries by § and heading and pastes only the
laws and those entries' *Values* and *Trap* lines, never a whole
section. Engine lanes that change what is drawn, culled or seen
through the lens get their entries too (§11.3).

## The room's copy

A session inside a room sees nothing here, so the room gets its own
copy before work starts:

    node docs/graphics/room/room-copy.mjs <room> ~/projects/game-demos/<slug>-clean-room

It writes the room's `docs/REMASTER.md` (its note),
`docs/HOW-TO-GRAPHICS-BIBLE.md`, `docs/reference/` and this skill's
room edition (`docs/graphics/room/room-skill.md`), with no link or
name pointing back here or at another room. It fails if the bible cites
a missing note. Commit the copy in the room by pathspec. After any
change to the bible, re-run it for every room that has a copy.

## Done

*Handed over*, per the bible's §11.1. Jake's sign-off is his.

## When the bible is wrong

Fix the bible here, in the same commit as the workaround, with the
evidence (SHA, frame, critic line), and re-run the room copies.
