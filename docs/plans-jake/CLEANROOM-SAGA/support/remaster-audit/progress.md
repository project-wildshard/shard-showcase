# RA3: what the commits did, and how far each room got

> Written by: Claude (lane RA3 of the remaster audit, Opus)

> **State:** done, 2026-12-03. Evidence is git and the tree only; the
> session logs are RA1's and RA2's. Plan: [the audit plan][plan].

[plan]: ../../2026-12-03-opus-remaster-audit-PLAN.md

Ranges, both read only:

| Room | Base | Head | Commits | Local window (-0500) |
|---|---|---|---|---|
| Brasscap | `390b2ef` | `55cc218` | 336 | 12-02 20:32 to 12-03 10:24 |
| Cratefall | `0386cf2` | `f565b75` | 135 | 12-02 20:33 to 12-03 10:25 |

**Reproduce.** `python3 -I progress.py` prints every number below
(sections A to D of its output); `python3 -I progress.py --md-grid`
prints the two technique tables. It reads the rooms with `git log`,
`grep`, `ls-tree`, `show` and `cat-file` only. The hand classification
of each commit is [progress-commits.csv](progress-commits.csv); the
script checks it against `git log` (same SHAs, order and local times)
before counting. Two runs print byte-identical output.

**How the commits were sorted.** One category per commit, from the
subject, the touched paths and the diff where needed:

- *stage0*: manual §4 (renderer, material model, frame graph, base).
- *made-in-code*: §5, an asset's geometry built or rebuilt in code
  (bodies, clothes, buildings, props, scatter kinds, the code range).
- *technique*: a §7 look change; `manual_ref` names one or more ids,
  the first is the main one.
- *critic-loop*: critic rounds, targets, board and look tools,
  budget and play tools.
- *media*: re-shoots and the capture kit.
- *non-graphics*: gameplay, quests, colliders, the horse and the
  hoverboard, HUD logic with no look change.
- *docs*: plans, look-doc write-ups, notes.
- *revert-churn*: a commit whose main effect is putting a change back.
- *merge*: merge commits.

Caveats:

- Hand judgement, one reader. A Cratefall commit often carries a
  critic round in `docs/LOOK.md` and the code fix together; it is
  sorted by its code. The script counts the critic rounds apart.
- Cratefall's run began before its base: 10 commits sit between the
  manual's landing `a62e5f6` and `0386cf2` (the ten declared lines are
  `2bbdba7`, experiment 1 is `4523aba`). Brasscap has 2 there. They
  are outside the range and outside every count here.
- The technique grid is a best-effort judgement from code and the
  rooms' own look docs. The script checks that every cited location
  exists at head and that every base-to-head change is backed by at
  least one run commit tagged with that id; both checks pass.

## a. Commit census

| Category | Brasscap | % | Cratefall | % |
|---|---:|---:|---:|---:|
| stage0 (§4) | 7 | 2.1 | 2 | 1.5 |
| made-in-code (§5) | 19 | 5.7 | 2 | 1.5 |
| technique (§7) | 182 | 54.2 | 66 | 48.9 |
| critic-loop | 34 | 10.1 | 6 | 4.4 |
| media | 11 | 3.3 | 3 | 2.2 |
| non-graphics | 28 | 8.3 | 32 | 23.7 |
| docs | 49 | 14.6 | 20 | 14.8 |
| revert-churn | 2 | 0.6 | 3 | 2.2 |
| merge | 4 | 1.2 | 1 | 0.7 |
| **all** | **336** | | **135** | |

Graphics code (stage0, made-in-code and technique together) is 208
commits in Brasscap (61.9%) and 70 in Cratefall (51.9%).

The main §7 group of each technique, made-in-code and revert commit
(Brasscap 203, Cratefall 71):

| Room | A | B | C | D | E | F | G | H | I | J | K | L |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Brasscap | 3 | 22 | 13 | 48 | 32 | 12 | 9 | 11 | 9 | 20 | 9 | 15 |
| Cratefall | 1 | 7 | 1 | 10 | 16 | 30 | 0 | 2 | 2 | 2 | 0 | 0 |

- Against the manual's §10 "weakest groups": Brasscap's D, E and F
  took 92 of its 203. Cratefall's A, C, E, G and I (and F "in code")
  took A 1, C 1, E 16, G 0, I 2 and F 30; group G, motion, got no
  commit at all.
- Distinct §7 ids touched by any commit: Brasscap 73 of 92, Cratefall
  30 of 92. Most-touched ids: Brasscap D27 (23), D24 (17), L89 (12),
  D30 (11), B11 (10); Cratefall E39 (17), F52 (14), B12 (13), F51
  (10), E46 (7).
- Stage-0 commits. Brasscap: `7110063` spike, `e93e78c` whole game
  behind `?base`, `49e57ea` one-pass frame (§4.3), `abd4b27` base is
  the default, `4c9e1c1` `?old` gone, `f2d29da` old frame deleted,
  `1f70a8f` old GLSL deleted (§4.2). Cratefall: `03efee8` spike and
  numbers, `327dd04` "abandoned for this zone".
- Git-derived: 18 Brasscap commits touch `docs/look/critic/`; 38
  Cratefall commits add a `### Blind critic, round` heading to
  `docs/LOOK.md`. 11 Cratefall commits touch `art/`
  or a shipped `.glb` (the Blender pipeline); Brasscap 0. Media file
  changes: Brasscap 449, Cratefall 122.

