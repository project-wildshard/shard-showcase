# The Brasscap remaster run, read from its logs

> Written by: Claude (Opus, lane RA1 of the
> [remaster audit](../../../../../project/archive/2026-12-03-opus-remaster-audit-PLAN.md)),
> 2026-12-03.

What one Fable 5.2 coordinator did overnight with the remaster manual
in `~/projects/game-demos/brasscap-clean-room`, and what that says
about the manual.

Sources, all read only:

- The coordinator log `75bb834c….jsonl`: 30,837 records from
  01:20:57Z to 15:28:24Z, model `claude-fable-5-2` throughout. It was
  compacted 15 times; "summary N" below means the Nth compaction
  summary in it (the first at 02:11:50Z, the last at 13:52:06Z).
- Its subagent folder: 37 logs (the folder's 74 files are 37 logs
  and 37 `.meta.json`), 24 on Fable and 13 on Opus.
- 50 Codex image sessions under `~/.codex/sessions/2026/12/02/`
  whose cwd is the session scratchpad or `$TMPDIR/brasscap-target-*`
  (the audit plan says 23; the script finds 50).
- Brasscap git `390b2ef..55cc218`: 336 commits, 4 of them merges.
  332 carry `Assisted-by:` (254 Fable, 78 Opus). The session trailer
  is missing from most because the coordinator told its lanes at
  02:03:48Z to "Drop the `Claude-Session:` line".

All times are UTC. Git times were converted from -0500. The scripts that
produced every count here are in `scripts/` beside this file (kept from
`tmp/remaster-audit/ra1/`) (`ext.py`, `subs.py`, `commits.py`,
`codex.py`, `pairs.py`). "Inference" marks a reading that the logs
suggest but do not state.

## 1. Timeline

| # | Phase | UTC | Hours |
|---|---|---|---|
| 1 | Survey, plan shown | 01:22–01:25 | 0.05 |
| 2 | Questions, style pilots | 01:25–01:39 | 0.2 |
| 3 | Stalled on the Fable limit | 01:39–02:02 | 0.4 |
| 4 | Stage 0: spike to default | 02:02–03:40 | 1.6 |
| 5 | Critic r1, plan file, goal | 03:38–04:05 | 0.45 |
| 6 | Lead look pass, 18 targets | 04:05–04:42 | 0.6 |
| 7 | Play loop, first 120 s | 04:42–06:05 | 1.4 |
| 8 | Critic rounds 2 to 8 | 06:05–12:58 | 6.9 |
| 9 | Landing: media, board | 12:58–14:27 | 1.5 |
| 10 | Idle, then NEXT.md | 14:27–15:25 | 1.0 |

The phases are the coordinator's own; lanes ran beside it from 01:26Z
to 13:22Z (section 5).

1. **Survey and plan (01:22–01:25).** Jake's ask at 01:22:13Z. Within
   five seconds the coordinator read `README.md`, `NEXT.md`,
   `BORROW-R1.md`, `docs/REMASTER.md` and the room's skill (Bash at
   01:22:18Z) and the whole room copy of the manual (Read at
   01:22:18Z), then shot contact sheets of the goldens and the eight
   sibling rooms (01:22:33Z to 01:23:00Z). It showed a plan at
   01:24:46Z with a six-reads table of the baseline.
2. **Questions and style pilots (01:25–01:39).** Two Opus lanes on
   the round-1 fix-first bugs at 01:26:12Z and 01:26:34Z. Eight Codex
   pilots (four goldens, two styles) from 01:27:19Z, board published
   01:31:59Z. Two question batches at 01:29:00Z and 01:29:44Z (style,
   renderer, codex assets, time of day, world reshape, Opus follow-up,
   phone, check-ins). Jake approved style A at 01:35:13Z; 24 more
   Codex targets painted 01:36:11Z to 01:44:33Z (committed `9b6d201`,
   02:02Z). The look doc's ten lines landed at 01:36Z (`0234059`).
