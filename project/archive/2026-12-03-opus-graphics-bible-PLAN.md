# One graphics bible that agents actually use

> Written by: Claude

> **State:** done, 2026-12-03. Every row built and pushed; the bible is
> `docs/graphics/HOW-TO-GRAPHICS-BIBLE.md` (4,400 lines, 121 entries),
> the old manual, redline and audit report are in
> `project/archive/graphics/`, and Brasscap (`455b2d7`) and Cratefall
> (`02217f6`) carry the room copy. Ask: A34.

Saga: [cleanroom
saga](../../docs/plans-jake/CLEANROOM-SAGA/2026-11-26-opus-cleanroom-saga-master-PLAN.md).
Surveyed 2026-12-03 against this repo at `9507f824`, Brasscap at
`55cc218`, Cratefall at `f565b75`.

## Why

Jake, 2026-12-03, on the remaster audit: *"nothing talks about 'what
AAA graphics three.js techniques worked and failed'"*, *"Its supposed
to be a list of technical threejs typescript techniques"*, *"i really
thought it was a tutorial on how to do really fucking good world,
game, art, graphics, AAA PS5 in three.js"*, *"maybe it should be one
fucking HOW-TO-GRAPHICS-BIBLE.md file"*, *"Its one fucking document
bro, combine them"*, *"how do we fix the system such that future
agents read all of it"*. On the look: *"all the 9 zones have their own
fucking vibe, own art style... it needs to be top fucking tier, but it
doesnt have to look like UE5 / black desert"*. On who: *"Me,
sequentially"* (this session writes it; no Fable, no lanes). The
goal, in his words: *"how do we update `docs/graphics` such that we
can use it on the other 7 clean rooms and the end result is going to
be as good as it can be"*.

What exists today, and why it failed:

- `docs/graphics/REMASTER-MANUAL.md`: 1001 lines. §7 lists 92
  techniques in 545 lines of prose, no code; the other ~455 lines are
  process. It says "each technique is a hint, not a recipe".
- `docs/graphics/reference/`: about 5,800 lines of ladders, three.js
  APIs and costs, also no code. Cratefall's run never opened them;
  Brasscap got them late (audit RA1, RA2).
- The skill and the room copies: three more files saying the same
  thing in other words.
- The audit's evidence: all 83 cited APIs are real; of the 92, 32
  worked in the rooms, 13 mixed, 8 unproven, 4 failed, 35 never tried
  ([technique-audit.md](../../docs/plans-jake/CLEANROOM-SAGA/support/remaster-audit/technique-audit.md)).
  The failures share one cause: form and distance faked in shaders.
  Two ledgers hold the code of what was built, with verdicts
  ([Brasscap](../../docs/plans-jake/CLEANROOM-SAGA/support/remaster-audit/techniques-brasscap.md), 48;
  [Cratefall](../../docs/plans-jake/CLEANROOM-SAGA/support/remaster-audit/techniques-cratefall.md), 42).

## What the bible is

`docs/graphics/HOW-TO-GRAPHICS-BIBLE.md`, one file, and the only
graphics doc an agent needs:

1. **Ten laws** on one screen, each from evidence (e.g. shape lives in
   the mesh, shaders do light and material; on `WebGPURenderer` the
   lever is draw count; fix light before colour; never tune colour to
   a painting).