Commits by local hour (12-02 then 12-03):

| Brasscap | S0 | S5 | tech | crit | media | NG | docs | rev | mrg | all |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 20h | 0 | 0 | 1 | 2 | 0 | 7 | 0 | 0 | 1 | 11 |
| 21h | 3 | 3 | 4 | 4 | 0 | 7 | 1 | 0 | 0 | 22 |
| 22h | 1 | 10 | 15 | 2 | 0 | 3 | 3 | 0 | 0 | 34 |
| 23h | 0 | 4 | 17 | 5 | 0 | 5 | 7 | 0 | 0 | 38 |
| 00h | 0 | 2 | 23 | 6 | 1 | 5 | 7 | 0 | 0 | 44 |
| 01h | 0 | 0 | 19 | 4 | 0 | 1 | 3 | 0 | 0 | 27 |
| 02h | 3 | 0 | 12 | 3 | 0 | 0 | 5 | 1 | 3 | 27 |
| 03h | 0 | 0 | 23 | 2 | 0 | 0 | 3 | 0 | 0 | 28 |
| 04h | 0 | 0 | 15 | 1 | 0 | 0 | 4 | 1 | 0 | 21 |
| 05h | 0 | 0 | 15 | 2 | 1 | 0 | 1 | 0 | 0 | 19 |
| 06h | 0 | 0 | 20 | 1 | 0 | 0 | 6 | 0 | 0 | 27 |
| 07h | 0 | 0 | 15 | 0 | 0 | 0 | 6 | 0 | 0 | 21 |
| 08h | 0 | 0 | 3 | 2 | 5 | 0 | 1 | 0 | 0 | 11 |
| 09h | 0 | 0 | 0 | 0 | 4 | 0 | 1 | 0 | 0 | 5 |
| 10h | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 |

| Cratefall | S0 | S5 | tech | crit | media | NG | docs | rev | mrg | all |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 20h | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 3 |
| 21h | 1 | 1 | 3 | 0 | 0 | 15 | 2 | 0 | 0 | 22 |
| 22h | 0 | 0 | 8 | 1 | 1 | 1 | 5 | 1 | 0 | 17 |
| 23h | 0 | 0 | 7 | 0 | 0 | 1 | 2 | 0 | 0 | 10 |
| 00h | 0 | 0 | 7 | 0 | 1 | 10 | 7 | 0 | 0 | 25 |
| 01h | 1 | 0 | 2 | 0 | 0 | 1 | 2 | 1 | 0 | 7 |
| 02h | 0 | 0 | 4 | 0 | 1 | 4 | 1 | 0 | 0 | 10 |
| 03h | 0 | 0 | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 6 |
| 04h | 0 | 0 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 7 |
| 05h | 0 | 0 | 3 | 3 | 0 | 0 | 0 | 1 | 0 | 7 |
| 06h | 0 | 0 | 8 | 1 | 0 | 0 | 0 | 0 | 0 | 9 |
| 07h | 0 | 0 | 7 | 1 | 0 | 0 | 0 | 0 | 0 | 8 |
| 08h | 0 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 3 |
| 10h | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 |

Read: Brasscap's non-graphics work (round-1 systems: fights, quests,
dungeons, shops) is all before 02h; from 02h to 08h it is graphics and
write-ups only, then a media hour. Cratefall's non-graphics comes in
two bursts, 21h (the horse, the hoverboard, walkways, the ending) and
00h (the High Workings, job boards, the ranged HUD), with the Drowned
Locks at 02h; from 03h it is critic rounds and look fixes only.

## b. The finish line at base and head

| Check | Brasscap base | Brasscap head | Crate base | Crate head |
|---|---|---|---|---|
| Renderer (src) | WebGL | WebGPU | WebGL | WebGL |
| `ShaderMaterial` tokens/files | 51/23 | 57/25 | 37/19 | 37/19 |
| `new ShaderMaterial(`/files | 16/12 | 10/8 | 21/17 | 21/17 |
| `fragmentShader` | 16 | 10 | 46 | 48 |
| `onBeforeCompile`/files | 0/0 | 0/0 | 27/16 | 30/18 |
| Files on `three/tsl` or `/webgpu` | 0 | 8 | 0 | 0 |
| §4.1 rows in use, own column | 0 | 4 | 2 | 2 |
| Model files tracked/in `public/` | 0/0 | 0/0 | 24/22 | 23/21 |
| §5-extension files in `public/` | 0 | 2 | 177 | 172 |
| `art/` files (Blender `.py`) | 0 | 0 | 85 (60) | 86 (61) |
| Phone-queue runs in range | | 0 | | 0 |

**Renderer, desktop and phone.**

- Brasscap head: one `WebGPURenderer` for both tiers,
  `src/base/gfx.ts:519`; `?gl` forces its WebGL2 backend, otherwise
  the phone gets the WebGPU backend too. The phone tier has no
  screen-space passes (`screen: 'none'`), 4x multisampling, 12 lamps,
  a 40 m near shadow map every other frame plus the zone map
  (`pickTier`, `src/base/gfx.ts`). Base was `WebGLRenderer` in
  `src/render/gfx.ts:254` with its own GLSL post chain.
