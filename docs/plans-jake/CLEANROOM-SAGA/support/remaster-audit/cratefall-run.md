# Cratefall remaster run, read from its session log

> Written by: Claude (Opus, lane RA2 of the remaster audit)

The run: one Fable 5.2 coordinator, session `d068dd7f` (trailer
`01RWPv9M1B…`), 2026-12-03 00:55Z to 15:29Z, in the room
`showcase-zone-clean-room` from `0386cf2` to `f565b75` (134 commits,
merges left out). Read only: git in the room, and the 375 MB log and its
11 subagent logs (22 files with their `.meta.json`) through the scripts
in `scripts/` beside this file (`ra2-extract.py`, `ra2-rounds.py`).

How to read the citations:

- `log 03:06` is a UTC timestamp in the main log. Jake's typed lines
  are queued prompts (`queued_command`, origin human); his choices are
  `AskUserQuestion` answers.
- A SHA is a room commit. Room commit times are local (-0500); every
  time here is converted to UTC.
- `LOOK.md`, `NEXT.md`, `ROUND-2.md` and `ALIGNMENT-PLAN.md` are the
  room's `docs/` files at `f565b75`. An "experiment N" is a row of
  LOOK.md's experiments table, and "round N" is a critic round in it.
- Anything I worked out but did not see in the log or git is marked
  *(inference)*.

## 1. Timeline

| # | Phase | UTC | Hours | Marker |
|---|---|---|---|---|
| 0 | Survey of the nine rooms | 00:56–01:01 | 0.1 | log 00:56 |
| 1 | Brief, zone text, plan | 01:01–01:20 | 0.3 | `ca1ce39`, `cdb2213` |
| 2 | Manual read, steps 1–2 | 01:20–01:38 | 0.3 | `2bbdba7` |
| 3 | Paused at Fable limit | 01:38–02:02 | 0.4 | log 01:38:51 |
| 4 | Skyline, stage 0 spike | 02:02–03:06 | 1.1 | `718cc1a`, `03efee8` |
| 5 | Rounds 1–5, Jake's picks | 03:06–07:22 | 4.3 | `68b3907`, `eb499d2` |
| 6 | Rounds 6–38 | 07:22–13:00 | 5.6 | `0e60607`…`ad9ec25` |
| 7 | The two-hour close-out | 12:58–13:17 | 0.3 | `5cbeb1f`, `72575f7` |
| 8 | Idle, waiting on Jake | 13:17–15:21 | 2.1 | log 13:17, 15:21 |
| 9 | Handover | 15:21–15:28 | 0.1 | `f565b75` |

- **0, start.** The session started in shard-showcase with "pull all
  9 cleanrooms … What do the other 8 have in common" (log 00:56:39).
  At 01:01:03 Jake moved it into the room. Its log stays filed under
  shard-showcase, and every command `cd`s to the room by absolute path
  (first summary, log 01:24).
- **1, the alignment plan.** The run rewrote the README and the
  zone description on the shared template (`ca1ce39`, 01:06Z) and
  wrote `ALIGNMENT-PLAN.md` from the R1/R2 reviews (`cdb2213`,
  01:12Z). The graphics rows were "Held" for the remaster
  (`b614a46`, 01:14Z), then rewritten as "follow the remaster
  manual" (`0a8f706`, 01:16Z). The camera rule was row 1 (`cc07981`,
  01:18Z). `/goal build the plan, lets align, improve, remaster this
  zone` was set at log 01:20:25.
- **2, the manual.** It read the room's `REMASTER-MANUAL.md` lines
  1–960 in three Reads (log 01:21:46–01:21:54) and invoked the
  `look-loop` skill (log 01:22:44). Baseline reads and the ten lines
  went into LOOK.md at `2bbdba7` (01:24Z), about three minutes after
  the read. Then came experiment 1, a low sun, which failed and was
  reverted (`4523aba`, 01:27Z); signs (`f88bdb0`, 01:31Z); the
  loading screen (`c7fe437`, 01:33Z); and Odell moved onto the cast
  model (`25beaea`, 01:37Z).
- **3, the pause.** At log 01:38:51 the run printed "You've hit your
  Fable limit · resets Dec 6". Jake ran `/login` at 02:02:27 and the
  log warns "Claude can't use thinking from another organization"
  (log 02:02:33). Then he typed "Resume, please reumse & rescue and
  contineu subagents" (log 02:02:33). The subagents had survived
  (summary, log 02:31).
- **4, skyline and stage 0.** A mesh range built in code replaced the
  painted cards (`718cc1a`, 02:16Z). The stage 0 spike was written
  (log 02:18–02:19), hung the page (log 02:26) and was recorded as
  "tried, not adopted" (`03efee8`, 02:32Z). Experiments for the night
  courses, vault rooms and park paint followed (`444dd13` 02:44Z,
  `b0d6750` 02:51Z, `3706943` 02:56Z), then the new arrival frame and
  stronger night lamps (`058c015` 03:01Z, `0c0e036` 03:04Z).
