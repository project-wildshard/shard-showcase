I couldn't write the findings file: the harness refused it ("Subagents should return findings as text, not write report files"). So `/Users/jakeverbaten/projects/games/wildshard/shard-showcase/tmp/bible-review/findings-pine-main.md` does not exist. The full findings are below, ready to paste into that path.

## Summary

1. The coordinator used the bible closely for the first two hours: it briefed the renderer spike and the hunter lane from it, and wrote read receipts. After Jake's message at 01:14 about target mockups, it worked from AI-made target images instead, and opened the bible only once more in the next 11 hours.
2. Jake's target method breaks law 3 and §11.2.3, and the coordinator never noticed. The forest's fog density went 0.0044, then 0.0035, then 0.0047 against three targets. The graphics score (G) in the blind reviews stayed at 5.83 in R2 and R3 and reached 6.33 in R4.
3. The critic (§11.5) and the stop rules (§11.6) never ran; the coordinator judged its own frames. The baseline play-through and references (§11.2) and the "name every patch" step (§1.8) were also skipped, and the skipped §1.8 step hid a bug that had been there since V1.
4. Some of the bible held up. WebGPU cost 2.1 to 3.0 times the CPU, as law 6 says. The hot-rim hit flash (§9.1) worked once applied. The phone limit of about 300 draws (§1.2) held. The "paste the section into the brief" rule could not be followed; the coordinator linked sections and required a receipt, and that worked.
5. The bible had nothing on first-person weapons and hands, fur, conifer bough cards, effects that draw nothing, props that miss the lamp bake, dynamic resolution, or how to use generated targets. The room's own answers are below.

## The three changes I'd make first

1. **Rewrite §11.2.3 and law 3 around Jake's target method.** A target is an AI edit of the game's own frame from the same camera. It sets form, materials, dressing and composition. It never sets a light number: no frame-average colour, fog, saturation or exposure tuned to a target. Light is set once, from real references, and recorded in LOOK.md. Use one target per view, with no light variants.
2. **Make the critic (§11.5) a different model from the builder, and run it every time.** It is cheap, so even when Jake keeps all graphics in one session, another model does the judging. With targets, it scores faults by severity, not likeness to the target. Whole-game blind reviews do not stand in for it. In Pine Hollow the coordinator judged itself for about 11 hours and G moved only from 5.83 to 6.33.
3. **Give the spike (§11.4) three outcomes and a budget gate.** Pass means it runs and the worst view is within §1.2's limits (about 400 draws desktop, 300 phone). If it runs but is over, do the draw work on WebGL first, then swap. Fail means §1.8. Push the spike branch. Also add to §11.2: set the budget check before the first look pass. Pine Hollow had a pass that was a pass in name only (911 draws), Jake asked "ok did the webgpu spike fail", and the look work reached 4.51 M triangles before anyone measured.

---

# Findings: pine-main (the Pine Hollow coordinator session)

> Reviewer: `pine-main`. Material: `pine/main.txt` (the digest); the raw session `~/.claude/projects/-Users-jakeverbaten-projects-game-demos-pine-hollow-clean-room/9a8a4c21-d692-4f0d-be16-f698af26bce6.jsonl`, read only, to recover Jake's queued messages, which the digest drops; and the room at `/Users/jakeverbaten/projects/game-demos/pine-hollow-clean-room` (`docs/LOOK.md`, `docs/REMASTER-PLAN.md`, `docs/V2-PLAN.md`, `docs/PERF.md`, `NEXT.md`, the R2 to R4 reviews, `git show`). Times are UTC; git prints them at -05:00. Bible line numbers are the master copy's.

## Findings, in the bible's order