- Cratefall: `WebGLRenderer` at `src/gfx/renderer.ts:107` at both
  SHAs. The `WebGPURenderer` try lives only on the side branch
  `renderer-webgpu` (`c9ebd81`): 3 commits, 15 files, 1293 lines added,
  never merged; `327dd04` closes it.

**Hand-written shaders.**

- Brasscap's brief counted 51 `ShaderMaterial` tokens in 23 files; at
  head the same count is 57 in 25. Constructions fell from 16 to 10
  (8 files: `game/extras/batch.ts`, `game/lariat.ts`,
  `game/mobs/mobs.ts`, `game/rpg/props.ts`, `game/train.ts`,
  `game/vfx.ts`, `render/lit.ts`, `world/water.ts`). Their GLSL is
  still in the game files; on WebGPU it never runs. `src/base/ports.ts`
  registers a `ShaderPort` node material for every `ShaderMaterial`,
  recognises the shader by one of 10 source phrases and builds the
  look from nodes; an unmatched shader is drawn as nothing with a
  console warning. The new tokens are the shim and type references
  (`base/ports.ts`, `game/lens.ts`, `game/camera.ts`).
- Lit surfaces are `MeshStandardNodeMaterial` and
  `MeshPhysicalNodeMaterial` with node functions (`src/base/mat.ts`),
  which is §4.2's model.
- Cratefall is unchanged: 37 tokens in 19 files, 21 constructions, 30
  `onBeforeCompile` patches (27 at base) on `MeshStandardMaterial`.

**§4.1's table**, counted on the column of the renderer the room
runs. Brasscap head uses 4 of the 14 WebGPU pieces: stable
anti-aliasing (`TRAANode`), occlusion (`GTAONode`),
`ClusteredLighting` and the effects chain; it also imports
`BloomNode` and `FXAANode`. Not in use: `SunLight` or
`CSMShadowNode`, `LightProbeGrid`, `LightMapper`, `ssgi`, `ssr`,
`sss`, fog volumes, `dof` and `motionBlur`, compute particles,
meshlets. Cratefall uses 2 of the 14 WebGL pieces, `SunLight` and the
planar `Reflector`, at base and at head alike.

**§4.4, one base.** Brasscap's `src/base/` has 9 files and 15 imports
from outside it (`../render/*`, `../world/blocks`, `../world/layout`,
`../world/pois`, `../world/terrain`), so "nothing under the base
imports the room's game code" does not hold yet.

**§5, model files.**

- Brasscap shipped no model, image or sound file at base and ships
  two at head, `public/loading-d.jpg` and `public/loading-p.jpg`,
  baked from the game itself (`dbb07a4`, re-shot `93f1628` and
  `0ebc480`): the manual allows its own bakes.
- Cratefall ships 21 `.glb` at head (22 at base; Odell's unused model
  went in `68b3907`), 172 files with §5's extensions in `public/`
  (139 `.webp`, 3 `.hdr`, 4 `.ktx2`, 5 `.png`), loaded through
  `src/gfx/models.ts` and 5 named model paths in `src/`. Base to head
  under `public/models` and `art/`: 7 modified, 1 added
  (`art/people/clean_brows.py`), 3 deleted. The run edited the Blender
  pipeline rather than replacing it.

**Frame numbers recorded in the rooms.** None is from a phone.

- Brasscap, `docs/look/budget*.tsv`, headless desktop browser, 19
  golden lenses. Phone tier (402x874) before the cull work (`ba6cc08`):
  max 444 draws and 2.51M triangles; after (`653a65f`): max 299 draws
  and 1.02M triangles. Desktop: max 487 and 2.58M, then 412 and 1.65M.
  Worst p95 frame time 23.3 ms on the phone tier, which
  `docs/look/budget.md` says to read as a rough guide only. Ceilings
  set to 314 draws and 1,075,000 triangles (phone), 600 and 2,650,000
  (desktop). The manual's §3 plans the phone near 200 draws and 700k.
- Cratefall, `docs/LOOK.md` "Draw cost against the baseline", desktop
  browser at 402x874: 8 frames against `cc07981`, max 250 calls and
  1,141k triangles (storm beacon), calls within +3, triangles +0.9% to
  +4.6%; measured again after `b267ce8`: 7 frames, max 244 calls,
  triangles +0.8% to +7.0%. Its ceiling (§3) is 280 draws and 900k.
  Step 7 reads "not run: no phone to measure on".
- No commit in either range names the phone queue.

**References and the critic** (§6 steps 3 and 6).

- Brasscap's references are 46 images in `docs/look/target/`, "painted
  by codex from the golden frames" (`docs/LOOK.md`); Cratefall's are
  the 204 images under `docs/highland/targets`, unchanged in the run.
  The composites in Cratefall's `docs/media/remaster/` put a generated
  target beside its frames. §3 says references are real game frames
  and photographs, never generated images (D40).
- Brasscap golden rounds: r1 4.0, r2 4.64, r3 5.7, r4 4.9, r5 6.1, r6
  6.0, r7 5.5, r8 5.7 of 10 (`docs/LOOK.md` headings; 11 round folders
  in `docs/look/critic/`, r1 to r8 and play1 to play3). Play, round 3:
  5.8 desktop, 5.9 phone, 27 faults (`NEXT.md`).