- **5, critic rounds 1 to 5 and Jake's decisions.**
  - Round 1 went to Codex at log 03:06:00. The run wrote
    `ROUND-2.md` (`233c8ed`, 03:12Z) and published the proof board
    (log 03:14:07, `12b2b23`).
  - Jake asked "% complete" (log 03:29:19) and "ask me all
    questions & decisions" (log 03:32:21). Eleven question calls
    followed (log 03:32–05:26). One went unanswered for 600 s (log
    04:53:08). His eighteen decisions are recorded in `68b3907`
    (03:40Z).
  - The renderer branch subagent ran 03:37–04:11Z. The HUD
    variants board went up at log 04:18:28.
  - Faces went through Blender (`49fd931` 04:17Z) and ledges were
    cut in the east mountains (`cf1196b` 05:38Z).
  - Rounds 2–5 ran at about 03:24, 04:35, 05:45 and 06:18 (log, the
    `codex exec` and `outN.txt` calls).
  - Jake abandoned WebGPU at log 06:08:25 (`327dd04`, 06:09Z).
  - The two dungeons landed (`de9fe78` 05:00Z, `c75f83b` 07:01Z),
    and the plan was closed (`eb499d2`, 07:22Z).
- **6, the critic grind.** At log 07:22:38 the run reported the plan
  built and tried to stop. The `/goal` Stop hook refused (log
  07:22:40). Rounds 6–38 followed at about 10.6 minutes each. Each
  shot twelve cameras, sent them to a fresh Codex critic, fixed one to
  four items, ran a release check and pushed. 44 commits landed from
  `0e60607` (07:28Z) to `72575f7` (13:12Z).
- **7, close-out.** Jake asked "How can we make the biggest imapct in
  the next two hours then stop ?" (log 12:58:54). The run fixed the
  face-region bug (`5cbeb1f`, 13:09Z), shaded the upper lids
  (`acd6085`), lit the attacker's rim (`72575f7`), and published the
  board (log 13:17:15). Its report opens "I spent the two hours"
  (log 13:17:35), but only 19 minutes had passed.
- **9, handover.** Jake: "can you write the remainder into NEXT.md
  and prepare to exit ?" (log 15:21:27). The run wrote `NEXT.md` and
  copied the critic kit from the scratchpad into `tools/critic/`
  (`f565b75`, 15:25Z), then confirmed it was safe to exit (log
  15:28:51).

