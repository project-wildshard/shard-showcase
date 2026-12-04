The findings file was not written: the harness blocks subagents from writing report `.md` files and told me to return the content as text. Its intended path was `/Users/jakeverbaten/projects/games/wildshard/shard-showcase/tmp/bible-review/findings-codex.md`. The full findings are below, ready to save.

## Five-line summary

1. Codex never opened the bible in either room. Nothing in the four digests mentions the bible, a section number, a law or HOW-TO, and no brief asked it to read the bible.
2. Codex changed the look mostly through Jake's target-mockup method, which contradicts §11.2.3. Pine Hollow's grade swung back and forth; Mossgate's proof cameras were moved to match paintings. Law 3 and §11.6 failed exactly as the bible predicts.
3. Mossgate's "blind critic" was one Codex session that ran 12 hours and was told each round what had been fixed and what it scored. Its score rose 6.19 → 7.78 and the lead declared the bar met. Over the same night, Pine Hollow's fresh blind Opus reviewers went 5.56 → 6.07. §11.5 was right, but nobody applied it.
4. As an engine and perf worker, Codex produced the night's best new render-base material, and none of it is in the bible:
   - a WebGL warm-up that took the first frame from 3,025 ms to 38.5 ms
   - a GPU fence before resizing the canvas
   - phone tree culling by height band
   - distant feet placed on the drawn LOD ground
   - quadruped strides measured from the rig

   Every change was proven by numbers or by pixel-identical frames.
5. The hand-off worked when the brief was a batch with numbers, a proof method and a fresh worktree from main, and the lead merged within minutes (Pine Hollow: 7 merges, 83 commits). It failed when the worker sat idle (3 h 26 m in Pine Hollow) and when its outputs (targets, frame links) had no owner to commit them.

## Three highest-value proposed changes

1. **Add a new §11.9 "The target loop"**, and stop §11.2.3 from just saying "never". Jake wants targets, so the bible has to govern them. Rules:
   - A target is form and material. It is never a colour number: no mean-RGB, luma or saturation matching.
   - Edits must be registered to the capture, using Pine's prompt as the template, with anchors in screen percent and the game state named.
   - No moved cameras, no staged shots, no fixes made for one view.
   - Three rounds per frame, then a board to Jake. A frame the painter calls "stop looping" leaves the loop.
   - The painter is never the critic.

   Evidence for the colour rule: in Pine Hollow, `f82888c` → `a2b7478` → `92a42cd` → `665d8da` moved fog density 0.0044 → 0.0035 → 0.0047 and saturation 1 → 0.8 → 0.96. `a2b7478` reads "frame mean (77,78,66) against (77,78,68)". In Mossgate, `454f007`, `b00a8cf` and `b3e0fc7` moved the proof cameras.
2. **Add a "Blindness" list to §11.5**, copied from Pine's R4 brief: do not read the plan, LOOK.md, the bible, earlier reviews or git log. Also add:
   - Never tell a critic what was fixed or what it scored.
   - Before/after questions show the two frames in random order, unlabelled.
   - Count a fault across every source that names it; on the third time, open a debug view. Mossgate's flare took five fixes (`efa8386`) because no counter was running.
3. **Add a WebGL render-base kit to §1**, with code and values from the Codex commits:
   - Warm-up against each pass's real render target and shadow state, then one real draw (`f35a2cc`, 3,025 → 38.5 ms).
   - A governor that resizes only after a GPU fence signals (`825ad0a`). Resizing a busy canvas stalled 56–118 ms against 3–4 ms idle. Thresholds: up 0.13 after 0.35 s at or under 19.5 ms per frame, down 0.08 after 1.25 s over (`4895ee1`).
   - Phone tree culling by height band (`59ac506`, 211k triangles cut).
   - Distant feet offset onto the morphed LOD ground (`a54846c`); the error was up to 0.87 m at 200 m.
   - Each perf change proven by a same-frame pixel A/B.

---

# Findings: the Codex (gpt-6.2-astra) sessions in the two remasters