- Cratefall: 38 rounds. Rounds 6 to 38 mark which of the five items
  are on the §8 hunt list: between 1 and 4 each, mean 2.97. No round
  named zero, so the done test (two zero rounds in a row) was never
  near.

### The 92 techniques

`P` present (the phone rung or better, in use), `p` partial, `-`
absent, `n` not for this room (its declared look has none: Brasscap's
one sunset has no night, rain or wet roads), `?` not judged. "Run" is
how many range commits carry the id.

| Room | P | p | - | n | ? |
|---|--:|--:|--:|--:|--:|
| Brasscap base | 6 | 48 | 31 | 5 | 2 |
| Brasscap head | 15 | 64 | 6 | 5 | 2 |
| Cratefall base | 13 | 56 | 7 | 0 | 16 |
| Cratefall head | 14 | 57 | 5 | 0 | 16 |

- Brasscap moved 32 ids a step; Cratefall 3 (F52 `-` to `p`, J83 `p`
  to `P`, L88 `-` to `p`). Brasscap touched 41 ids without moving
  them a step, Cratefall 27.
- Present at head by group, Brasscap: A 1, B 4, C 2, D 0, E 2, F 1,
  G 1, H 0, I 1, J 1, K 2, L 0. Cratefall: A 2, B 4, C 2, D 3, E 0,
  F 1, G 0, H 0, I 0, J 1, K 1, L 0.
- No room has L92 (a phone number beside every pass) or §4.1's
  reflections, lens or volume rows.
- Brasscap's own table of the 92 (`docs/LOOK.md`, "The manual's 92
  techniques") was written once, in `19a70a2` at 23:14, and not
  touched again; its loop table still reads critic round 1 and phone
  fit "Not started".

Brasscap:

| Id | Technique | Base | Head | Run | Where (head) |
|---|---|---|---|---|---|
| A1 | Style commitment | - | P | 2 | `docs/LOOK.md` |
| A2 | Hero frames | p | p | 0 | `tools/media/shots.js` |
| A3 | Time-of-day keys | n | n | 0 | `docs/LOOK.md` |
| A4 | Colour script | - | p | 6 | `docs/LOOK.md` |
| A5 | Reference numbers | - | p | 3 | `docs/look/target` |
| B6 | Linear wide-range | P | P | 0 | `base/gfx.ts` |
| B7 | Sun shadows | p | P | 1 | `base/light.ts` |
| B8 | Contact | - | p | 1 | `base/gfx.ts` |
| B9 | Occlusion on indirect | - | p | 3 | `base/gfx.ts` |
| B10 | Bounce light | p | p | 8 | `base/light.ts` |
| B11 | Tinted shadows | P | P | 10 | `base/light.ts` |
| B12 | Local lights | p | p | 9 | `base/light.ts` |
| B13 | Reflections | - | - | 3 |  |
| B14 | Light through thin | - | p | 1 | `base/mat.ts` |
| B15 | Cloud shadows | - | P | 1 | `base/light.ts` |
| C16 | One atmosphere model | p | p | 2 | `base/air.ts` |
| C17 | Aerial perspective | P | P | 7 | `base/air.ts` |
| C18 | Directed fog | P | P | 0 | `base/air.ts` |
| C19 | Clouds | p | p | 8 | `base/air.ts` |
| C20 | Night sky | n | n | 0 |  |
| C21 | Light in the air | p | p | 1 | `base/gfx.ts` |
| C22 | Weather table | p | p | 4 | `base/air.ts` |
| C23 | Rain, snow, drying | n | n | 0 |  |
| D24 | Three scales | - | p | 17 | `base/detail.ts` |
| D25 | No repeat | - | p | 1 | `base/mat.ts` |
| D26 | Wear with a cause | - | p | 6 | `base/mat.ts` |
| D27 | Material identity | - | p | 23 | `base/mat.ts` |
| D28 | Relief | - | p | 1 | `base/mat.ts` |
| D29 | Edges catch light | - | p | 1 | `world/props/joinery.ts` |
| D30 | Ground blends by cause | - | p | 11 | `base/mat.ts` |
| D31 | Wet surfaces | n | n | 0 |  |
| D32 | Decals and signs | p | p | 1 | `world/props/town.ts` |
| D33 | Windows with rooms | - | p | 2 | `world/props/town.ts` |
| E34 | Silhouette first | p | p | 1 | `world` |
| E35 | World laid out | p | p | 2 | `world/layout.ts` |
| E36 | Buildings by grammar | p | P | 3 | `world/props/town.ts` |
| E37 | Props from profiles | p | p | 9 | `world/props/joinery.ts` |
| E38 | Density | p | p | 3 | `world` |
| E39 | Terrain with history | p | p | 7 | `world/terrain.ts` |
| E40 | Ground takes a mark | - | - | 0 |  |
| E41 | Grass lit field | p | p | 2 | `world` |
| E42 | Ecosystem | p | P | 4 | `world` |
| E43 | Trees with volume | p | p | 3 | `world` |
| E44 | Wind with weight | p | p | 1 | `base/mat.ts` |
| E45 | Water | p | p | 2 | `base/ports.ts` |
| E46 | Far distance | p | p | 8 | `world/blocks.ts` |
| E47 | Interiors | p | p | 6 | `base/light.ts` |
| F48 | Bodies in code | P | P | 1 | `chars/humanoid.ts` |
| F49 | People as numbers | - | p | 1 | `chars/face.ts` |
| F50 | Head for close-up | - | p | 1 | `chars/head.ts` |
| F51 | Eyes | - | p | 1 | `chars/head.ts` |
| F52 | Face that acts | - | - | 0 |  |
| F53 | Skin hair cloth metal | - | p | 4 | `chars/garb.ts` |
| F54 | Character light | p | p | 4 | `base/mat.ts` |
| F55 | Cloth and hair move | p | p | 2 | `chars/humanAnim.ts` |
| F56 | Enemies designed | p | p | 1 | `chars/tin.ts` |
| F57 | Townsfolk | p | p | 5 | `game` |
| F58 | Crowds | n | n | 0 |  |
| G59 | Walk by distance | p | P | 4 | `chars/stride.ts` |
| G60 | Weight | p | p | 0 | `chars/humanAnim.ts` |
| G61 | Feet hands eyes on target | - | p | 1 | `game` |
| G62 | Blends never pop | p | p | 1 | `chars/humanAnim.ts` |
| G63 | Attack anatomy | p | p | 2 | `game` |
| G64 | Hit chain | p | p | 4 | `game/combat.ts` |
| G65 | Mass sets timing | p | p | 0 | `game` |
| G66 | Nothing idles frozen | p | p | 1 | `chars/humanAnim.ts` |
| G67 | Response | ? | ? | 0 |  |
| H68 | Telegraph grammar | p | p | 4 | `game` |
| H69 | Effects with a shape | p | p | 8 | `game/vfx.ts` |
| H70 | Particles | p | p | 4 | `base/ports.ts` |
| H71 | Heat glass shock | - | - | 0 |  |
| H72 | World answers | - | p | 2 | `game/vfx.ts` |
| H73 | Sound follows picture | p | p | 0 | `audio` |
| I74 | Spring arm | p | P | 7 | `game/camera.ts` |
| I75 | Composed follow | p | p | 3 | `game/camera.ts` |
| I76 | Shake as trauma | p | p | 0 | `game/camera.ts` |
| I77 | A real lens | - | - | 0 |  |
| I78 | Directed moments | p | p | 1 | `game` |
| J79 | Quiet HUD | p | p | 9 | `ui` |
| J80 | HUD in world's language | - | p | 5 | `ui` |
| J81 | Interface in motion | ? | ? | 0 |  |
| J82 | Feedback hierarchy | p | p | 4 | `ui` |
| J83 | First ten seconds | p | P | 6 | `ui` |
| K84 | Stable and sharp | p | P | 1 | `base/gfx.ts` |
| K85 | Exposure adapts | - | p | 3 | `base/gfx.ts` |
| K86 | Tone map and grade | P | P | 6 | `base/gfx.ts` |
| K87 | Bloom as a lens | p | p | 1 | `base/gfx.ts` |
| L88 | Budget first | - | p | 6 | `docs/look/budget.md` |
| L89 | One draw per kind | p | p | 12 | `world` |
| L90 | Half-res and history | - | p | 1 | `base/gfx.ts` |
| L91 | Governors and warm-up | p | p | 0 | `base/gfx.ts` |
| L92 | Measure on the phone | - | - | 2 |  |

