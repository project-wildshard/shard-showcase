# Remaster manual: proposed changes from the first two runs

> Written by: Claude (Opus), 2026-12-03, for A34.

> **State:** proposal, waiting on Jake. Nothing here is applied to
> [REMASTER-MANUAL.md](REMASTER-MANUAL.md), the `remaster-room` skill
> or the room copies. On his yes, the picked items are written into
> the manual and skill in one commit and `room/room-copy.mjs` re-runs
> for Brasscap and Cratefall.

Each change comes from [the audit](REMASTER-AUDIT.md) and is ranked by
the evidence behind it (RA4's merge, [manual-read.md
§9.4](../../../docs/plans-jake/CLEANROOM-SAGA/support/remaster-audit/manual-read.md)).
`M:` is a line of the manual, `S:` of the canonical skill. "Now" quotes
the current text; "New" is the proposed text.

## 1. An end the run can reach without Jake

- **Why.** Two of the three done conditions need Jake. Under `/goal`
  the Cratefall Stop hook refused six stops; Brasscap ran nine hours
  past its last gate (audit, "Nothing told the run to stop").
- **Where.** M:329-337, S:83-87, the room skill's Done.
- **Now (S:85-87).** "The remaster is done when two fresh critics in
  a row name nothing from the manual's hunt list (§8), the phone tier
  holds 60 fps in the worst view, and Jake signs the before-and-after
  board."