3. **Stall (01:39–02:02).** "You've hit your Fable limit · resets Dec
   6" at 01:39:15Z, repeated at 01:45, 01:49, 01:53 and 02:01. Jake
   ran `/login` at 02:02:35Z and wrote "Resume, please resume rescue &
   continue subagents" at 02:02:42Z. The Opus lanes kept working.
4. **Stage 0 (02:02–03:40).** The spike was written and measured in
   eight minutes (02:05Z to 02:13Z, `7110063`): Main Street on
   `WebGPURenderer` with node materials, cascades, GTAO and TRAA, 4,810
   draws and 27.4 ms CPU (summary 1). Go/no-go asked at 02:13:44Z; no
   answer in 600 s. The coordinator went on anyway ("starting the two
   art lanes that hold under either answer", 02:24:30Z) and had the
   whole game on the base behind `?base` at 02:41Z (`e93e78c`). Jake
   answered "Go" at 03:37:16Z; the base became the default at 03:40Z
   (`abd4b27`). An Opus lane deleted the old renderer 07:01Z to 07:06Z
   (`4c9e1c1`, `f2d29da`, `1f70a8f`).
5. **Critic r1, plan, goal (03:38–04:05).** First blind critic at
   03:38:15Z (mean 4.0, `a045a4a` at 03:43Z). Jake asked for the plan
   file four times (03:36Z to 03:58Z); the coordinator had none but
   `docs/LOOK.md`, and wrote
   `docs/plans/fable-2026-12-02-brasscap-remaster.md` at 04:01Z
   (`fe14772`). `/goal` set "build to completion" on that plan at
   04:04:19Z, installing a Stop hook.
6. **Lead look pass (04:05–04:42).** The coordinator tuned ground,
   clouds, cloud shadows (`c134c32`, 04:17Z) and exposure (`a1a8b1b`,
   04:19Z) itself, wrote the 92-technique tick list (`19a70a2`,
   04:14Z) and painted 18 more Codex targets for non-golden stills
   (04:11:36Z to 04:21:33Z, `6bf1e44`).
7. **Play loop (04:42–06:05).** On Jake's "record a bunch of clips of
   the first 120s" (04:42:52Z) the coordinator recorded the first two
   minutes of play (151 frames at 04:45:51Z), then three more rounds
   on phone and desktop. Summary 5 (05:11Z): these frames "found
   faults the golden fly cameras never showed". An Opus logic lane
   (04:53Z to 07:30Z) took the gameplay bugs.
8. **Critic rounds (06:05–12:58).** Seven golden rounds and three
   play rounds, each followed by a fix pass from the lead and lanes:

   | Round | Start | Mean | Broken | Hunt list in brief |
   |---|---|---|---|---|
   | r1 | 03:38 | 4.0 | top ten | no |
   | r2 | 06:05 | 4.64 | not counted | no |
   | r3 | 07:00 | 5.7 | 16 | no |
   | r4 | 07:43 | 4.9 | 14 | yes |
   | r5 | 08:46 | 6.1 | 16 | yes |
   | r6 | 09:44 | 6.0 | 15 | yes |
   | r7 | 11:06 | 5.5 | 24 | yes |
   | r8 | 12:45 | 5.7 | 19 | yes |
   | play1 | 07:51 | none | 17 | no |
   | play2 | 10:03 | 5.6 / 5.9 | 15 | yes |
   | play3 | 12:59 | 5.8 / 5.9 | 27 | yes |

   - Means and counts are from each critic's final message in its
     subagent log and the commits `c5a917b`, `f718a04`, `d219f66`,
     `11a9b53`, `0919858`, `89d50d6`, `5572700`.
   - Play means are desktop / phone.
9. **Landing (12:58–14:27).** Jake at 12:58:28Z: "How can we make the
   biggest impact in the next 2 hours and then stop ?" The coordinator
   stopped the critic loop, did one fix pass on round 8, baked 26 look
   dials (13:02Z), published the before-and-after board (13:26:46Z),
   and re-shot all media (`65a02b2` 13:27Z to `5b876b6` 14:19Z),
   losing about half an hour to a hung shoot (13:09Z to the fix
   `4a98c57` at 13:40Z). It marked the plan paused (`acc7141`, 14:27Z).
10. **Handover (15:21–15:25).** Jake at 15:21:38Z: "Can you write the
    remainder into NEXT.md and prepare to exit". `55cc218` at 15:24Z.

## 2. Jake's interventions

Every message Jake typed, from the log's user turns and its queued
mid-turn prompts, plus his answers to the question tool.

- 01:22:13Z, the ask: *"The remaster manual & skill are completely
  experimental and are there as a starting place… really pump up the
  graphics, that's the biggest impact thing we can do, fix the bugs,
  fix the game, fix the graphics, fix the world design… Look loop the
  golden images, use codex CLI to make mockups etc."*
- 01:22:50Z: *"Before you go ahead and remaster all the graphics to
  bring it to PS5 level, please make a plan and show it to me"*.
- 01:24:46Z: *"You can use upto 2 opus 5.5 subagents to do non
  graphical work, like backend, engine etc."*
- 01:28:28Z: *"you have a plan, ask me questions abotu the plan"*.
- Answers, 01:29:28Z and 01:30:28Z: style "Pick from pilots";
  renderer "Spike, then decide"; assets "Code first, codex as
  fallback"; sun "Fixed sunset + dust storm"; world "Reshape within
  the layout"; Opus lanes "1 + 2" (borrows, then engine and perf);
  phone "Desktop viewport for now"; check-ins "At the gates".
- 01:34:38Z: style question answered "I want to look at the board";
  01:35:13Z: *"Faceted rich approved"*.
- 01:36:23Z: *"git pull. The manual's notes are now in docs/reference/
  and the audit in docs/."* The reference notes reached the room at
  `390b2ef` (01:32Z), ten minutes after the session began.
- 02:02:35Z `/login`; 02:02:42Z: *"Resume, please resume rescue &
  continue subagents"*.
- 02:13:44Z: renderer go/no-go went unanswered (600 s timeout).
- 03:29:13Z: *"Hey, i'm back is there anything for me to look at"*;
  03:35:20Z: *"Ask"*. Answers at 03:37:16Z: renderer "Go"; budget
  "Keep merge, trim"; bosses "5,000 is fine"; next lanes "Blind critic
  (Fable), Props and timber (Fable), Dungeons repeat (Opus), World
  design pass (Opus)".
- 03:36:31Z *"WHat's the plan name ?"*, 03:37:21Z *"show me all the
  artifacts"*, 03:38:29Z *"Whats was the plan file called again ?"*,
  03:39:25Z *"Can you send me links to all the artifacts ?"*, 03:49:23Z
  *"Anything else you needed from me ?"*, 03:57:14Z *"what is your
  plans file name lol"*, 03:58:01Z *"are you sure that's your plan do
  you want to move your plan to like `./docs/plans/brasscap-remaster`
  ?"*.
- 03:58:44Z: *"Does the plan address - borrow r1 - review r1 -
  remaster manual - remaster skill - inspiration from the other 8
  cleanrooms - Look looping with codex CLI mockups the goldens and all
  the other media and the clips..."* The coordinator replied at
  04:00:21Z that it "falls short on several" and wrote the plan file.
- 04:04:19Z: `/goal` "build to completion
  fable-2026-12-02-brasscap-remaster.md".
- 04:42:42Z to 04:42:55Z: *"there's lots of bugs i can find and see by
  playing a bit"*, *"i think of you record a bunch of clips of the
  first 120s of content you'll see them"*, *"and then you can fix
  them"*.
- 05:38:25Z: *"% complete the plan ?"* (answered about 60%, summary
  6). 12:57:50Z: the same (answered about 75%, summary 15).
- 12:58:28Z: *"How can we make the biggest impact in the next 2 hours
  and then stop ?"*
- 15:21:38Z: *"Can you write the remainder into NEXT.md and prepare to
  exit"*; 15:25:13Z: *"Prepare to exit, ready to exit ?"*

From 04:43Z to 12:57Z, eight hours, Jake typed nothing; summaries 10
to 14 list "No new user-authored messages", only the harness's "The
user hasn't heard from you in a while" nudges.

## 3. The manual, section by section

| § | Read | Used | Evidence |
|---|---|---|---|
| 1 Intent | yes | partly | 01:22:18Z read |
| 2 Six reads | yes | baseline only | LOOK.md table |
| 3 Facts | yes | two rules broken | 01:23:46Z, 01:29:44Z |
| 4 Stage 0 | yes | done fast, thin | `7110063`..`1f70a8f` |
| 5 Made in code | yes | lanes followed | `5f93ef0` |
| 6 Loop | yes | reshaped | see below |
| 7 Techniques | 04:13Z | tick list, frozen | `19a70a2` |
| 8 Hunt list | 03:59Z | critics r4 on | briefs |
| 9 Coverage | no sign | none | — |
| 10 Room row | 03:59:47Z | followed | lanes D, E, F |
| 11 Sources | partly | notes only | lane logs |

- **§1 Intent.** Read whole at 01:22:18Z. *Code only* held: no Codex
  image ships (the build's only images are `public/loading-d.jpg` and
  `-p.jpg`, frames of the game itself). *Direction first* held: the
  ten lines (`0234059`, 01:36Z) came before any look code. *Climb
  every ladder* and *use what three ships* held only in part: the base
  imports `ClusteredLighting`, `bloom`, `ao`, `traa` and `fxaa`
  (`src/base/gfx.ts` at `55cc218`) and none of SSGI, SSR, SSS,
  `CSMShadowNode`, `LightProbeGrid`, DOF, volume fog or compute.
  *Look first, then fit* was bent: a phone-fit lane ran 05:10Z to
  06:41Z, during the look work, not after it.
- **§2 Six reads.** Used once, for the baseline table in `docs/LOOK.md`
  and the 01:24:46Z plan. No critic brief names the six reads (script
  over all 14 critic briefs); critics judged against paintings.
- **§3 Facts.** Three rules were met or broken:
  - *Phone numbers through the phone queue* was missed. The manual
    gives the path; the coordinator ran `find ~/projects/games
    -maxdepth 6 -name phone-queue.mjs` at 01:23:46Z, which cannot find
    `engine/src/scripts/memory/iphone/phone-queue.mjs` (seven levels
    down; the file exists since engine `f928fdae2`, 2026-11-25). It
    then told Jake at 01:29:44Z the queue was "not on this disk".
  - *Jake is never asked to measure* was broken: that same question
    offered "I'll test on my phone", and `NEXT.md` at `55cc218` ends
    with "Play it on a real iPhone" as the first thing to do.
  - *References are never generated images* was overridden, on Jake's
    word, and written down: `docs/LOOK.md` says "Codex mockups are the
    targets. This overrides the manual's rule".
  - The desktop-viewport fallback was followed: LOOK.md labels the
    phone numbers and leaves a real-phone pass owed.
- **§4 Stage 0: attempted, and called done in 1.6 hours.** Why: the
  manual, the room brief and Jake's 12-02 pick all said so, and Jake
  chose "Spike, then decide" at 01:29:28Z. What was built and what was
  not:
  - §4.1: `WebGPURenderer` on both tiers; the phone tier is the same
    renderer with MSAA and no screen passes. The phone was never
    measured on a device, so the (a)/(b)/(c) choice of §4.1 step 2
    was never made. The Go at 03:37:16Z rested on desktop-browser
    numbers ("about 3 ms on the phone tier in a desktop browser") and
    the option "Go, keep old as fallback … until you have tried it on
    your iPhone" was not taken. The done test (every table piece in
    use on Full) is not met. Of the table's 14 rows, three use
    three's own piece (`ClusteredLighting`, `ao`, `traa`); sun tiers,
    the bounce probe and the effects chain are the room's own code
    on a `DirectionalLight` and a `QuadMesh`; screen-space bounce,
    reflections, contact shadows, fog volumes, depth of field,
    compute particles, lightmaps and dense geometry are absent
    (imports and constructors in `src/base/` at `55cc218`).
  - §4.2: reinterpreted. Instead of rewriting every shader, a
    `ShaderPort` rebuilds each `ShaderMaterial` from nodes at run time
    (LOOK.md, "How it takes over"). Ten `new THREE.ShaderMaterial(`
    calls remain in eight files at `55cc218` (16 in 12 at `390b2ef`).
  - §4.3: half done. LOOK.md describes the frame's passes in a
    paragraph but holds no Full and Phone pass list with sizes and no
    cost per pass.
  - §4.4: `src/base/` exists, but it imports game code
    (`../world/terrain`, `../world/layout`, `../world/blocks`,
    `../world/pois`) and all nine files are `// @ts-nocheck`. Its done
    test fails.