Cratefall:

| Id | Technique | Base | Head | Run | Where (head) |
|---|---|---|---|---|---|
| A1 | Style commitment | P | P | 0 | `docs/LOOK.md` |
| A2 | Hero frames | P | P | 1 | `docs/golden/target` |
| A3 | Time-of-day keys | p | p | 0 | `world/environment.ts` |
| A4 | Colour script | p | p | 0 | `docs/LOOK.md` |
| A5 | Reference numbers | p | p | 0 | `docs/highland/targets` |
| B6 | Linear wide-range | P | P | 0 | `gfx/renderer.ts` |
| B7 | Sun shadows | p | p | 0 | `gfx/renderer.ts` |
| B8 | Contact | p | p | 0 | `gfx/contact.ts` |
| B9 | Occlusion on indirect | p | p | 0 | `gfx/obscurance.ts` |
| B10 | Bounce light | p | p | 4 | `gfx/lighting.ts` |
| B11 | Tinted shadows | P | P | 0 | `gfx/lighting.ts` |
| B12 | Local lights | P | P | 13 | `gfx/lighting.ts` |
| B13 | Reflections | p | p | 0 | `gfx/mirror.ts` |
| B14 | Light through thin | p | p | 0 | `gfx/foliage.ts` |
| B15 | Cloud shadows | P | P | 0 | `gfx/lighting.ts` |
| C16 | One atmosphere model | p | p | 0 | `gfx/sky.ts` |
| C17 | Aerial perspective | p | p | 1 | `gfx/sky.ts` |
| C18 | Directed fog | p | p | 0 | `gfx/sky.ts` |
| C19 | Clouds | p | p | 0 | `gfx/sky.ts` |
| C20 | Night sky | P | P | 0 | `gfx/sky.ts` |
| C21 | Light in the air | p | p | 0 | `gfx/renderer.ts` |
| C22 | Weather table | p | p | 0 | `world/vista/weather.ts` |
| C23 | Rain, snow, drying | P | P | 0 | `gfx/rain.ts` |
| D24 | Three scales | P | P | 2 | `gfx/surface.ts` |
| D25 | No repeat | p | p | 4 | `gfx/surface.ts` |
| D26 | Wear with a cause | p | p | 7 | `gfx/surface.ts` |
| D27 | Material identity | p | p | 6 | `gfx/material.ts` |
| D28 | Relief | p | p | 1 | `gfx/textures.ts` |
| D29 | Edges catch light | p | p | 1 | `gfx/geo.ts` |
| D30 | Ground blends by cause | p | p | 3 | `world/dressing/ground.ts` |
| D31 | Wet surfaces | P | P | 0 | `gfx/rain-cover.ts` |
| D32 | Decals and signs | P | P | 2 | `gfx/decals.ts` |
| D33 | Windows with rooms | ? | ? | 0 |  |
| E34 | Silhouette first | p | p | 0 | `world` |
| E35 | World laid out | p | p | 0 | `world/layout.ts` |
| E36 | Buildings by grammar | p | p | 0 | `world/town.ts` |
| E37 | Props from profiles | p | p | 5 | `world/pieces.ts` |
| E38 | Density | p | p | 4 | `world/dressing.ts` |
| E39 | Terrain with history | p | p | 17 | `world/terrain.ts` |
| E40 | Ground takes a mark | - | - | 0 |  |
| E41 | Grass lit field | p | p | 0 | `world/grass.ts` |
| E42 | Ecosystem | p | p | 0 | `world/flora.ts` |
| E43 | Trees with volume | p | p | 0 | `world/trees.ts` |
| E44 | Wind with weight | p | p | 0 | `gfx/foliage.ts` |
| E45 | Water | p | p | 0 | `gfx/vat-water.ts` |
| E46 | Far distance | p | p | 7 | `world/vista/ranges.ts` |
| E47 | Interiors | p | p | 0 | `gfx/interior-reflections.ts` |
| F48 | Bodies in code | - | - | 2 | `gfx/models.ts` |
| F49 | People as numbers | - | - | 0 |  |
| F50 | Head for close-up | p | p | 5 | `art/people/head.py` |
| F51 | Eyes | p | p | 10 | `gfx/models.ts` |
| F52 | Face that acts | - | p | 14 | `entities` |
| F53 | Skin hair cloth metal | p | p | 1 | `gfx/modelgrain.ts` |
| F54 | Character light | P | P | 5 | `gfx/material.ts` |
| F55 | Cloth and hair move | ? | ? | 0 |  |
| F56 | Enemies designed | p | p | 0 | `public/models` |
| F57 | Townsfolk | ? | ? | 0 |  |
| F58 | Crowds | - | - | 0 |  |
| G59 | Walk by distance | ? | ? | 0 |  |
| G60 | Weight | ? | ? | 0 |  |
| G61 | Feet hands eyes on target | ? | ? | 0 |  |
| G62 | Blends never pop | ? | ? | 0 |  |
| G63 | Attack anatomy | ? | ? | 0 |  |
| G64 | Hit chain | ? | ? | 0 |  |
| G65 | Mass sets timing | ? | ? | 0 |  |
| G66 | Nothing idles frozen | ? | ? | 0 |  |
| G67 | Response | ? | ? | 0 |  |
| H68 | Telegraph grammar | p | p | 2 | `gfx/vfx/tells.ts` |
| H69 | Effects with a shape | p | p | 0 | `gfx/fx.ts` |
| H70 | Particles | p | p | 0 | `gfx/fx.ts` |
| H71 | Heat glass shock | ? | ? | 0 |  |
| H72 | World answers | p | p | 0 | `gfx/vfx/debris.ts` |
| H73 | Sound follows picture | p | p | 0 | `core/audio` |
| I74 | Spring arm | p | p | 2 | `core/camocc.ts` |
| I75 | Composed follow | p | p | 2 | `core/camera.ts` |
| I76 | Shake as trauma | p | p | 0 | `core/camera.ts` |
| I77 | A real lens | ? | ? | 0 |  |
| I78 | Directed moments | p | p | 1 | `world/vista/cinematics.ts` |
| J79 | Quiet HUD | p | p | 4 | `ui` |
| J80 | HUD in world's language | p | p | 0 | `ui/tokens.css` |
| J81 | Interface in motion | ? | ? | 0 |  |
| J82 | Feedback hierarchy | ? | ? | 0 |  |
| J83 | First ten seconds | p | P | 2 | `ui/loading.css` |
| K84 | Stable and sharp | p | p | 0 | `gfx/renderer.ts` |
| K85 | Exposure adapts | p | p | 0 | `gfx/renderer.ts` |
| K86 | Tone map and grade | P | P | 0 | `gfx/renderer.ts` |
| K87 | Bloom as a lens | p | p | 0 | `gfx/renderer.ts` |
| L88 | Budget first | - | p | 2 | `docs/LOOK.md` |
| L89 | One draw per kind | p | p | 0 | `world/chunks.ts` |
| L90 | Half-res and history | p | p | 0 | `gfx/obscurance.ts` |
| L91 | Governors and warm-up | p | p | 0 | `gfx/renderer.ts` |
| L92 | Measure on the phone | - | - | 1 |  |