### How to read this, step 3: paste the section into a lane brief
- **Bible ref**: How to read this, step 3; §11.2.4 (last sentence).
- **Verdict**: CONFUSING. The rule could not be followed; what the coordinator did instead WORKED.
- **What happened**: no brief pasted a section. The briefs for lane A (the spike) and lane B (the hunter) gave line ranges to read whole ("lines 1-126 (the ten laws), section 7 Characters (lines 2863-3218), section 8 Motion (lines 3219-3455)"), and the lanes had to write a receipt before building. The coordinator logged this departure in REMASTER-PLAN: "the sections run to hundreds of lines each and the receipt is the check that matters". Lane B's receipt shows a real read: §7.1 to §7.12 and §8.1 to §8.4, each with starting values (uWrap 0.45/0.25, gaze 0.86 with a ±0.8 rad clamp, Verlet cape 11×13 with 5 passes, the stride cadence formula).
- **Evidence**: `pine/main.txt` lines 791 and 811; `docs/REMASTER-PLAN.md` "Departures"; `docs/LOOK.md` "Lane B, the hunter"; commit `7ef4e31`.
- **Change**: replace with: "A lane brief names its sections by heading and line range. It pastes in only the ten laws and the *Values* and *Trap* lines of the entries the lane will build. The lane reads the rest whole and writes its receipt before its first commit. The lead checks the receipt before merging."

### Read receipts (§11.2.4)
- **Verdict**: IGNORED after the first two hours.
- **What happened**: receipts exist for the loading screen, the wolf and boar, the first-person weapon and lane B, plus a target-loop block (`3fbf232`, 02:24) that admits: "built before this block was written. The sections were read before those passes; the receipt was not." There were no receipts after that. In the following 10 hours the coordinator worked on mine lighting, halos, water, sky, faces, hair, dwarves and elves, the Heartwood, dapple and windows. It read the bible once more (line 6002, 04:15, a grep for foliage).
- **Evidence**: `git log -- docs/LOOK.md`; the bible reads in `pine/main.txt` are only at lines 462–464, 1121–1138, 1626–1641, 1978, 2820–2852 and 6002–6007.
- **Change**: add to §11.2.4: "The receipt is also the checkpoint when the area changes. Moving to a new section means a new receipt before the first commit there. A pass without one goes under Departures. A target image or a review list does not replace the receipt: it says what is wrong; the section says how it was fixed last time."

### Law 3 and §11.2.3: generated targets used as colour targets
- **Verdict**: CONFUSING. Jake's method contradicts the bible, and the bible contradicts itself.
- **What happened**:
  - **What Jake asked for** (01:14): "the best way to remaster anything is to make target mockups / codex img generation of what the ultimate AAA PS5 version is and to loop in that direction". At 01:26 he added that looping golden images against image-generation targets "can have good results".
  - **The targets**: Codex made 16 targets, then 9, then 11, plus face targets. Each was an edit of the game's own frame, and some views had b and c variants that differ in lighting.
  - **The forest light tuned to them**:
    - `a2b7478` (01:46): "frame mean is now (77,78,66) against (77,78,68)"; saturation 0.8, fill 1.15, exposure 1.36.
    - `92a42cd` (03:16): fog density 0.0044 to 0.0035, saturation 0.96, sun 5.6, fill 1.3.
    - `665d8da` (07:46): fog "a third denser" (density 0.0047), scatter 1.15, rays 1.3.
  - **The clash**: LOOK.md lists the fog under "Must not change", and grep finds no point where the coordinator weighed this against §11.2.3.
  - **The bible's own inconsistency**: five entries give their evidence "against the painting's" value (lines 1730, 2281, 2311, 3884 and 4008), which law 3 forbids.
  - **What the reviews show**: blind G was 5.83 at R1, 5.83 at R2 (04:15), 5.83 at R3 (07:57) and 6.33 at R4. All of them praise the forest light, which was V1's strength already, and fault the form. It is unclear how much of that is the targets and how much the missing critic.
- **Evidence**: the queued messages in the raw jsonl; `docs/V2-PLAN.md` "Targets"; the `realmenv.ts` diffs; the review group tables.
- **Change**: rewrite §11.2.3: "Targets are image-model edits of the game's own frame from the same camera, kept beside the `now` frame. A target says what to build (form, silhouettes, materials, dressing, composition); list the differences and build the biggest. A target never sets a light number: no frame-mean RGB, fog, saturation or exposure tuned to it. Light is set once, by law 3, from real references with their five numbers, and written in LOOK.md. It changes again only for a severity-3 fault. One target per view, with no light variants. (Pine Hollow's fog went 0.0044 → 0.0035 → 0.0047 in six hours.)" In law 3, write "a painting's or a target's RGB". In the five entries, mark the painting comparisons "direction only".