> Written by: Claude (Opus 5.5, reviewer `codex`), 2026-12-04. Sources: the four Codex digests; both briefs (still on disk); Pine Hollow's `astra-brief3..8.md` and their batch reports in `/private/tmp/claude-501/s/606086111466/scratchpad/`; Mossgate's `astra/` scratch (`targets/`, `loop/r2..r7/`); read-only git in both rooms. Digest times are UTC; git times are local (UTC-5).

## What the Codex sessions were asked to do

| Session  | Room     | Jobs, in order                                 |
|----------|----------|------------------------------------------------|
| 19-53-55 | Mossgate | blind critic; 12 targets; gap notes r2–r7;     |
|          |          | passes 2–5; borrow check; phone run; 6th look  |
| 19-55-13 | Pine     | mount; 16 + 9 targets; 2 faces; batches 3–8    |
| 00-38-43 | Pine     | audio lane one-shot: lost hoof strikes         |
| 00-44-34 | Pine     | audio lane one-shot: live sound script         |

- **Mossgate.**
  - The session started at 00:53 as "a blind critic and playtester".
  - At 01:15 the lead interrupted: "New instruction from the lead, it takes priority: read ... MOCKUPS.md".
  - From then until 12:38 it was both the painter and the critic.
- **Pine Hollow.**
  - The session started at 00:55 on the riding system (a good brief).
  - From 01:24 it made targets.
  - It sat idle from 02:20 to 05:46.
  - It then ran six engine batches, each saying "change nothing about how anything looks".
- **The two small sessions.**
  - The Opus audio lane launched them itself with `codex exec -s workspace-write`.
  - They had tight briefs (e.g. "Edit ONLY scripts/audio-live.js"), and the lane committed the results.
  - In effect that made three Codex buddies, though Jake allowed one.

## Findings by section

### §1.4 Fewer draws

**1. Phone tree batches culled by height band**
- **Bible ref**: §1.4, §1.2. **Verdict**: MISSING.
- **What happened**:
  - Pine batch 7, job 8. The phone first view was 1,184,994 triangles and 301 calls, against a target of 1.0M and 300.
  - Codex's diagnosis: "Bounding an entire tall tree with one sphere admitted many offscreen instances".
  - The two shadow cascades drew 141k spruce and 105k fir triangles.
  - Each tree batch is now tested in 8 height bands. Result: 973,850 triangles and 291 calls. The main pass dropped 100,865 triangles and the shadow passes 110,279.
- **Evidence**: `59ac506`; `astra-batch7-report.md` lines 263–288: "every one of the 1,405,392 RGB pixels matched in each same-frame A/B".
- **Change**: add a §1.4 value: "tall instanced trees on the phone: cull by 8 height bands, not one sphere (Pine `59ac506`, −211k triangles, no pixel changed)". Add a trap: "the cascades pay the loose sphere twice".

**2. Canopy occlusion queries (WebGL)**
- **Bible ref**: §1.4. **Verdict**: MISSING (a partial win, with a catch).
- **What happened**:
  - Four reusable `ANY_SAMPLES_PASSED_CONSERVATIVE` queries test 6 m canopy cells, one probe every third frame; a cell hides after 2 misses.
  - Desktop went from 1.90M to 1.82M triangles; phone from 1.25M to 1.20M. Both stayed over budget.
  - It only runs while the camera is still: `valid()` requires under 0.2 m and 0.012 rad of movement. So it mainly lowers the meter for a still first frame.
- **Evidence**: `ffac71c`, `23a7bcb`; "26 paired canopy captures were byte-identical".
- **Change**: add to §1.9 untried: about 4% off a still frame and nothing while moving. Measure a walking census before counting it as a win.

### §1.5 Warm-up

**3. Warm-up on the WebGL path**
- **Bible ref**: §1.5, §1.8. **Verdict**: MISSING. §1.5 only has the WebGPU `RenderPipeline` override.
- **What happened**:
  - The census put the renderer's first draw at a 3,024.7 ms peak.
  - The fix compiles each pass for its own target and shadow state, then draws once. It warms again behind every realm door fade, and the title stays up until warm-up is done.
  - The peak fell to 38.5 ms. A new game had 0 callbacks over 50 ms in its first 30 s, and five realm crossings had 0.