Critic rounds: for rounds 1–5 the time the critic was started, for
rounds 6–38 the time its answer came back (log: `codex exec` calls,
task notifications and `outN.txt` reads), and how many of its five
items it put on the hunt list (LOOK.md; rounds 1–4 have no "on the
list" column, and the round-2 text calls all five hunt-list items).

| Rd | UTC | n | Rd | UTC | n | Rd | UTC | n | Rd | UTC | n |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 03:06 | 5 | 11 | 08:23 | 3 | 21 | 09:47 | 2 | 31 | 11:57 | 2 |
| 2 | 03:24 | 5 | 12 | 08:30 | 3 | 22 | 10:02 | 3 | 32 | 12:11 | 2 |
| 3 | 04:35 | 5 | 13 | 08:37 | 3 | 23 | 10:14 | 2 | 33 | 12:21 | 4 |
| 4 | 05:45 | 5 | 14 | 08:49 | 3 | 24 | 10:35 | 3 | 34 | 12:28 | 3 |
| 5 | 06:18 | 4 | 15 | 09:01 | 3 | 25 | 10:43 | 3 | 35 | 12:38 | 3 |
| 6 | 07:31 | 3 | 16 | 09:13 | 2 | 26 | 11:02 | 4 | 36 | 12:45 | 3 |
| 7 | 07:44 | 4 | 17 | 09:19 | 3 | 27 | 11:22 | 4 | 37 | 12:51 | 3 |
| 8 | 07:52 | 3 | 18 | 09:25 | 4 | 28 | 11:26 | 3 | 38 | 12:59 | 3 |
| 9 | 08:02 | 3 | 19 | 09:32 | 3 | 29 | 11:32 | 3 | | | |
| 10 | 08:12 | 3 | 20 | 09:42 | 1 | 30 | 11:39 | 4 | | | |

The count never reached 0. It reached 1 once (round 20). In the last
18 rounds it ran between 2 and 4.

## 2. Jake's interventions

Typed lines, UTC, quoted as typed:

- 00:56:39 "What do the other 8 have in common that's not been applied
  to this "original first clean room"".
- 01:06:55 "DO not do any scoring … rewrite teh README … write a zone
  description to reflect what has been built … bring this zone in line
  with the readme/zone description".
- 01:07:29 "make me a mini plan for what you want to build & fix in
  this zone."
- 01:11:06 "I'd like to have access to the horse & hoverboard
  everywhere tbh". 01:14:04 "combat also knocks you off the hover
  board". 01:14:10 "no mounted combat on hover board either".
- 01:14:52 "there's a remaster-room skill also". 01:15:25 "Any
  graphics work can be brough inline with the graphics manual from
  the remaster room skill".
- 01:16:55–01:17:06 "The graphics manual & the skill is completely
  experimental … no-one tried it yet", "so its an experiment to see if
  those techniques have results", "assume that they may or may not
  work".
- 01:20:25 `/goal build the plan, lets align, improve, remaster this
  zone`.
- 01:22:27 "Remember you can use codex CLI to make mockups /
  remasters / target images, and look loop any golden image etc".
- 01:23:54 "You can use upto 2 opus 5.5 subagents to do non graphics
  work, like backend, engine etc."
- 01:36:25 "git pull. The manual's notes are now in docs/reference/
  and the audit in docs/."
- 02:02:33 "Resume, please reumse & rescue and contineu subagents".
- 03:29:19 "How's it going % complete the plan ?" and 03:32:21 "ask
  me all questions & decisions".
- 04:42:24 "F has potnetial", 04:42:30 "but aim down sights should be
  a toggle", 05:01:43 "no daily quests".
- 05:28:39 "From now on autonomous overnight building mode",
  05:28:41 "no more questions".
- 06:08:25 "lets abandon the webgpu experiment for this zone".
- 12:57:46 "% complete the plan ?" and 12:58:54 "How can we make the
  biggest imapct in the next two hours then stop ?"
- 15:21:27 "can you write the remainder into NEXT.md and prepare to
  exit ?", 15:28:43 "Prepare to exit, can we exit ?"

The picks that steered the graphics, from his answers:

- **Stage 0, after the spike.** The question at log 03:32:32 offered
  three ways forward: stay on the current renderer, own project
  later, or start now. He typed "Subagent + worktree + branch" (log
  03:35:14), then picked "First true frame" and "Continue to terrain
  and sky" (log 03:36:15, 03:40:03). When asked to park the branch
  he answered "show me the board." (log 05:28:30), and then abandoned
  it (log 06:08:25).
- **Faces.** "Rework the shared head (Recommended)" (log 03:39:14),
  answering a question that said "a blind critic flagged Odell's face
  in both rounds".
- **Rock.** "Reshape now (Recommended)" (log 03:39:14), then real
  ledges "Yes, outside reach only (Recommended)" (log 05:28:30).
- **The phone.** "I'll test it myself" (log 03:40:03).
- **The old Odell files.** "Delete them" (log 03:40:03).

Not Jake: the `/goal` Stop hook's evaluator sent the run back six
times (log 07:22:40, 10:16:33, 10:23:29, 10:28:36, 11:06:29,
11:33:33). Each time it quoted the manual's done test, for example:
"The pass requires 'two fresh critics in a row name nothing from §8'"
(log 10:16:33).

## 3. The manual, section by section

| § | What the run did | When |
|---|---|---|
| §1 intent | Read; kept in part | log 01:21:46 |
| §2 six reads | Followed; in critic prompt | `2bbdba7`, 03:05 |
| §3 facts | Phone part reinterpreted | log 03:39:22 |
| §4 stage 0 | Spiked, then dropped | `03efee8`, `327dd04` |
| §5 made in code | Partly; faces stayed Blender | `718cc1a`, `49fd931` |
| §6.1 baseline | Done from old stills | `2bbdba7` |
| §6.2 declare | Done | `2bbdba7` |
| §6.3 references | Swapped for generated targets | LOOK.md row 3 |
| §6.4 cameras | Old golden frames, no motion | LOOK.md row 4 |
| §6.5 groups A–L | Order dropped after exp. 12 | LOOK.md exps |
| §6.6 critic | 38 rounds; ran the run | log 03:06–12:59 |
| §6.7 phone fit | Not run; desktop draw cost | `cee314e`, `8aa4ed8` |
| §6.8 proof | Board published, not signed | log 03:14, 13:17 |
| §6 stop rules | Read; the hook overrode them | log 08:06, 10:16 |
| §7 techniques | 12 experiments cite one | LOOK.md exps 1–12 |
| §8 hunt list | Pasted into critic prompt | `tools/critic/` |
| §9, §10 | §10 read; G, F-in-code left | log 01:21:54 |
| docs/reference | Listed, never opened | log 01:36:31 |

- **How it read the manual.** One full read at 01:21:46–01:21:54. It
  re-read §4 at log 01:33:59–01:34:01 and parts of §7 C, E and F at
  01:37:55–01:38:02. It read §6 and §8 to write the critic prompt at
  03:05:34–03:05:39, the critic and §8–§9 lines at 07:22:49–07:22:53,
  and the stop rules at 08:06:10–08:06:12. The `remaster-room` skill
  was never invoked as a skill: the only Skill call is `look-loop`
  (log 01:22:44). The reference notes the manual points to
  (`max-ladders.md`, `procedural-authoring.md`,
  `threejs-ecosystem.md`) were listed with `ls docs/reference` (log
  01:36:31) and never read: no other tool call names them.
- **§1 and §2.** The ten lines are a faithful §6.2 declaration
  (LOOK.md "The look in ten lines", `2bbdba7`). Rule 10 is "Never.
  A photo or a generated picture in the shipped game". That drove two
  early wins, the loading screen (`c7fe437`) and the signs
  (`f88bdb0`). §1.1, "climb every ladder", was never attempted: no
  §7 entry was taken to its top rung *(inference from the
  experiments table, where the run never names a rung)*.
- **§3, the phone.** The manual says phone numbers come through the
  engine's phone queue and "Jake is never asked to measure". The log
  has no `phone-queue` call. The run asked Jake how he wanted the
  phone pass handled and offered "There is a device queue: You tell
  me how to reach a phone test queue" as one choice (log 03:39:22).
  He chose "I'll test it myself" (log 03:40:03). In place of phone
  numbers it measured desktop draw cost at 402×874 (`cee314e`
  03:30Z, `8aa4ed8` 10:20Z), labelled as such, which §3 allows.
- **§4, stage 0: attempted as a spike, then dropped.**
  - Order. The manual says stage 0 is "Required, and first". The run
    shipped five look changes on the old path before the spike
    (`4523aba`, `f88bdb0`, `c7fe437`, `25beaea`, `718cc1a`,
    01:27–02:16Z).
  - The spike. `tools/remaster/gpu-spike.js` (`03efee8`) ran on
    desktop Chrome, not a phone. The loose meshes drew. 30 packed
    chunks stalled the page for over 100 s, and LOOK.md counts 123
    shader programs to rewrite. The manual's own §4.1 step 2 (phone
    reads at 100, 200 and 400 draws) was not run.
  - Dropped by judgment. LOOK.md says "Decision, by judgment as the
    plan allows: **not adopted now.**", committed at 02:32Z, an hour
    before Jake was asked (log 03:32:32).
  - The branch. Jake asked for one. A subagent on
    `renderer-webgpu` found the stall's cause: the chunk loader
    empties the CPU copies the WebGPU renderer re-reads. Behind
    `?gpu` it drew the world, terrain, sky and clouds (sub
    a7b173a0, 03:37–04:11Z). Its estimate for the rest was "18 to 22
    more sessions" (question at log 05:26:58). Jake abandoned it
    (log 06:08:25).
  - §4.1's fallback says to stay on `WebGLRenderer` with every
    "port" cell as a plan row. That was not written: no plan row
    names a port. §4.2–§4.4 were never started. At both `0386cf2`
    and `f565b75`, `ShaderMaterial` appears 43 times in 19 files
    under `src/`, there is no `src/base/`, and LOOK.md has no frame
    graph.
