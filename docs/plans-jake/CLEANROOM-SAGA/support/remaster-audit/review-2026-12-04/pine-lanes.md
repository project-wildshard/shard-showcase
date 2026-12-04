The findings file was not written: the harness blocks subagents from writing report `.md` files. The full findings are below, ready to save as `/Users/jakeverbaten/projects/games/wildshard/shard-showcase/tmp/bible-review/findings-pine-lanes.md`.

**Summary**
1. The renderer spike (§11.4) worked very well: a clean pass in 45 minutes. The session then broke its pass rule and stayed on WebGL, so almost none of the bible's TSL code applied.
2. Jake overrode §11.2.3. Generated "AAA PS5" edits of the game's own frames became the targets and the critic. The grade was tuned to the targets' frame-mean RGB and swung back 90 minutes later, the same failure law 3 warns about.
3. No §11.5 critic ever ran. Three blind whole-game reviews stood in for it, and they were kept from `LOOK.md`. Graphics scored 5.83 in R1, R2i and R3i, then 6.33 in R4; G1 was 6 in all four.
4. Only 2 of the 30 lanes (A and B) were given bible sections. Every other brief named the bible only as "never edit", so lanes rebuilt §9.4 and the §1.2 budget from scratch and skipped §2.1 and §9.1.
5. The best lane inventions were on WebGL and none is in the bible: per-instance view and shadow culling (47–67% fewer triangles), soft-alpha cards by mip level, terrain geomorph LOD, fur thinning, and light indoors.

**Three highest-value proposed changes**
1. **§11.2.3**: adopt Jake's method of Codex edits of the room's own fixed frames as targets, with Codex's "five renderer changes" list as the work list. Keep law 3's guard: never close a measured RGB gap to a target. Saturation went 1 → 0.8 → 0.96 that way in `a2b7478` and `92a42cd`.
2. **New §1.4b**: "On WebGL the bill is triangles: cull per instance and per cascade". Use the code from `src/world/lod.ts`: reorder instances as [in view | casters | rest] and draw the prefix; test shadows with a swept sphere clipped against 8 planes. First frame went from 767 calls / 4.53M triangles to 339 / 1.90M with no visible change. Also add three 0.187's `SunLight` to §2.1, with the static-sun rule: draw the far cascade once (447 of 911 draws were cascades).
3. **Briefs**: every lane that changes what is drawn, culled or seen by the camera gets its entries by § number, engine lanes included. Each graphics commit names its § in its subject, because that line survives compaction. Also tell readers the bible is longer than one `Read` (2000 of 4441 lines) and to cite § numbers, not line numbers.

---

# Findings: Pine Hollow lanes (pine-lanes)

Material: the 30 Pine Hollow lane digests in `tmp/bible-review/pine/`, plus `main.txt`, `commits.txt`, the room's git and docs (`docs/LOOK.md`, `REMASTER-PLAN.md`, `PERF.md`, `NEXT.md`, the four review docs) and the scratchpad briefs. Digest times are UTC; commit times are EST (UTC-5). "Room" means `/Users/jakeverbaten/projects/game-demos/pine-hollow-clean-room`.

## Who got what from the bible

- **A (spike)**: given the laws, §1, §11.4 and the room note. **Used** them closely: applied the §1.7 traps and answered by §11.4's rule.
- **B (hunter)**: given the laws, §7, §8, §2.10, §2.4 and §4.1, with a receipt required. **Used** them and wrote the only lane receipt. **Fought** the §2.10 and §8.2 values (see below).
- **P and T (frame budget)**: given nothing from the bible. They rebuilt §1.2's budgets and a WebGL form of §1.4 on their own.
- **F (living zone)**: given nothing; the bible appears only as "never edit" (`lane-f-brief.md:122`).
- **C2 (doors, interiors)**: given nothing. Used the room's own `bakeLampLight`.
- **Camera lanes (C, R, U, W, R4-A)**: given nothing. W reinvented §9.4.
- **Fight lanes (D2, S, R4-B)**: given nothing. `V2-PLAN.md` cites "a hot rim on the body (bible §9.1)", but no brief carried it.
- **Blind reviews (R2i, R3i, R4)**: barred from the bible, `LOOK.md` and `REMASTER*.md`, so they never saw the declared look.