### Law 10: every tier shows every read
- **Verdict**: IGNORED.
- **What happened**: of about 296 shot commands from the coordinator, only 2 used `tier=phone`, both for the loading screen. A headless browser never picked the phone tier, because the tier test was `isTouch && small` (REMASTER-PLAN, Open faults). At the close, the phone drew 677 calls at the lodge and 354 in the Market Hall against a limit of 330, with no earlier number to compare.
- **Change**: add to §1.2's trap: "Check that `?tier=phone` forces the tier when headless." Add to §11.2.5: "The shot script shoots both tiers by default. A desktop-only frame is not proof of a look change."

### §11.4, law 6 and §1.7: the renderer spike
- **Verdict**: WORKED.
- **What happened**: the lane A brief is a good template (one question, a two-hour box, six steps, a paste-ready answer). The spike took 45 minutes, and the room ran on WebGPURenderer with the same draws in five views. In the worst view (911 draws), the render call took 2.7 ms on WebGL, 6.4 ms on WebGPU and 6.9 to 7.9 ms on WebGPU's WebGL2 backend: 2.1 to 3.0 times, as law 6 says. The sun cascades were 447 of the 911 draws. New trap: GTAO and TRAA "outline every bough card and lose the MSAA edges" (914 draws, 9.6 ms).
- **Evidence**: `docs/REMASTER-PLAN.md` "The spike's answer"; branch `worktree-agent-a90df57496bfd86e0` at `d891042`.
- **Change**: add the Pine Hollow numbers to law 6. Add a trap to §10.1 and §2.4: on alpha-cut foliage cards, TRAA and GTAO outline every card and lose MSAA's edges; give the crowns geometry or alpha-to-coverage first.