- **§5, made in code.**
  - Followed for the far range (`718cc1a`), the signs and the
    loading screen.
  - Contradicted for characters. The room brief says the remaster
    "rebuilds them in the room's own code (§5)". The run instead
    extended the Blender scripts: 10 commits touch `art/people/`,
    including a new `clean_brows.py`. It rebuilt `folk.glb` with
    Blender (log 04:11:05, 06:12:17). NEXT.md tells the next session
    to "Rebuild with `blender -b … -- folk`".
  - Model files in `public/models` went from 22 to 21 (only
    `odell.glb` deleted, by Jake's pick at log 03:40:03).
  - The §5 asset loop (turntables, gates, six rounds then change
    method) was never used: no tool call mentions a turntable.
- **§6.1 and §6.2.** Done honestly. The baseline came from existing
  stills at `ed09b08` with reads per hero frame (LOOK.md "Baseline",
  `2bbdba7`). No worst-view numbers were taken until `cee314e`.
- **§6.3, references: reinterpreted.** The step needs real game
  screenshots or photos with at least five numbers per hero frame.
  LOOK.md's step table gives "the Highland targets,
  `highland/targets/`" instead. Those are the room's generated
  concept paintings (`docs/highland/REMASTER.md` calls
  `approved-quarry.webp` a "Concept"; the art direction commit
  `1e3226e` describes "generated kits" and a concept atlas). §3 and
  D40 forbid generated references. No numeric observation appears
  anywhere in LOOK.md. Jake's own steer at log 01:22:27 ("use codex
  CLI to make … target images") points the same way. The run made no
  new targets: all of its `codex exec` calls are critics.
- **§6.4, cameras: reinterpreted.** The step table gives "the 25
  golden frames, `tools/golden.sh`". The critic used twelve of those
  stills plus six of its own. No orbit walk, slow-motion strip or
  film mode was built; the only "orbit" in the log is the HUD layout.
- **§6.5, groups in order: followed only at first.** Only experiments
  1–12 (01:27–03:06Z) cite a §7 technique or read. From round 1 on,
  87 of the 108 experiments cite a critic item instead (LOOK.md
  experiments table, counted by `rounds.py`). Group G (motion) has no
  experiment. Group K (the image: tone map, grade, anti-aliasing) has
  none. Groups A, C, E, G and I are the room's weakest in §10.
- **§6.6, blind critic: followed literally, and it took over.** The
  critic was the Codex CLI (`gpt-6.2-astra`, reasoning high,
  read-only; header in the log near the r12 shoot). It got two sheets
  of six phone stills, the six reads and a trimmed §8
  (`tools/critic/prompt.txt`). The manual says "After each group …
  Fix one or two". The run went round after every one to five fixes,
  with no group boundary. Round 5 acted on all five items (LOOK.md
  round 5).
- **§6.7 and §6.8.** Not run (no phone) and published but never
  signed (board `91fo9nRkAjrqqEhY1ZvGHt`, 19 publishes, log
  03:14–13:17). The board holds stills only: no walk, fight or
  slow-motion clips, which step 8 asks for.
- **§6 stop rules.** Read at log 08:06. "Three boards … without Jake's
  sign-off … stop and show him" fired as intended: the run stopped
  and showed him at 07:22, 10:16, 10:23, 10:28 and 11:06. The Stop
  hook sent it back each time (section 8). "Two fix rounds on one
  system that do not move the board" was not applied to Odell's face,
  which was named in all 38 rounds (section 4).
- **ALIGNMENT-PLAN and the manual.** The plan was written at 01:12Z
  from the reviews, before Jake mentioned the skill (log 01:14:52).
  The manual was bolted on as a paragraph over rows 7–12 (`0a8f706`).
  That paragraph says "never as a one-off patch on the old render
  path", yet every graphics change after `03efee8` was exactly that.
  The skill wants plan rows that are the manual's loop (steps 1–4,
  §4.1–§4.4, one row per group A–L). There are none: the loop's state
  lives in LOOK.md's step table (`2bbdba7`). The skill's "When the
  manual is wrong … fix the manual in the same commit" was not done:
  no commit in the range touches the room's manual or brief.