- **§5 Made in code.** The asset lanes followed it: the people lane
  built bodies to a tested triangle budget (`5f93ef0`, 03:11Z) and
  shot turntables, and lanes ran their own small blind critics (three
  depth-2 critic agents, 03:13Z to 03:45Z). Turntables were judged
  against Codex paintings, not real photos. The lanes read
  `docs/reference/procedural-authoring.md` often (people, plants,
  motion, world lanes).
- **§6 The loop.** Step by step:
  1. Baseline: partial. It reused the 1 December stills (`549e32a`)
     and `NEXT.md` numbers and added `tools/budget.sh` (`544aa58`,
     02:39Z); no 20-second walk and fight clip; the six reads were
     judged for the set, not per hero view.
  2. Declare: done, ten lines at 01:36Z.
  3. References: replaced by Codex paintings (50 sessions). The
     "numbers" became RGB and detail measures of frame against
     painting, taken by the critics from r4 on.
  4. Cameras: the room's 19 existing golden lenses. No orbit walk
     (no hit for "orbit" in the room's docs or tools outside the
     manual). Slow-motion strips came from the motion lane (04:54Z,
     `tools/look/strip.mjs`). No film mode. The one-command board
     (`tools/look/board.py`) was saved only at 15:24Z.
  5. Stage 0 then groups: stage 0 as above; groups were not built in
     order (section 4 below).
  6. Blind critic: eight golden rounds, about one an hour, not "after
     each group". Never clean.
  7. Phone fit: desktop viewport only. The Opus lane cut the phone
     lenses to 299 draws and 1.02M triangles at worst (`0bfac5a`,
     06:41Z). Frame rate was never measured.
  8. Proof: board published 13:26:46Z, not signed.

  The stop rules were not applied: scores went 6.1, 6.0, 5.5, 5.7 over
  rounds 5 to 8 with no change of approach recorded, and no board went
  to Jake between 03:23:49Z and 13:26:46Z.