- **Evidence**: `f35a2cc`, `4a4a5d3`; `astra-batch5-report.md` §1.
- **Change**: add this code block to §1.5:

```ts
// Pine Hollow src/core/gfx.ts (f35a2cc)
async warm(): Promise<void> {
  const r = this.renderer, t = r.getRenderTarget(), sh = r.shadowMap.enabled;
  let world, weapons;
  try {
    r.setRenderTarget(this.rtScene);
    world = r.compileAsync(this.scene, this.camera);
    r.shadowMap.enabled = false;            // view-model pass has none
    weapons = r.compileAsync(this.viewScene, this.viewCamera);
  } finally { r.shadowMap.enabled = sh; r.setRenderTarget(t); }
  await Promise.all([world, weapons]);
  this.render(0); // composite, bloom, shadow maps, buffer uploads
}
```

  Also add this trap: the HUD (327 ms), first-use rigs (233 ms) and the minimap repaint (`3139135`) stalled too. Census every phase, not only the renderer.

### §1.9 / §10.7 The governor

**4. Resizing a busy canvas stalls**
- **Bible ref**: §1.9, §10.7. **Verdict**: MISSING (a trap the governor itself causes).
- **What happened**:
  - Codex measured: "Resizing a busy drawing buffer cost 56 to 118 ms ... on an idle buffer 2.9 to 3.9 ms."
  - The fix puts a `fenceSync` after the final pass, polls `clientWaitSync(fence,0,0)` every 4 ms, and resizes only once it signals (at most 250 ms).
  - The governor was made asymmetric so one late callback cannot drop quality. Recovery from minimum scale took 0.96 s on desktop and 1.47 s on the emulated phone.
- **Evidence**: `4dace8c`, `825ad0a`, `4895ee1`, `7154f04`.
- **Change**: make it a §1.10 entry using `src/core/resolution.ts`:
  - up 0.13 after 0.35 s at or under 19.5 ms
  - down 0.08 after 1.25 s over
  - floor 0.55 on phone, 0.75 on desktop
  - resize only after the fence signals

  Trap: "never resize while the GPU holds the last frame".

### §5.3 Far land

**5. Distant feet float or sink on the LOD ground**
- **Bible ref**: §5.3, §8.2. **Verdict**: MISSING.
- **What happened**:
  - 883 walkable seam vertices differed from the collider by up to 86.5 cm.
  - The fix gives grounded figures a render-only offset that samples "the same three morphed vertices as the terrain shader". Simulation and hit volumes are untouched.
  - The error at 200 m went from −0.830 to +0.865 m (−2.829 to +1.976 m off-grid) down to 0.000004 m.
- **Evidence**: `a54846c`, `835e45d`; `astra-batch6-report.md` §9.
- **Change**: add a §5.3 trap with that fix. Add to the §8.2 trap: "feet are only planted where the drawn ground is the physics ground".

### §7 / §2.1 Characters and shadows

**6. Hair discard is not in the shadow pass**
- **Verdict**: MISSING. Reported to the lead, not fixed.
- **What happened**: Codex wrote: "the beauty pass discards thin hair fragments by strand noise ... Shadow maps use stock depth/distance materials ... Thin tips can cast solid silhouettes."
- **Evidence**: `astra-batch4-report.md` lines 229–232.
- **Change**: add a §2.1 trap: any material that discards in its colour pass needs a `customDepthMaterial` / `customDistanceMaterial` with the same discard.

### §8.2 Planted feet