### §11.4: what a "pass" means
- **Verdict**: CONFUSING.
- **What happened**: the spike passed, but the coordinator put the swap off to stage 6, which was never reached. Its reasons: 2 to 3 times the CPU, no phone measurement, five lanes adding WebGL shaders, and Jake's rule that all graphics work stays in the main session. §11.4 has no draw threshold. Jake read the result as a failure: "ok did the webgpu spike fail", then "whats up with it ?" (13:34). The branch was never pushed.
- **Evidence**: `NEXT.md`; `pine/main.txt` lines 14666–14700; commit `3a29401`.
- **Change**: three outcomes:
  - **Pass**: it runs within §1.2's limits (about 400 draws desktop, 300 phone). The swap is the next row.
  - **Runs, over the limits**: do the draw work on WebGL first (§1.4, §2.1's redraw cadence), then swap. Pine Hollow needed to go from 911 draws to about 390.
  - **Fail**: §1.8.

  Then: "Push the spike branch."

### §1.8: name every patch first
- **Verdict**: IGNORED, and the bible was right.
- **What happened**: row 4 of REMASTER-PLAN stayed "not begun". Two faults surfaced later:
  - `8147ab0` (02:19): "the extra normal-stage shader code was silently dropped, so the bark relief never ran". A `.replace` aimed at `#include <normal_fragment_maps>`, which an earlier patch had already replaced, so it did nothing.
  - `800a91c` (10:20): "31 smoothstep calls across ten shaders had their edges reversed".
- **Change**: add to §1.8's trap: "A replace on a chunk that an earlier patch already replaced does nothing, silently. Make the patch helper throw when nothing matches. Grep the shaders for `smoothstep` with reversed edges."

### §1.2, §1.4, §2.1 and §7.10: the frame-budget lanes
- **Verdict**: PROCESS. The bible's values held, but the briefs carried none of these sections.
- **What happened**: nobody measured cost until lane P started at 02:51. By then the first frame drew 4.51 M triangles in 776 calls, and the spruce rebuild alone had added about 0.7 M. The P and T briefs named no bible section.
  - **The budget**: the lane ended at a phone target of 1.0 M triangles / 300 draws and a ceiling of 1.4 M / 330. That is close to §1.2's Brasscap limits (314 draws, 1.075 M), so those numbers hold.
  - **Reinvented**: the lane found the shadow pass drawing more than the main pass (2.35 to 2.6 M of 4.5 M) and creature rigs with `frustumCulled = false`. It built its own per-cascade caster culling and a "pose-proof sphere" for rigs. The bible already had both, as §2.1 (shadow tiers redrawn only when needed) and §7.10 (bone-sphere culling).
  - **Never done**: row 4b, the sun cascades, was never begun.
- **Evidence**: `docs/PERF.md`; commits `9e6c190`, `f713c4c`, `f646964`.
- **Change**: add a §11.2 step 6: "Budget: before the first look pass, the §1.2 limits become a check run with each look commit, on both tiers." Add to §11.3: "A frame-budget lane's brief carries §1.2's Cost, §1.4, §2.1 and §7.10."

### §2.8 and §2.11: baked lamp light and light pools
- **Verdict**: WORKED, with missing traps.
- **What happened**:
  - **Props that miss the bake**: anything placed after the baked lamp light drew black underground: the trophy wall (`fbf6773`), then every quest prop, cache and puzzle piece (10:38). Astra's `40fba4c` rebakes placed props in world space.
  - **Light pools**: in `3da2114`, each wall lantern got "a 6 m quad a hand off its wall that multiplies the stone by the light a lantern 0.6 m out would throw (inverse square with the cosine)… No light is spent". The furnace light dropped from 260 to 120.
  - **Halos**: `05ae836` gave every lamp a halo, one additive point and one draw. A halo over the emissive Heart-Seed washed it to cream (`fd31aef`).
  - **Result**: R4 raised G3 (light) from 6 to 7.
- **Change**: add a §2.8 trap: "A prop placed after the bake draws black underground; bake at placement." Add the wall-lantern quad to §2.11 as a second use, with its values. Add to §10.5: "Halos only on visible sources."

### §2.10 and §7.9: fill light for characters in the dark
- **Verdict**: MISSING.
- **What happened**: "The dwarves read as black silhouettes underground". The fix in `3da2114` is a fill that grows as the sky light dims: `uCharLift = (1.0,0.8,0.58) × max(0,1−hemi.intensity) × 0.9`, weighted `0.6+0.4·normal.y`. Related commits: `e6bfc27` (a belt lantern underground) and `e6b3628` (a fill that follows the ambient light).
- **Change**: add these values to §7.9 for dark realms.

### §6: vegetation
- **Verdict**: MISSING. The room stayed on cards instead of building crowns as geometry.
- **What happened**:
  - **Spruce boughs** (`141a168`): a limb with paired sprays, a tip spray and curtains under it; 5, 4, 3 or 2 pairs by bough length; shading from 0.36 at the trunk to 1.24 at the tips.
  - **Far cards** (`d4a2493`): they stay see-through instead of turning into solid slabs. A sharp edge `clamp((a-0.34)/fwidth(a)+0.5)` near, blended to `clamp(a·1.3)` by `smoothstep(3.4,5.2,mipLod)`.
  - **Other**: the leaf texture redrawn in code (`scripts/gen-boughs.py`); ferns as rosettes, capped at 1200 near and 340 on the phone. A spruce is 7.5 k triangles near.
  - **Blind verdicts**: R3 said "Forest ground cover and bark are dense and good". R4 said "dense with ferns, logs and birches", but the Crown's fan-card trees "pull the look down".
- **Change**: a new §6 entry, "Conifer boughs as sprays on a limb; cards that keep their cover far", marked unproven, with `d4a2493` as the code.

### §7.11: bodies made in code
- **Verdict**: PROCESS. Still unproven.
- **What happened**: in one night, the hunter, 14 creature kinds, townsfolk, dwarves, elves, poachers, a treant, an owl and an automaton were built in code. The blind animation score went 4.25 → 4.63 → 4.88 → 4.88, and the look-and-feel score stayed at 6. R4: "built from plain shapes and cards".
  - **Traps**: thin hair "casts a solid shadow (no matching depth material)". The horse's "facets" were, in turn, tree shadows (02:47), legs poking through the body (04:46) and a sheen with no effect (08:05). It ended as "needs a real remodel of its form".
- **Change**: add this to §7.11's status. Add to §7.12 Hair: "Cards with alpha need a `customDepthMaterial` with the same `alphaTest`."

### §9.1: the hit as a hot rim
- **Verdict**: WORKED once applied; IGNORED in the brief.
- **What happened**: the D2 (fight) brief cited no bible section. People flashed flat white until `efc321c` (04:34). Then R3 wrote "a hit turns the Taproot Engine into a flat white cut-out", which is the bible's own example. `800a91c` (10:20) rebuilt §9.1 from scratch.
- **Change**: none to the entry. Add to §11.3: "Lanes that draw anything paste in the matching entries' Values and Trap lines."

### §9: effects that draw nothing
- **Verdict**: MISSING.
- **What happened**: whole families of effects had never drawn, since V1:
  - `0897aed`: tells and tracers "wrote zero alpha under additive blending… they drew nothing".
  - `22617a6`: an atlas mask cleared the glow and smoke cells, so "every flame, spark, dust puff, muzzle flash, hit burst and dissolve ember" had an empty texture.
  - `5c9979c`: the recipes had been made "3 to 6 times over white" to make up for it.
- **Change**: add to §11.2.1: "Stage every effect once and check it puts pixels on screen." Add a §9 trap: "In three 0.187, `AdditiveBlending` is `SRC_ALPHA, ONE`, so alpha 0 draws nothing. Clip canvas `destination-in` masks to their cell."

### §9.4: fading foliage near the camera lens
- **Verdict**: MISSING (values for plants).
- **What happened**: in `3f74a70`, a partly faded bough that fills the screen showed as "a stipple of dots over the whole picture". The fix: fully gone inside 45% of the 3 m fade range (1.35 m), up from 20%.
- **Change**: add these plant values and the trap to §9.4.

### §9.5 and §10.8: the first frame and the loading screen
- **Verdict**: WORKED.
- **What happened**: there was a receipt, and the title backdrop is captured from the game's own title camera (`60c7433`). R2: "the title and first frame are lovely"; R3: "a real forest". One fault: R2 said "the title haze washes the frame to beige".
- **Change**: none.

### §10: dynamic resolution
- **Verdict**: MISSING.
- **What happened**: R3 saw the adaptive pixel ratio fall to 0.55 when headless, so the blind reviewer scored a soft image. Astra measured that resizing a busy drawing buffer costs 56 to 118 ms, against 2.9 to 3.9 ms when idle. It fixed this in `4dace8c` and `4895ee1` (resize once per change, recover after one-off spikes), and the scale then held at 1.00.
- **Change**: add a §10 trap or entry: resize after a GPU fence, recover after spikes, and pin the pixel ratio for review captures.

### §11.5 and §11.6: the critic and the stop rules
- **Verdict**: IGNORED.
- **What happened**: no fresh critic ever ran; "severity" appears only in a summary line (1079). The coordinator's own memory note: "Judging frames only against my own eye had been the method until then." Three whole-game blind reviews ran instead, on the 56-item rubric, with no orbit walk and no severities. Jake's rule did allow review by an Opus agent (05:44).
- **Change**: add to §11.5: "The critic is never the session that built the pass. Any model will do. It sees the target and scores faults, not likeness. A whole-game review does not replace it."

### §11.2.1 and §11.2.3: baseline play-through and references
- **Verdict**: IGNORED.
- **What happened**: row 1 (the baseline) was still "started" at the close: "no fresh first-play sheet". The References section of LOOK.md still says "Owed… Lane A writes them here before its first light or atmosphere change", and the light was changed anyway.
- **Change**: "No change to a light, fog or grade value until the five reference numbers are in LOOK.md."

### §11.1, §11.3 and §11.8: the night, the hand-over and the plan file
- **Verdict**: PROCESS.
- **What happened**:
  - **The night**: about 14 hours, 23:25 to 13:37. The Fable limit hit at 00:39 stopped lane B, which was resumed after an account switch at 00:46. The session ended on Jake's call at 12:37.
  - **The hand-over**: none was planned, and "handed over" could not be met because no critic ran. NEXT.md was only updated after Jake said "Make sure to update NEXT.md" (13:35).
  - **The plan file**: REMASTER-PLAN rows 4 to 12 were still "not begun" at the close, although the work was done; the resume state moved into V2-PLAN.
  - **The board**: its URL changed after the account switch.
- **Change**:
  - §11.3: size the night by usage as well as hours; start the hand-over two hours before the end or at 80% of the usage budget, whichever is first.
  - §11.1: update NEXT.md's owed list at every board publish.
  - §11.8: update the REMASTER-PLAN rows at each publish, link the plan from any larger plan, and keep the board URL in it.

## Missing (no entry existed)

The gaps above, plus these:

- **The first-person weapon layer**:
  - **What was built**: jointed gloved hands (`src/game/hands.ts`). The layer's sun copies the world sun's direction at 0.10 to 0.72 of its strength by canopy shade, and its sky light runs at 1.45 to 1.8 times the world's (`a308bf7`; before that, a fixed 3.6 sun and 2.6 fill). Wear on steel, walnut and leather is in `wear.ts`.
  - **Traps**: a reflection map with a saturated zenith turned the barrel blue; "metal without reflections draws black"; sights blocked the target; the handgun hand was cut off by the screen edge (`7daad5d`).
  - **Change**: a new entry with these values and traps.
- **Fur**:
  - **What was built**: tufts at about 400 triangles a beast, growing to 15.5 k "locks" a beast. Beyond 35 m it keeps `(35/d)^1.5` of the locks, never under 30%, and stays out of the far shadow (`270ebd5`).
  - **Blind verdicts**: R2 called the wolf alpha "a wall of paper strips"; R4 calls the beasts "plain shapes and cards".
  - **Change**: add to §7.12 as unproven and expensive.
- **The target brief**: this template kept the frames aligned with the game's: "Use the `now` image as the input image (an edit of it, not a fresh picture)… nothing is added that changes the design", plus "five biggest differences… a renderer could close" (`scratchpad/codex-targets-brief.md`). Put it in §11.2.3.

## Process

- **Staffing**: Jake wrote "all fable in main agent and max 3 opus subagents… graphics work fable only" (23:54) and "all visuals and graphics should be done tourself" (05:44). The coordinator did every look pass (about 182 Fable commits) while merging about 25 Opus lanes and 8 Astra (Codex) batches. One session building, judging and keeping the books is why the receipts, the critic and the plan rows lapsed. Proposal for §11.3: the look session does only looks, never critiques its own work, and hands merges off where the staffing allows. Jake's rule decides.
- **Briefs**: only 2 of 30 briefs cited bible sections. The graphics-adjacent lanes cited none: D2, F, K, P, T and R4-B. That is where the §9.1, §2.1 and §7.10 misses came from.
- **Merges**: merges were held back so board reshoots didn't mix in new code (02:26). Main went red once, at `9c2ba02` ("I pushed before reading the result").
- **Codex**: the targets kept their framing; only the wolf needed retries. The gap lists were useful. Tuning light to the targets was not.
- **Lost hours**: the horse took six passes from 01:54 to 08:05 and ended unfinished. The grade was set four times. The forge took four passes before "the before/after… is too subtle to claim" (06:51). The two-round rule in §11.6 would have stopped the horse and the forge.

## Jake's words (UTC)

He was asleep from about 23:44 to 12:37 and gave **no verdict on the look**; the boards drew no reply.

- 23:25: "World placements, collisions, graphics, detail, being able to open doors."
- 23:30: "Focus on review, focus on borrow, focus on remaster."
- 23:30: "go big, basically build a full ass V2 of the entire thing"
- 23:31: "I want all the grpahics & polish you can muster"
- 23:31: "i want to turn this sloptech demo into a real finished game"
- 23:32 (answers): "Spike, then decide (Recommended)"; "Rebuilt in code (Recommended)"
- 23:33: "A great main character is so important, really good first person combat is so fuckign important"
- 23:36 (answers): "Desktop leads, phone holds"; "Board per slice, keep going (Recommended)"
- 23:37: "max 2 fable subagents, max 3 opus subagents"
- 23:41: "make boards, share stuff, share images, as you go along."
- 23:54: "i think im going to regret what i said, i think "all fable in main agent and max 3 opus subagents" is a far better approach. Also graphics work fable only, opus work for engine & backend."
- 01:14: "in case it was not super duper obvouis, the best way to remaster anything is to make target mockups / codex img generation of what the ultimate AAA PS5 version is and to loop in that direction."
- 01:26: "in my experience look looping the golden images with openai image generation codex CLI mockups / remasters / target images can have good results"
- 05:44: "remember all visuals and graphics should be done tourself as fable and opus subagents for backend, engine, refactor, cleanup, review etc."
- 12:37: "we are almost at rhe weekly claude limit so lets wrap up in the next 30 minutes and finish cleanly and gently"
- 13:34: "ok did the webgpu spike fail", then "whats up with it ?"
- 13:35: "Make sure to update NEXT.md"