## c. Churn and reverts

Neither room has a `git revert` commit. Putting back happened inside
ordinary commits and in the look docs.

**Most-touched source files** (commits, gross lines added plus
removed over the range, net lines base to head):

| Room | File | Commits | Gross | Net |
|---|---|--:|--:|--:|
| Brasscap | `src/base/mat.ts` | 54 | 1040 | 650 |
| Brasscap | `src/base/light.ts` | 30 | 640 | 510 |
| Brasscap | `src/base/gfx.ts` | 29 | 731 | 539 |
| Brasscap | `src/base/air.ts` | 24 | 543 | 319 |
| Brasscap | `src/game/rpg/rpg.ts` | 14 | 288 | 256 |
| Cratefall | `src/entities/humanoid/rig.ts` | 26 | 231 | 95 |
| Cratefall | `src/gfx/models.ts` | 13 | 103 | 75 |
| Cratefall | `src/world/terrain.ts` | 13 | 167 | 107 |
| Cratefall | `src/world/vault.ts` | 11 | 308 | 272 |
| Cratefall | `src/world/vista/beyond.ts` | 11 | 105 | 91 |

- Brasscap touched 162 source files, 34 of them five times or more;
  Cratefall 99 and 12. Gross over net stays at 1.7 or under in
  Brasscap's top ten: the work piles up rather than thrashes. The
  outlier is Cratefall's `rig.ts`, the residents' face poses, at 2.4.