## 4. Why the critic converged on faces, and did it pay

What the rounds named (LOOK.md rounds 1–38, counted by `rounds.py`):

| Frame named | Rounds | On the list? |
|---|---|---|
| Odell close-up | 38 of 38 | yes, 33 of 33 marked |
| Crate Fields fight | 38 of 38 | mostly no (ring size) |
| Board park bowl | 30 of 38 | no (own probe camera) |
| Slagworks floor or wall | 30 of 38 | mostly yes |

- Odell was the first item in 27 rounds. The item moved round by
  round: stare, then brim shade, teeth, finish, shoulders, sockets,
  glassy whites, smile, cheeks, brows and lids (LOOK.md rows "Odell
  close-up").

**Causes.**

- **The manual asks for a close-up and puts "doll eyes" on the hunt
  list.** §7 A.2 makes "a character close-up" a hero frame, and §8
  lists "doll eyes". In a still, any face with open eyes can be called
  that. Rounds 6–38 marked Odell's item "Yes, doll eyes" 26 times.
- **The manual's critic form forces five items.** "It names the five
  worst giveaways", and the done test wants none of the five on §8.
  A critic asked for five always names five. The run said so itself:
  "a critic asked for its five worst frames always has five" (NEXT.md;
  log 11:06:26).
- **Two of the five slots were taken before any fix.** The fight ring
  and the bowl wall were named almost every round and left on purpose
  (NEXT.md "Left on purpose"). So three hunt-list slots were fought
  over by a fixed set of frames *(inference)*.
- **The critic saw stills only.** The prompt keeps three of §8's
  eight Weight items and drops "sliding feet", "poses that snap" and
  "hits with no pause" (`tools/critic/prompt.txt` against manual
  §8). No motion strip existed (§6.4 above). With motion out of view,
  faces and rock surfaces are what a still exposes *(inference)*.
- **The run's own choices.**
  - Plan row 7 moved Odell off his photo-faced model onto the plainer
    shared cast model (`25beaea`, 01:37Z). Round 1 named his face at
    03:06Z.
  - The question to Jake framed the faces as the critic's item ("a
    blind critic flagged Odell's face in both rounds"), and he
    picked "Rework the shared head" (log 03:39:14).
  - The `/goal` hook then made the critic count the only way to
    finish (section 8).
- **Critics contradicted each other.** Round 17 and round 19 asked
  for opposite lids (experiment 71). Round 25 asked for cheeks lifting
  into the lids and round 28 called that a grimace. `b573961` (11:33Z)
  is titled "Round 29: nothing acted on; the critics now disagree on
  Odell's face". At log 10:16:30 the run saw the oscillation: "Lids up
  is 'glassy', lids down is 'slits'". At log 10:28:33 it concluded
  that "every pose lever is now spent".

**Did the face rounds pay off?**

- **Volume.** 35 commits touch the face code (`rig.ts`,
  `art/people/`, `src/gfx/models.ts`). By keyword about 60 of the 108
  experiments are faces or characters: 23 Yes, 28 Partly, 10 No.
- **Several fixes are painted, not lit.** Experiments 30, 35, 53 and
  62 say the fix is a fixed or painted shade that "does not move with
  the sun". The six reads ask that "light is explained".
- **One fix fits the camera.** Experiment 71 makes the portrait scene
  wait "for the sitter's head to be toward the lens". §3 calls a fix
  that only works from the fixed cameras a cheat.
- **The biggest find was not from a critic.** Experiment 106
  (`5cbeb1f`, 13:09Z): every resident's lip, socket and brim regions
  sat 2 cm too high. LOOK.md says this "stood … under 37 rounds that
  named this face: the pinched brow, the hard lower lip, the bright
  stare and the moulded look were in part this", and was "Found by
  reading the shader to add something new, not by a critic". So
  roughly 30 rounds of face tuning compensated for a bug
  *(inference: rounds 8 onward worked on shader face regions, per
  experiment 38)*.
- **The blind re-review.** The R3 review of `f565b75`
  (shard-showcase `62eeaded`) scores NPC models 6, up from 5 at R2,
  but still says "Faces are rubbery … Odell has a lopsided smile, a
  black mouth". Graphics stays at 7.17, as at R2. RA5 owns the full
  delta.
- **Verdict.** Small gain at a high cost. The face rounds took most of
  phase 6's 5.6 hours *(inference: ~1 of 3 hunt-list items a round,
  fixes mostly on faces)*.