2. **An index**: area → line range, so an agent reads its area whole.
3. **One section per area**, in build order: render base, light,
   atmosphere and sky, surfaces, form and terrain, vegetation and
   water, far distance, characters, motion, effects and camera, the
   image, HUD, budget and phone. Each technique entry:
   - the look it buys, in one line;
   - the three.js 0.187 API (`WebGPURenderer` and its WebGL2 path);
   - **code**: TypeScript/TSL that compiles, taken from a room when
     proven; none for untried techniques (Jake's pick);
   - the values that make it look right;
   - cost on desktop and phone (measured, or marked estimate);
   - **status**: worked / failed / untried in our rooms, with the
     ledger entry and SHA;
   - the trap.
4. **Art style is the room's.** The bible is technique, not a look;
   each room's `LOOK.md` keeps its own style lines.
5. **Running a remaster** on one page at the end: the hand-over end,
   the critic, the budget, the stage 0 spike, the read receipt.

## Rows

| Row | Work | Done when | State |
|---|---|---|---|
| GB1 | Skeleton, laws, index | file + template | done 323190c8 |
| GB2 | Render base, budget | section + code | done 15d1859e |
| GB3 | Light | section + code | done b9431563 |
| GB4 | Atmosphere and sky | section + code | done e89e1406 |
| GB5 | Surfaces | section + code | done e89e1406 |
| GB6 | Form, terrain, far | section + code | done e89e1406 |
| GB7 | Vegetation, water | section + code | done e89e1406 |
| GB8 | Characters | section + code | done e89e1406 |
| GB9 | Motion | section + code | done e89e1406 |
| GB10 | Effects, camera | section + code | done e89e1406 |
| GB11 | Image, HUD | section + code | done e89e1406 |
| GB12 | Running a remaster | one page | done e89e1406 |
| GB13 | Code checked | API check green | done e89e1406 |
| GB14 | Wire it in, retire | rooms updated | done f99ff825 |
| GB15 | Notes for 7 rooms | 7 room notes | done beadd981 |

- **GB1.** The file, the entry template, the ten laws (each citing a
  ledger entry), the index. Done when an agent can find any area's
  line range from the top screen.
- **GB2–GB11, one per area.** *As built:* GB2 and GB3 by this session;
  GB4–GB11 by eight Opus subagents in parallel on Jake's "fanout",
  assembled and checked here. Source order for each: the two ledgers
  (proven code, verdicts), then `reference/max-ladders.md` and
  `threejs-ecosystem.md` for the rungs not built, then the three.js
  0.187 source in a room's `node_modules/three` for exact signatures.
  Every manual §7 id in the area appears once, with its status from
  `technique-audit.md`. Done when every entry has code (or *sketch*),
  values, cost and status, and the area's failures are stated with their
  cause.
- **GB12.** The process on one page, from the audit's redline: the
  hand-over end and `/goal` wording, a critic that can pass (fixed
  brief, severity, round cap), numeric stop rules, the stage 0 spike
  and the WebGL route, the phone check or labelled proxy, a one-night
  budget, and the read receipt (before building an area, read its
  section whole and write rung, API and values into `LOOK.md`). Done
  when it fits one page.
- **GB13.** *As built:* the blocks are room excerpts that lean on their
  files (each names its file and SHA), so `tsc` alone cannot compile
  them; the check that ran instead lists every `THREE.*` and three.js
  class name in the bible against every export of three 0.187's `src`
  and addons (all found), plus all 92 old ids present, tables ≤ 80
  columns and code lines ≤ 90. *Planned:* extract every code block into
  a scratch TypeScript project against `three@0.187.0` and its types
  (copied from a room's `node_modules`, read only) and run
  `tsc --noEmit`. Done when it is green, or each block that cannot
  compile alone is marked *excerpt* with the file it comes from.
- **GB14.** The skill becomes a pointer (read the laws, the index,
  then your area whole; write the receipt). `room-copy.mjs` copies the
  bible and fails if any file it cites is missing. Re-run for
  Brasscap and Cratefall. Move `REMASTER-MANUAL.md`, the redline and
  the audit report to `project/archive/graphics/`; `reference/` stays
  (Jake's pick). *As built:* the copy also makes every file stand
  alone (other rooms become "the Western room" and so on, outward
  links dropped) and fails if a copy names this repo.
  Done when both rooms hold the bible on origin main and no live doc
  points at the old manual.

- **GB15.** A starting note for each of the other seven rooms
  (Driftwood, Mossgate, Nalati, Nine Dragon, Pine Hollow, Signal
  Dunes, Sky Reach) in `docs/graphics/room/rooms/<room>.md`, as
  Brasscap and Cratefall have: the look to keep, its art style in its
  own words, its weakest areas (from the 12-02 audit and its zone
  review), the bible's proven techniques that fit it first, the
  traps that apply (for example Driftwood's water, Nine Dragon's wet
  neon night), and a one-night slice in order. Read-only survey of
  each room. Done when all seven notes exist and each names its
  first five techniques by bible entry.

## Seams

- Main only, this repo. Owns `docs/graphics/` and the skill. Rooms are
  touched only in GB14, by `room-copy.mjs`, one pathspec commit each,
  pushed to the room's main; other agents may be in the rooms.
- The remaster audit plan's RA7 (the redline) moves here as GB12.
- Clean rooms stand alone: the room copy carries no link back here.

## Verification

- GB13's `tsc --noEmit` over every code block goes red if a snippet
  names a wrong API or signature.
- `room-copy.mjs` fails on a missing cited file (GB14); its run for
  both rooms is the check.
- Ten entries are picked at random and checked against the room code
  at the cited SHA.

## Sync

- PRD: none, graphics method is not product scope.
- Living docs: `docs/graphics/` is the bible, `reference/`, the 12-02
  audit and `room/`; the manual, redline and report are archived.
- `docs/decisions.md`: D43, the bible replaces the manual.
- AGENTS.md agent section: none.
- Saga master: one line pointing here.

## Jake's picks (question tool, 2026-12-03)

- `reference/` stays, as sources the bible cites; it is not archived.
  GB14 archives only the manual and the redline.
- Untried techniques get no code until a room proves them: API, rung
  and cost only. GB13 compiles the proven code.
- Reading is a written rule in the skill and the bible (the read
  receipt in `LOOK.md`), not a git hook.

## Open decisions for Jake

- None now.