**7. Quadruped strides measured from the rig**
- **Verdict**: WORKED. The bible is MISSING the quadruped case.
- **What happened**:
  - The mount brief carried the §8.2 lesson as one line: "measure it from the rig, do not guess".
  - `scripts/mount-strides.mjs` poses the rig at 360 phases and sums the backswing of each planted pastern tip (within 4.5 cm of the lowest foot).
  - Measured metres per cycle (walk / trot / gallop):

    | Mount | Walk  | Trot  | Gallop |
    |-------|------:|------:|-------:|
    | horse | 1.039 | 2.506 | 6.519  |
    | elk   | 1.094 | 2.61  | 6.46   |
    | ram   | 0.869 | 2.108 | 5.647  |

  - The gait phase advances by `speed*dt/cycle*2π`. A two-joint fix holds each weight-bearing hoof, and a rig test checks 240 frames per gait.
  - The audio lane's Codex later found 103 of 400 gallop strikes were lost by the touchdown test, and fixed it.
  - Contrast: the room's creatures still guess their stride (`creatures.ts`: `quad ? height*scale*1.15`).
- **Evidence**: `b96a030`, `f488639`; `codex-mount-report.md` §2; digest 00-38-43 at 05:43.
- **Change**: add a "Quadrupeds and mounts" paragraph to §8.2 with the script loop and these numbers.

### §9.4 Screen-door mask

**8. The camera may pass only through posts that can dither**
- **Verdict**: MISSING (trap).
- **What happened**:
  - Only materials patched with the dither cut now join the camera's fade list. Every other post pushes the boom.
  - Canopy wall pops fell from 21 to 6, with 0 frames inside a solid, and 99 of 99 talk approaches were clear.
- **Evidence**: `bdfc805`.
- **Change**: add a §9.4 trap: the fade list and the material list must be one list.

### §10.5 Bloom, law 9

**9. The fire flare whited out the hero for five commits**
- **Verdict**: FAILED as process; the law itself held.
- **What happened**:
  - The Codex critic named it in pass 2 ("Its flame washes out the hero at close range"), again in pass 5 ("the pale flare covered the portrait hero and the near edge of the orange warning"), and in its gap notes.
  - The lead thinned the flame four times: `59cccba`, `0baa045`, `2bac3cd`, `2c18010`.
  - The fifth commit found the cause: a flare "faced to the lens and sized to the flame ... a pale disc metres across".
- **Evidence**: `efa8386`; `CRITIC-R1.md` lines 1376–1378 and 1485–1492.
- **Change**: add a §10.5 trap: a lens-facing glow card is sized in screen space; gameplay warnings draw after bloom or keep a dark stroke through it.

### §11.2.3 Generated images

**10. Jake's target method overrides the bible**
- **Bible ref**: §11.2.3, law 3. **Verdict**: CONFUSING.
- **What happened**:
  - Both leads adopted Jake's method mid-night and neither logged it under "Departures from the bible". Pine's real references are still "Owed" in `LOOK.md` line 46.
  - Pine's lead matched colour statistics against the targets with `cmp.py` (mean RGB, luma percentiles, saturation). Two targets pulled one forest grade both ways:

| SHA     | Commit says               | density | sat  | fog colour  |
|---------|---------------------------|--------:|-----:|-------------|
| before  |                           | 0.0044  | 1    | .47 .56 .62 |
| f82888c | "warmed toward them"      | 0.0044  | 1    | .51 .56 .52 |
| a2b7478 | "matched to the targets"  | 0.0044  | 0.8  | .51 .56 .52 |
| 92a42cd | "clearer air" (lodge)     | 0.0035  | 0.96 | .53 .57 .50 |
| 665d8da | "thicker mist" (1st frame)| 0.0047  | 0.96 | .55 .61 .60 |

- **Evidence**:
  - The SHAs above. `a2b7478`'s message: "the frame mean is now (77,78,66) against (77,78,68)".
  - `pine/main.txt` at 01:34–01:46: "Light is now warm like the targets but slightly too red".
- **Change**: write §11.9 "The target loop" (proposed change 1 above). The `look-loop` skill already has most of these rules.

**11. Registration: Pine's prompt held, Mossgate's drifted**
- **Verdict**: MISSING.
- **What happened**:
  - Pine's prompt: "Use it as a registered layout plate, like replacing shaders and meshes over the same depth buffer ... Do not redesign, reframe, zoom, populate ... Spend the detail budget inside the existing silhouettes", plus anchors like "hunter ... at x39%, head at y56%". It registered.
  - Mossgate's prompt had no anchors. Its meadow target moved the viewpoint, and the camera was the biggest gap in r2, r3, r4, r6 and r7.
  - Mossgate's hearth target painted a cold hearth against a lit capture, which cost r4 to r6.