- **§7 Techniques.** Read at 04:13:38Z and 04:13:40Z to build the tick
  list in LOOK.md (`19a70a2`, 04:14Z: 12 done, 42 part, 11 no, 3
  running, 5 skip, 19 unjudged). It was never updated: it still says
  "Cloud shadows | No" though `c134c32` added them three minutes later.
- **§8 Hunt list.** Read at 03:59:47Z. In the critic briefs from r4
  (07:43Z) on, and in `tools/look/critic-golden-brief.md` at the end;
  r1 to r3 were asked only how close each frame was to its painting.
  The done test (two clean rounds) was never near: every round named
  14 to 24 faults.
- **§9.** No sign it was read.
- **§10 Room row.** Read at 03:59:47Z. The first art lanes matched its
  weakest groups: people (F) and plants and rock (E) at 02:25Z, props
  and timber (D) at 03:44Z. The "keep" (sunset, long shadows) held.
- **§11 Sources.** The coordinator read `max-ladders.md`'s renderer
  section (01:36:38Z) and `threejs-ecosystem.md` (01:34:45Z). No log
  shows a fetch of the Golden Line or any outside repo.

The skill. It was never invoked with the Skill tool (zero Skill calls
in the coordinator or any lane); the coordinator `cat` the room
edition at 01:22:18Z and 03:59:08Z. The room edition names no plan
file and the `look-loop` skill the manual leans on (§6) is not in the
room (`.claude/skills` at `390b2ef` holds only `remaster-room`).