The rock and cliff rounds paid better. Real ledges (`cf1196b`),
outcrops (`62b8ff1`, `d2a803b`) and the ridge end (`15b2a19`) are
form changes, the lever §6 names when rounds stall. The Slagworks
mountain left the list in rounds 35–37 (summary, log 13:01). R3
still calls the quarry faces "one textured shell with dark
striations" (`62eeaded`).

## 5. What the run did that the manual never asked for

| Work | Asked by | Paid off? |
|---|---|---|
| 16-row alignment plan | Jake, 01:06 | Yes: 16/16 built |
| Two new dungeons | Jake's picks | Built, not played |
| HUD layouts, 10 variants | Jake, 03:55 | Built; not phone-checked |
| Calendar quests cut | Jake, 05:01 | Built |
| Renderer branch | Jake, 03:35 | Dropped at 06:08 |
| Proof board, 19 versions | Skill (boards) | Unsigned |
| Release check every round | Own choice | Yes: no breakage |
| 24-still regression sweeps | Own choice | Yes: caught one |
| Critic kit kept in room | Own choice | Not yet run |

- **Gameplay and HUD.** 11 Opus subagents built them (section 6). This
  is real value outside the manual. Its cost to the remaster was the
  coordinator's attention: reviewing, pushing and Jake's Q&A from log
  03:29 to 05:28 *(inference)*.
- **Release checks and sweeps.** A release check ran after nearly every
  round, 10 of them in the coordinator's log plus the background ones
  in the round scripts (log task notifications 08:00, 09:00, 10:00,
  10:41 …). The sweep of the 14 stills the critic never sees (log
  10:23:27, `b221b2a`) caught the riding-course cliff losing its dark
  beds. That was worth it: it is the guard §3's "orbit and walk" rule
  points at.
- **Desktop draw-cost tables** (`cee314e`, `8aa4ed8`). These stood in
  for §6.7 and showed the night's rock added 1–7% triangles.
- **The critic kit** (`tools/critic/`, `f565b75`). It lived only in the
  scratchpad for twelve hours (log 15:24:09).

## 6. Where time and agents went

Coordinator wall time, 00:55–15:29Z (14.6 h):

| Activity | Hours | Share |
|---|---|---|
| Critic loop, rounds 6–38 | 5.6 | 38% |
| Mixed: rounds 1–5, Q&A, rows | 4.3 | 29% |
| Idle after the final report | 2.1 | 14% |
| Experiments 1–12, stage 0 spike | 1.4 | 10% |
| Plan, brief, survey | 0.4 | 3% |
| Paused at the Fable limit | 0.4 | 3% |
| Close-out and handover | 0.4 | 3% |

- Graphics changes on the room's main were all made by the
  coordinator. Jake allowed subagents "to do non graphics work" only
  (log 01:23:54), so §6's "Briefing a lane" model was never used.
- The coordinator read 426 images (`Read` on `.jpg`) and made about
  1,400 Bash calls (`tools.txt`). It made 25 artifact publishes, 19 of
  them to the proof board.
- The run reported, at log 13:17:35: "Fable use in clean rooms is at
  594% of the $600 week ($3,561 list)". That figure covers all clean
  rooms, not only this run.

Subagents (all Opus 5.5; times from their logs):