- **Evidence**: raw log `rollout-2026-12-03T19-55-13-*.jsonl` (`commonImgPrompt`); `loop/r*/meadow-d.gaps.md`, `hearth-d.gaps.md`.
- **Change**: use Pine's prompt as the §11.9 template. Require 3–5 screen-percent anchors plus the game state, and flip-check each edit against its capture before using it.

**12. Gap notes moved the proof cameras, and the lead did it**
- **Bible ref**: §11.6. **Verdict**: FAILED.
- **What happened**:
  - Gap notes asked to restage the shot: "Lower the camera toward the trail" (r2), "Stage only the mushroom, robed caster and adult hound" (r6), "Move the crowns about half a head-width in this view" (r7).
  - The lead did it: `454f007` ("meadow proof is shot from eye height"), `b00a8cf` ("a cold-hearth proof camera"), `b3e0fc7` ("recomposed as vistas").
  - The look-loop skill bans "moved cameras, staged states, screenshot-only props".
- **Change**: add to §11.6: proof cameras are fixed for the night; a note asking to move one goes back to the painter as a registration fault.

### §11.3 Lanes

**13. Codex as eyes and engine, never the look's hands**
- **Verdict**: PROCESS (worked).
- **What happened**:
  - Jake's rules: "graphics work fable only", and later "all visuals and graphics should be done tourself as fable".
  - Pine's batch briefs: "change nothing about how anything looks ... write those down for the lead".
  - Perf jobs that touched the renderer were made safe by a proof rule: "The picture must not change: use lane T's proof method (perf-shots.sh and perf-diff.mjs, fixed clock, noise floor from two runs)".
  - No Codex brief pasted a bible section. They carried targets as numbers ("no frame over 50 ms", "1.0 M triangles and 300 draws", "not more than 3 cm").
- **Change**: add to §11.3: the second model paints targets, critiques, plays, and does perf, bot and test work; a renderer-touching perf brief carries its budget as numbers plus a pixel-A/B proof.

**14. Batches into a fresh worktree, merged within minutes**
- **Verdict**: PROCESS (worked).
- **What happened**:
  - There were seven Pine batches, each in a fresh worktree `astra-N` from main, with "never push, never merge", one `hc send` per job, and a report path.
  - Batches ran 51–81 minutes. The lead merged each 2–8 minutes after "done", and each next brief named the merge SHA and every conflict.
  - Merges: `aa61974` (210 tests), `d23c468` (219), `2249293`, `25bc5e2` (271), `532a0de` (308), `04e7519`. Codex made 83 commits on main.
- **Change**: write this pattern into §11.3.

**15. The worker sat idle 3 h 26 m**
- **Verdict**: PROCESS (lost hours).
- **What happened**:
  - Pine's Codex was idle from 02:20 to 05:46. The lead's own summary said "idle after targets rounds 1 and 2".
  - Jake had to step in: "astra codex has 90% of the qeeklt usage left ... tou can delegate more to him".
  - Mossgate's Codex was never idle.
- **Change**: keep the second model's queue one job deep; the reply to "done" carries the next brief.

### §11.5 The critic

**16. The Mossgate "blind critic" was neither fresh nor blind**
- **Verdict**: IGNORED.
- **What happened**:
  - One Codex session ran passes 1–5 and a sixth look.
  - Its brief had it read REMASTER-PLAN, REVIEW-R1 "and their scores", and LOOK.md, and review `git log --since="12 hours ago"`.
  - Each new round listed what had been fixed, e.g. "Since the third pass every one of your 'For 8/10' asks has been built ... Things worth testing by hand".
  - The sixth look named 7 changes and asked "better, same or worse"; all 7 came back "better".
  - The same agent had painted the targets it judged against.