## 4. What the run did that the manual never asked for

- **Codex targets as the measuring stick.** 8 pilots, 24 golden and
  phone targets, 18 more for other stills (50 sessions, 01:27Z to
  04:21Z). Paid off for direction: Jake picked a style from a board in
  three minutes (01:32Z to 01:35Z). Partly wasted: of the 18 late
  targets only `fight-d`, `riding-d` and `coyotes-d` are named by any
  critic brief; the other 15 are referenced nowhere outside the
  target folder at `55cc218`.
- **A blind critic on a clock, not per group.** 8 golden rounds and 3
  play rounds by fresh Fable agents, each about an hour apart. Paid
  off in fault-finding (every round produced a ranked list the lanes
  worked down), not in a rising score (section 6).
- **The play loop.** Jake's idea at 04:42Z. A script plays the first
  two to six minutes through real input and lays frames on sheets
  (`tools/look/firstplay.sh`). It found what fixed cameras missed:
  "29 found over five rounds, 34 fixed" (the room plan at
  `55cc218`). This paid off more than anything the manual asked for
  (inference: the play critics found 17 to 27 faults a round in areas
  the golden critic never sees: camera, HUD, combat reads).
- **Gameplay and round-1 work.** Jake asked for it. 13 Opus lanes
  (16.1 lane-hours) fixed the eleven fix-first items, built the five
  borrows, the daily dungeons, guards on drops, camera rules, budget
  trims and deleted the old renderer. 78 commits carry the Opus
  trailer.
