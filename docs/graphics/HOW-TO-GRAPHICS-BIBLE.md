# How to make a three.js world look top tier

> Written by: Claude (Opus), from the code of two remastered clean
> rooms and the research in `reference/`. Plan:
> [the graphics bible plan](../plans-jake/CLEANROOM-SAGA/2026-12-03-opus-graphics-bible-PLAN.md).

> **State:** draft, 2026-12-03. Being written area by area (GB1 to
> GB11); sections marked *to write* are empty. Replaces
> `REMASTER-MANUAL.md` when done.

The bar, Jake, 2026-11-11: *"feel like a real PS5 game polished, 60 fps
running full feature, full graphics quality in the browser."* Each
room keeps its own art style (its `docs/LOOK.md`); this file is
technique, not a look. Target: three.js 0.187, `WebGPURenderer` with
its WebGL2 path, desktop and an iPhone 17 Pro at 60 fps.

## How to read this

1. Read **the ten laws** below. They are the whole of the lesson in
   one screen.
2. Before building an area, read **that area's section whole**, then
   write a read receipt at the top of the room's `docs/LOOK.md`: for
   each technique you will build, the entry name, the API and the
   values you start from. No receipt, no build.
3. A lane brief carries its area's section pasted in, not a link.
4. For depth beyond an entry, its *Source* line points into
   `reference/` (the ladders, the three.js notes, the games).

Every entry says where it stands in our rooms:

- **Proven**: built in a room, kept at head, and the frames, the
  critic and the blind re-review agree it helped. Code is from the
  room at the cited SHA.
- **Failed**: built and it did not help, or made things worse. The
  entry says why, so you build the thing that works instead.
- **Untried**: no room has built it. API, rung and cost only; no code
  until a room proves it.

The evidence: Brasscap Mesa (`55cc218`, a sunset Western, moved to
`WebGPURenderer`) and Cratefall (`f565b75`, a wet industrial town on
`WebGLRenderer`), remastered overnight 2026-12-02. Their ledgers, with
every entry's full text, are
[techniques-brasscap.md](../plans-jake/CLEANROOM-SAGA/support/remaster-audit/techniques-brasscap.md)
and
[techniques-cratefall.md](../plans-jake/CLEANROOM-SAGA/support/remaster-audit/techniques-cratefall.md);
the verdict on all 92 of the old manual's techniques is
[technique-audit.md](../plans-jake/CLEANROOM-SAGA/support/remaster-audit/technique-audit.md).

## The ten laws

1. **Shape lives in the mesh; shaders do light and material.** A tilted
   normal casts no shadow and changes no silhouette. Brasscap's rock
   relief in the shader was named in all eight critic rounds and its
   look score fell 8 to 7; Cratefall's far range as a real mesh ended
   "flat painted card". Ledges, outcrops, far peaks and rubble are
   geometry.
2. **Fix the function, not the dressing.** Cratefall's critics named
   "facets and planes" in 20 rounds; a 20 m ridge in the height function
   was the cause, and one edit to it (with a denser far mesh) ended the
   complaint. Its faces were judged for 30 rounds on masks 2 cm off.
   Before a third fix on one fault, open a debug view (normals, light
   only, masks) and find the cause in code.
3. **Light first, colour last, and never to a painting's RGB.**
   Brasscap's shade colour swung violet to warm over eight commits
   because the ambient was eleven ad hoc terms tuned frame by frame.
   Set the key, the sky and the fill as physical light; grade once at
   the end.
4. **Construct, don't hope noise finds a shape.** Clouds read only
   when built as lobes on a level base, lit by thickness toward the
   sun, after eight commits of noise. Value noise and hashed grids show
   their lattice; warp the domain first.
5. **Detail must be several pixels at the distance you ship.** Grain
   attributes, far scrub dots and wear marks sat below a pixel at the
   game's cameras and moved nothing. Cratefall's ground zones at 10 to
   100 m worked where 150 flat floor props showed nothing.
6. **On `WebGPURenderer` the lever is draw count.** A draw costs two to
   three times the processor time of the old renderer. Every frame-
   time win in Brasscap came from fewer draws: batching, far blocks,
   shadow tiers redrawn only when they must be.
7. **Bake what does not move.** Lamp pools baked into the existing
   lamp map cost zero draws and made night yards tell apart; sky
   visibility and vertex AO are bakes. Spend the frame on what moves.
8. **One atmosphere for everything.** Fog, aerial perspective, sky
   and the far land read one function, so the haze has no ruled edge
   and the far hills take the sky's colour. A storm as one colour
   mixed into all of it is mud.
9. **Emitters are lamps, not neon.** Bloom tight and high (threshold
   1.15, strength 0.22 in Brasscap); emitter colours bounded; a
   brightest point in every frame.
10. **Every tier shows every read.** Brasscap's phone drew no rock for
    five commits because a pass asked for a target the phone tier does
    not have, and the phone has no GTAO, so no contact shadow. Shoot
    the phone tier with every change, not only desktop.

## An entry

Each technique has these parts, in this order:

- **Look**: what it buys, in picture terms.
- **API**: the three.js 0.187 classes and functions, on
  `WebGPURenderer` and on its WebGL2 path.
- **Code**: the core, from the room that proved it (proven entries
  only), with its file and SHA.
- **Values**: the numbers that made it look right.
- **Cost**: draws, triangles, milliseconds; measured, or marked
  *estimate*.
- **Status**: proven, failed or untried, with the evidence.
- **Trap**: what went wrong last time.
- **Source**: where in `reference/` to read further.

## Index

| Area | Section | Old ids |
|---|---|---|
| Render base, phone | [1](#1-render-base-budget-and-the-phone) | L |
| Light | [2](#2-light) | B |
| Atmosphere and sky | [3](#3-atmosphere-and-sky) | C |
| Surfaces | [4](#4-surfaces) | D |
| Form, terrain, far distance | [5](#5-form-terrain-and-far-distance) | E |
| Vegetation and water | [6](#6-vegetation-and-water) | E |
| Characters | [7](#7-characters) | F |
| Motion | [8](#8-motion) | G |
| Effects and camera | [9](#9-effects-and-camera) | H, I |
| The image and the HUD | [10](#10-the-image-and-the-hud) | K, J |
| Running a remaster | [11](#11-running-a-remaster) | A, §6 |

## 1. Render base, budget and the phone

The frame everything else sits on. Brasscap moved to
`WebGPURenderer` in one evening and shipped on it; Cratefall's port
stalled on its data and stayed on `WebGLRenderer`. Both paths are
here.

### 1.1 `WebGPURenderer` with a node post chain

- **Look**: the top rungs three.js ships (TRAA, GTAO, node bloom,
  clustered lights, `fogNode`) in one renderer for both tiers.
- **API**: `THREE.WebGPURenderer` from `three/webgpu`,
  `forceWebGL` for its WebGL2 path; `THREE.RenderPipeline` with a TSL
  `outputNode`; `pass`, `mrt`, `ao`, `traa`, `bloom`, `fxaa` from
  `three/tsl` and `three/addons/tsl/display/`.
- **Code** (Brasscap `src/base/gfx.ts`, `55cc218`):

```ts
const renderer = new THREE.WebGPURenderer({ canvas, antialias: false,
  forceWebGL: q.has('gl'), powerPreference: 'high-performance' });
await renderer.init();
renderer.toneMapping = THREE.NoToneMapping; // tone map once, in the graph
renderer.shadowMap.enabled = true;
if (tier.clustered) renderer.lighting = new ClusteredLighting(256, 32, 24, 32);
scene.backgroundNode = skyBackground();
scene.fogNode = Fn(() => {               // aerial perspective everywhere
  const f = fogAmount(positionWorld, cameraPosition);
  return vec4(mix(output.rgb, f.rgb, f.a), output.a);
})();
const pipeline = new THREE.RenderPipeline(renderer);
const scenePass = pass(scene, camera,
  tier.screen === 'none' ? { samples: tier.samples } : {});
// ... occlusion and TRAA (sections 2 and 10) ...
const glow = bloom(hdr, 0.22, 0.7, 1.15);
pipeline.outputNode = graded(1);
```

- **Values**: tone mapping off on the renderer and done once at the
  end of the graph; `antialias: false` (AA is TRAA or MSAA in the
  pass); clustered lighting 256 lights in 32×24×32 cells on desktop.
- **Cost**: Main Street 1440×900: 944 draws at 9.0 ms CPU for the
  render call against 3.3 ms on the old `WebGLRenderer`; after the
  draw work of 1.4, 2.7 to 3.6 ms and 60 fps in a headless desktop
  browser. Never timed on a phone.
- **Status**: proven (Brasscap: spike `7110063`, whole game
  `e93e78c` 28 minutes later, default `abd4b27`; re-review light score
  7 → 8).
- **Trap**: a draw costs two to three times the CPU of the old
  renderer. The first spike redrew four cascades every frame with a
  depth prepass: 4,810 draws, 27 ms. Plan the draw count before the
  effects.
- **Source**: `reference/threejs-ecosystem.md` §1.5;
  `reference/max-ladders.md` §20.

### 1.2 Two tiers chosen once

- **Look**: the desktop gets every screen pass; the phone keeps the
  six reads (light, scale, air, weight, no breaks, choice) with fewer
  passes.
- **API**: a plain config object read by every system; `pass()` with
  `samples` for MSAA on the phone; `?tier=` to force one.
- **Code** (Brasscap `src/base/gfx.ts:57`):

```ts
export function pickTier(): Tier {
  const small = Math.min(innerWidth, innerHeight) < 600;
  const phone = q.get('tier') ? q.get('tier') === 'phone' : isTouch && small;
  if (phone) return { name: 'phone', maxDpr: 2,
    shadows: [
      { radius: 40, size: 2048, every: 2, bias: -0.0004, normalBias: 0.06 },
      { radius: 0, size: 2048, every: 0, bias: -0.0006, normalBias: 0.6 },
    ],
    screen: 'none', samples: 4, lamps: 12, clustered: false };
  return { name: 'desktop', maxDpr: 2,
    shadows: [
      { radius: 24, size: 2048, every: 1, bias: -0.0003, normalBias: 0.04 },
      { radius: 100, size: 2048, every: 5, bias: -0.0004, normalBias: 0.14 },
      { radius: 0, size: 4096, every: 0, bias: -0.0006, normalBias: 0.45 },
    ],
    screen: 'one', samples: 4, lamps: 48, clustered: true };
}
```

- **Values**:

| Setting | Phone | Desktop |
|---|---|---|
| Screen passes | none | one (MRT normal, velocity) |
| AA | MSAA 4, then FXAA | TRAA |
| Near shadow | 40 m, every 2nd frame | 24 m every frame, 100 m every 5th |
| Zone shadow | 2048, drawn once | 4096, drawn once |
| Point lights | 12, plus a baked pool map | 48, clustered |
| GTAO, shafts | off | on |
| Far rock | simplified 0.15 / 0.3 m | full |

- **Cost**: phone tier at 402×874, dpr 2: worst lens 299 draws and
  1.02M triangles; desktop worst 412 draws, 1.65M. Ceilings set in
  the room's `budget:check`: phone 314 draws and 1.075M triangles,
  desktop 600 and 2.65M.
- **Status**: proven on desktop (Brasscap); the phone tier was only
  ever shot in a desktop browser at phone size. Jake's iPhone 17 Pro
  baseline on the old renderer: 58 to 60 fps at 671k triangles and
  184 draws.
- **Trap**: the phone tier is a second picture. Brasscap's phone drew
  no rock for five commits because the rock's `mrtNode` named a
  `normal` target the phone's pass does not have (fixed `63fa983`),
  and the phone has no GTAO, so it has no contact shadow (section 2.4).
  Guard every MRT output with the tier and shoot the phone with every
  change.

### 1.3 Materials as node materials

- **Look**: one lit material for the whole world, so light, fog and
  shadow behave the same on everything.
- **API**: `MeshStandardNodeMaterial` with `colorNode`,
  `roughnessNode`, `emissiveNode`, `positionNode` (wind), `maskNode`;
  `uniform(...).onRenderUpdate(...)` for values the game writes each
  frame; on the WebGL path, `MeshStandardMaterial` with named
  `onBeforeCompile` patches.
- **Code**: Brasscap kept its old `makeLit()` API and swapped the
  factory behind it (`src/base/gfx.ts:528`):

```ts
litBase.make = litNode; // makeLit() now returns a MeshStandardNodeMaterial
```

  `litNode` (`src/base/mat.ts`) builds the node material and keeps
  `m.uniforms` so game code still writes tint, flash and opacity.
- **Values**: none of its own; it is the carrier for sections 2 to 5.
- **Cost**: none measured apart from 1.1.
- **Status**: proven (Brasscap, the whole game in about 30 minutes,
  `7110063` to `e93e78c`).
- **Trap**: a TSL variable set with `toVar()` in `colorNode` does not
  reach `emissiveNode` or `metalnessNode`: Brasscap's vein light read
  zero and had to be recomputed (entry 41). Compute a shared value in
  a plain `Fn` and call it from each node.
- **Source**: `reference/threejs-ecosystem.md` §1.

### 1.4 Fewer draws: blocks, a phone LOD, bone-sphere culling

- **Look**: none, by design; it buys the frame time the rest spends.
- **API**: static pieces merged into 100 m and 200 m blocks drawn as
  one index range past 75 m and 150 m; three's bundled
  `MeshoptSimplifier` for the phone's far rock; a bounding sphere
  round a skinned body's bones for culling.
- **Code** (Brasscap `src/world/terrain.ts:178`):

```ts
const [out] = S.simplify(idx, pos, 3, 0, err,
  ['LockBorder', 'ErrorAbsolute']);
geo.setIndex(new THREE.BufferAttribute(out, 1));
geo.setDrawRange(0, Infinity);
```

- **Values**: blocks at 100 and 200 m (a 600 m level was a wash and
  was removed); simplify error 0.15 m past 75 m, 0.3 m past 150 m,
  borders locked.
- **Cost**: Main Street desktop 1,179 → 601 draws (triangles ×1.41);
  phone, all 19 lenses together, 6,534 → 4,240 draws and 31.26M →
  10.25M triangles.
- **Status**: proven (Brasscap `b427d08`, `f96fd86`, `f463ddb`,
  `72a6643`).
- **Trap**: a block drawn whole is drawn even when half is off
  screen, so draws halve and triangles rise. On `WebGPURenderer` that
  trade is right; on the WebGL path, measure.
- **Source**: `reference/max-ladders.md` §20.

### 1.5 Warm-up that compiles what the frame uses

- **Look**: no hitch on the first spell or the first view of a new
  material.
- **API**: `renderer.compileAsync`, overridden.
- **Code** (Brasscap `src/base/gfx.ts:269`):

```ts
// three's warm-up compiles for the canvas, which this frame never draws
// the scene to; drawing one whole frame compiles what is used.
renderer.compileAsync = async () => {
  this.adopt();
  this.pipeline.render();
};
```

- **Status**: proven (Brasscap).
- **Trap**: with a `RenderPipeline`, three's own `compileAsync`
  compiles for the wrong target and the first real frame still
  stalls.

### 1.6 Old `ShaderMaterial`s: a bridge, never a home

- **Look**: the game runs on the new renderer the same evening,
  before every effect is ported.
- **API**: `renderer.library.addMaterial(ShaderPort,
  'ShaderMaterial')`: when the renderer meets a `ShaderMaterial` it
  builds a `NodeMaterial` subclass instead, which recognises the
  shader by a phrase in its GLSL and rebuilds it in TSL.
- **Code** (Brasscap `src/base/ports.ts:209`):

```ts
const PORTS: [string, Port][] = [
  ['tBed', river],
  ['vC.rgb * vC.a', vertexGlow],
  // ...
];
class ShaderPort extends THREE.NodeMaterial {
  setup(builder) {
    const src = (this.fragmentShader ?? '') + (this.vertexShader ?? '');
    const hit = PORTS.find(([k]) => src.includes(k));
    if (hit) hit[1](this, this.uniforms ?? {});
    else { console.warn('base: no port ...'); nothing(this, {}); }
    return super.setup(builder);
  }
}
```

- **Status**: proven as a bridge, failed as a home. After the old
  renderer was deleted, new effects were still written as GLSL
  strings that never run (`8ab0bf3`); ten remain at head.
- **Trap**: an unmatched shader draws as nothing, silently, in a
  still frame. Port each effect into its own file as nodes and delete
  its GLSL in the same commit; make an unknown shader an error, not
  an empty draw.

### 1.7 Porting traps, from both rooms

Each cost a room hours; each has a fix.

- **Points are one pixel on WebGPU.** Every `Points` cloud becomes an
  instanced quad mesh reading the same buffers.
- **MRT blending.** Only the colour target blends unless told:
  `targets.setBlendMode('normal', new THREE.BlendMode(
  THREE.MaterialBlending))`. Without it every puff of dust overwrote
  the normal under it and GTAO drew each puff as a dark disc.
- **`positionLocal` on an `InstancedMesh`** already includes the
  instance matrix; use `positionGeometry` for the raw shape.
- **Reversed `smoothstep` edges are undefined in WGSL.** Write
  `1 - smoothstep(a, b, x)`.
- **Screen-derivative flat shading** loses precision 30 km out on the
  phone; give the far mesh its normal.
- **Instanced counts are sized on first draw.** Keep a fixed count
  and hide spares at scale 0.
- **`// @ts-nocheck` on the base** lets a missing TSL import pass
  `tsc` and fail at runtime. Keep the base type-checked.
- **Freed CPU arrays** (Cratefall). A chunk system that frees vertex
  arrays after WebGL uploads them hands WebGPU empty buffers: 538
  chunks drew nothing and the page hung over 100 s. Keep the CPU
  copies, or rebuild them, before porting.
- **Integer and float positions in one pipeline** (Cratefall). three's
  WebGPU path keys a program by attribute name and size, not type;
  short-integer chunk positions and float positions shared a program
  and every frame failed validation. Give each type its own attribute
  name or material.
- **No RGB8 textures, no 2× MSAA on WebGPU.** Keep RGBA copies; use 4
  samples.

### 1.8 The WebGL path, when the port is not this session's

- **Look**: the room keeps improving on `WebGLRenderer` while the port
  waits.
- **API**: `MeshStandardMaterial` with named `onBeforeCompile`
  patches; three's `EffectComposer` passes for post.
- **Status**: Cratefall stayed here (`327dd04`). Its port was sized at
  18 to 22 sessions: 123 programs, a 388-line world material of
  `onBeforeCompile`, about 600 lines spliced into three's lighting
  chunks, 37 `ShaderMaterial`s.
- **What to do first**, from Cratefall's branch (`c9ebd81`):
  1. Fix the data (the two traps above) before touching the renderer.
  2. Turn every `.replace()` on a three chunk into a named GLSL
     function in one module; that list is the port's checklist.
  3. Port the lighting as a `PhysicalLightingModel` subclass in TSL,
     not as patches (inference: the branch did not get this far).
  4. Use 1.6's bridge for the hand-written materials meanwhile.
- **Cost**: desktop CPU of the render call on the branch was the same
  or lower than WebGL (town 2.0 against 2.2 ms; gate 5.6 against
  5.8 ms). GPU time and the phone were never measured.

### 1.9 Untried here

- **Measure on the phone** (old L92): no number in either room came
  from a phone. The phone queue is
  `src/scripts/memory/iphone/phone-queue.mjs` in the engine checkout;
  without it, label every number "desktop viewport".
- **Governors and warm-up** (old L91): a frame-time governor that
  drops rungs live. API: none in three; a tier switch on measured
  frame time.

## 2. Light

Light made the best screenshots in both rooms. Cratefall's two frames
that every critic called best (the gate at night, the storm beacon)
are baked lamps, wet streaks and god rays; Brasscap's light score rose
7 to 8 on the tiers and the evening glow below. Build light before any
surface work, and set it as light, not as paint.

### 2.1 Sun shadows in tiers, redrawn only when needed

- **Look**: long raking shadows near and far, without the cost of
  cascades redrawn every frame.
- **API**: a `THREE.ShadowBaseNode` subclass holding several
  `DirectionalLight` shadow cameras, `shadow.autoUpdate = false`,
  `shadow.needsUpdate` on a cadence; on the WebGL path,
  `DirectionalLight.shadow` the same way. (three's `CSMShadowNode` is
  the stock alternative; neither room used it.)
- **Code** (Brasscap `src/base/light.ts:197`):

```ts
const moved = t.at.distanceTo(this.focus) > t.def.radius * 0.22;
const due = (this.tick + i * 3) % t.def.every === 0;
if (moved || due || !t.drawn) this.place(t, this.focus, t.def.radius, 560);
// snap the centre to whole texels in light space so it does not swim
const texel = (2 * r) / t.def.size;
_c.copy(centre).applyMatrix4(_oi);
_c.x = Math.round(_c.x / texel) * texel;
_c.y = Math.round(_c.y / texel) * texel;
```

- **Values**: desktop 24 m at 2048 every frame (bias -0.0003, normal
  bias 0.04), 100 m at 2048 every 5th frame (-0.0004, 0.14), the whole
  zone at 4096 drawn once (-0.0006, 0.45); phone 40 m every 2nd frame
  and the zone at 2048. Redraw when the focus moves 22% of a tier's
  radius. Blend tiers with `smoothstep(0.84, 0.98)` at each edge.
- **Cost**: four cascades every frame were 4,810 draws and 27 ms; the
  tiers 944 draws and 9.0 ms (Main Street, desktop).
- **Status**: proven (Brasscap; r4 measured lit-to-shadow 0.70 against
  the target's 0.68; re-review: "long raking late sun throws long
  shadows down the street").
- **Trap**: a static sun is what makes "draw the zone map once"
  legal. With a moving sun, redraw the far tier on a slow cadence.
- **Source**: `reference/max-ladders.md` §1.

### 2.2 A near map that holds only near casters

- **Look**: the same picture at a third of the triangles in the sun
  pass; and it lets 2.3 tell a post's shadow from a cliff's.
- **API**: a `THREE.ShadowNode` subclass sharing the zone map's render
  target, sampling it at the receiver slid toward the sun.
- **Code** (Brasscap `src/base/light.ts:161`):

```ts
class SharedMapShadow extends THREE.ShadowNode {
  setupRenderTarget(sh, builder) {
    return (this.pool.rt ??= super.setupRenderTarget(sh, builder));
  }
  setupShadowPosition({ context, material }) {
    const p = material.receivedShadowPositionNode
      || context.shadowPositionWorld || positionWorld;
    shadowPositionWorld.assign(this.slide ? this.slide(p) : p);
  }
  updateBefore(frame) { if (!this.slide) super.updateBefore(frame); }
}
```

- **Values**: casters within 40 m toward the sun and 60 m behind; 2 m
  overlap.
- **Cost**: phone, Main Street 392 → 311 draws and 2.59M → 1.26M
  triangles; the sun pass at camp 1.26M → 0.27M triangles.
- **Status**: proven (Brasscap `5c81364`; RMSE 0.008 to 0.018 against
  the full map, no visible change).
- **Trap**: `builder.addSequentialNode(this)` in `build()` is what
  makes `updateBefore` run before the maps are drawn.

### 2.3 A lit side in cliff shade (the evening glow)

- **Look**: posts, riders and stakes inside a mesa's shadow still
  have a lit side and cast a shadow, so shade is not a flat wash.
- **API**: in the shadow node's `setup`, where the near maps say lit
  and the far maps say shadowed, add part of the sun back.
- **Code** (Brasscap `src/base/light.ts:270`):

```ts
lit.assign(mix(lit, near.mul(far), inside(t.mat, true)));
local.assign(mix(local, near, inside(t.mat, true)));
// ...
const glow = vec4(2.8, 3.0, 3.7, 0);
lit.addAssign(float(1).sub(lit).mul(local).mul(glow));
return lit.mul(smoothstep(0, 0.03, skyVis)).mul(cloudShade(positionWorld));
```

- **Values**: shadow factor (2.8, 3.0, 3.7) where only far casters
  shade: brighter and bluer than the sun, which grazes at 14°.
  Reached in three steps: (1.05, 1.05, 2.15), (2.1, 2.1, 3.4), then
  these.
- **Cost**: none; it reads maps already drawn.
- **Status**: proven (Brasscap `653a65f`, `57ba07b`; r7: "every figure
  and post has a dark line at the ground").
- **Trap**: a factor over 1 works only at a low sun, where N·L is
  small; at a high sun the shade would outshine the sun. It needs 2.2.

### 2.4 Contact: GTAO, and a disc under every figure

- **Look**: feet, crates and posts sit on the ground.
- **API**: `ao()` from `three/addons/tsl/display/GTAONode.js` at half
  resolution, fed from the scene pass's MRT; one `InstancedMesh` of
  `CircleGeometry` discs with a `MeshBasicNodeMaterial`. On the WebGL
  path, `GTAOPass` or Cratefall's half-res obscurance.
- **Code** (Brasscap `src/base/gfx.ts:145`, `:340`):

```ts
// occlusion over the lit picture, fading out of bright pixels and haze
const targets = mrt({ output, normal: veiledNormal(normalView), velocity });
targets.setBlendMode('normal', new THREE.BlendMode(THREE.MaterialBlending));
scenePass.setMRT(targets);
const occ = ao(depth, normal, camera);
occ.resolutionScale = 0.5; occ.radius.value = 1.2; occ.thickness.value = 1.5;
const luma = dot(lit.rgb, vec3(0.3, 0.5, 0.2));
hdr = vec4(lit.rgb.mul(mix(occ, float(1),
  max(smoothstep(0.35, 1.6, luma).mul(0.75), nrm.a))), lit.a);

// the disc: one draw for 16 bodies
m.colorNode = vec3(0.05, 0.02, 0.05);
m.opacityNode = float(1).sub(smoothstep(0.05, 1,
  length(positionGeometry.xz))).mul(attribute('k', 'float'));
k.setX(n, 0.78 * (1 - 0.55 * skyAtPoint(_footP.set(x, fy + 1, z))));
```

- **Values**: GTAO radius 1.2, thickness 1.5, half resolution,
  temporal filter on; fades out between luma 0.35 and 1.6. Disc radius
  `clamp(half * 1.3 + 0.2, 0.42, 1.8)` m, opacity 0.78 under rock and
  0.35 under open sky, gone by 2.5 m off the ground.
- **Cost**: GTAO in the one scene pass: 944 against 1,674 draws for a
  prepass (9.0 against 15.8 ms). The discs: one draw.
- **Status**: proven on desktop (r8 measured lum 0.203 under the boots
  against 0.335 beside). **Failed on the phone**: no GTAO, and a 35%
  disc under open sky is invisible (lum 0.346 against 0.340).
- **Trap**: the rock fed its tilted normal to GTAO and got soot on
  every cliff; feed the flat normal. Haze, dust and water must write
  coverage into the normal's alpha (the "veil") or GTAO blackens them.
  `positionLocal` on an instanced mesh already includes the instance
  matrix; the first disc was invisible until it used
  `positionGeometry`. On the phone, make the disc stronger or use
  capsule shadows (untried).
- **Source**: `reference/max-ladders.md` §3.

### 2.5 Fill light as a light, not a pile of terms

- **Look**: shade with colour and direction; warm stone bounce, a
  lavender sky.
- **API**: a custom `THREE.Light` whose `AnalyticLightNode` adds to
  `builder.context.irradiance` (`registerNode`), so every node
  material gets it. Stock alternatives: `HemisphereLight`,
  `LightProbe`, `LightProbeGrid` (none tried).
- **Code** (Brasscap `src/base/light.ts:60`):

```ts
const up = n.y.mul(0.5).add(0.5);
const a = mix(air.groundCol, vec3(0.62, 0.41, 0.54),
  up.mul(up).mul(up.mul(-2).add(3))).toVar();
// canyon fill, gated by baked sky visibility, stronger on walls
const fillK = ground ? pow(float(1).sub(skyVis), 3).mul(30)
                     : pow(float(1).sub(skyVis), 1.5).mul(5.2);
a.addAssign(mix(air.groundCol.mul(0.92).add(air.skyCol.mul(0.3)),
  fill, 0.85).mul(open).mul(fillK).mul(sideways).mul(relief));
builder.context.irradiance.addAssign(a.mul(skyEff)
  .add(vec3(0.01, 0.009, 0.016)).add(cave).mul(Math.PI * 1.8));
```

- **Values**: sky (0.62, 0.41, 0.54), canyon fill (0.85, 0.66, 0.42),
  the whole ambient ×1.8π. Measured: shaded walls within about 10 of
  the target's RGB.
- **Status**: proven, by churn: eight commits swung the shade violet
  to warm, because the ambient grew to eleven special cases, each
  fixing one frame.
- **Trap**: law 3. Build one sky term (from a probe or
  `LightProbeGrid`) and one bounce term (baked), and tune two numbers,
  not eleven. Never tune shade to a painting's RGB frame by frame.
- **Source**: `reference/max-ladders.md` §2.

### 2.6 Baked sky visibility: one switch for "underground"

- **Look**: caves, mines and interiors light differently from the
  open air, with no seams.
- **API**: a bake of hemisphere rays per vertex (vertex AO in an
  attribute, read as `aoNode`) and a 3D grid of sky visibility at
  10 m, read with `texture3D`.
- **Code** (Brasscap `src/base/light.ts:17`):

```ts
const probe = texture3D(blank);
const probeAt = positionWorld.sub(probeO).mul(probeInv);
const probeIn = smoothstep(-0.02, 0.0, min(min(probeAt.x,
  float(1).sub(probeAt.x)), min(probeAt.z, float(1).sub(probeAt.z))));
export const skyVis = mix(float(1), probe.sample(probeAt).r, probeIn);
```

- **Values**: 10 hemisphere rays out 15 m per vertex; 10 m grid cells.
  Brasscap reads `skyVis` in 23 places: sun off, cave fill on, varnish
  off, exposure up.
- **Status**: proven (Brasscap, from its bake).
- **Trap**: fade to 1 outside the grid, or the edge draws a black
  tower. A cave fill with direction (violet, stronger from below and
  one side) let lamps read; a warm cave fill made every mine one
  orange.

### 2.7 Many lamps: a fixed pool, clustered

- **Look**: warm, small lamps with a visible source, many at once.
- **API**: a fixed set of `THREE.PointLight`s made once and assigned
  to the nearest lamps each frame; `renderer.lighting = new
  ClusteredLighting(256, 32, 24, 32)` on desktop.
- **Code** (Brasscap `src/base/light.ts:383`):

```ts
const LAMP_GAIN = 2.4, LAMP_DECAY = 1.6;
p.intensity = 0.44 * (l.radius / 3) ** 2 * Math.PI * 2.2 * k
  * LAMP_GAIN * Math.pow(Math.max(l.radius, 2) / 2, LAMP_DECAY - 2);
// a far lamp fades in over 50 m, not at a line
let k = l.intensity * (1 - smoothstep(sc[i].d - l.radius, 100, 150));
```

- **Values**: 48 desktop, 12 phone; decay 1.6, not 2; fade between
  100 and 150 m; flicker from two sines at 11 and 23.7 rad/s.
- **Cost**: every slot in use in every frame shot; not timed alone.
- **Status**: proven (Brasscap `3cb0848`; r8: "warm, small, with a
  visible source").
- **Trap**: a constant light count means no shader recompiles; never
  add and remove lights. Decay 2 burned out the lamp's own post and
  reached nowhere. Lamps cast no shadows; the pump house reads
  "evenly lit".

### 2.8 Fixed lamps baked into a map: zero draws

- **Look**: hundreds of lamp pools, each yard its own colour, for the
  cost of one texture read.
- **API**: a `THREE.DataArrayTexture` over the zone (top-down), baked
  on the CPU, read per fragment as irradiance. Cratefall uses it on
  WebGL through a chunk patch; Brasscap on the phone through its fill
  light.
- **Code** (Cratefall `src/gfx/lighting.ts:474`; Brasscap
  `src/base/pools.ts:25`):

```ts
// Cratefall: a pool with no visible source, into the same bake as lamps
export function addPool(x, y, z, r, g, b, power, reach) {
  const k = power / (Math.max(r, g, b, 1e-4) * 1.12);
  pools.push(x, y, z, r * k, g * k, b * k, reach);
}
// Brasscap bake: per lamp, per texel in its radius
const d = Math.sqrt(dx * dx + dz * dz + hang * hang);
const win = 1 - (d / r) ** 4;
const e = ((l.power * win * win) / Math.pow(Math.max(d, 1), l.decay)) * (hang / d);
// Brasscap read (TSL): floor height in alpha, layers by height band
const t = texture(map, wp.xz.div(ZONE)).depth(band(wp.y.add(0.4)));
const dy = wp.y.sub(t.a.mul(512));
const near = float(1).div(dy.mul(dy).mul(0.012).add(1));
const facing = mix(0.4, 1, smoothstep(-0.7, 0.7, normalWorld.y));
return t.rgb.mul(near).mul(facing).mul(poolsOn).mul(inside);
```

- **Values**: Cratefall 512² × 6 layers over 500 m; one hue per yard
  (amber `0xffb866`, cold white `0xd6ecff`, teal `0x7fe3cf`, warm
  `0xffd49a`); a flood mast as three tight pools (radius 13 from 9 m
  up), not one wide one. Brasscap 250² at 2 m, 4 layers, half float.
- **Cost**: no draws, no programs ("thirteen more baked pools; no
  frame cost").
- **Status**: proven (Cratefall: 7 of 8 experiments "yes", yards told
  apart at night, the vault's four rooms each nameable from one frame;
  the furnace glow in the re-review). Brasscap's phone use is unjudged.
- **Trap**: the map is a plan of the ground, so walls get nothing from
  it; Cratefall's wall bounce from it (two taps 11 and 24 m out along
  the normal) was barely visible. Pools wider than about twice their
  height read as a wash: more, smaller pools. Warm pools against a
  blue moon; white pools drowned.

### 2.9 The sun desaturated, the colour put in the sky

- **Look**: paint keeps its hue at sunset: red, mustard, green and
  blue fronts, not one orange.
- **Code** (Brasscap `src/base/light.ts:359`):

```ts
const c = new THREE.Color(5.4, 3.0, 1.25);
const grey = c.r * 0.3 + c.g * 0.5 + c.b * 0.2;
return c.lerp(new THREE.Color(grey, grey, grey), 0.35);
```

- **Values**: the sun 35% toward its own grey; pale albedos drawn in
  above luma 0.3 (`1 / ((pale - 0.3) * 2 + 1)`), so whitewash stops
  glowing in shade; real paint is rarely over 0.6.
- **Status**: proven (Brasscap `8187d8d`, `45a962b`; the palette is in
  every "holding up" list r3 to r8; re-review colour 7 → 8).
- **Trap**: a "correct" deep-gold sun turns every albedo the same
  orange. Lowering Cratefall's midday sun from 59° to 41° changed
  nothing but put more of the frame in one shade (reverted).

### 2.10 Wrap light and a grey fill for leaves, cloth, skin

- **Look**: a cactus or a cloak in full sun is green or red, not
  black.
- **Code** (Brasscap `src/base/mat.ts:224`):

```ts
const round = clamp(ndl.add(u.uWrap).div(u.uWrap.add(1)), 0, 1).sub(max(ndl, 0));
const fill0 = air.skyCol.mul(0.55).add(air.groundCol.mul(0.6));
const fill = mix(fill0, vec3(dot(fill0, LUMA)), 0.5).mul(u.uWrap).mul(1.7);
const lift = mix(base, sqrt(base), 0.5);
glow = glow.add(base.mul(air.sunCol.mul(round).mul(0.35)
  .mul(smoothstep(0.5, 0.9, skyVis))).add(lift.mul(fill).mul(open)));
```

- **Status**: proven (Brasscap `4f37697`; the black saguaro, lum
  0.128, left the fault list).
- **Trap**: a saturated complementary fill (violet on green) has
  nothing to multiply and gives black. Grey the fill.

### 2.11 Hero light for one prop: additive spill meshes

- **Look**: a glowing machine lights its plinth, floor and rims.
- **API**: open cylinders and rings with `MeshBasicMaterial({
  vertexColors: true, blending: THREE.AdditiveBlending, depthWrite:
  false, toneMapped: false })`, falloff in vertex colour, colour set
  each frame.
- **Code** (Cratefall `src/world/vault.ts:523`):

```ts
const floor = new THREE.Mesh(fade(new THREE.RingGeometry(1.86, 4.4, 40, 4)
  .rotateX(-Math.PI / 2), (v) => 0.8 * clamp(1 -
  (Math.hypot(v.x, v.z) - 1.86) / 2.54, 0, 1)), this.bounce);
// per frame: nearest band most, then roll off so it never burns out
c.setRGB(c.r / (1 + c.r), c.g / (1 + c.g), c.b / (1 + c.b));
```

- **Values**: band weights 0.6/0.3/0.17/0.1; falloff squared;
  `c / (1 + c)` roll-off.
- **Cost**: 16 small meshes.
- **Status**: proven for one hero prop (Cratefall, 3 experiments; the
  regulator left the critic's list).
- **Trap**: it lights shadowed and lit parts alike. A tool for one
  prop, not a lighting system.

### 2.12 Failed or unproven here

- **A face reflector light** (F54, Brasscap): a point light held to
  the speaker's face blew a white shirt out under auto exposure.
  Unproven; see 10.4 on exposure.
- **Cloud shadows** (B15, Brasscap): drifting patches on mesa tops,
  invisible in stills; past 1.2 km they turn into stripes. Fade them
  out with distance.
- **A global night lamp gain** (Cratefall): 0.85 → 1.5 moved nothing
  visible; the target wanted more lamps, not brighter ones.

### 2.13 Untried here

- **Reflections** (B13). API: `ssr()` from
  `three/addons/tsl/display/SSRNode.js` on desktop; a cubemap from
  `CubeCamera` refreshed rarely; planar `Reflector` for one water
  plane. Cost: SSR is a full-screen pass. Both rooms' wet and river
  surfaces ask for it.
- **Lamp shadows**: one to three shadowed `PointLight`s near the
  camera in caves (Brasscap's pump house).
- **Probe light** (B10, the stock way): `LightProbeGrid` or
  `ssgi()` for bounce; would replace 2.5's special cases.
- **Light on vertical surfaces from baked lamps**: a low-res 3D
  irradiance grid next to 2.8's map (Cratefall's lit cliffs).
- **Source**: `reference/max-ladders.md` §1–4,
  `reference/threejs-ecosystem.md` §2.2–2.6.

## 3. Atmosphere and sky

*To write (GB4).*

## 4. Surfaces

*To write (GB5).*

## 5. Form, terrain and far distance

*To write (GB6).*

## 6. Vegetation and water

*To write (GB7).*

## 7. Characters

*To write (GB8).*

## 8. Motion

*To write (GB9).*

## 9. Effects and camera

*To write (GB10).*

## 10. The image and the HUD

*To write (GB11).*

## 11. Running a remaster

*To write (GB12).*