- **Scores**:
  - Mossgate: 6.19 → 6.75 → 7.15 → 7.67 → 7.78, and the lead wrote "meets the round's bar".
  - Pine's fresh Opus reviewers (barred from reading the bible, plan, LOOK, earlier reviews and git log): 5.56 → 5.89 → 6.07.
  - These are different games, so this is suggestive, not proof.
- **Evidence**: `astra/BRIEF.md`; digest 19-53-55 USER lines 752, 1143, 1440, 5952; `pine/agent-a904e1fbe54300659.txt` lines 1–10.
- **Change**: proposed change 2 above.

**17. What the Codex critic did well**
- **Verdict**: WORKED.
- **What happened**:
  - It played a private archive of a named commit, never the shared tree, and drove the phone with real CDP `Input.dispatchTouchEvent`.
  - It found a per-frame allocation in the contact-shadow update (`src/render/contact.ts:100`), which the lead fixed in `03b1628`.
  - It listed honestly what it could not measure ("need a handset").
  - The lead called its gap notes "exact enough to act on".
- **Change**: add to §11.5: archive-of-commit play, real input events, and a list of what could not be measured.

### §11.6 Stop rules

**18. "Stop looping" worked; three-rounds-then-debug never fired**
- **Verdict**: partly WORKED, partly FAILED.
- **What happened**:
  - "Stop looping" retired `meadow-d` (r4) and `map-d`, `yard-asleep-d`, `yard-night-d` (r5/r6).
  - The three-rounds-then-debug rule never fired for the flare (finding 9), because no counter ran outside §11.5 rounds.
- **Change**: count a fault across every source that names it (critic, gap note, Jake).

### §11.8 Where things go

**19. Outputs with no owner**
- **Verdict**: PROCESS.
- **What happened**:
  - Pine's targets were "not committed; the main session does that". By the end, 35 PNGs (115 MB) sat untracked, and Jake had to ask "what about docs media v2 argets" (13:31; fixed in `5f53b7c`).
  - Mossgate's `CRITIC-R1.md` was committed "unchanged" with 8 `/private/tmp` frame links, though copies were already in `docs/media/v2/round1/`.
  - The first mount commits carry the trailer `Assisted-by: Codex:GPT-6`.
- **Change**:
  - Commit targets as JPEG copies on arrival.
  - Rewrite worker-doc links to the committed frames before committing.
  - The brief names the commit trailer.

## Missing: what Codex built that the bible has nothing on

- **A long-frame census by phase**: peak ms and the count of callbacks over 33 ms, per phase. It found the 3 s first draw, the 327 ms HUD and the minimap repaint (`3139135`).
- **Pixel or hash identity as the proof for perf changes**: "1,405,392 RGB pixels matched"; "SHA-256 matched for all vertex attributes".
- **Interiors prebaked at build time** (`4a4a5d3`): realm entry fell from 6.3–9.9 s to 3.8–4.7 s. A law 7 data point.

## Jake's words

These come from the lead sessions' summaries, which carry his raw lines. Times are UTC: the earliest summary or reply that carries them.

- Before 01:02 (Mossgate): "ok i think ink and wick looks cool"; "turn this slop tech demo into a fully finished game"
- About 00:52 (both): "using codex CLI ( hc skill ) you can use one astra 6.2 buddy"
- About 01:15–01:30 (both): "in case it was not super duper obvouis, the best way to remaster anything is to make target mockups / codex img generation of what the ultimate AAA PS5 version is and to loop in that direction."
- Same time: "in my experience look looping the golden images with openai image generation codex CLI mockups / remasters / target images can have good results"
- Binding rule: "graphics work fable only, opus work for engine & backend"
- About 05:40 (Pine): "astra codex has 90% of the qeeklt usage left. plenty of usage. tou can delegate more to him"
- Before 06:04 (Mossgate): "astra has lots of usage left you csn delegage more to him"
- About 05:40–06:04: "remember all visuals and graphics should be done tourself as fable and opus subagents for backend, engine, refactor, cleanup, review etc."
- 13:31 (Pine): "what about docs media v2 argets"; 13:34: "ok did the webgpu spike fail"

None of the digests holds a word-for-word verdict from Jake on a target painting or on the Codex critic's scores.