- **New.** Two ends, kept apart:
  - *Handed over* (the agent's end): the session's slice is built
    (change 10), the critic has passed or hit its cap (change 2), the
    board and the proof set are published, `NEXT.md` lists what is
    owed (phone reading, sign-off, open items), and everything is
    pushed. A run stops here on its own.
  - *Signed* (Jake's end): the phone holds 60 fps and Jake signs the
    board.
  - A session's `/goal` names the hand-over, never the signature:
    `/goal hand over the remaster of <room> per the manual's §6`.

## 2. A critic that can pass

- **Why.** "Five worst, none on §8" almost never reaches zero: 38
  Cratefall rounds, never zero. Brasscap rewrote its brief every
  round, ran rounds 1-3 without the hunt list and leaked commit
  subjects and earlier scores to critics.
- **Where.** M:325-330, M:896-898, S:85-86.
- **Now (M:325-330).** "...It names the five worst giveaways. Fix one
  or two... *Done when* two fresh critics in a row name nothing from
  §8 among their five."
- **New.**
  - The manual ships one versioned critic brief
    (`docs/graphics/critic-brief.md`, copied into each room): fixed
    frames and clips, the six reads, §8, no git history, no earlier
    rounds, no scores from before.
  - Each fault gets a severity: 3 breaks the six reads at a glance, 2
    a player would notice in a minute, 1 only on a close look.
  - *Done when* two rounds in a row name nothing at severity 3 and at
    most two at 2.
  - At most eight rounds per group; at the cap, the open list goes to
    `NEXT.md` and the run moves on.

## 3. Stop rules with numbers

- **Why.** "Do not move the board" and "three boards" had no number
  and were read two ways. Brasscap sat at 6.1, 6.0, 5.5, 5.7; Odell's
  face was named 38 of 38 times.
- **Where.** M:339-343.
- **Now.** "Two fix rounds on one system that do not move the board
  mean the approach is wrong..."
- **New.** "A round *moves* the board when the critic's severity-3
  count falls, or an item leaves the list and stays off for two
  rounds. Two rounds that do not move it on one system: change the
  approach. The same item named three rounds running: the next fix is
  a form, asset or diagnosis change (change 8), or it goes to Jake.
  Only boards published to Jake count toward 'three boards without
  sign-off'; critic boards do not."

## 4. Stage 0 split, sized and with a route around it

- **Why.** Stage 0 is weeks of work written as a step. Cratefall's
  spike stalled ("18 to 22 more sessions") and was dropped; Brasscap
  ran lanes on the old renderer before the go-ahead anyway.
- **Where.** M:53-55, M:123-158, M:321-324, S:75-76.
- **Now (M:125).** "Required, and first. Nothing in §7 is built on a
  room's old hand-written shaders."
- **New.**
  - Stage 0 is its own plan with three rows: a spike (two hours at
    most, phone-measured, decides the backend), the swap (the game
    runs on the chosen renderer), then the cleanup (§4.2 to §4.4).
  - Work that survives a renderer swap starts at once, in parallel:
    geometry and form (E), made-in-code assets (§5), layout and
    composition (A), motion (G), camera (I), HUD (J).
  - If the spike fails or the swap needs more than one session, the
    room builds §7 on `WebGLRenderer`, in this order: §4.2 by
    `onBeforeCompile` patches, then groups A to L. The port cells of
    §4.1's right column become rows, done when each pass runs.

## 5. Done tests a shim cannot pass

- **Why.** Brasscap passed stage 0's source checks with a run-time
  `ShaderPort` that redraws 10 old shaders from 10 phrases and draws
  anything else as nothing; its base is `@ts-nocheck` and imports game
  code 15 times.
- **Where.** M:194-196, M:207-209, M:234-236.
- **New.**
  - §4.2: every lit material is built as a node material in source
    (or `MeshStandardMaterial` with named patches on the WebGL route);
    no run-time GLSL matching; a shader the base does not know is a
    build error, never drawn as nothing.
  - §4.4: a script in the room checks that nothing under `src/base`
    imports game code and that no base file has `@ts-nocheck`.
  - §4.1: "in use" means reachable on Full in the shipped build,
    listed by the frame graph of §4.3.

## 6. The phone: reachable, or an explicit proxy

- **Why.** Neither room ran the phone queue. Brasscap searched too
  shallowly and called it "not on this disk", then deleted the old
  renderer on desktop numbers. Cratefall asked Jake.
- **Where.** M:101-109, M:147-158, M:331-334, the room skill.
- **New.**
  - The room copy gives one command that checks access to the queue
    and prints yes or no, run in step 1.
  - No old render path is deleted before one phone reading.
  - Without the queue, a labelled desktop viewport (402×874) is an
    allowed interim state for *handed over*; the phone reading stays
    owed in `NEXT.md`. Keep "Jake is never asked to measure".

## 7. Motion and play on every critic board

- **Why.** Stills-only critics drove faces and rock. Brasscap's
  scripted play recordings (Jake's idea) found 15 to 27 faults a
  round that fixed cameras never showed; neither run built the orbit
  walk or slow-motion strip.
- **Where.** M:300-304, M:316-320, M:896-915.
- **New.**
  - Step 1 records a scripted first-play: the first two to six
    minutes through real input, frames laid on sheets.
  - Every critic board carries that recording, the orbit walk and the
    slow-motion strip, and at most one close-up.
  - §8 splits into still items and motion items; the critic reports
    both.

## 8. Diagnose before the third fix

- **Why.** Cratefall's biggest face fix, shading regions 2 cm too
  high, sat under 37 rounds and was found by reading the shader
  (`5cbeb1f`). Several rounds painted shade instead of fixing light.
- **Where.** M:263-264, M:327, M:113-114.
- **New.** "Before a third fix on one item, open a debug view of the
  system behind it (false colour, normals, light only, masks) and
  write the cause in the look doc. A fix that paints shade, or that
  only works from a fixed camera, is rejected."

## 9. What a generated target is for

- **Why.** Jake asked for Codex mockups; §3 forbids generated
  references; Brasscap made 46 paintings the measuring stick and tuned
  colours to them. The manual has no line for this.
- **Where.** M:115-116, M:310-315, M:390-391.
- **New.** "A generated image may set direction: the style pick, the
  palette, the mood of a hero frame. It is never the reference the
  critic judges against and never a colour target. Step 3 still takes
  real references with five numbers each: shadow length to height,
  horizon height, brightness steps near to far, far-hill saturation,
  share of sky."

## 10. A budget and a one-night slice

- **Why.** 1001 lines and 92 techniques, no size for one session. The
  night went where the critic pointed: Cratefall's motion group got 0
  commits; Brasscap spent about $844 with 37 agents and 50 Codex runs;
  its tick list of the 92 was written once and never updated.
- **Where.** M:23-28, M:321-324, M:944-964.
- **New.** A section "One session":
  - Steps 1 to 4, the stage 0 spike, then the room's weakest groups
    from §10 in order, then the critic, then the hand-over.
  - About 12 hours; at most three hours on any one group before the
    critic; at most 20 subagents; the hand-over starts with two hours
    left.
  - The technique tick list lives in the critic round (the critic
    marks it), or is dropped.

## 11. A room edition complete at minute one

- **Why.** The room copy had no plan location (Jake asked four
  times), its notes arrived late, it had no `look-loop` skill, and the
  room skill dropped the plan, phone queue and boards of the
  canonical one.
- **Where.** S:50-60, the room skill, M:296-298.
- **New.**
  - The room skill names where the plan and loop state live (the
    room's `docs/REMASTER-PLAN.md` and the top of `docs/LOOK.md`) and
    the fields of the resume block.
  - The copy inlines the board, camera and orbit-walk mechanics it
    needs from `look-loop`.
  - `room-copy.mjs` fails if any note the manual cites is missing in
    the room.

## 12. A route from a Blender-built cast to code

- **Why.** "Rebuild in code" with no order sent Cratefall back to
  Blender for its faces: 10 `art/people/` commits, a rebuilt
  `folk.glb`, 21 model files at head.
- **Where.** M:249-276, M:962-964.
- **New.** "A room with a scripted Blender pipeline ports in this
  order: props, then scatter, then townsfolk, then the hero, one asset
  per row with a time box. Until an asset's row, its Blender script
  may be fixed only for a fault at severity 3; looks work on it waits
  for the port."

## Smaller items

- Resolve the one-renderer contradiction: M:141-146 says both tiers
  share a renderer and "the phone never lowers the desktop look", M:156
  drops the whole room to `WebGLRenderer` if the phone fails. Say the
  phone may run the WebGL2 backend of the same renderer.
- Say in the State line that the manual is experimental, and that a
  run logs each deviation in its plan with the reason (S:89-93;
  Cratefall dropped stage 0 by judgement).
- Fit "Briefing a lane" (M:345-349) to a coordinator whose subagents
  Jake limits to non-graphics work: the coordinator owns the groups;
  lanes take gameplay, tools and capture.
- Point to the `img2threejs` and `img2-character` skills only where
  they are installed (M:289), or drop the line.