| Agent | Work | UTC | Hours |
|---|---|---|---|
| af29497e | Mounts everywhere (row 2) | 01:21–02:02 | 0.7 |
| acc0ab2b | Snags, stale state (rows 3–4) | 01:21–03:07 | 1.8 |
| ad5f9706 | Ending, supply drops (13–14) | 02:03–02:24 | 0.3 |
| a3e5468a | Phone HUD budget (row 5) | 02:25–02:56 | 0.5 |
| a99b81f7 | Camera framing (row 6) | 02:57–03:31 | 0.6 |
| a7b173a0 | Renderer branch (stage 0) | 03:37–04:11 | 0.6 |
| aff79deb | Holster, grapple (row 15) | 03:37–04:18 | 0.7 |
| aed1d85c | HUD variants board | 03:56–04:16 | 0.3 |
| a60ceb00 | Both dungeons (row 16) | 04:20–07:14 | 2.9 |
| a05a6f18 | Orbit ranged HUD | 04:54–05:06 | 0.2 |
| a5209dbf | Calendar quests removed | 05:13–05:30 | 0.3 |

- 11 agents, 8.8 agent-hours. One of them (`a7b173a0`) did manual
  work, stage 0 on a branch. None did §7 work. None ran after 07:15Z,
  so every one of the 44 commits of phase 6 is the coordinator's.
- The task brief said 22 subagents. There are 22 files: 11 logs, each
  with a `.meta.json`.

## 7. Stuck loops, reverts, waste, traps

**Stuck loops.**

- **Odell's face.** 38 rounds, about 60 experiments, an item that
  moved each round (section 4).
- **The Slagworks cliff.** Its complaint flipped between straight bed
  edges and "no middle scale" (log 10:16:30).
- **The run saw the loop.** It recorded that "which state is right is
  the owner's call" (summary, log 10:27:37), then ran 15 more rounds
  under the hook.
- **The fight frame and the bowl.** Named in 38 and 30 rounds and
  left on purpose (NEXT.md). Nothing in the critic brief told the
  critic to stop naming them.

**Reverts and "No" results.** LOOK.md logs 13 "No" experiments, each
reverted. Examples:

- the low sun (`4523aba`);
- the far-range fade (`703f518`);
- slag spills (`7623ea8`);
- the parted lips (`89da212`);
- "Two more tries after round 23, both no" (`aee00c0`).

Four working-tree reverts used `git diff | git apply -R` (log
03:08:10, 03:10:55, 03:11:56, 03:17:13). Fixes were also reversed
later: "the fuller smile is back" (`947bdd6`), and experiment 41
"undoes the parted lips of 35".

**Wasted or doubtful work.**

- **Rounds 24–38 after the run's own stop.** About 2.8 h, 15 rounds
  and 25 commits. It had said "I'm not running more rounds" (log
  10:23:27). The rounds did find real faults (LOOK.md exps 81–105),
  so this was not all waste, but nothing in them moved the count.
- **Face tuning on misplaced regions** (section 4).
- **The renderer branch.** 0.6 agent-hours plus four question calls,
  abandoned (log 06:08:25). It did produce the stall's real cause,
  which the manual can use.
- **The 2.1 idle hours** after 13:17 *(inference: the run was
  waiting on Jake)*.

**Infra traps, with evidence.**

- **The Fable weekly limit** stopped the run for 24 minutes (log
  01:38:51). The re-login to another organization lost the earlier
  thinking (log 02:02:33).
- **The `dcg` hook** blocked shell commands 7 times (log 00:57, 02:18,
  03:19, 04:14, 04:15, 07:24, 10:51). The spike tool had to be written
  with `Write` after a blocked redirect (log 02:18:40).
- **`codex exec -i`** swallowed the prompt on the first critic call
  (log 03:06:03–03:06:09) and again in round 3 (summary, log 04:37).
  The fix was to pipe the prompt on stdin.
- **The shared test server** (port 5174) has no hot reload: "Do not
  edit source while a shoot is running" (`tools/critic/shoot.sh`).
  Every round therefore serialised build and shoot *(inference)*.
- **Golden stills freeze `dt`.** The eye gaze showed a stale value
  (summary, log 08:44). In the round-19 frame Odell's head was turned,
  and four reshoots would not reproduce it (summary, log 09:37).
- **WebGPU stall.** The chunk loader empties the CPU arrays that the
  WebGPU renderer reads again (sub a7b173a0, result at 04:11).
- **The critic kit** sat only in the session scratchpad until
  `f565b75`.

## 8. How the run decided it was done

- **The manual's test.** Two fresh critics in a row with nothing from
  §8; the phone at 60 fps; Jake signs the board (skill, "Done"). None
  of the three was met at `f565b75` (NEXT.md "The owner's steps").
- **What the run did.** It judged "done" as far as it could go
  without Jake, four times:
  - 07:22:38: plan built and five rounds run. It handed over the
    phone check and the board.
  - 10:16:30: "I've stopped the critic rounds at twenty-three … it now
    needs your eye rather than another round". Committed as
    `b267ce8`, "why the rounds stop here".
  - 10:23:27 and 10:28:33: "I'm not running more rounds" and "I can't
    get it to pass from here".
  - 11:06:26: "stopping the rounds here".