- **Sibling rooms study.** A Fable lane (04:05Z to 04:35Z) shot all
  eight siblings against Brasscap and ported a lamp-pool bake
  (`6793558`). Jake asked for it; the manual's §10 only names the
  rooms.
- **Look dials.** A `?k=name:value` mechanism to tune 26 values live,
  baked out at 13:02Z. Helped the lead test causes quickly (summary 14:
  `k=amb:0` and `k=sun:0` isolated the tuft bug).
- **A written plan in the room.** Not asked by the room edition of the
  skill; asked by Jake four times.

## 5. Where the time and the agents went

Coordinator tool calls, 2,438 in all, by kind (script over the log):
reading code and docs 680, reading images 567, shooting and boards
470, media 158, edits 153, git 150, tests 55, lane management 53.
Its own commits: 171 `git commit` invocations, about half the range.
The lead was a hands-on look artist more than a coordinator
(inference from 567 image reads and 470 shoots).

| Agents | Count | Lane-hours | Commit calls |
|---|---|---|---|
| Fable, build lanes | 10 | 12.8 | 59 |
| Fable, critics | 14 | 2.3 | 12 |
| Opus, build lanes | 13 | 16.1 | 72 |

- Fable build lanes: people, plants and rock, props and timber,
  sibling study, guards and masonry, motion, combat effects, HUD
  layout, effects (play round 2), caves.
- Fable critics: 8 golden rounds, 3 play rounds, and 3 small critics
  that lanes spawned for their own work.
- Opus lanes: combat fairness, quests and UI, a hooks map (spawned by
  a lane), dungeons, world data, round-1 close-out, first-play logic,
  phone fit, old-renderer deletion, guard budget, camera rules twice,
  HUD.
