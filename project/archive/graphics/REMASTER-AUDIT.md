# How well did the remaster manual work

> Written by: Claude (Opus), 2026-12-03, from the
> [remaster audit plan](../../../docs/plans-jake/CLEANROOM-SAGA/2026-12-03-opus-remaster-audit-PLAN.md)
> (A34).

> **State:** done, 2026-12-03. The page with the before and after
> frames: https://claude.ai/artifact/69wnSfkPxpv9hBaWvD8CzZ
> (private; source `page.html` in the audit's support folder). The manual changes are a proposal in
> [REMASTER-MANUAL-REDLINE.md](REMASTER-MANUAL-REDLINE.md); nothing in
> the manual, the skill or the room copies has changed.

Two Fable 5.2 coordinators took the experimental
[remaster manual](REMASTER-MANUAL.md) into two clean rooms on the
night of 2026-12-02 and ran until about 10:30 the next morning:
Brasscap Mesa and Cratefall (the showcase-zone room). This report
answers Jake's three questions from four lanes of evidence:

- [brasscap-run.md](../../../docs/plans-jake/CLEANROOM-SAGA/support/remaster-audit/brasscap-run.md)
  and
  [cratefall-run.md](../../../docs/plans-jake/CLEANROOM-SAGA/support/remaster-audit/cratefall-run.md):
  the session logs (RA1, RA2);
- [progress.md](../../../docs/plans-jake/CLEANROOM-SAGA/support/remaster-audit/progress.md):
  every commit sorted and the manual's finish line measured by script
  (RA3);
- [manual-read.md](../../../docs/plans-jake/CLEANROOM-SAGA/support/remaster-audit/manual-read.md):
  the manual read cold, with five predictions written before the runs
  were seen (RA4);
- [result.md](../../../docs/plans-jake/CLEANROOM-SAGA/support/remaster-audit/result.md):
  the zone review's blind re-reviews (RA5).

## The answer

1. **Was the manual good?** As a catalogue of what "maximum look"
   means, yes: both runs used its vocabulary, its weakest-group notes
   and its six reads. As instructions for one agent and one night, no.
   Its done test could not pass, stage 0 was weeks of work written as
   a step, its phone step could not be reached from a room, and it had
   no budget and no stopping point an agent could reach alone. Both
   runs failed in those same places.
2. **Was the result good?** Mixed. Brasscap changed visibly (textured
   cliffs and ground, a new sky, a new renderer) and its graphics
   score rose 6.67 to 7.00; most of its overall gain (6.17 to 6.82)
   came from gameplay and HUD fixes. Cratefall's graphics stayed at
   7.17 and its overall slipped 7.14 to 7.02; its golden frames before
   and after are close to identical. Neither run reached the manual's
   own finish line.
3. **What changes in the manual?** Twelve changes, led by: a done
   test an agent can reach, stage 0 as its own plan with a fallback
   route, a fixed critic that sees motion and play, a budget for one
   night, and a room copy that carries everything the run needs at
   minute one. See [the changes](#what-to-change).

## The two runs side by side

| | Brasscap | Cratefall |
|---|---|---|
| Coordinator wall time | 14.1 h | 14.6 h |
| Commits in range | 336 | 135 |
| Graphics commits | 208 (62%) | 70 (52%) |
| Gameplay commits | 28 (8%) | 32 (24%) |
| Subagents | 37 (24 Fable, 13 Opus) | 11 Opus |
| Codex image sessions | 50 | 0 |
| Critic rounds | 8 golden, 3 play | 38 |
| Stage 0 | swapped, thin | tried, dropped |
| Phone measured | no | no |
| Model files at head | 0 | 21 `.glb` |
| Graphics (review) | 6.67 → 7.00 | 7.17 → 7.17 |
| Overall (review) | 6.17 → 6.82 | 7.14 → 7.02 |

- Brasscap's spend from 02:02Z on was about $844 ($624 Fable, $219
  Opus) by its log's cost record; the first 40 minutes are not
  counted (brasscap-run.md §5).
- Cratefall's subagents did gameplay only, at Jake's word (log
  01:23:54Z), so every graphics change was the coordinator's own
  (cratefall-run.md §6).
- Cratefall's earlier review (R2, `5b8326f`) predates the run's base
  (`0386cf2`); other art work landed between them, so its delta is
  not the remaster alone.
- The reviewers differ by about a point on graphics in both rooms
  (Opus lower, Codex higher); a third of a point is inside that
  spread.

## Was the manual good?

### What worked

- **Direction first.** Brasscap's style pick from a board of painted
  targets took Jake three minutes (01:32Z to 01:35Z) and set the look
  for the night (brasscap-run.md §4).
- **The renderer swap is doable.** Brasscap had a spike 50 minutes
  after Jake's ask, the whole game on `WebGPURenderer` behind a flag
  at 21:41 local and as the default at 22:40 (`7110063`, `e93e78c`,
  `abd4b27`).
- **The room notes aimed the effort.** Brasscap's weakest groups D, E
  and F got 92 of its 203 look commits (progress.md e8).
- **A blind critic finds real faults.** Every round in both rooms
  produced a ranked list the run worked down.

### Where it failed, and both runs show it

- **The done test could not pass.** It needs two critic rounds in a
  row naming nothing from a hunt list of about 45 symptoms, the
  phone at 60 fps, and Jake's sign-off. A critic asked for "the five
  worst" always names something: Cratefall's 38 rounds never reached
  zero, and named 2 to 4 hunt items in each of the last 18
  (cratefall-run.md §9.1). Brasscap's golden scores went 4.0, 6.1,
  then sat between 5.5 and 6.1 for four rounds (progress.md e6). RA4
  predicted this from the text alone (manual-read.md §3).
- **Nothing told the run to stop.** Two of the three done conditions
  need Jake. With `/goal` set, Cratefall's Stop hook quoted the done
  test and refused six stops (07:22Z to 11:33Z); 15 rounds ran after
  the run itself had chosen to stop (cratefall-run.md §9.2). Brasscap
  worked nine hours past its last gate and stopped on Jake's "2 hours
  then stop" (brasscap-run.md §8.1).
- **Stage 0 is a project written as a step.** Its done test is 14
  renderer pieces in use plus every hand-written shader rewritten plus
  a phone test matrix (manual-read.md §2); the research behind the
  manual sized this in weeks. Cratefall's spike stalled on 123 shader
  programs and a branch estimate of "18 to 22 more sessions"; Jake
  closed it (`03efee8`, `327dd04`). Brasscap "finished" in 1.6 hours
  with a shim that redraws its 10 old shaders from 10 recognised
  phrases and draws anything else as nothing (`src/base/ports.ts`); 4
  of the 14 pieces are in use and the shared base imports game code
  15 times (progress.md e1, e2). A count-based done test cannot tell
  a shim from a rewrite.
- **No route when stage 0 stalls.** The manual's §7 waits on stage 0
  and has no ordered fallback. In Cratefall the critic took over:
  after experiment 12, 87 of 108 experiments chased critic items and
  none touched motion (G) or the image (K) (cratefall-run.md §9.4).
- **The phone step was out of reach.** No commit in either room ran
  the phone queue (progress.md e3). Brasscap's coordinator searched
  too shallowly and told Jake the queue was "not on this disk"
  (01:29:44Z), then switched renderers and deleted the old one on
  desktop-browser numbers (`1f70a8f`). Its worst phone-tier view is
  299 draws and 1.02M triangles against the plan's 200 and 700k.
- **The critic was not an instrument.** Brasscap rewrote the brief
  every round, ran rounds 1 to 3 without the hunt list, and let
  critics see commit subjects and the previous score
  (brasscap-run.md §8.6). Both critics saw stills only; Cratefall's
  named Odell's face in 38 of 38 rounds, and 34 of its 108
  experiments were on faces (progress.md e5). The biggest face fix,
  shading regions sitting 2 cm too high, came from reading the shader,
  not from a critic (`5cbeb1f`).
- **The stop rules never fired.** "Two rounds that do not move the
  board" has no number. Brasscap's rounds 5 to 8 sat within 0.6 while
  cloud, shade-colour and Mother Lode commits went back and forth;
  the rule would have fired around round 6 (`d219f66`,
  progress.md e6).
- **References.** §3 allows only real game frames and photographs.
  Jake asked for Codex mockups; Brasscap painted 46 targets and tuned
  colours "as the paintings have them" (`f959629`); Cratefall's
  references were its own generated concept paintings. The manual
  has no line for what a generated target is for.
- **§5 has no route for a Blender-built cast.** Cratefall's largest
  topic, faces, was done by editing the Blender scripts and rebuilding
  `folk.glb`; model files went from 22 to 21 (progress.md e4).
- **The room copy was short on day one.** No plan location (Jake was
  asked four times), reference notes ten minutes late, no `look-loop`
  skill in the room, and the room skill dropped the plan, phone queue
  and boards of the canonical one (brasscap-run.md §8.9,
  manual-read.md).
- **No budget for one night.** 1001 lines, 92 techniques and no line
  on what one session should reach. Brasscap's tick list of the 92
  was written once and never updated (`19a70a2`).

### What the runs did that the manual never asked for

- **Play recordings** (Jake's idea, 04:42Z in Brasscap): a script
  plays the first minutes through real input and lays frames on
  sheets. Its critics found 15 to 27 faults a round that fixed cameras
  never showed. This paid off more than anything the manual asked for
  (brasscap-run.md §4).
- **Gameplay fixes.** A quarter of Cratefall's commits and the Opus
  lanes in both rooms. They explain most of Brasscap's overall gain.
- **Live look dials** (`?k=name:value`, baked at 13:02Z) let
  Brasscap's lead isolate causes quickly.

## Was the result good?

The before and after golden frames are on the audit page; the files
are listed in progress.md §d. Cratefall's "after" frames are the
re-shoot at room `17710a1`, made on the run's head build `f565b75`.

- **Brasscap:** a real visual step. Cliffs gained strata and form,
  the ground gained texture and scatter, the sky gained cloud, on a
  new renderer, with no model files. Its look and feel score still
  fell a point (8 to 7) and its graphics rose a third of a point. The
  phone fit is unmeasured.
- **Cratefall:** little visible change in the golden frames; the work
  went into faces, rock and cliffs in close-up, and the re-review
  still names "close-ups (the first-person bow, Odell's face)". Stage
  0 did not happen and §5 went backwards in kind.
- **Against the manual's own finish line,** neither room is done:
  no phone reading, no signed board, Brasscap 15 of 92 techniques
  present (from 6) and Cratefall 14 (from 13) (progress.md §b).

## RA4's predictions, scored

RA4 wrote five predictions from the documents alone, before reading
any evidence (manual-read.md §8, scored in §9.1):

| # | Prediction | Verdict |
|---|---|---|
| 1 | Stage 0 eats the night | miss |
| 2 | Phone decided without the phone | hit, both |
| 3 | Critic never closes, drifts | hit, both |
| 4 | Breadth over depth | partial, Brasscap |
| 5 | The keep is lost in the port | partial |

- 1 missed for an instructive reason: neither run let stage 0 eat
  the night. Brasscap passed it with a shim in 1.6 hours; Cratefall
  dropped it. Stage 0 is still not one session's work.
- 4: Brasscap touched 73 of the 92 techniques and has 15 fully in
  place; Cratefall went deep on one face instead.
- 5: the re-reviews are mixed as predicted (Brasscap's look and feel
  8 to 7, Cratefall's distinct biomes 8 to 7), but no lane ties those
  drops to the port, and Brasscap's sunset held.
- RA4's pass 1 was wrong on three points it now corrects: Cratefall's
  critics put 1 to 4 of their five items on the hunt list, not five;
  Jake answered questions in both runs; and his "experimental" framing
  explains Cratefall dropping stage 0 by judgement.

Of the 30 lane findings, merged to 17 (manual-read.md §9.2): 6 were
caused by the manual's text, 7 are places it is silent, 2 it warned
about and the runs ignored (the phone, the stop rules), and 2 are
outside it (Jake's call for Codex targets, Cratefall's gameplay
quarter).

## What to change

Twelve changes, ranked by evidence, are written out with the current
and proposed text in
[REMASTER-MANUAL-REDLINE.md](REMASTER-MANUAL-REDLINE.md). In short:

1. **An end the run can reach:** "handed over" (built, critic passed
   or capped, board published, `NEXT.md` written) is the agent's end;
   "signed" is Jake's. `/goal` names the hand-over.
2. **A critic that can pass:** one versioned brief, no git context, a
   severity scale, pass on no severity-3 items twice, eight rounds at
   most per group.
3. **Stop rules with numbers:** what "moves the board" means, and a
   forced change of method on the third round for one item.
4. **Stage 0 split and sized:** a two-hour phone-measured spike, then
   the swap, then cleanup; swap-proof work starts at once; an ordered
   `WebGLRenderer` route when the spike fails.
5. **Done tests a shim cannot pass:** node materials in source, an
   unknown shader is a build error, a script checks the base.
6. **The phone reachable, or an explicit proxy:** one access check in
   step 1, no deleting the old path before a phone reading, a labelled
   desktop proxy allowed for the hand-over.
7. **Motion and play on every critic board:** the scripted first-play
   recording (the best idea of the night, Jake's), the orbit walk, the
   slow-motion strip, at most one close-up.
8. **Diagnose before the third fix:** a debug view and a written cause.
9. **What a generated target is for:** direction and style, never the
   reference or a colour target.
10. **A budget and a one-night slice:** what one session reaches, in
    the room's weakest-group order, with hours and agents capped.
11. **A room edition complete at minute one:** plan path, board
    mechanics inlined, a copy that fails on a missing note.
12. **A route from a Blender cast to code:** a port order with time
    boxes, and no looks work on Blender scripts meanwhile.

## Caveats

- One reader classified each commit (progress-commits.csv); the
  technique grid is judgement, checked by script for locations only.
- Session-log claims cite UTC times from the logs; git times are local
  (-0500).
- Cost covers Brasscap from 02:02Z only; Cratefall's log reports a
  shared weekly figure, not a per-run one.