- **The hook.** The `/goal` evaluator rejected each stop. It quoted
  the done test: "never two clean rounds in a row … Step 7 … and
  step 8 … are explicitly still pending" (log 11:33:33). Each
  rejection sent the run back to another round. After 11:33 it
  stopped trying to stop and ran rounds 30–38 until Jake typed at
  12:57.
- **The tension.** The manual's stop rule ("stop and show him") and
  its done test (critic, phone, signature) cannot both be met
  overnight. Steps 7 and 8 need Jake. A `/goal` that holds the done
  test can never be satisfied by the agent alone, so it ran the only
  step it could repeat *(inference, consistent with the run's own
  reading at 10:28:33)*.
- **The end state.** Jake ended it by hand: "How can we make the
  biggest imapct in the next two hours then stop ?" (log 12:58:54).
  The run's final position puts the pass rule to him: "close step 6
  on the board and the phone, not on the count. That is the owner's
  call" (NEXT.md item 3).

## 9. Ten findings for the manual, ranked

1. **The done test cannot pass.**
   - Evidence: 38 rounds, never 0, once 1 (round 20). In the last 18
     rounds, 2–4 items each (LOOK.md). A critic told to name "five
     worst" with "doll eyes" on the list always finds one.
   - Change: make the critic a severity-ranked list, with the pass
     defined as no item above a set severity in two rounds. Cap the
     rounds at, say, 8, then go to Jake.
2. **The done test fights a `/goal`.**
   - Evidence: six Stop-hook rejections (log 07:22–11:33), and 15
     rounds run after the run itself chose to stop (log 10:23:27).
   - Change: name an agent-reachable terminal state, "built, critic
     stalled, board and phone handed to Jake", and give the exact
     `/goal` wording to use.
3. **Stage 0 is a project, not a step.**
   - Evidence: 123 programs and a packed chunk format (`03efee8`); a
     branch estimate of "18 to 22 more sessions" (log 05:26:58);
     abandoned (log 06:08:25).
   - Change: make stage 0 its own plan with a phone-measured spike as
     row 1, and let §7 start on `WebGLRenderer` while it runs.
4. **No path when stage 0 fails.**
   - Evidence: the §4.1 fallback rows were never written. After
     experiment 12, 87 of 108 experiments followed critic items. No
     experiment touched groups G or K (LOOK.md).
   - Change: spell out the `WebGLRenderer` route as ordered rows
     (§4.2 on `onBeforeCompile`, then groups A–L), and run the critic
     only at group ends.
5. **A stills-only critic skews to faces and rock.**
   - Evidence: Odell was named in 38 of 38 rounds. The prompt dropped
     §8's motion items. No orbit, slow-motion or film was built
     (§6.4).
   - Change: the critic board must hold the §6.4 motion strips and an
     orbit, at most one close-up, and a hunt list split into still
     and motion items.
6. **Stop rules lack a trigger the agent can count.**
   - Evidence: Odell was the first item in 27 rounds. Critics
     contradicted each other (`b573961`), and "two rounds that do not
     move the board" was never invoked.
   - Change: define "moves" as "leaves the list for two rounds".
     After three rounds on one item, require a form or asset rebuild
     or Jake's call.
7. **Diagnose in code before polishing.**
   - Evidence: the 2 cm face-region bug stood under 37 rounds and was
     found by reading the shader (`5cbeb1f`; experiment 106).
     Experiments 30, 35, 53 and 62 are painted shade.
   - Change: before a third fix on one item, require a false-colour
     or debug view of the system. Ban fixes the six reads would call
     unlit.
8. **§5 has no route for a Blender-built cast.**
   - Evidence: the run tuned `art/people/*.py` in 10 commits and
     rebuilt `folk.glb`. The model files went from 22 to 21. The run
     said a smiling face "needs a new face rig, which is a modelling
     project" (log 10:28:33).
   - Change: give a staged order (first asset to port, a time box)
     and say whether improving the Blender scripts meanwhile is
     allowed.
9. **References were taken from generated targets.**
   - Evidence: step 3 was "the Highland targets", generated concept
     paintings (LOOK.md; `1e3226e`). No numeric observation exists.
     Jake suggested Codex targets (log 01:22:27).
   - Change: give a five-number template per hero frame, and say what
     to do with a room's existing generated targets: keep them as
     intent, never as the reference.
10. **The phone step is not reachable from a room.**
    - Evidence: no `phone-queue` call. Jake was asked to measure (log
      03:39:22) against §3. Desktop draw cost stood in (`cee314e`).
    - Change: put the queue command and an access check in the room
      copy, or accept a labelled desktop proxy for "done" with the
      phone owed.

Not in the ten, worth a line in the redline:

- The skill's plan rows (one per step and group) were not used.
- The reference notes were never opened (log 01:36:31).
- The "fix the manual in the same commit" rule was never exercised.
- Jake's "non graphics" subagent limit removed the manual's lane
  model (log 01:23:54).