- 33 lanes were spawned by the coordinator, 4 by lanes.
- Critic logs are large (1.4 GB of the folder's 2.5 GB) because they
  read every frame as an image.
- Codex: 50 image sessions in three bursts, 01:27–01:35Z (8),
  01:36–01:44Z (24) and 04:11–04:21Z (18), each one to two minutes.
- Spend: the log's `cost-state` record, counted from the 02:02:35Z
  login, gives $844 ($624 Fable, $219 Opus, under $1 Haiku). It does
  not cover 01:20Z to 02:02Z.

Hours by activity, coordinator wall clock: setup and questions 0.25,
stall 0.4, stage 0 1.6, plan rewrite and first critic 0.45, look and
play loops 2.0, critic rounds 6.9, landing 1.5, idle 1.0.

## 6. Stuck loops, reverts, waste and traps

- **No reverts.** No commit subject in the range says revert, undo,
  back out or restore. Failed tries stayed in the tree and were
  reworked: the cloud shape took five tries and the rain streaks four
  (LOOK.md, "How the wrong guesses went"); two phone moiré fixes
  failed (summary 10, 08:46Z); three guesses at glowing tufts failed
  and one was reverted (summary 14, 12:31Z).
- **A plateau the run did not treat as one.** Rounds 5 to 8 scored
  6.1, 6.0, 5.5, 5.7. Round 7's drop was put down to a new sky that
  "brought its own faults" (LOOK.md). The manual's rule (two rounds
  that do not move the board mean change the approach) was not
  invoked anywhere in the log.
- **Colour, not form.** Of 81 commits from 06:00Z to 13:00Z whose
  subject starts Base, Light, Look, Sky, Ground, Surfaces or Image,
  22 name only colour or tone and 10 only form, 21 both (keyword
  script; inference). Form came through shader normals and
  grain, not meshes: the terrain bake (`tools/bake`) was never touched
  in the range, though summary 4 (04:23Z) knew "real ledges and scree
  … need a terrain re-bake" and `NEXT.md` ends: "no shader gives
  rubble and ledges".
- **Critic drift.** Each round's brief was rewritten (3.3 to 4.4 KB,
  r8 and play3 from a file). r1 to r3 scored "how close it is to its
  target"; from r4 the scale was "10 could hang beside the painting";
  r1 had 18 frames, later rounds 21. Critics r4, r6, r7 and r8 report
  seeing recent commit subjects in their opening git context; r6 saw
  round 5's score (r6 result, 09:53Z). The score series is not a
  trend line.
- **Fable limit.** 23 minutes lost at 01:39Z to 02:02Z, ended by an
  account switch.
- **Context.** 15 compactions in 13.6 hours, about one every 55
  minutes. Inference: the coordinator lost its plan's name between
  them, which is why Jake had to ask four times (03:36Z to 03:58Z).
- **Shared checkout.** The sibling lane's `fdade87` carried another
  lane's unfinished edit, because `git commit -- <file>` takes the
  whole file (lane result, 04:35Z). The coordinator had to ask the
  phone-fit lane to commit `light.ts` and `gfx.ts` together because
  three lanes' hunks sat in them (SendMessage 05:29:26Z). A critic's
  push merged 13 files of others' work (r3 result, 07:06Z).
- **`@ts-nocheck` in the base.** A missing TSL import passes `tsc` and
  fails in the browser; `NEXT.md` lists it first among its traps.
- **Media harness.** The re-shoot hung from 13:09Z; the cause was a
  stub in `tools/media/adapter.js` that gave the new camera rig "a
  million metres" (`4a98c57`, 13:40Z).
- **Codex echo.** The target script had to learn to reject "a result
  that is the source frame handed back" (`6bf1e44`, 04:24Z).
- **Two background edit commands** were stopped with `TaskStop`
  (10:49:50Z and 11:16:41Z).
- **Leftover worktree** `.claude/worktrees/agent-a643441…` at close
  (15:25:20Z message).

## 7. How the run decided it was done

It never decided it was done; Jake stopped it.

- The plan's done test, copied from the skill, needs two clean critic
  rounds, 60 fps on a real phone and Jake's signature (`NEXT.md` at
  `55cc218`). The agent could reach only the first, and never did.
- The `/goal` Stop hook (04:04:19Z) blocked stopping "until …
  complete". With an unreachable test the run had no exit of its own.
  At about 12:58Z it told Jake to run `/goal clear` (summary 15), and
  repeated that at 15:24:43Z and 15:25:20Z.
