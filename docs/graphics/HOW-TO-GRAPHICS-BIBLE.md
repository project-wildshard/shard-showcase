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
| Render base, budget, phone | [1](#1-render-base-budget-and-the-phone) | L, §4 |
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

*To write (GB3).*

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
