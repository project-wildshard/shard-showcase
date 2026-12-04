I couldn't write the findings file: the harness blocks subagents from writing report files. So `/Users/jakeverbaten/projects/games/wildshard/shard-showcase/tmp/bible-review/findings-pine-repo.md` does not exist. The full findings are below, ready to save to that path.

**Five-line summary**
1. The renderer spike passed in 45 minutes of its two-hour box (911 draws; the WebGPU render call cost 2.1 to 3.0 times WebGL). The room still stayed on WebGL, and its shader debt grew over the night: `onBeforeCompile` 8 to 13, `ShaderMaterial` 11 to 15, `patchMaterial` calls 21 to 29.
2. Jake's target-mockup method replaced the bible's references (§11.2.3) and its critic (§11.5). About 70 commits tuned toward generated mockups, including white balance by frame-mean RGB, and the forest fog swung cool, warm, cool in six hours (law 3's failure). The §11.5 critic never ran.
3. The graphics score sat at 5.83 in R1, R2 and R3 and reached 6.33 only in R4. Every round praised the forest light and fog, which came from V1, and every round blamed shapes: creatures and people built from primitives, foliage cards that read as paper up close, the camera inside posts.
4. The most valuable new material is not in the bible: WebGL per-instance and per-cascade culling, `BatchedMesh` per material, terrain LOD that slides vertices between levels, cut-out foliage that keeps its cover when far, wash quads for lantern pools, fur, a camera boom measured by bots, and a first-person weapon lit by the world.
5. Process: read receipts stopped at 21:24 after five blocks, and the remaster plan's rows were never updated after 19:33. Phone shots ran the desktop tier until a query switch was added. The hand-over came only when the usage limit forced it.

**Three highest-value proposed changes**
1. **§11.4: what a passed spike obliges.** Swap before any lane writes shading code, or put all new GLSL into the named-patch module and recount the patches at hand-over. Push the spike branch the same night, and give Jake a one-line decision. Without this, deferring the swap made the port bigger all night, and at the close Jake asked "ok did the webgpu spike fail".
2. **§11.2.3, law 3 and §11.5: build Jake's target loop in with guardrails.** A generated target sets form, dressing and mood; it is never a colour, fog or white-balance target. The critic judges against the declared look and the laws, not the target. It runs with no git context and no scores, because two blind reviews leaked.
3. **New WebGL-path cost entries in §1.4 and §2.1, plus a traps entry.**
   - Per-instance view and per-cascade shadow culling, and `BatchedMesh` per material in 24 m chunks with terrain LOD in one `BatchedMesh`.
   - three's own `SunLight` addon as the stock cascaded sun.
   - Traps: on a forest of alpha cards, TRAA and GTAO break the edges and outline every card; reversed `smoothstep` is undefined in GLSL as well as WGSL; the phone tier needs `?tier=phone`, not just a 402×874 window.
   - Effect: the first frame went from 4.53 M to 1.90 M triangles and 767 to 339 draws with no visible change.

---

# Findings: pine-repo (Pine Hollow, what the room ended up with)

> Reviewer `pine-repo`. Material: the room's commits since 2026-12-03 noon (`tmp/bible-review/pine/commits.txt`, 481 on all branches), their diffs, the local-only spike branch `worktree-agent-a90df57496bfd86e0` (`356cfc7`..`d891042`), and the room's docs. I grepped the session digests only for the spike's report and Jake's lines. Commit times are local (UTC−5); digest times are UTC. `R/` means the room's `docs/` folder.

## Summary
1–5 as above.

## The ten laws

### Law 3 and §11.2.3: colour tuned to generated pictures
- **Bible ref:** law 3; §11.2.3.
- **Verdict:** IGNORED (on Jake's order), and the law's prediction came true.
- **What happened:** From 20:35 the forest's white balance was tuned to Codex mockups by frame mean (`a2b7478`: "(77,78,66) against (77,78,68)"). The forest `realmenv.ts` values then swung:
  - fog colour: (0.47,0.56,0.62) to (0.51,0.56,0.52) in `f82888c` 20:35, to (0.53,0.57,0.50) in `92a42cd` 22:16, then back to (0.55,0.61,0.60), "cooler", in `665d8da` 02:46;
  - fog density: 0.0044 to 0.0035, then 0.0047;
  - saturation: 1.0 to 0.8, then 0.96.

  The light score (G3) was 7, 6, 6, 7 across R1 to R4.
- **Evidence:** the commits above; `R/V2-PLAN.md` "Targets"; main.txt:2388.
- **Change to the bible:** replace the end of §11.2.3 with: "Jake's method: a generated target of the same frame sets form, dressing and mood. It is never a colour or white-balance target. Never match frame-mean RGB, fog colour or saturation to a generated picture: Pine's fog went cool, warm, cool in six hours with no score gain (`f82888c`, `92a42cd`, `665d8da`)."

### Law 1: shape was the fault every round
- **Verdict:** WORKED (the law held).
- **What happened:** G1 was 6 in all four rounds, and each review named shapes:
  - R2: "foliage is flat cards that read as paper up close… horse is glossy plastic";
  - R3: "every person is the same mannequin";
  - R4: "creatures, the treant and the Crown trees are built from plain shapes and cards".

  Each fix surfaced the next shape: the Crown's cones became trees (`ac5b2b9`), then R4 named "card-fan trees".
- **Change to the bible:** add as evidence under law 1.

### Law 5: detail under a pixel, applied to fur
- **Verdict:** WORKED.
- **What happened:** Beyond 35 m, fur is thinned to a share of `(35/d)^1.5`, never below 30%, over a fixed-seed shuffle of the locks (`270ebd5`). Creatures at the first frame went from 55 k to 36 k triangles in the main pass and 39 k to 23 k in shadow, with the pixel diff at the noise floor.
- **Change to the bible:** cite it under law 5 and in the new fur entry.

### Law 6 on WebGL: the shadow pass was the bill
- **Verdict:** WORKED, in a form the bible doesn't state.
- **What happened:** At the first frame, 2.35 M of 4.53 M triangles were in the sun's two cascades. Streamed `InstancedMesh`es had `frustumCulled=false`, so they were drawn whole in the main pass and in both cascades, and rigs were never culled. Cuts with no visible change took the frame to 1.90 M triangles and 339 draws (`R/PERF.md`; `9e6c190`, `f713c4c`, `f646964`).
- **Change to the bible:** "On either renderer, measure the shadow pass apart from the main pass first."

### Law 10: the phone tier was wrong until the spike
- **Verdict:** CONFUSING.
- **What happened:** The tier is picked by `(pointer: coarse)` or screen size, and headless Chrome has neither. Every 402×874 "phone" shot before 19:33 ran the desktop tier; `c9a8633` added `?tier=phone`.
- **Change to the bible:** in §11.2.5: "402×874 **and** `?tier=phone`; the size alone runs the desktop tier headless. Check the room has the switch."

## §1 Render base, budget and the phone

### §1.1: the 2–3× render-call cost held
- **Verdict:** WORKED.
- **What happened:** In the worst view, 911 draws and 2.90 M triangles: WebGL 2.7 ms, WebGPU 6.4 ms, `WebGPURenderer` on WebGL2 6.9–7.9 ms. The cascades were 447 of the 911 draws, and matching WebGL's CPU needs about 390 draws.
- **Change to the bible:** add these numbers. Add: "on `WebGPURenderer`, `info.render.calls` is a running total; read `drawCalls`."

### §1.6 and §1.7: the bridge worked; new silent failures
- **Verdict:** WORKED (bridge), MISSING (traps).
- **What happened:** `ShaderPort` was lifted almost verbatim and covered 41 of 59 material keys in 45 minutes. New failures the bible doesn't name (spike report, `agent-a90df57496bfd86e0.txt` lines 740–853):
  - `onBeforeCompile` never runs and nothing errors; a packed normal/roughness/AO map is read as an RGB normal.
  - `ShaderChunk` rewrites are ignored silently.
  - Wrapping the shadow node from outside fails ("No stack defined for assign operation"). Subclassing `SunShadowNode._setupCascades` works.
  - `renderer.capabilities` throws; use `getMaxAnisotropy()`.
  - PMREM needs the node `PMREMGenerator` after `init()`.
  - `positionNode` on an instanced mesh runs after the instance matrix, so take the wind phase from `instanceIndex`.
  - The spike left 24 `tsc` errors.
- **Change to the bible:** add these to §1.7. Add the `PhSunShadowNode` code (`d891042:src/core/gpu-sites.ts`) to §2.1.

### §1.7: reversed `smoothstep` is a GLSL fault too
- **Verdict:** WRONG (scope).
- **What happened:** `800a91c` fixed 31 reversed `smoothstep` calls in ten WebGL shaders.
- **Change to the bible:** move the rule into §1.3 for every renderer.

### §1.4: `BatchedMesh` per material beats merged blocks
- **Verdict:** MISSING.
- **What happened:**
  - Canopy town in 24 m chunks, one `BatchedMesh` per material, each chunk culled in the view and per cascade (`f0b2e3e`): 610 draws / 2.35 M to 555 / 2.09 M.
  - Sites batched per material (`77e0b42`): 555 to 361 draws.
  - Terrain (`31a3d2e`): 60 m chunks at full and half density in one `BatchedMesh`. Beyond 160 m it draws half density; between 120 and 160 m the in-between vertices slide onto the coarser surface, with a 0.6 m skirt. 157 k triangles in 26 draws became 60 k in 1.
  - All at the pixel noise floor.
- **Change to the bible:** a new §1.4 rung, proven.

### §1.4 on WebGL: per-instance and per-cascade culling
- **Verdict:** MISSING.
- **What happened:** `src/world/lod.ts`:
  - Each frame it reorders every instanced batch as [in view | casters whose shadow reaches the view | rest] and draws only the needed prefix.
  - A shadow test sweeps each sphere 500 m along the sunlight and clips it against the 8 planes of the view frustum.
  - Each caster batch casts through two shadow-only copies on layer 30, one per cascade.

  Savings at the first frame: batches culled −1.60 M; rig spheres −310 k / −23 draws; exact per-cascade sweep −130 k / −39 draws.
- **Change to the bible:** a new entry with the `shadowSeen` code, plus the trap: "a streamed `InstancedMesh` with `frustumCulled=false` is drawn whole in every cascade".

### §1.2: the phone budget drifted above the only iPhone number
- **Verdict:** WRONG-VALUE (a risk the bible invites).
- **What happened:** The phone target was raised from 600 k / 250 to 1.0 M / 300, with a ceiling of 1.4 M / 330. The only real iPhone reading in the bible is 671 k triangles and 184 draws. At the close the lodge drew 677 calls and the Market Hall 354, and no "before" number was taken.
- **Change to the bible:** "Phone ceilings stay at or under the one measured iPhone reading until a phone measures more. A lane may not raise a phone target to fit its frame. Hub interiors belong in the camera set."

### §1.8 step 2 was never done; the port grew
- **Verdict:** IGNORED.
- **What happened:** Row 4 ("name every patch") stayed "not begun", and the counts in summary line 1 grew. New raw patches include window glass, wash quads, dapple and the occluder dither.
- **Change to the bible:** "While on WebGL, new shading goes only into the named module. Count the patches at the start and end of the night."

### §1.8: an anchor assertion per chunk replace
- **Verdict:** MISSING.
- **What happened:** `gfx.ts` throws when a shadow chunk changes shape. `patchMaterial` had no such guard, and a `fragmentNormal` patch was dropped silently on packed-normal materials: "bark relief never ran" from V1 until `8147ab0`.
- **Change to the bible:** "Each named patch asserts its anchor was found, and a debug view proves each patch runs on every material kind that takes it."

### §1.9: the resolution governor softened the reviews
- **Verdict:** FAILED (for review).
- **What happened:** In R3 the resolution scale fell to 0.55 near the lodge and "the image went soft". Codex fixed it over four commits (`4dace8c`, `825ad0a`, `7154f04`, `4895ee1`): it now drops 0.08 after 1.25 s over 19.5 ms and rises 0.13 after 0.35 s under, with a floor of 0.75 on desktop and 0.55 on the phone.
- **Change to the bible:** "A governor in a shared headless browser reads other agents' load as the game's. Pin the scale (`?res=1`) for every capture, critic and review."

### §1.5 on the WebGL path
- **Verdict:** MISSING.
- **What happened:** `compileAsync` per scene and camera under the loading screen, plus rigs and realms (`f35a2cc`). No frame callback over 50 ms in a new game's first 30 s, and a warm New Journey went from 8.2 s to 4.5 s.
- **Change to the bible:** add the WebGL line to §1.5.

## §2 Light

### §2.1: three's own `SunLight` is the stock cascade
- **Verdict:** MISSING.
- **What happened:** three 0.187 ships `SunLight`, `SunLightShadow`, `SunLightNode` and `SunShadowNode`, which work on both renderers (`SunLight.registerNode(SunLightNode)` on WebGPU). Pine ships it: phone 1024 px at 70 m, desktop 2048 px at 110 m, two cascades. Row 4b ("redraw cascades only when needed") was never done; culling replaced it.
- **Change to the bible:** add `SunLight` to the §2.1 API line as the stock cascaded sun.

### §2.8: a per-vertex bake worked
- **Verdict:** WORKED (a variant), partly.
- **What happened:** Lamp light is baked per vertex (`aLampLit`, `bakeLampLight`). The Heartwood's sap light (`636c786`) and key lights in the Undertarn and Crawl Nest bake into the rock (`c22611f`). Window daylight is baked only and kept out of the live light pool (`986eb90`). R4 G3 reached 7, but the mines stayed murky.
- **Change to the bible:** add the per-vertex variant to §2.8.

### §2.7 and §2.11: wash quads for lantern pools
- **Verdict:** MISSING.
- **What happened:** A hall has twenty lanterns and five live lights. Each wall lantern gets a 6 m quad that multiplies the wall behind it by `1+f` (DstColor/One blending), where `f = 0.512/pow(0.64+r², 1.5)`, faded out between 1.5 and 3 m, tinted (1.0, 0.6, 0.27)×5. The stone keeps its joints and colour (`3da2114`).
  - Characters get a warm fill of their own where the hemisphere light is dim.
  - The furnace light dropped from 260 to 120 and moved from 6.5 m up to 2.6 m in the furnace mouth (`ec2ca2d`).
- **Change to the bible:** a new entry, built but not judged on its own. Trap: it multiplies whatever is behind it, people included.

### Mines lighting: values retuned, never a new approach
- **Verdict:** FAILED (as run), PROCESS.
- **What happened:** "Murky" was named in R2, R3 and R4 despite six passes: halved ambient, wash quads, key lights, a lowered furnace light, a cool fill, and greyer floors and blocks. No debug view or exposure meter was used.
- **Change to the bible:** name the debug view for light in §11.6.

### First-person weapon light
- **Verdict:** MISSING.
- **What happened:** In `Gfx.lightView`:
  - the view sun copies the world sun's direction, with intensity = world sun × (0.10 + 0.62 × the canopy shade where the hunter stands);
  - the hemisphere light copies the world's sky and ground colours at 1.45–1.8× its intensity;
  - a lantern point light (`0xffcf9a`) is used underground.

  It replaced a fixed sun of 3.6 and fill of 2.6. R4 A3: "rifle reload good; handguns have no hand".
- **Change to the bible:** a new entry.

## §3 Atmosphere and sky

### §3.2: one fog function held
- **Verdict:** WORKED.
- **What happened:** V1's `phFogEval` is in every material, and every review praised the fog. V2 added clear air at arm's length (`141a168`): `near = d²/(d+24)·1.22`. Densities: forest 0.0047, canopy 0.0026, crown 0.0016.
- **Change to the bible:** add Pine's values and status.

### §3.1: a horizon at 2.0 went white under the tone map
- **Verdict:** WRONG-VALUE; law 4 IGNORED.
- **What happened:** "Every gap in the trees was white" (`4f865dd`). The horizon went from 0.86×2.0 to (0.66,0.76,0.90)×1.6 and the zenith to (0.16,0.36,0.80)×1.3, at exposure 1.3–1.36 under AgX. The clouds were rebuilt as fbm noise, not §3.4's lobes, with no receipt and no review verdict. The canopy fog at 1.25× the fog colour also washed out to white (`7e266bf`).
- **Change to the bible:** trap: "a horizon over about 1.6 at exposure 1.3 clips to white under AgX."

### §3.5: shafts by brightness, eased when facing the sun
- **Verdict:** WORKED.
- **What happened:** A 32-tap radial blur of the HDR frame above 0.7, decay 0.975, with a soft knee and gain 1.6. `c8cab76` eases them off when looking into the sun: `×(1−0.5·smoothstep(0.55,0.92,facing))`. Named a strength in R2, R3 and R4.
- **Change to the bible:** add as the WebGL form that needs no depth target, so it also runs on the phone tier.

### Dapple (sun broken by boughs overhead)
- **Verdict:** MISSING (built, unjudged).
- **What happened:** The shadow in the treetops is multiplied by a value-noise dapple (0.8 in Silverbough), later reworked into patches and coins of sun (`17b5e32`, `fa83a57`). No review verdict.
- **Change to the bible:** list as untried.

## §4 Surfaces

### Photo textures carry their own colour
- **Verdict:** MISSING.
- **What happened:** Pine's surfaces are Poly Haven CC0 scans (53 files). "The stone photos are tan to orange and a tint only darkens that", so the shader desaturates them (`c8cab76`, `05ae836`); dressed blocks ended at `0x6e6a66`. R3 P2: "toys in a photo-textured wood".
- **Change to the bible:** §11.7 allows CC0 scans for photoreal rooms, desaturated in the shader before tinting. Made-in-code bodies must reach the scans' detail.

### §4.10: lit windows that clear from inside
- **Verdict:** WORKED.
- **What happened:** Emissive (2.5, 1.12, 0.3) at opacity 0.62. An eased shared `uIndoors` clears the glass indoors, and the glow is mottled in world space at two scales (`712a962`, `cd37d74`, `871ebf1`). R2's best five: "lit lodge windows".
- **Change to the bible:** update §4.10's status and add the `uIndoors` switch.

## §5 Form, terrain and far distance
- **Verdict:** not exercised beyond the terrain LOD and far crowns. Far impostors still had "blocky outlines". **Change to the bible:** none.

## §6 Vegetation and water

### Cut-out cards that keep their averaged cover far off
- **Verdict:** MISSING (the code §6.10 lacks).
- **What happened:** `d4a2493`: a sharp `fwidth` alpha edge near, and the averaged alpha (×1.3) far, picked by mip level `smoothstep(3.4, 5.2, lod)`, under MSAA 4. Far boughs no longer turn into solid slabs. R3's best five #1 was the forest at walking height.
- **Change to the bible:** add this code to §6.10's cut-out card rung.

### Foliage atlases drawn by script; ground cover praised
- **Verdict:** WORKED (ground cover), partly.
- **What happened:** `gen-boughs.py`, `gen-grass.py` and `gen-fern.py` (PIL) redraw the atlases:
  - pine and birch crowns as many small masses (pine 1403/161 triangles, birch 1073/120);
  - weeping birch twigs instead of "lime discs";
  - grass in drifts from a second seeded pass;
  - ferns as seven arched fronds;
  - spruce boughs as limbs with sprays.

  R3 G2: "Forest ground cover and bark are dense and good". G2 went 5, 5, 5, 6.
- **Change to the bible:** §6's "no room proved a plant" is out of date.

### Cards fail at arm's length
- **Verdict:** FAILED (close up).
- **What happened:** Named in R2, R3 and R4. Mitigations:
  - foliage dithered out from 3 m, fully gone inside 45% of that range (`3f74a70`);
  - foliage on the lens-to-hunter line thins (`uSight`);
  - crown volumes fitted to the leaves; the old ellipsoids held only 63–77% (`8594157`).
- **Change to the bible:** add these to §6.10's trap.

### Leaf light bent toward the sky
- **Verdict:** WORKED (a cheap form).
- **What happened:** `141a168`: `normal += upV·max(0.5−dot(normal,upV),0)`, and `rgb *= min(0.62+11·luma, 1.5)` to widen the texture's own light and dark. Light through from behind at (1.0, 0.96, 0.42)×0.78.
- **Change to the bible:** add to §6.5.

### Far giant crowns
- **Verdict:** WORKED.
- **What happened:** Beyond 120–136 m the crown cards are flattened (half the triangles) and cross-faded by dither (`0a6b75d`). Phone scatter radii: deadwood 70 m, rocks 90 m, cliffs 200 m, each dithered over its last 14 m (`2f42fd7`).
- **Change to the bible:** add to §6.10's far trees.

### Water
- **Verdict:** not judged by any review. **Change to the bible:** none.

## §7 Characters

### The receipt was complete; the score barely moved
- **Verdict:** FAILED (to reach the bar in one night), with the bible followed.
- **What happened:** Lane B's receipt covers every §7 and §8 entry. The animation-and-detail group still went 4.25, 4.63, 4.88, 4.88. R3: "face is a smooth plastic template". R4: "hood a green blob".
- **Change to the bible:** §7.11: budget bodies in code as a multi-night area, or use a scanned or rigged base.

### Faces with painted shadow
- **Verdict:** IGNORED (law 3, §11.6).
- **What happened:** `cc9efdc` painted the nostril and fold shadows; the next commit (`c5fd6f4`) found the heads were "smooth eggs".
- **Change to the bible:** §7.5 trap: fix the sockets, brow and jaw first.

### A ring seam keeps two normals
- **Verdict:** MISSING (trap).
- **What happened:** `fa764a8`: the seam vertex is doubled for UVs and kept two normals, so every limb showed a hard lit line down one side. Averaging the two normals fixed it.
- **Change to the bible:** add as a §7.2 trap.

### §7.10: rigs culled by a fixed pose-proof sphere
- **Verdict:** WORKED.
- **What happened:** The rest shape's sphere, grown by half plus 1.5 m, holds any pose. −310 k triangles / −23 draws at the first frame.
- **Change to the bible:** add as the variant with no per-frame cost.

### The horse coat
- **Verdict:** FAILED, then partly WORKED.
- **What happened:** Long fur "read as wood grain", so the coat went sleek; reviewers then called it glossy plastic (R2, R3). A matte coat with black hair that takes no shine got R4 A8 6.
- **Change to the bible:** a short coat is rough, not glossy.

## §8 Motion
- **Verdict:** followed; R4 A2 5 ("stiff"); R3 noted the cloak swings as "one stiff flap". **Change to the bible:** none beyond §7.11.

## §9 Effects and camera

### §9.1: the hot rim, applied late
- **Verdict:** WORKED (once applied).
- **What happened:** It was applied only after R3 saw a "white cut-out": `efc321c` (people) and `800a91c` (creatures). The body brightens ×(1+1.1·flash) and gains a rim of (1.0, 0.5, 0.2)·(0.012+0.14·fr²). R4 no longer names it.
- **Change to the bible:** add Pine's values as a column.

### Effects that never drew
- **Verdict:** MISSING.
- **What happened:** Two V1 bugs were found mid-night, by accident:
  - additive tells and tracers wrote zero alpha and drew nothing (`0897aed`);
  - an atlas mask wiped every flame, spark and flash (`22617a6`).
- **Change to the bible:** "`AdditiveBlending` multiplies by source alpha. Before tuning any effect, prove it draws by counting the pixels it changes."

### §9.2: points as an instanced `Sprite`
- **Verdict:** WORKED.
- **What happened:** The spike's `twinPoints` builds a `PointsNodeMaterial` with a `Sprite` and `count`; "a material bridge cannot do it".
- **Change to the bible:** add to §9.2.

### The camera boom: the biggest look sink, no entry
- **Verdict:** MISSING.
- **What happened:** About 26 commits over four lanes. G4 went 4, 6, 5, 6; M9 was 4 in R4. Values:
  - the arm comes in no faster than 8.5 m/s and goes out no faster than 2.6 m/s;
  - look-ahead at 0.18 and 0.45 s of the turn, 0.3 and 0.6 s of the walk;
  - tilt at most 2.5 rad/s;
  - mounted, the pivot rides 0.53 m higher;
  - a 0.36 m pad around crowns;
  - uprights up to 1.2 m across dithered away instead of pulling the arm in;
  - a beast near the lens dithers out between 85 and 25 cm;
  - 30 k prop clearance boxes.

  It was judged by bots, not stills. Arm pops went 494 to 55; thin-occluder frames went 7/0/58 to 0. At the close, 8 walk frames still had the lens in a solid and 14 of 102 talk scenes were bad.
- **Change to the bible:** a new §9 entry with these values and the bot as the judge.

## §10 The image and the HUD

### §10.1: TRAA and GTAO spoil alpha-tested foliage
- **Verdict:** MISSING.
- **What happened:** The spike's `&full` (GTAO at half size, radius 1.2, thickness 1.5, then TRAA) ran at 914 draws and 9.6 ms, but the "cards lose MSAA soft edges and GTAO outlines every card".
- **Change to the bible:** a trap for forest rooms: keep MSAA 4 with the `fwidth` alpha, or try `alphaHash` under TRAA (untried).

### §10.2 and §10.11: AgX with a look carried a forest
- **Verdict:** WORKED (third-room evidence; not a V2 change).
- **What happened:** AgX with `pow 1.34`, saturation 1.3 around luma, a split-tone, vignette 0.32 and grain 0.022. The light was the top strength in all four reviews (G3 7, 6, 6, 7). Its limit was the sky.
- **Change to the bible:** update the §10.11 AgX line.

### §10.8: the loading screen
- **Verdict:** WORKED.
- **What happened:** R4 U1 scored 8 ("title over live scene, clean type"). `?attract=0` holds the title camera; images are wider than the screens and fitted by height.
- **Change to the bible:** proven in a second room.

## Missing (no section fits)
- **Fur as lofted locks.**
  - Lock width for its length: bear 0.26, boar 0.24, wolf 0.17; 0.11 read as "quills".
  - Coat below the knee and hock: 0.8, 0.75 and 0.62 of the body's; 0.42 was invisible.
  - Bark plates darker (0.3 against 0.4).
  - About 15.5 k triangles per beast; leg and tail fur stay out of the far cascade; fur thins beyond 35 m.
  - R4 still: "toy bear".
  - Commits: `f442202`, `8b2e814`, `a5d6cbb`, `950f6bf`, `270ebd5`.
- **First-person weapon and hands** (`NEXT.md` says the bible has no entry): its own scene and light, wear in patches, sleeves matching the tunic.
- **The perf harness:**
  - `perf.js` wraps `renderBufferDirect` and the shadow `render`, so every draw is attributed to its pass;
  - `?nocull=` switches split the savings per cut;
  - before/after shots on a fixed 60 Hz clock and seed, with a ×8 diff, and a noise floor taken from two runs of the base;
  - `budget.test.mjs` holds triangles per tree model within 10%;
  - a ceiling 10% over the worst camera fails `perf.sh`.

## Process

### §11.4: the spike passed, the swap never came
- **Verdict:** PROCESS.
- **What happened:** The spike finished in 45 minutes (18:55–19:30) and sized the port at 2–3 sessions. The main session deferred the swap to "stage 6" for four reasons: 2–3× CPU and no phone; all graphics are the main session's; five lanes were writing WebGL shaders; TRAA and GTAO spoil the cards. Stage 6 never came. The branch is local and unpushed, the debt grew, and Jake asked at 13:34 UTC "ok did the webgpu spike fail".
- **Change to the bible:** "Pass but not swapped: swap before any lane writes shading code, or freeze new GLSL into the named module and recount. Push the spike branch the same night. Give Jake a one-line decision."

### §11.2.4: read receipts stopped after the fifth
- **Verdict:** IGNORED (after 21:24).
- **What happened:** Five blocks, one "written late" (`3fbf232`). There are none for sky, water, mines light, dapple, faces and hair, perf, camera, or the later creatures. No commit after the bible import cites a §.
- **Change to the bible:** each graphics commit names its entry, e.g. `look(§6.10): …` or `look(no entry): …`, and the hand-over counts the misses.

### §11.2.3 and §11.5: no references, no critic
- **Verdict:** IGNORED.
- **What happened:** The references were "owed" and never written. The §11.5 critic never ran. The generated targets (three rounds) were judged by the lead and later by Astra. Blind full-game reviews ran about every 3 hours (R2 23:48, R3 03:43, R4 06:20). Blindness leaked twice: R3 saw the R1 scores in a grep, and R4 saw the last commit subjects.
- **Change to the bible:** run the critic with no git context and a criteria file without scores. The critic judges the declared look and the laws, never Jake's target.

### §11.6: stop rules were never invoked
- **Verdict:** IGNORED.
- **What happened:** Three faults were named three or more rounds running: creatures as primitives, the camera, the mines. The camera got a measuring bot (in the spirit of law 2); the mines got only value changes; `LOOK.md` records no cause.
- **Change to the bible:** keep a named-fault count per round in the plan. For dark interiors, the debug view is luminance false colour plus the exposure meter.

### §11.8 and §11.1: a stale plan and a forced hand-over
- **Verdict:** PROCESS.
- **What happened:** `REMASTER-PLAN.md`'s rows were last touched at 19:33; the real log grew to about 400 lines in `V2-PLAN.md` "Where it stands". The session closed at the weekly usage limit. `NEXT.md` was written only after Jake's "you have to finish and commit what you have also" (13:30 UTC).
- **Change to the bible:** "Rows are updated in the same commit as the work. A plan more than 3 hours behind `git log` is a fault. Start the hand-over at two hours of usage left, not two hours of clock."

### Staffing and lanes
- **Verdict:** PROCESS.
- **What happened:** Jake's rule ("graphics work fable only") put every look pass serially in the main session. The engine lanes P and T (Opus), with a no-visible-change rule and pixel-diff proof, were the best-specified graphics work in the room. Astra (Codex) did warm-up, the resolution governor and occlusion queries (unmeasured), and reviewed the lead's commits.
- **Change to the bible:** hand frame-budget work to an engine lane under the no-visible-change rule; keep look judgement in the lead.

### Headless review conditions
- **Verdict:** PROCESS.
- **What happened:** Headless caps at 60 fps, the adaptive resolution softened R3's frames, and the phone tier needs `?tier=phone`.
- **Change to the bible:** the critic brief adds `?tier=`, a pinned resolution scale, and a fixed clock and seed.

## Jake's words (UTC)
- 2026-12-03T23:25: "World placements, collisions, graphics, detail, being able to open doors."
- 2026-12-03T23:30: "Focus on review, focus on borrow, focus on remaster."
- 2026-12-03 (`V2-PLAN.md`): "Go big, basically build a full V2 of the entire thing." / "I want all the graphics and polish you can muster." / "Turn this sloptech demo into a real finished game." / "A great main character is so important, really good first person combat is so important".
- 2026-12-03 (staffing): "all fable in main agent and max 3 opus subagents"; "Also graphics work fable only, opus work for engine & backend."
- about 2026-12-04T01:15: "in case it was not super duper obvouis, the best way to remaster anything is to make target mockups / codex img generation of what the ultimate AAA PS5 version is and to loop in that direction." Also: "in my experience look looping the golden images with openai image generation codex CLI mockups / remasters / target images can have good results".
- 2026-12-04T13:30: "you have to finish and commit what you have also"
- 2026-12-04T13:34: "ok did the webgpu spike fail"

There is no verdict from Jake on the finished look anywhere in this material.