## Laws

**Law 3 (light first, colour last, never to a painting's RGB) — FAILED.** The law held; the session broke it on Jake's method.
- The main session tuned the grade to the generated targets' frame means.
- `f82888c`: "white balance was cool by about 12 points of blue: the sky fill, the fog and the shadow split-tone move to the targets' warm morning".
- `a2b7478` (20:46): "the frame mean is now (77,78,66) against (77,78,68). Saturation 0.8".
- `92a42cd` (22:16): "the forest was grey ... the grade ran at 0.8 saturation. Thinner haze (0.0044 to 0.0035) ... saturation 0.96".
- Evidence: `commits.txt` 1464–1470, 1648–1651.
- **Change**: add a law-3 trap: "Pine matched frame-mean RGB to generated targets: saturation went 1 → 0.8 → 0.96 and haze 0.0044 → 0.0035 in 90 minutes. A target sets direction; never move a grade or fill to close a measured RGB gap."

**Law 6 (on WebGPU the lever is draw count) — WORKED.**
- Lane A measured about 3 µs a draw on WebGL and 7 µs on WebGPU: 2.1 to 3.0 times the CPU at equal draws.
- Start track at 911 draws: 2.7 ms against 6.4 ms. "Matching today's 2.7 ms on WebGPU needs roughly 390 draws."
- **Change**: add the per-draw rule of thumb: WebGL about 3 µs, WebGPU about 7 µs; budget = today's WebGL ms ÷ 7 µs.

**Law 10 (every tier shows every read) — PROCESS.**
- A headless browser has no coarse pointer, so every "phone" shot at 402×874 before `c9a8633` ran the desktop tier. The spike found this and added `?tier=phone`.
- Evidence: room `REMASTER-PLAN.md`, "Open faults".
- **Change**: add to §11.2.5: before any phone shot, check that a 402×874 headless shot reports the phone tier.

## §1 Render base, budget and the phone

**§1.1 and §11.4, the spike's answer — WORKED.**
- 45 minutes of the two-hour box. It ran on both backends with the same draws and triangles.
- About 300 of the room's 759 GLSL lines were ported as samples; the port was sized at 2 to 3 sessions.
- agent-browser exposes WebGPU headless with no flags (apple / metal-3).
- Evidence: branch `worktree-agent-a90df57496bfd86e0`, `356cfc7`..`d891042`.
- **Change**: note in §11.4 that WebGPU can be measured headless; cite Pine as a second pass.

**§1.8 and the room note, port size guessed from the room's "shape" — WRONG-VALUE.**
- `REMASTER.md` said: "port of this same shape stalled at 18 to 22 sessions. Do not start it in one night."
- The spike measured 2 to 3 sessions: "one line reaches into three's lighting; every other patch sits at an include point that maps onto a node slot."
- **Change**: size a port by the `.replace()`s that reach inside three's lighting chunks. Those are the cost. Replaces at a node-slot include point (`colorNode`, `normalNode`, `positionNode`, `emissiveNode`, `opacityNode`) port in minutes.
  - Pine: 24 replaces, 1 in lighting, 2 to 3 sessions.
  - Cratefall: about 600 lines in lighting, 18 to 22 sessions.
  - Never size from the room note; run the spike.

**§1.7 porting traps — WORKED for those listed, MISSING four.**
- Confirmed:
  - Points draw one pixel; the motes became an instanced Sprite.
  - Instanced wind needed `positionGeometry`, not `positionLocal`.
  - Reversed smoothstep: 31 calls in 9 files.
  - The "instanced counts sized on first draw" trap did not bite.
- Missing:
  1. `onBeforeCompile` never runs on `WebGPURenderer` and nothing errors. Materials draw plain, the packed NRA map is read as a normal, and the fog-chunk replacement is ignored.
  2. `renderer.capabilities` throws; use `getMaxAnisotropy()`.
  3. `info.render.calls` is a running total on WebGPU; read `info.render.drawCalls` (three 0.187 `Info.js:61`).
  4. Node slots set on a `MeshStandardMaterial` are copied across by `NodeLibrary.fromMaterial`. This bridges patched materials without rewriting call sites.
- **Change**: add the four as trap lines; add item 4 to §1.6.

**§1.7 reversed smoothstep is undefined in GLSL too — WRONG-VALUE (scope).**
- The bible says WGSL only. `800a91c` fixed 31 calls on WebGL: "which GLSL leaves undefined".
- **Change**: "undefined in GLSL and WGSL; grep for them before any port."

**§1.2 budget — WORKED.** The numbers were found again independently.
- Lane P, never given §1.2, proposed a phone budget of "1.0M / 300". The bible's Brasscap ceiling is 1.075M / 314.
- Lane T's final ceilings: desktop 2.1M / 375, phone 1.4M / 330.
- **Change**: add Pine as a WebGL data point; perf briefs paste §1.2 and §1.4.

**§1.4 on WebGL — MISSING.** These are the most valuable perf findings. On WebGL the bill was triangles (4.53M at the first frame). None of these cuts changed a pixel; proof sheets are in `docs/media/v2/perf/` and `perf2/`.
1. **Per-instance view culling.** Streamed `InstancedMesh` batches had `frustumCulled = false`. Each frame they are reordered as [in view | casters whose shadow reaches the view | rest] and draw the prefix, with spheres grown 1.5 m for sway. −1.60M triangles at the first frame, −2.02M at the fight (`9e6c190`).
2. **Shadow casters by their shadow.** A sphere swept 500 m down the light, clipped exactly against 8 planes. Per-cascade shadow-only copies live on layer 30, with slices read from the private `SunLightShadow._cascadeData` (`f713c4c`).
3. **Pose-proof spheres on rigs**: −310k.
4. **Static sites** in one `BatchedMesh` per material, each part still culled: 555 → 361 calls (`77e0b42`).
5. **Canopy town** in 24 m chunks: 2.35M → 2.09M (`f0b2e3e`).
6. **Far giant crowns** with merged cells and a dither cross-fade at 120–136 m (`0a6b75d`).
7. **Fur** thinned to (35/d)^1.5 beyond 35 m, never under 30% (`270ebd5`).
8. **Terrain geomorph LOD**: 26 draws → 1; full-density vertices slide onto the half-density surface between 120 and 160 m, with a 0.6 m skirt (`31a3d2e`).
9. **Phone scatter radii** with a 14 m dither-out, because fog at 70 m is only about 20%.
- Totals: desktop first frame 767 / 4.53M → 339 / 1.90M; phone 576 / 3.50M → 300 / 1.25M.
- **Change**: new entry §1.4b with the `lod.ts` code. Traps: the private `_cascadeData`, layer 30 reserved, swaying tips at the screen edge. Move "Far trees and groves" (§6.10) to proven for culling and cross-fade.

## §2 Light

**§2.1 — IGNORED, and MISSING (out of date).**
- The cascades were 447 of 911 draws, and the sun never moves, which is §2.1's own condition for drawing the far tier once. Plan row 4b ended "not begun".
- The room uses three 0.187's `SunLight` / `SunLightShadow` / `SunLightNode` / `SunShadowNode`; the bible names none of them.
- On WebGPU the canopy shade needed a `SunShadowNode` subclass overriding the private `_setupCascades`. Wrapping the node failed: "No stack defined for assign operation".
- **Change**: add `SunLight` to §2.1's API with the subclass note; add "with a fixed sun, `autoUpdate = false` on the far cascade is the first draw cut."

**§2.4 — CONFUSING.**
- Lane B's receipt copied "0.78 in shade and 0.35 in sun" from Values. The same entry's Status says a 35% disc is invisible.
- At head the build differs: per-foot quads on the ground normal at full alpha (`avatar.ts:166`).
- **Change**: write "0.35 under open sky (failed)" in Values. Rule: never list a failed value without the word "failed" beside it.

**§2.8 — MISSING trap.**
- C2: "Porch lantern light still spills onto interior floors."
- **Change**: "A top-down or per-vertex bake has no walls; bake per room or mask by room id."

**Indoors — MISSING (invented).** `bdc85c7`, with `iw` eased from 0 to 1 under a roof:
- hemisphere ×(1 − 0.74·iw); sky colour toward (0.62, 0.5, 0.36); fill ×(1 − 0.8·iw); exposure ×(1 + 0.3·iw);
- the room's lamps take the light pool; windows glow only from outside (`uIndoors`);
- C2 also drops rain and mist and thins fog 75%.
- **Change**: a §2.6 sibling, "Indoors: one eased switch", marked unjudged. The Market Hall is still "black above lantern height".

**§2.10 and §7.9 — WRONG-VALUE (room-dependent).** `3412522` ("a quieter grey fill"); the values held at head (`chars/material.ts:191`):

| Term      | Bible | Pine at head |
|-----------|-------|--------------|
| grey mix  | 0.5   | 0.7          |
| fill gain | ×1.7  | ×0.75        |
| sqrt lift | 0.5   | 0.22         |

- **Change**: say ×1.7 is Brasscap's desert value; start at ×1 and judge.

## §3 Atmosphere

**§3.2 — IGNORED.**
- The main session never read §3 (its bible reads are at `main.txt` 447–464, 1121, 1138, 1978, 2837, 6002).
- It changed the fog anyway (`141a168`, `92a42cd`), even though `LOOK.md` says "Must not change: the fog".
- It did no harm: R4 G3 7 says "Light shafts, fog ... read well".
- **Change**: none to §3; see "The bible is longer than one Read".

## §6 Vegetation

**"Mips that keep coverage" (§6.10, untried) — MISSING, built with code.** `d4a2493`, from room `src/core/gfx.ts:198`:

```glsl
float phA = diffuseColor.a;
float phSharp = clamp((phA - 0.34) / max(fwidth(phA), 1e-4) + 0.5, 0.0, 1.0);
vec2 phTx = vMapUv * vec2(textureSize(map, 0));
float phLod = 0.5 * log2(max(max(dot(dFdx(phTx), dFdx(phTx)),
                                 dot(dFdy(phTx), dFdy(phTx))), 1e-8));
diffuseColor.a = mix(phSharp, clamp(phA * 1.3, 0.0, 1.0),
                     smoothstep(3.4, 5.2, phLod));
if (diffuseColor.a < 0.02) discard;
```

- Material: `alphaTest 0.42`, `alphaToCoverage`, MSAA 4. No critic judged it.
- **Change**: make it a built entry with this code.

**Spruce boughs as limbs with paired sprays — MISSING (built from the target).**
- `141a168`: 5, 4, 3 or 2 pairs by bough length near, 2 far; dark at the trunk (0.36) to light at the tips (1.24).
- **Change**: add to §6 as built, unjudged.

**GTAO and TRAA against alpha cards — MISSING trap.**
- Spike `&full`: "outline every bough card and lose the MSAA edges". This was one of the four reasons the swap was put off.
- **Change**: §10.1 trap: TRAA needs MSAA off (use `alphaHash`), and GTAO outlines every cut-out card.

## §7 and §8 Characters and motion (lane B)

**§7.1–§7.10 — WORKED as a recipe; the result was only a partial win.**
- 16,794 triangles, 4 draws, 44 bones near.
- Its own severity-3 fault: "she reads as a green rectangle with gear on it". R4 later said "L1 hood a green blob".
- A1 went 4 → 5; A6 faces 3 → 5.
- **Change**: record this outcome under §7.11.

**§7.7 — unclear.** Lane B built a cone occluder in place of the baked band (ambient ×0.55 under the hood). It was never judged on its own.

**§7.12 cape — MISSING trap.**
- A 17×14 Verlet sheet: "a free Verlet hem will not hold pleats, so the cloak's folds had to be drawn onto the sheet". R4: "the cloak does not move".
- **Change**: add the trap.

**§8.2 — WRONG-VALUE (room-dependent); §8.4 built.** `3412522`; held at head (`chars/motion.ts:93–94`):
- cadence `0.86 + 0.13·min(v,7.5) + 0.12·sprint` became `1.0 + 0.185·min(v,7.6)`;
- reach `0.86 − 0.07·run` became `0.74 − 0.04·run`;
- the run blend moved from `sm(3.4, 5.4)` to `sm(2.2, 5.2)`;
- per-foot ground height and normal (§8.4).
- Slip: 2.3, 1.6 and 0.8 cm per metre (walk, run, sprint), against Brasscap's 3%, 13% and 20%. The metrics differ, so treat this as indicative.
- **Change**: add Pine's values as a second point; move §8.4 to built.

## §9 Effects and camera

**§9.1 — WORKED once applied; IGNORED in briefs.**
- Planned in `V2-PLAN.md`, but no fight brief carried it. R2i and R3i reported "white flashes".
- Fixed in `800a91c`. Its body lift of ×2.1 goes against the entry's trap ("keep the middle near zero") and was not judged after.
- **Change**: none to the entry; see Process, briefs.

**§9.4 — IGNORED, then reinvented.**
- Lane W (`37f439c`): uprights up to 0.6 m radius are cut by an interleaved-gradient dither inside a lens-to-hunter cone, and the camera arm ignores them.
- Arena frames with the hero hidden: 58 → 0. Even so, the camera was still R4's top gap; five lanes worked on it and none got §9.
- **Change**: add Pine's form for unmerged meshes and its status.

## §10 The image

**§10.8 — WORKED.**
- The title camera's own frame is the backdrop, and the live view dissolves in from it.
- U1 went 7 → 8 in R4: "title over live scene, clean type".

## Missing

**First-person weapon layer.**
- "The bible has nothing on a first-person weapon." `Gfx.lightView` (`gfx.ts:435`):
  - the layer's sun copies the world sun's direction, at 0.10 to 0.72 of its intensity by the canopy shade where the hunter stands;
  - its hemisphere is ×1.45 to 1.8 of the world's;
  - before this, a fixed sun of 3.6 and fill of 2.6.
- R4: "pistol, revolver and carbine have no hand".
- **Change**: new §9 entry, "The weapon layer lit by the world".

**Fur.**
- "No entry: fur." About 400 one-triangle tufts a beast; the LOD is in §1.4b above. R4 A4 4: "toy bear".
- **Change**: add to §7.12 as built, unjudged.

**Perf proof kit.**
- `perf.sh` and `perf-shots.sh`: a fixed 60 Hz clock, seeded `Math.random`, the frame frozen at 600.
- `perf-diff.mjs` measures a noise floor of mean 0.0 to 0.35 of 255; `?nocull=` takes each cut back out.
- **Change**: add the method to §11.

## Process (§11)

**§11.2.3 overridden by Jake — PROCESS.**
- Jake's method (quoted below): generated targets. Codex edited the fixed frames (`codex-targets-brief.md`) in three rounds.
- About 25 commits read "Against the X target".
- The real references were never made: `LOOK.md` "References" still reads "Owed".
- **Change**: adopt edited-frame targets that set form, material and mood, with Codex's "five renderer changes" list as the work list. Never close a colour gap to a target. A fresh critic judges, with the target beside it.

**§11.4 pass not acted on — IGNORED (logged as a departure).**
- The session decided to "Stay on WebGLRenderer for now ... decide the swap again at stage 6", for four reasons: 2–3× CPU, no phone reading, Jake's Fable-only graphics rule, and five lanes writing WebGL shaders.
- Stage 6 never came, and the spike branch was never pushed.
- At 13:34 Jake asked "ok did the webgpu spike fail". REMASTER-PLAN rows 4, 4b, 5–7 and 9–12 all ended "not begun".
- **Change**: a pass means the swap in this session, before content lanes write shaders. If it is deferred, tell Jake within the hour and push the branch. No new GLSL while the spike runs.

**§11.5 critic never ran — PROCESS.**
- 30 subagents, none of them a critic. Three rubric reviews were kept from the declared look.
- G: 5.83, 5.83, 5.83, 6.33; G1 was 6 throughout.
- The stop rules never fired, although the camera fault was named in four reviews and five lanes worked it.
- **Change**: a rubric review is not the critic. A fault named in three reviews of any kind triggers §11.6's debug-view rule for the lane that owns it.

**Briefs — PROCESS.**
- The room's departure log: "Lane briefs link, not paste". In practice 28 of 30 lanes got nothing but "never edit".
- **Change**: every lane that changes what is drawn, culled or seen names its § entries in its first paragraph, with the Values and Trap lines pasted.

**Receipts — PROCESS (partly IGNORED).**
- The target-loop receipt was "written late" (`3fbf232`): the passes were built before it was written.
- Zero commits after `037a0a6` cite a §.
- The main session was compacted about 19 times in 14 hours.
- **Change**: each graphics commit names its § or "no entry".

**The bible is longer than one Read — CONFUSING.**
- `Read` with no offset returns 2000 of 4441 lines (`main.txt:462`; lane B lines 63–64).
- Briefs cited room-copy line numbers, which sit 36 lines off the source copy (§11.4 at 4343 in the source, 4379 in the room).
- **Change**: tell readers to read by `grep -n '^### 7\.'` plus an offset, and to cite § numbers; or split the bible into one file per section.

**Staffing — PROCESS.**
- Jake's rules kept all look work in a main session that was also merging 30 lanes and 8 Codex batches.
- Lane B, the only Fable graphics lane, died on the rate limit at 00:39 and was rescued after an account switch.
- **Change**: in that setup, engine lanes get §1.2, §1.4, §2.1 and §9.4 pasted in.

**One night vs 14 hours — PROCESS.**
- The remaster was one lane of a whole-game V2.
- The wrap-up started with about 20 minutes left (§11.3 allows two hours), and two lanes stopped unverified.
- The hand-over itself held: `NEXT.md` lists what is owed and has a "where the bible had no entry" section.
- **Change**: the remaster keeps its own rows and critic, and its hand-over starts two hours out.

**Codex hand-offs — WORKED.**
- Image drift: "Fine branches, garment hems, individual stones ... vary". The wolf took three retries.
- **Change**: add the target recipe to §11.7.

## Jake's words (UTC; "summary" means relayed by the session summary)

Jake gave **no verdict on the look itself** in this session.

- 23:25: "We are going to make a plan together, on how to take this mmo zone to the next level, brasscap & showcase have had the most remaster work, so borrowing from them is a start."
- 23:25: "World placements, collisions, graphics, detail, being able to open doors."
- 23:30: "Focus on review, focus on borrow, focus on remaster."
- Summary, about 23:40: "I want all the grpahics & polish you can muster"; "turn this sloptech demo into a real finished game"; "go big, basically build a full ass V2 of the entire thing".
- Summary, before 23:52: "all fable in main agent and max 3 opus subagents"; "graphics work fable only, opus work for engine & backend".
- 00:46: "Switched accounts, continue, resume and rescue any subagents".
- Summary, about 01:15: "in case it was not super duper obvouis, the best way to remaster anything is to make target mockups / codex img generation of what the ultimate AAA PS5 version is and to loop in that direction."
- Summary, about 01:15: "in my experience look looping the golden images with openai image generation codex CLI mockups / remasters / target images can have good results".
- Summary, about 06:00: "remember all visuals and graphics should be done tourself as fable and opus subagents for backend, engine, refactor, cleanup, review etc."
- 13:34: "ok did the webgpu spike fail"
- 13:35: "ok well we want to get rid of the worktrees"