- Most-touched areas by file touches: Brasscap `src/game` 171,
  `src/world` 165, `src/base` 160; Cratefall `docs` 185, `src/world`
  120, `src/entities` 37, `art/people` 13.

**Back and forth on one system** (subject keywords over graphics
commits only, in order; the script prints the SHAs):

- Brasscap clouds, 8 commits: torn bars `a853459`, then puffs "where
  it was long smeared bars" `f1c45aa`, wisps `24d79dd`, bars again
  "instead of round blots" `eeddb8d`, `e852405`, cumulus lobes
  `04964aa`, "never lobe by lobe" `84ea99a`, more cover `e27485a`.
- Brasscap shade and fill colour, 8: more violet `865f513`, lavender
  fill `06d051c` and `d8bc506`, then "warm stone, not violet ...
  instead of magenta" `82968c7`, warmer `57ba07b`.
- Brasscap Mother Lode silver, 14, from `a1a8b1b` to `db69f88`
  (saturated blue to "ice" `5b82036`, then "greyer and duller"
  `ea6d08d`). Wheel ruts, 5: added `b0b7849`, `b3ee248`, then "half
  as dark" `4e4ee9e`. Rock blocks and beds, 8 `Base:` commits from
  `793a98f` to `ef0a4fe`.
- Brasscap's two put-backs: `79aff41` (the saguaro arm of `3700819`
  had moved every plant in the world) and `4e4ee9e` (the ruts).
- Cratefall faces, 34 commits from `25beaea` to `acd6085`; smile, 5:
  `aee00c0` (tried, no), `f95aae0`, `9bd382c`, "the fuller smile is
  back" `947bdd6`, one-sided `8a4b08e`. Cliffs, rock and far land, 22,
  from `298fc23` to `3d063b1`. Board-park lights, 6.
- Cratefall subjects that say so: `7623ea8` slag spills reverted,
  `703f518` far range put back, `89da212` parted lips reverted,
  `aee00c0` two tries both no, `947bdd6` smile back, `327dd04`
  renderer abandoned.

**Cratefall's experiment ledger** (`docs/LOOK.md`, "Experiments, one
line each"): 108 at head, 2 of them already there at base. Verdicts:
53 Yes, 43 Partly, 12 No; 11 say reverted or put back (1, 11, 12, 13,
27, 79, 80, 81, 84, 90, 100). 34 are about faces, eyes and heads (14
Yes, 16 Partly, 4 No) and 27 about rock, cliffs and far land.
Experiments 1 to 10 paid off 7 times in 10; 11 to 108 paid off 46
times in 98.

## d. Before and after pairs

Brasscap re-shot its media set (57 files changed under
`docs/media/golden`). Its `before` is identical to `68fa9c3`, the
board's "before" in `NEXT.md` (0 golden files differ). Each lens also
has a target painting at head, for the board only. Desktop view
unless marked; all paths exist (the script checks each).

```
git show 390b2ef:docs/media/golden/main-street-d.jpg   # before
git show 55cc218:docs/media/golden/main-street-d.jpg   # after
git show 55cc218:docs/look/target/main-street-d.jpg    # target
# same three paths for: high-rim-d, canyon-d, mission-d, lazy-k-d,
# mother-lode-d, storm-d, main-street-p (phone)
```

Cratefall never re-shot `docs/media/golden` (0 files changed). Its
"after" is the run's own composites in `docs/media/remaster/` (97 new
files), each one camera with its before in the left panel. Two of them
are golden hero frames and pair with the base golden:

```
git show 0386cf2:docs/media/golden/now/02-first-frame-p.jpg
git show f565b75:docs/media/remaster/arrival-target-before-now.jpg
git show 0386cf2:docs/media/golden/now/06-town-night-p.jpg
git show f565b75:docs/media/remaster/town-night-target-before-now.jpg
# composites, before inside:
git show f565b75:docs/media/remaster/skyline-before-after.jpg
git show f565b75:docs/media/remaster/cast-faces-before-after.jpg
git show f565b75:docs/media/remaster/odell-head-before-after.jpg
git show f565b75:docs/media/remaster/ridge-end-before-after.jpg
git show f565b75:docs/media/remaster/vault-rooms-before-after.jpg
git show f565b75:docs/media/remaster/attacker-marked-before-after.jpg
```