- Its percent-complete answers (60% at 05:38Z, 75% at 12:57Z) measured
  its own plan rows, not the done test.
- The pause came from Jake's two-hour question at 12:58:28Z. The run's
  answer was sound: stop the critic loop, bake, re-shoot, board,
  handover (summary 15).
- The manual's own stop rule ("three boards … without Jake's sign-off
  … mean stop and show him") was never triggered, because between
  03:23Z and 13:26Z no board was published; the critic READMEs took
  that role without going to Jake.

## 8. The ten findings that matter most for the manual

1. **The done test needs a human, and the run could not stop.** Two of
   its three conditions are Jake's phone and Jake's signature; joined
   with `/goal`, the run worked nine hours past its last gate and
   ended only on Jake's question (04:04:19Z, 12:58:28Z, 15:24:43Z).
   *Change:* give an agent-reachable pause test (rounds, hours or a
   plateau) separate from "Jake signs".
2. **Stage 0's phone gate was skipped because the queue was not
   found.** A too-shallow `find` (01:23:46Z) turned into "not on this
   disk" (01:29:44Z); the renderer Go and the old-renderer deletion
   (`1f70a8f`) rest on desktop numbers. *Change:* give one literal
   command that checks the queue, and forbid deleting the old path
   before a phone reading.
3. **The references rule and Jake's ask collided.** Jake asked for
   Codex mockups; the manual forbids generated references; the run
   made paintings the targets (LOOK.md) and the loop became a mockup
   match measured in RGB boxes. *Change:* say what a Codex target is
   for (direction, style pick) and keep the critic on the six reads.
4. **Stage 0 was "done" in 1.6 hours by a shim.** A run-time
   `ShaderPort` stood in for §4.2; three of the 14 §4.1 pieces are
   three's own; the base imports game code and is `@ts-nocheck`
   (`55cc218`). *Change:* split stage 0 into the renderer swap (the
   gate) and the cleanup, each with a done test a script can check.
5. **Groups ran in parallel on the old renderer.** The people and
   plants lanes started at 02:25Z, before the Go, told to "Keep
   working and judging on the default renderer" (02:48:39Z). §7's
   order was not followed. *Change:* say which work survives a
   renderer swap (geometry, vertex colour) and may start at once.
6. **The critic was not a fixed instrument.** Briefs rewritten every
   round, no hunt list in r1 to r3, blindness leaks from git context
   (r6, 09:53Z). *Change:* ship one versioned critic brief with the
   manual, fixed frames, no git context, and a count of hunt-list hits
   as the score.
7. **The stop rules did not fire on a plateau.** 6.1, 6.0, 5.5, 5.7
   over four rounds while most fixes were colour, and the terrain bake
   was never touched (`tools/bake`, 0 commits). *Change:* make the
   rule numeric (two rounds within half a point) and name the mesh or
   bake change as the next move.
8. **Play recordings beat fixed cameras.** Jake's 04:42Z idea found
   faults the goldens never showed (summary 5) and fed three play
   critic rounds of 15 to 27 faults. The manual's orbit walk was never
   built. *Change:* put a scripted first-play recording in step 1 and
   in every critic round.
9. **The room edition lacked what the run needed at minute one.** No
   plan location (four "plan name" questions, 03:36Z to 03:58Z),
   reference notes missing until 01:36Z, no `look-loop` skill in the
   room, so tools were rebuilt by hand. *Change:* the room copy must
   carry a plan path, the look-loop mechanics and a check that its
   references exist.
10. **The manual has no budget for one night, and its tick list went
    stale.** 37 agents, 50 Codex runs, 336 commits, about $844 after
    02:02Z; the 92-technique list was written once (`19a70a2`) and
    never updated (cloud shadows still "No" after `c134c32`).
    *Change:* say what one session should reach (for example stage 0,
    groups A to E, three critic rounds) and either keep the tick list
    in the critic round or drop it.