The two `*-target-before-now` files are target, before and now, left
to right; the target is a generated painting.

## e. Ten findings for the manual, ranked

1. **Stage 0 split the two runs, and its done tests were not met in
   either.** Brasscap moved the whole game to `WebGPURenderer` fast:
   spike `7110063` at 21:13, the whole game behind a flag `e93e78c` at
   21:41, the default `abd4b27` at 22:40; the old frame went at 02:01
   to 02:06 (`4c9e1c1`, `f2d29da`, `1f70a8f`). Cratefall spiked
   (`03efee8`), built 3 commits on a branch that never merged
   (`c9ebd81`), and closed it (`327dd04` at 01:09, the owner's call):
   head is still `WebGLRenderer` with 37 tokens in 19 files. Even
   Brasscap uses 4 of §4.1's 14 pieces, and its `src/base/` imports 15
   times from game code (§4.4).
2. **"Replace every hand-written shader" was met by a shim, not a
   rewrite.** Brasscap's 10 remaining `ShaderMaterial` constructions
   keep their GLSL and are redrawn by `ShaderPort`, which matches 10
   source phrases and draws any other shader as nothing
   (`src/base/ports.ts`). The brief's own count rose from 51 to 57.
   A count-based done test cannot tell this from a rewrite.
3. **Nobody measured a phone.** 0 commits in either range name the
   phone queue. Brasscap's numbers are a headless desktop browser at
   402x874 (`docs/look/budget.md`): 299 draws and 1.02M triangles at
   worst after the cull work (`653a65f`), against §3's plan of about
   200 and 700k. Cratefall's step 7 says "no phone to measure on"; its
   storm frame draws 1,141k triangles against a 900k ceiling. §6 step
   7, L92 and §4.1's "phone is measured" stayed open.
4. **Cratefall's §5 went backwards in kind.** 11 commits edited the
   Blender pipeline or shipped `.glb` files (`49fd931`, `f95aae0`,
   `41156d2`, `3762a1e` and others); `art/` grew from 85 to 86 files
   (`art/people/clean_brows.py`); 21 `.glb` and 172 files with §5's
   extensions still ship. The faces work, the largest single topic,
   was done on Blender models although §10 says Cratefall's remaster
   rebuilds characters in code. Brasscap was already model-free and
   stayed so; its 2 shipped JPEGs are its own bakes (`dbb07a4`).
5. **The critic loop was the run in Cratefall and it never
   converged.** 38 rounds (38 commits add one); marked rounds named
   1 to 4 hunt-list items each (mean 2.97 of 5), never zero, so the
   done test of two zero rounds in a row was out of reach. 34 of the
   108 experiments were on faces, eyes and heads, nearly all Odell's;
   F52 alone carries 14 commits and `rig.ts` churned at 2.4 gross per
   net line. The yield fell: 7 of the first 10 experiments paid off,
   46 of the next 98.
6. **Brasscap's critic scores did not climb steadily.** Golden rounds
   went 4.0, 4.64, 5.7, 4.9, 6.1, 6.0, 5.5, 5.7; play round 3 is 5.8
   and 5.9 with 27 faults (`NEXT.md`). Rounds 5 to 8 stay between 5.5
   and 6.1 while 8 cloud commits, 8 shade-colour commits and 14 Mother
   Lode commits went back and forth (section c). The manual's stop
   rule (two rounds that do not move the board mean a new approach)
   would have fired around round 6 (`d219f66`).
7. **References were generated images, against §3.** Brasscap painted
   46 targets with codex (`9b6d201`, `6bf1e44`; "painted by codex" in
   `docs/LOOK.md`) and tuned colours to them: `6446f0d` "measured
   against the paintings", `f959629` and `bb56412` "as the paintings
   have them". Cratefall's composites carry a generated target panel.
   §3 and D40 allow only real game frames and photographs.
8. **Effort followed the manual's room notes in Brasscap, not in
   Cratefall.** Brasscap's weakest groups D, E and F got 92 of 203
   look commits. Cratefall's A, C, E, G and I got 1, 1, 16, 0 and 2
   of its 71, so motion (G) got nothing, while F took 30 (faces).
   Brasscap touched 73 of 92 ids and moved 32 a step, but only 15 are
   present at head, and group D, its most worked (48 commits), has
   none present.
9. **About a quarter of Cratefall's night was not graphics.** 32 of
   135 commits (23.7%) are gameplay: the hoverboard `9c72dee`, the
   High Workings `de9fe78`, the Drowned Locks `c75f83b`, job boards
   `ed1fe83`. Brasscap's 28 (8.3%) all land before 02h. Docs are 15%
   in both rooms (49 and 20).
10. **The proof step ended unevenly.** Brasscap re-shot every still,
    clip and trailer in its last hour (`65a02b2` to `5b876b6`, 449
    media file changes in the range) and baked its look dials
    (`7529fb3`). Cratefall left `docs/media/golden` untouched and its
    proof is 97 per-experiment composites. Neither board is signed,
    and Brasscap's own 92-technique table was last written at 23:14
    (`19a70a2`), so its look doc does not say what the night built.
