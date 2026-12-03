# Brasscap: the graphics techniques, what worked and what failed

> Written by: Claude (Opus 5.5, lane RA8-B of the remaster audit)

The Brasscap remaster in three.js and TypeScript terms: each look
technique the run built, where it lives, its numbers, what it did to
the golden frames, what it cost, and whether it paid. Nothing here is
about process.

**Room and range.** `~/projects/game-demos/brasscap-clean-room`, base
`390b2ef` to head `55cc218` (336 commits, 12-02 20:32 to 12-03 10:24),
three 0.187. Every `file:line` below is at `55cc218`. Code excerpts are
trimmed and re-wrapped to fit 80 columns; `...` marks a cut.

**Evidence keys.**

- **Frames.** `golden/<name>` means `docs/media/golden/<name>.jpg`,
  before at `390b2ef` and after at `55cc218`. Where it says "det",
  "lum" or "sd", I measured both frames myself the critic's way: grey at
  720 wide (402 for phone), detail = mean |grey - blur 3| x 100, lum and
  sd = mean and spread of grey.
- **Critic.** `rN` is the blind golden critic's round N,
  `docs/look/critic/rN/README.md` (means: r1 4.0, r2 4.64, r3 5.7, r4
  4.9, r5 6.1, r6 6.0, r7 5.5, r8 5.7). `play3` is the third blind play
  critic.
- **Review.** `R1` and `R2` are `docs/REVIEW-R1.md` and
  `docs/REVIEW-R2.md`. R2 merged graphics scores against R1: G1 look
  8 to 7, G2 detail 6 to 7, G3 light 7 to 8, G4 composition 5 to 6,
  G5 biomes 8 to 8, G6 effects 6 to 6.
- **The record.** `LOOK` is `docs/LOOK.md` at head; `budget` is
  `docs/look/budget.md`.
- "(inference)" marks a cause I am guessing at, not one the run proved.

My own whole-frame measures, before and after:

| Frame             | det b | det a | lum b | lum a | sd b  | sd a  |
|-------------------|------:|------:|------:|------:|------:|------:|
| main-street-d     |  2.50 |  3.50 | 0.543 | 0.417 | 0.151 | 0.138 |
| high-rim-d        |  1.76 |  2.30 | 0.592 | 0.466 | 0.095 | 0.113 |
| canyon-d          |  2.81 |  3.77 | 0.335 | 0.275 | 0.113 | 0.125 |
| mission-d         |  2.18 |  2.19 | 0.537 | 0.432 | 0.146 | 0.115 |
| lazy-k-d          |  2.77 |  2.87 | 0.514 | 0.367 | 0.126 | 0.111 |
| mother-lode-d     |  4.22 |  4.52 | 0.297 | 0.307 | 0.210 | 0.161 |
| storm-d           |  0.78 |  1.53 | 0.650 | 0.547 | 0.088 | 0.079 |
| widows-needle-d   |  2.30 |  3.94 | 0.411 | 0.405 | 0.093 | 0.140 |
| town-from-above-d |  2.66 |  2.80 | 0.485 | 0.391 | 0.129 | 0.120 |
| perdition-d       |  2.17 |  3.19 | 0.545 | 0.487 | 0.140 | 0.148 |
| hollow-d          |  1.60 |  2.84 | 0.268 | 0.309 | 0.133 | 0.145 |
| camp-d            |  2.39 |  3.42 | 0.412 | 0.418 | 0.141 | 0.129 |
| main-street-p     |  1.89 |  2.39 | 0.603 | 0.485 | 0.115 | 0.103 |

Two things run through the whole table. Daylight frames got about a
fifth darker (the old renderer bleached the street to cream; see
main-street before and after), and detail rose most where a rock wall
fills the frame (widows-needle, canyon, perdition) and least where the
frame is built things or far land (mission, lazy-k, town-from-above).
The spread (sd) did not rise: the new frames are richer, not punchier.

---

## 1. The ledger

Forty-eight entries, by the manual's §7 groups. Each: what it is in
three.js terms, the numbers, what it did, cost, verdict, gotcha.

### K, L: the frame itself

#### 1. The render base: `WebGPURenderer`, two tiers (L88, L90)

- **What.** `THREE.WebGPURenderer` (`three/webgpu`) with
  `antialias: false`, `toneMapping = NoToneMapping`, a
  `THREE.RenderPipeline` whose `outputNode` is a TSL graph: `pass()`
  -> GTAO -> TRAA -> `bloom()` -> shafts -> grade.
  `src/base/gfx.ts:121-265`, `installBase` at `gfx.ts:518`.
  `pickTier()` at `gfx.ts:57-89` picks phone or desktop once.

```ts
const pipeline = new THREE.RenderPipeline(renderer);
const scenePass = pass(scene, camera,
  tier.screen === 'none' ? { samples: tier.samples } : {});
...
const glow = bloom(hdr, 0.22, 0.7, 1.15);
...
pipeline.outputNode = graded(1);
```

- **Numbers.** Desktop: `screen: 'one'` (scene pass writes MRT
  normal + velocity), TRAA, GTAO, 48 clustered lamps, three shadow
  tiers. Phone: `screen: 'none'`, MSAA 4, FXAA, 12 lamps, no
  clustering, two shadow tiers, `maxDpr 2`.
- **Effect.** Everything else in this ledger sits on it.
- **Cost.** `LOOK` "The render base": Main Street 1440x900, old
  `WebGLRenderer` 1,081 draws, base 944 draws at 9.0 ms CPU for the
  render call; with a depth prepass (`?pre`) 1,674 draws, 15.8 ms. The
  old renderer's own call was 3.3 ms: "a draw costs two to three times
  as much on the new one, on both of its backends". After the cull
  work (`budget`, commit `653a65f`) the render call is 2.7 to 3.6 ms
  and the frame holds 60 fps in a headless desktop browser; never
  measured on a phone.
- **Verdict: WORKED.** It shipped, both tiers run, and R2 G3 rose
  7 to 8. Spike `7110063`, whole game `e93e78c`, one-pass frame
  `49e57ea`, old renderer deleted `f2d29da` and `1f70a8f`.
- **Gotcha.** The first spike (four cascades redrawn every frame plus
  a prepass) cost 4,810 draws and 27 ms (`LOOK`). On WebGPU the lever
  is draw count, not shader cost: every later win came from fewer
  draws (entries 10, 40).

#### 2. GTAO in one pass over the lit picture, veiled by haze (B9)

- **What.** `ao()` from `three/addons/tsl/display/GTAONode.js` at half
  resolution, fed from the scene pass's own MRT (`mrt({ output,
  normal, velocity })`), multiplied over the lit HDR and faded out of
  bright pixels. The normal target's alpha is a "veil": haze, dust,
  water and smoke write coverage there so occlusion fades under them.
  `gfx.ts:145-188`, `veiledNormal` at `air.ts:123-126`.

```ts
const targets = mrt({ output, normal: veiledNormal(normalView),
  velocity });
targets.setBlendMode('normal',
  new THREE.BlendMode(THREE.MaterialBlending));
scenePass.setMRT(targets);
...
occ.resolutionScale = 0.5; occ.radius.value = 1.2;
occ.thickness.value = 1.5;
...
const luma = dot(lit.rgb, vec3(0.3, 0.5, 0.2));
hdr = vec4(lit.rgb.mul(mix(occ, float(1),
  max(smoothstep(0.35, 1.6, luma).mul(0.75), nrm.a))), lit.a);
```

- **Numbers.** Radius 1.2, thickness 1.5, half resolution, temporal
  filtering on. Fades out between luma 0.35 and 1.6, keeps 25% in the
  brightest. Rock writes `normalFlat`, not its tilted normal
  (`mat.ts:588`).
- **Effect.** Contact darkening on desktop: r8 fault 19 measured lum
  0.203 under the boots against 0.335 beside, "so it is there".
- **Cost.** One pass instead of a prepass: 944 against 1,674 draws,
  9.0 against 15.8 ms (`LOOK`).
- **Verdict: WORKED on desktop, absent on phone.** Four faults on the
  way, each fixed: r2 "soot on cliffs" (fed the tilted rock normal,
  fixed `c0c2c8c`), r2 "storm a blank wall" (veil, `c0c2c8c`), dust
  drawn as dark discs (`048cc92`, `81eb4cc`), the river blackened by
  occlusion of the hidden bed (water writes depth, `3d04942`). R2 G3
  weakness: "The phone tier has no ambient occlusion, so the
  drifter's feet and some props have weak ground contact".
- **Gotcha.** three blends only the colour target of an MRT unless
  told: without `setBlendMode('normal', ...)` every transparent puff
  overwrote the normal under it and GTAO drew it black (`81eb4cc`).
  Occlusion over the finished picture (not on indirect only) needs a
  bright-pixel fade or lit walls go grey.

#### 3. TRAA on desktop, MSAA 4 plus FXAA in gamma on phone (K84)

- **What.** `traa()` (`TRAANode.js`) on the desktop with the scene
  pass's depth and velocity. On the phone `pass(..., { samples: 4 })`
  then `fxaa()` on the graded picture in gamma space, grain after.
  `gfx.ts:187`, `gfx.ts:258-265`.

```ts
if (tier.screen === 'none' && !q.has('nofxaa')) {
  const toned = graded(0);
  const smooth = fxaa(vec4(pow(toned.rgb, vec3(1 / 2.2)), 1));
  const out = pow(max(smooth.rgb, 0), vec3(2.2));
  // grain added here, after FXAA
  ...
}
```

- **Effect.** r7 fault 20 "Stair-step edges on the phone"; gone from
  r8.
- **Cost.** Not measured.
- **Verdict: WORKED.** Fix `444c023`; r8 names no stair-steps.
- **Gotcha.** The phone's MSAA resolve averages linear HDR, where a
  sunlit coat against a shaded wall is ten to one, so every edge
  resolved to the bright side and stair-stepped. The sample count was
  4 all along (`LOOK` r7). Grain laid before FXAA makes every speck an
  edge.

#### 4. Hue-preserving tone map, luma contrast in darks (K86)

- **What.** A hand-written grade in the pipeline's output node: an
  ACES-fit curve, mixed 55% with "map the peak channel and scale the
  others", saturation 1.1, a purple lift in shadows, a gold tint in
  highlights, an S-curve that works by channel in lights and by
  luminance in darks, and a final lift of luma above 0.66.
  `gfx.ts:91`, `gfx.ts:214-252`.

```ts
const filmic = (x) => clamp(x.mul(x.mul(2.51).add(0.03))
  .div(x.mul(x.mul(2.43).add(0.59)).add(0.14)), 0, 1);
...
const col = lin.mul(u.exposure.mul(0.58)).toVar();
const peak = max(col.r, max(col.g, col.b));
col.assign(mix(filmic(col),
  col.mul(filmic(peak).div(max(peak, 1e-4))), 0.55));
...
const byChannel = col.mul(col).mul(col.mul(-2).add(3));
const byLight = col.mul(lc.mul(lc.mul(-2).add(3)));
const dark = float(1).sub(smoothstep(0.16, 0.42, lc));
col.assign(mix(col, mix(byChannel, byLight, dark), 0.5));
const hi = max(dot(col, vec3(0.2126, 0.7152, 0.0722)).sub(0.66), 0);
col.mulAssign(hi.add(1));
```

- **Numbers.** Exposure x 0.58, saturation 1.1, shadow lift
  (0.01, 0, 0.0225) under luma 0.35, highlight tint (1.05, 1, 0.92)
  over 0.4, contrast mix 0.5, top lift from luma 0.66.
- **Effect.** r5 "Magenta, dark shade: contrast bent per channel" -> by
  luminance in darks (`8ac66b7`). r7 fault 17 "No brightest point. In
  17 of the 19 views the brightest pixel ..." -> top lift (`8b12828`);
  `LOOK` r7: "Frame peaks rose from 0.85-0.93 to 0.89-0.97 (paintings
  0.95-1.0)".
- **Cost.** One full-screen pass; not measured.
- **Verdict: WORKED.** Neither fault returned in r8. r8 still says
  Perdition's sun is "a flat pale disc ... Lum F 0.90, P 0.97", so the
  very top is still short.
- **Gotcha.** An S-curve applied per channel shifts hue in dark reds
  (a dark red loses green and keeps blue: magenta). Do contrast on
  luminance below mid-grey.

#### 5. Bloom as a tight, high-threshold lens effect (K87)

- **What.** `bloom(hdr, 0.22, 0.7, 1.15)` from `BloomNode.js`,
  added in linear before the grade (`gfx.ts:190`, `gfx.ts:215`).
- **Numbers.** Strength 0.22, radius 0.7, threshold 1.15 (only true
  emitters bloom).
- **Effect.** `golden/hollow-d` before: lanterns are yellow blobs in a
  glow cloud; after: each is a lantern with panes. Hollow det 1.60 to
  2.84. R1 G3 weakness "Sunlit storefronts bloom to uniform gold" is
  not in R2.
- **Cost.** Not measured.
- **Verdict: WORKED.** Evidence above; but the lantern colour fix
  (entry 36) did as much in the Hollow.
- **Gotcha.** `LOOK`'s table still marks K87 Part: "Still has a
  threshold". The manual asks for a thresholdless lens bloom; that was
  never tried.

#### 6. Sun shafts from the depth buffer (C21)

- **What.** A 24-tap march in screen space from each pixel toward the
  sun's screen position, counting "open sky" depth samples, weighted
  by distance to the sun; added in linear before exposure.
  `gfx.ts:194-216`.

```ts
Loop(24, ({ i }) => {
  const at = screenUV.add(dv.mul(float(i).add(jit).div(24)).mul(0.96));
  const open = smoothstep(0.999985, 0.999999, skyDepth.sample(at).r);
  acc.addAssign(open.mul(w)
    .mul(fall(0.0, 0.42, length(at.sub(u.sunUv).mul(asp)))));
  ws.addAssign(w);
  w.mulAssign(0.965);
});
rays.assign(acc.div(ws)
  .mul(fall(0.1, 1.1, length(dv.mul(asp)))).mul(u.god));
...
lin.addAssign(vec3(1.0, 0.62, 0.26).mul(shafts()).mul(0.7));
```

- **Numbers.** 24 taps, decay 0.965, per-pixel jitter, `fx.god` 0.28,
  gain 0.7, colour (1.0, 0.62, 0.26). Only when the camera faces the
  sun (`facing` 0.05 to 0.45, `gfx.ts:482-483`). Desktop only (needs
  `skyDepth`).
- **Effect.** r6 holding up: "Sun rays in the saloon and boot-hill
  skies." Best seen in `golden/mission-from-boot-hill-d`.
- **Cost.** Not measured (24 depth reads per pixel at full
  resolution when active).
- **Verdict: WORKED, small.** `d05de2c`. Never named as a fault.
- **Gotcha.** The sibling study (`docs/look/siblings/README.md`,
  Pine Hollow) placed shafts in the world as geometry; screen-space
  shafts only appear when the sun is on screen, so most frames get
  none.

#### 7. Grain scaled by brightness (K86)

- **What.** Hash noise per pixel per frame, amplitude
  `luma * 0.012 + 0.005` (`gfx.ts:247-249`).
- **Effect.** Breaks banding in dark skies and caves. r6 holding:
  "The skies are smooth, with no banding."
- **Verdict: WORKED.** `ab6cb8e` cut it to a third in the dark after
  it read as speckle.
- **Gotcha.** Constant-amplitude grain is visible noise in the darks;
  scale it with luma.

#### 8. A light meter: auto exposure from the picture (K85)

- **What.** Every 8th frame the lit HDR target is drawn into a 16x9
  `RenderTarget` with a `QuadMesh` whose `NodeMaterial` averages log
  luma over 16 taps a cell, read back with
  `renderer.readRenderTargetPixelsAsync`; the CPU weights the middle
  double, keeps the mean and the brightest eighth, and eases the eye
  over about 0.7 s. `gfx.ts:404-448`, `gfx.ts:458-474`.

```ts
const open = this.seen > 0
  ? clamp(Math.min(0.16 / (this.seen * fx.exposure),
                   0.24 / (this.seenTop * fx.exposure)), 0.65, 1.7)
  : 1.6;
const day = this.seen > 0 ? 1 - (1 - clamp(0.42 /
  (this.seen * fx.exposure), 0.66, 1)) *
  (1 - Math.min(1, air.dust.value * 2)) : 1;
this.eye += ((1 + dark * (open - 1)) * (1 + (1 - dark) * (day - 1))
  - this.eye) * Math.min(1, dt * 1.5);
```

- **Numbers.** Key 0.16 underground (open 0.65 to 1.7, by sky
  visibility at the camera), 0.24 for the bright end, day key 0.42
  stopping down to 0.66 at most, never in the storm.
- **Effect.** Caves: Hollow frame lum 0.261 to 0.298 against the
  painting's 0.297 (`docs/look/caves/README.md`). Outdoors r6
  "Sunlit ground too bright: eye fixed at 1 outdoors -> it stops down
  by day" (`72486bd`).
- **Cost.** A 16x9 draw and an async readback every 8 frames.
- **Verdict: NEUTRAL.** It helps the caves (`a1a8b1b`, `fc088c5`), but
  three later faults point at exposure: play3 13 "Fitch is blown out"
  (head and shirt near white), play3 17 "Whole frames wash pale in the
  phone rustler fight", and r8 18's Long Drop at saturation 0.618
  against 0.461, where NEXT says "the auto exposure may be why".
  play3 20 "The light pops between title and load" (cause unknown;
  the meter's unmetered start at `open = 1.6` is one candidate,
  inference).
- **Gotcha.** A meter that only sees mean and top eighth can't tell a
  white shirt in close-up from a bright frame. Clamp the exposure for
  talk shots, or meter on the face (inference).

### B: light

#### 9. Sun shadows in tiers, redrawn only when they must be (B7)

- **What.** A custom `THREE.ShadowBaseNode` subclass, `SunShadowNode`,
  holding several `DirectionalLight` shadow cameras ("tiers") round
  the drifter: each box is texel-snapped in light space, has
  `shadow.autoUpdate = false`, and is redrawn on a frame cadence or
  when the focus moves 22% of its radius. The zone tier fits the whole
  zone and is drawn once (the sun never moves). The sample is a
  smooth-edged mix from widest to nearest. `light.ts:197-352`.

```ts
const moved = t.at.distanceTo(this.focus) > t.def.radius * 0.22;
const due = (this.tick + i * 3) % t.def.every === 0;
if (moved || due || !t.drawn)
  this.place(t, this.focus, t.def.radius, 560);
...
// snap the centre to whole texels in light space so it does not swim
const texel = (2 * r) / t.def.size;
_c.copy(centre).applyMatrix4(_oi);
_c.x = Math.round(_c.x / texel) * texel;
_c.y = Math.round(_c.y / texel) * texel;
```

- **Numbers.** Desktop: 24 m at 2048 every frame (bias -0.0003,
  normalBias 0.04), 100 m at 2048 every 5th (-0.0004, 0.14), zone at
  4096 once (-0.0006, 0.45). Phone: 40 m at 2048 every 2nd, zone at
  2048. Edge fade `smoothstep(0.84, 0.98)` in each map; outside the
  widest map, lit (`light.ts:254-256`).
- **Effect.** Long shadows in every outdoor frame:
  `golden/main-street-d`, `town-from-above-d`, `lazy-k-d`.
- **Cost.** The spike's four cascades every frame: 4,810 draws, 27 ms.
  The tiers: 944 draws, 9.0 ms (`LOOK`).
- **Verdict: WORKED.** r4 holding: "Shadows on the ground. Depot lit
  to shadow is 148 to 104. The painting is 131 to 89. The ratio
  matches (0.70 vs 0.68)." R2 G3 strength: "Long raking late sun throws
  long shadows down the street".
- **Gotcha.** The tiers are not three's `CSMShadowNode`; they are
  bespoke. A stale map is left with its own matrix so it still agrees
  with itself. One unexplained artefact remains: "a pale disc 13 px
  across on a butte", a sunlit patch in cast shadow that "a larger
  shadow bias does not move" (`LOOK` r4).

#### 10. A 40 m near map that borrows the zone map (B7, L)

- **What.** A near tier with `reach` only holds casters within 40 m
  toward the sun (`pickNear` culls the rest from its camera). For
  receivers, a twin `SharedMapShadow` reads the zone map at the
  receiver slid toward the sun onto the near map's front face, so a
  far cliff still shades it. `SharedMapShadow` overrides
  `setupRenderTarget` to share one render target and
  `updateBefore` to never draw. `light.ts:161-180`, `light.ts:222-231`.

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
...
t.beyond = new SharedMapShadow(zone.lw, zone.lw.shadow, this.zoneMap,
  (p) => p.add(SUN.mul(clamp(t.mat.mul(vec4(p, 1)).z, 0, 1)
    .mul(span).sub(2).max(0))));
```

- **Numbers.** Reach 40 m, behind 60 m; 2 m overlap. Bias rescaled to
  metres for the short box (`light.ts:291`).
- **Effect.** None visible by design: `budget` "Same picture ...
  shadows, horizon and skyline the same", RMSE 0.008 to 0.018.
- **Cost.** `budget` phone fit: "Main Street 392 to 311 draws and
  2.59M to 1.26M triangles; the sun pass at camp 1.26M to 0.27M."
- **Verdict: WORKED.** `5c81364`. It also made entry 11 possible.
- **Gotcha.** `builder.addSequentialNode(this)` in `build()` is what
  makes `updateBefore` run before the maps are drawn (`light.ts:237`).

#### 11. Evening glow: a key from the sun's side in cliff shade (B11)

- **What.** In `SunShadowNode.setup`, where the near maps say "lit"
  but the far maps say "shadowed" (a far cliff hides the sun), add back
  a part of the sun. Near casters still shadow it, so posts and riders
  in a mesa's shade still throw a shadow and have a lit side.
  `light.ts:270-280`.

```ts
// near: only what stands close by; lit: near x far
lit.assign(mix(lit, near.mul(far), inside(t.mat, true)));
local.assign(mix(local, near, inside(t.mat, true)));
...
const glow = vec4(2.8, 3.0, 3.7, 0);
lit.addAssign(float(1).sub(lit).mul(local).mul(glow));
return lit.mul(smoothstep(0, 0.03, skyVis))
  .mul(cloudShade(positionWorld));
```

- **Numbers.** Where the far maps shadow and the near ones do not,
  the shadow factor becomes (2.8, 3.0, 3.7): three's
  `AnalyticLightNode` multiplies the light's colour by it, so the
  cliff-shade key is about three times the sun and bluer than it.
  The code's note: "twice the sun's own strength". History: (1.05,
  1.05, 2.15) in `653a65f`, (2.1, 2.1, 3.4) in `8ac66b7`, (2.8, 3.0,
  3.7) in `57ba07b`.
- **Effect.** `golden/camp-d` after: the stockade, stakes and grass
  throw shadows inside the canyon's shade; before, the yard was flat.
  `golden/lazy-k-d` after has figure shadows in the mesa's shade.
- **Cost.** No extra pass (reads the maps already drawn).
- **Verdict: WORKED.** r2 "No long shadows: Whole places lie in cliff
  shade" -> `653a65f`; r7 holding: "Every figure and post has a dark
  line at the ground."
- **Gotcha.** It is a cheat that depends on the near map holding only
  near casters (entry 10). Without that split you cannot tell a post's
  shadow from a mesa's. A shadow factor over 1 works here only because
  the sun grazes at 14 degrees, so N.L is small; with a high sun the
  shade would outshine the sun (inference).

#### 12. `MesaAmbient`: a painted ambient as a light node (B10)

- **What.** A custom `THREE.Light` with an `AnalyticLightNode`
  registered by `MesaAmbient.registerNode(...)`; its `setup` adds to
  `builder.context.irradiance`. Hemisphere from ground colour to
  lavender sky, a back-bounce term, a sideways canyon fill gated by
  the baked sky-visibility probe, a lit-dust term in the storm, and a
  directional violet cave fill. `light.ts:60-130`.

```ts
const up = n.y.mul(0.5).add(0.5);
const a = mix(air.groundCol, vec3(0.62, 0.41, 0.54),
  up.mul(up).mul(up.mul(-2).add(3))).toVar();
a.addAssign(air.groundCol.mul(back).mul(0.05));
...
const fillK = ground ? pow(float(1).sub(skyVis), 3).mul(30)
                     : pow(float(1).sub(skyVis), 1.5).mul(5.2);
a.addAssign(mix(air.groundCol.mul(0.92).add(air.skyCol.mul(0.3)),
  fill, 0.85).mul(open).mul(fillK).mul(sideways).mul(relief));
...
builder.context.irradiance.addAssign(a.mul(skyEff)
  .add(vec3(0.01, 0.009, 0.016)).add(cave).mul(Math.PI * 1.8));
```

- **Numbers.** Sky fill (0.62, 0.41, 0.54); canyon fill
  (0.85, 0.66, 0.42) warm stone; ground surfaces take
  `(1 - skyVis)^3 * 30`, props `(1 - skyVis)^1.5 * 5.2`; sideways
  weighting 0.3 on level ground to 1 on walls; whole ambient x 1.8 pi.
- **Effect.** Shade colour. Measured by the run (`LOOK` r7): west
  portal wall 112,55,66 against the painting's 102,43,52 (was
  84,38,52); camp wall 118,52,65 against 121,53,68; canyon wall
  125,55,64 against 119,50,60. r6 holding: "Whole-frame mean colour is
  within a few points of the painting in the town views".
- **Cost.** Per-fragment ALU only; not measured.
- **Verdict: WORKED in the end, by churn.** Eight commits moved the
  shade colour: more violet `865f513`, lavender `06d051c`, `d8bc506`,
  then "warm stone, not violet ... instead of magenta" `82968c7`,
  warmer `57ba07b` (`progress.md` §c). R2 G1 strength: "a faceted,
  warm Leone sunset with a purple sky and shadow".
- **Gotcha.** The ambient became a pile of special cases keyed on
  `material.userData.ground`, sky visibility and normal direction, each
  added to fix one frame. Next time: one sky term from a probe or
  `LightProbeGrid`, one bounce term from a baked irradiance, and tune
  two numbers, not eleven (inference).

#### 13. Directional fill: each shaded block by its turn (B10)

- **What.** Inside `MesaAmbient`, a `relief` factor on ground: the dot
  of (tilted normal - true facet normal) with a "from the lit rock
  opposite" direction, so each block of a shaded cliff takes more or
  less fill. `light.ts:108-110`.

```ts
const from = normalize(vec3(air.sunDir.x.negate(), -0.4,
  air.sunDir.z.negate()));
const relief = ground ? clamp(dot(n.sub(normalWorldGeometry), from)
  .add(1.07), 0.66, 1.5) : float(1);
```

- **Effect.** Meant for r7's "Shade is one flat colour" and r8's
  "Shaded cliff one skin" (Needle, Perdition, west portal).
- **Verdict: UNPROVEN.** `b77f9a0` went in between rounds 7 and 8;
  `LOOK`: "the round 8 frames do not have it". No critic has seen it.
  R2's "cellular flagstone pattern" (G1) is at the same head.

#### 14. Baked sky visibility and vertex AO (B10)

- **What.** Inherited from the bake (`tools/bake/worker.ts:85-135`):
  per terrain vertex, 10 hemisphere rays out 15 m for AO and a sky
  visibility, written to the `att` attribute; and a 3D grid of sky
  visibility at 10 m cells (`probe.bin`). The base reads the grid as a
  `texture3D` (`skyVis`, `light.ts:17-29`) and the vertex AO as
  `m.aoNode = vAo` (`mat.ts:583`).

```ts
const probe = texture3D(blank);
const probeAt = positionWorld.sub(probeO).mul(probeInv);
const probeIn = smoothstep(-0.02, 0.0, min(min(probeAt.x,
  float(1).sub(probeAt.x)), min(probeAt.z, float(1).sub(probeAt.z))));
export const skyVis = mix(float(1), probe.sample(probeAt).r, probeIn);
```

- **Effect.** It is the switch for "underground": sun off, cave
  ambient on, varnish off, exposure up, bright edges on silver. Read
  in 23 places in `src/base` (light, mat, ports).
- **Verdict: WORKED** as glue (the run did not change the bake).
- **Gotcha.** Reading past the probe's edge gave a black tower behind
  the camp; fixed by fading to 1 outside (`light.ts:24-29`). A 10 m
  grid is coarse: the Needle stands in it but the painting lights it
  anyway (entry 26, section 4).

#### 15. A cave ambient with a direction (B10, E47)

- **What.** In `MesaAmbient`, where `skyVis` is near 0: a violet fill
  stronger from below and one side. `light.ts:123-125`.

```ts
const caveSide = dot(n, vec3(0.62, -0.45, 0.64)).mul(0.5).add(0.5);
const cave = mix(vec3(0.05, 0.03, 0.13), vec3(0.12, 0.095, 0.21),
  caveSide.mul(caveSide)).mul(float(1).sub(open));
```

- **Effect.** r5 "Cave roof crushed: Cave ambient had no direction ->
  It has one" (`02c97d8`). `golden/hollow-d` after shows a stone roof.
- **Verdict: WORKED.** Not named again for the Hollow; r8 still has
  the pump house "evenly lit" (fault 11).
- **Gotcha.** Warm cave fill made each mine one orange (`3e7c9fe`);
  violet shade lets a lamp's warm pool read.

#### 16. Lamps: a fixed pool of `PointLight`s, decay 1.6 (B12)

- **What.** 48 (desktop) or 12 (phone) `THREE.PointLight`s made once;
  every frame the game's lamps are scored by distance, radius and
  priority and take the slots. Desktop uses
  `renderer.lighting = new ClusteredLighting(256, 32, 24, 32)`
  (`gfx.ts:125`). Decay 1.6 instead of 2, intensity matched to the old
  painted falloff. `light.ts:383-510`.

```ts
const LAMP_GAIN = 2.4;
const LAMP_DECAY = 1.6;
...
p.intensity = 0.44 * (l.radius / 3) ** 2 * Math.PI * 2.2 * k
  * LAMP_GAIN * Math.pow(Math.max(l.radius, 2) / 2, LAMP_DECAY - 2);
// a far lamp fades in over 50 m, not at a line
let k = l.intensity * (1 - smoothstep(sc[i].d - l.radius, 100, 150));
```

- **Numbers.** Decay 1.6, gain 2.4, fade between 100 and 150 m,
  flicker from two sines (11 and 23.7 rad/s).
- **Effect.** r8 holding: "Lamps on main-street and depot. Warm,
  small, with a visible source." R2 G3: "emissive windows and
  lanterns hold one late-afternoon image everywhere".
- **Cost.** `docs/look/siblings/README.md`: "every slot is in use in
  every frame shot", 48 lights per fragment on desktop.
- **Verdict: WORKED** for town lamps (`3cb0848`). Lamps cast no
  shadows: r8 fault 11 "The lamp posts and the hero cast no shadow"
  in the pump house.
- **Gotcha.** A fixed pool keeps the light count constant, so no
  shader recompiles. Physical decay 2 burned out the lamp's own post
  and reached nowhere.

#### 17. Fixed lamps baked into a top-down map (B12, L)

- **What.** A `THREE.DataArrayTexture` (250x250 texels at 2 m, 4
  layers, `HalfFloatType`) holds the irradiance each fixed lamp throws
  on the floor under it, with the floor height in alpha. Surfaces read
  it as irradiance in `MesaAmbient` (`light.ts:127`). Phone only.
  `src/base/pools.ts:25-121`.

```ts
// bake (CPU): per lamp, per texel in its radius
const d = Math.sqrt(dx * dx + dz * dz + hang * hang);
const win = 1 - (d / r) ** 4;
const e = ((l.power * win * win) / Math.pow(Math.max(d, 1), l.decay))
  * (hang / d);
...
// read (TSL)
const t = texture(map, wp.xz.div(ZONE)).depth(band(wp.y.add(0.4)));
const dy = wp.y.sub(t.a.mul(512));
const near = float(1).div(dy.mul(dy).mul(0.012).add(1));
const facing = mix(0.4, 1, smoothstep(-0.7, 0.7, normalWorld.y));
return t.rgb.mul(near).mul(facing).mul(poolsOn).mul(inside);
```

- **Numbers.** Bands split at 70, 190, 290 m; soft shoulder
  `min(1, 6 / (w + 0.2) + 0.25)`; floors take 100%, walls ~70%,
  ceilings 40%.
- **Effect.** Phone floors lit under every fixed lamp, not only the
  12 nearest.
- **Cost.** One texture read per fragment instead of a light loop;
  frees the 12 phone slots for flashes and fires.
- **Verdict: NEUTRAL.** `6793558`. No phone critic round judged lamp
  pools by name; no phone frame-time was ever measured.
- **Gotcha.** The idea came from three sibling rooms (Mossgate, Nine
  Dragon, Cratefall), all of which found it alone
  (`docs/look/siblings/README.md` recipe 1). Desktop still uses real
  lights for the same lamps, so the two tiers light differently.

#### 18. Contact shade: an instanced soft disc under each figure (B8)

- **What.** One `InstancedMesh` of 16 `CircleGeometry` discs with a
  `MeshBasicNodeMaterial`, `opacityNode` a radial falloff times a
  per-instance `k`, `polygonOffset -3`. Placed each frame under the 16
  nearest skinned bodies, fainter under open sky and when off the
  ground. `gfx.ts:340-387`.

```ts
m.colorNode = vec3(0.05, 0.02, 0.05);
m.opacityNode = float(1).sub(smoothstep(0.05, 1,
  length(positionGeometry.xz))).mul(attribute('k', 'float'));
...
k.setX(n, 0.78 * (1 - 0.55 * skyAtPoint(_footP.set(x, fy + 1, z))));
```

- **Numbers.** Radius `clamp(half * 1.3 + 0.2, 0.42, 1.8)` m, fades
  out by 2.5 m off the ground and 34 to 45 m from the camera; opacity
  0.78 under rock, 0.35 under open sky.
- **Effect.** r6 "Hero floats on the ground -> A soft disc per body"
  (`394a7af`). r8 holding: "The hero's contact shadow on desktop. Keep
  it and bring it to the phone."
- **Cost.** One draw.
- **Verdict: WORKED on desktop, FAILED on phone.** r8 fault 19: on the
  phone "lum 0.346 [under the boots]. The dirt beside: 0.340. No
  contact shadow." R2 G3 weakness says the same. Under open sky the
  disc is only 35% and the phone has no GTAO to add to it (inference).
- **Gotcha.** The first version was invisible:
  "`positionLocal` on an instanced mesh already holds the instance's
  matrix, so its falloff was zero everywhere (`positionGeometry` is the
  raw shape)" (`LOOK` r6). three sizes an `InstancedMesh`'s matrix
  buffer when first drawn, so all 16 are always drawn, unused ones at
  scale 0.

#### 19. A reflector for talk close-ups (F54)

- **What.** A dedicated `PointLight` held to the speaker's face, to
  the camera's right and under the eye line, eased in over a quarter
  second; a third as strong when the sun is already on the face.
  `light.ts:421-444`.
- **Numbers.** Colour 0xffe2c4, intensity 16, distance 7, at
  `min(1.7, 0.7 * camDist)` m toward the camera, 0.8 m to the side,
  0.2 m down.
- **Effect.** play3 holding: "The sheriff's talk shot ... a chest-up
  portrait, warm light".
- **Verdict: NEUTRAL.** `2e4025f` had to cut it after the HUD lane
  saw "Fitch went near white in low sun"; play3 13 still has Fitch
  blown out in his talk.
- **Gotcha.** A fixed-intensity key with an auto exposure behind it
  and a white shirt in front is three things moving the same pixel.

#### 20. Wrap light and a grey fill for flesh, cloth and leaves (B14)

- **What.** In `litNode` for `opts.wrap`: the sun wrapped past the
  terminator, plus a sky-and-ground fill made half grey and lifted
  for dark albedos (`mix(base, sqrt(base), 0.5)`), added as emissive.
  `mat.ts:224-240`.

```ts
const round = clamp(ndl.add(u.uWrap).div(u.uWrap.add(1)), 0, 1)
  .sub(max(ndl, 0));
const fill0 = air.skyCol.mul(0.55).add(air.groundCol.mul(0.6));
const fill = mix(fill0, vec3(dot(fill0, LUMA)), 0.5)
  .mul(u.uWrap).mul(1.7);
const lift = mix(base, sqrt(base), 0.5);
glow = glow.add(base.mul(air.sunCol.mul(round).mul(0.35)
  .mul(smoothstep(0.5, 0.9, skyVis))).add(lift.mul(fill).mul(open)));
```

- **Effect.** r7 fault 4 "A black cactus and grey plants in full
  sun ... cactus at lum 0.128" -> `4f37697`; the saguaro shade was
  44,29,31 before.
- **Verdict: WORKED.** Not named in r8.
- **Gotcha.** A violet fill on a dark green leaf gives black: a
  saturated complementary fill has nothing to multiply.

#### 21. The sun's colour pulled a third toward grey (B11)

- **What.** `sunColour()`: (5.4, 3.0, 1.25) lerped 35% to its own
  grey, so paint keeps its hue in the low sun. `light.ts:359-363`.

```ts
const c = new THREE.Color(5.4, 3.0, 1.25);
const grey = c.r * 0.3 + c.g * 0.5 + c.b * 0.2;
return c.lerp(new THREE.Color(grey, grey, grey), 0.35);
```

- **Effect.** `golden/main-street-d`: fronts read mustard, red, green,
  cream and blue (`8187d8d`), where before every surface landed on one
  orange. r3 holding: "Saloon red (#D3352D against #CF3B22)".
- **Verdict: WORKED.** The town palette is in every "holding up" list
  r3 to r8.
- **Gotcha.** A physically "correct" deep-gold sunset sun makes every
  albedo the same orange; desaturate the key and put the colour in the
  sky, fog and grade.

#### 22. Pale albedos "drawn in" (D27)

- **What.** In `litNode`, albedo luma above 0.3 is compressed:
  `drawn = 1 / ((pale - 0.3) * 2 + 1)`, so white is under half of
  itself. Colours over 1 stay emitters. `mat.ts:193-198`.
- **Effect.** r6 "Pale blocks glow: Pale colour took full ambient"
  (`45a962b`); whitewash, canvas and signal posts stop glowing in
  shade.
- **Verdict: WORKED.** Not named again.
- **Gotcha.** A painted-ambient renderer with a strong fill makes any
  near-white albedo look self-lit in shade; real paint is rarely over
  0.6 albedo.

#### 23. Cloud shadows (B15)

- **What.** `cloudShade(wp)`: the low cloud field sampled where the
  sun ray through the point meets a sheet 700 m up, drifting; mixed
  into the sun term. `air.ts:162-171`, used at `light.ts:280`.
- **Numbers.** Shade up to 50%, `smoothstep(0.52, 0.68, den)`; fades
  to an average 0.22 between 1.2 and 4.2 km.
- **Effect.** Drifting patches on mesa tops; hard to see in stills.
- **Verdict: NEUTRAL.** `c134c32`. r3 16 read far smear bands on
  the plain as "a stretched texture seen edge-on, not as cloud
  shadow"; after that, nobody named cloud shadow either way.
- **Gotcha.** A per-pixel ground pattern finer than a pixel at 4 km
  becomes stripes; fade it with distance.

### C: atmosphere and sky

#### 24. The sky gradient: dusk lavender, not night indigo (C16)

- **What.** `skyCol(d)` (`air.ts:69-84`), an analytic gradient
  horizon -> mid -> zenith by elevation and sun azimuth, with two sun
  glows; the scene's `backgroundNode = skyBackground()`
  (`gfx.ts:127`). The sun disc is `smoothstep(0.99966, 0.9998, sd)`
  times (34, 20, 7) (`air.ts:187-189`).

```ts
const mid = mix(vec3(0.4, 0.26, 0.5), vec3(0.98, 0.38, 0.36),
  pow(az, 1.4));
const zen = mix(vec3(0.15, 0.115, 0.34), vec3(0.27, 0.15, 0.36), az)
  .mul(1.3);
const c = mix(hor, mid, smoothstep(0, 0.12, h)).toVar();
c.assign(mix(c, zen, smoothstep(0.12, 0.7, h)));
c.addAssign(vec3(1.4, 0.52, 0.14).mul(pow(sd, 7)).mul(0.12));
c.addAssign(vec3(2.4, 0.95, 0.24).mul(pow(sd, 60)).mul(0.3));
```

- **Effect.** `LOOK`: the targets' top of sky is "near 180, 115, 125,
  ours was indigo (92, 61, 124)" (`08fc756`). r5 holding: "Saloon sky
  (140,99,161) against (146,102,163)". r7 holding: "Main street sky
  (195,123,136) against (192,126,142)".
- **Verdict: WORKED.**
- **Gotcha.** A bright glow round the sun pushed a quarter of the sky
  to cream through the tone curve (`a2772ff`): keep the halo orange and
  small. r8 4: Perdition's sun is still "a flat pale disc with no hot
  core".

#### 25. Evening cloud: a deck lit by its thickness to the sun (C19)

- **What.** In `skyBackground`, a 2D cloud field projected onto a
  dome (`d.xz / (d.y + lift)`), stretched across the sun line, with a
  two-sample march toward the sun for thickness, Beer-style
  `exp(-22 * thick)`, mauve body and gold sunward edge. High wisps on
  a second, thinner deck. `air.ts:193-229`. The texture is a 512x512
  tiling `DataTexture` of billow, ridged and second-billow noise built
  in code (`src/base/detail.ts:96-160`).

```ts
const uv = deck(0.4, 0.8, 0.33, 1, 0);
const den = field(uv);
const cover = smoothstep(0.48, 0.48 + 0.09, den);
const thick = max(field(uv.add(vec2(0.03, 0.0))).sub(0.48), 0)
  .add(max(field(uv.add(vec2(0.085, 0.006))).sub(0.48), 0));
const light = exp(thick.mul(-22)).mul(float(1).sub(body.mul(0.35)));
const litC = mix(vec3(1.15, 0.6, 0.52), vec3(1.75, 0.95, 0.46),
  pow(az, 1.2));
```

- **Numbers.** Threshold 0.48; stretch 0.8 x 0.33 (bars across the
  sun line); high deck alpha 0.46; drift `time * 0.0022`.
- **Effect.** `golden/main-street-d`, `high-rim-d`, `mission-d` after:
  torn, lit cloud where before were smeared streaks.
- **Verdict: WORKED, after churn.** Eight commits: torn bars
  `a853459`, puffs `f1c45aa`, wisps `24d79dd`, bars again `eeddb8d`,
  lit by thickness `e852405`, cumulus `04964aa`, by height `84ea99a`,
  more cover `e27485a`. Critic faults: r1 "smeared radial streaks",
  r2 "ragged pink blots with dark cores", r3 "flat torn shards",
  r4 "flat rose cloud", r5 "thin pale streaks with no volume". r8
  holding: "The skies. Clouds in saloon, depot, main-street and
  mission are painterly and sit well in the violet."
- **Gotcha.** Lit by a single step, a cloud is a paper cut-out; two
  taps toward the sun are enough to give a gold edge and a mauve heart.

#### 26. Cumulus as ranks of round lobes on a level base (C19)

- **What.** Three ranks round the horizon (120, 80, 48 cells by
  compass bearing, so no seam), each cell a heap of two circles
  standing on a base height, edge broken by noise, lit by height in
  the heap and by noise, never per lobe. `air.ts:236-279`.

```ts
for (let l = 0; l < 2; l++) {
  const rr = l ? r.mul(0.62) : r;  // second lobe on the shoulder
  const ly = l ? r.mul(0.95).add(y0) : r.mul(0.3).add(y0);
  const sj = float(1).sub(length(vec2(u.sub(lx).mul(w),
    d.y.sub(ly))).div(max(rr, 1e-4)));
  best.assign(max(best, sj));
}
...
const lightK = clamp(clamp(d.y.sub(y0).div(w * 1.3), 0, 1).mul(0.95)
  .add(lump.mul(0.7)).add(bill.mul(0.5)).sub(0.02), 0, 1);
```

- **Numbers.** Base heights 0.05, 0.105, 0.2 (sin of elevation);
  coverage threshold 0.46; three colours under/mid/top.
- **Effect.** `golden/mission-d` after: heaped cloud over the ruin.
- **Verdict: WORKED.** r6 "Sky flat, clouds wisps" -> `04964aa`; r7
  fault 1 "Clouds are made of visible discs" -> `84ea99a`; r8 holding
  "The skies". r8 4 still finds "two flat yellow blobs in the sky
  [needles] read as discs".
- **Gotcha.** `LOOK` r6: "level bars were streaks, a height line over a
  base was a mountain range whatever the noise, plain circles were soap
  bubbles; what reads is a heap of round lobes on a level base with
  noise on the outline and no outline drawn." Shading each lobe
  separately draws every lobe's lower arc across the cloud.

#### 27. Aerial perspective as the scene's `fogNode` (C17, C18)

- **What.** `scene.fogNode` mixes every fogged material toward
  `fogAmount()`: uniform haze plus an analytic exponential height fog
  (scale height 46 m), coloured warm toward the sun and violet away,
  blended into the sky's own horizon colour past 350 m to 2.6 km, and
  capped at 0.86 so far rock keeps its own colour.
  `gfx.ts:129-132`, `air.ts:91-116`.

```ts
const od = air.fogDensity.mul(0.45).add(air.dust.mul(0.007))
  .mul(far).toVar();
const H = 46;
const t = select(abs(dy).greaterThan(0.01), dy.div(H), float(1));
const k = select(abs(dy).greaterThan(0.01),
  float(1).sub(exp(t.negate())).div(t), float(1));
od.addAssign(air.fogDensity.mul(1.485)
  .mul(exp(max(cam.y.sub(8), -30).div(H).negate())).mul(far).mul(k));
...
col.assign(mix(col, horizon(d).mul(0.92), smoothstep(350, 2600, dist)));
return vec4(col, clamp(f, 0, 0.86));
```

- **Numbers.** Fog density 0.00046 (game-driven), starts 12 m out,
  H = 46 m, low haze cut a quarter in `442cca1`, cap 0.86
  (`d5b329e`).
- **Effect.** `golden/high-rim-d`, `mission-d` after: far mesas in the
  sky's own colour.
- **Verdict: WORKED for colour, FAILED at the haze edge.** r5 holding:
  "Far mesas in haze in mission and high-rim. They sit in the sky's own
  colour." r6 "Far cliffs one flat tone: Haze reached the full" -> cap.
  But r7 3 "Haze of a colour the sky does not have, with a hard top
  edge" and r8 4 "Needles: the haze ends on a ruled line ... the blue
  channel falls from 124 to 100 between y 152 and y 156 ... the
  painting drifts from 109 to 97 over twenty rows". R2 G1: "far
  mesas are pale stacked boxes on a ruled haze".
- **Gotcha.** The ruled line is where the far ground plane (entry 29)
  meets the sky background, both drawn by different functions (the
  plain by `farGroundNode`'s own haze, the band by `horizon()`), not
  where the fog ends (inference from the code: the plain is at the
  far plane and the sky is a `backgroundNode`).

#### 28. Far mesas painted into the sky background (E46)

- **What.** `mesaRank()`: three ranks of mesa silhouettes drawn inside
  `skyBackground` by compass bearing (41, 29, 19 cells), each cell a
  mesa, butte or nothing with its own width, height, talus skirt,
  one-step shoulder, lit end, two pale beds. `air.ts:135-154`,
  `air.ts:289-309`.

```ts
const butte = step(0.6, r2);
const wd = mix(mix(float(0.1), float(0.3), r3),
  mix(float(0.03), float(0.07), r3), butte);
const H = mix(mix(float(0.42), float(0.8), r4),
  mix(float(0.5), float(1), r4), butte);
const cliff = clamp(wd.sub(ax).div(mix(float(0.012), float(0.02),
  butte)), 0, 1);
const step1 = float(1).sub(step(wd.mul(0.5), x.mul(sign(r1.sub(0.5))))
  .mul(r4.mul(0.25).add(0.08)));
```

- **Effect.** `golden/high-rim-d` after: a row of flat-topped boxes
  with stripes across the horizon.
- **Verdict: FAILED.** r7 2 "Far mesas are flat slabs from one mould"
  -> `7da4258`, `84ea99a`; r8 3 "Far mesas are stacked boxes ... like
  cardboard steps"; play3 27 "stacked pale boxes"; R2 G1 and G4 both
  name them, and R2 gap 8 "box mesas thin the walks".
- **Gotcha.** A silhouette built from `step`, `clamp` and a single
  shoulder can only make trapezoids. Real buttes need an eroded edge
  at the pixel scale (noise on the outline at 2 to 3 octaves), or
  geometry: impostor cards baked from the zone's own rock, or low-poly
  meshes on a ring (section 4).

#### 29. The far desert: a plane pinned to the far plane (E46)

- **What.** `farGroundNode()` (`mat.ts:594-650`): a
  `MeshStandardNodeMaterial` with `fog = false`, its own `outputNode`
  haze that ends on `horizon()`, a `vertexNode` that pins depth at
  `w * 0.99999`, `depthWrite = false`, and a stated level
  `normalNode`. Ground colour from summed sines, not the noise
  texture; shader-drawn scrub dots (entry 30).

```ts
m.outputNode = Fn(() => {
  const f = fogAmount(positionWorld, cameraPosition);
  const hz = horizon(normalize(positionWorld.sub(cameraPosition)))
    .mul(0.92);
  const hazed = mix(output.rgb, mix(f.rgb, hz, 0.6), max(f.a, far));
  return vec4(mix(hazed, hz, smoothstep(5000, 24000, dist)), 1);
})();
m.normalNode = normalize(cameraViewMatrix.mul(vec4(0, 1, 0, 0)).xyz);
m.vertexNode = Fn(() => {
  const p = modelViewProjection;
  return vec4(p.xy, p.w.mul(0.99999), p.w);
})();
```

- **Effect.** `golden/high-rim-d` and `town-from-above-d` before: a
  hard horizon and a smeared plain; after: a soft plain that dissolves
  into the sky.
- **Verdict: WORKED for the seam, FAILED for content.** Seam fixes
  `1c54511` (r4 "pale band between the plain and the far mesas"),
  `6dcf7ec` (r3 "Ruled far plain: noise map's texels showing" ->
  rolling waves), `93b94df` (phone grid of dashes). But r8 2 "The far
  land is empty ... high-rim, plain, box detail F 1.29, P 3.47";
  R2 G2 "an empty plain behind town".
- **Gotcha.** `flatShading` derives the normal from `dFdx`/`dFdy` of
  position; 30 km out on the phone tier the derivatives lost precision
  and the normal broke into blocks that the low sun lit as a grid of
  dashes. State the normal yourself (`LOOK` r4, checked by turning
  each light off).

#### 30. Far scrub drawn in the ground shader (E38, E46)

- **What.** `farScrub(wp, cell, k)`: one bush per random grid cell as
  a grey-green dot plus a long shadow away from the sun, drawn out
  along the line of sight by the ground's foreshortening so it reads
  upright. Used past 110 m on the terrain, two scales on the far
  plain. `mat.ts:62-84`, `mat.ts:394-396`, `mat.ts:615-619`.

```ts
const sinE = clamp(abs(toEye.y).div(max(length(toEye), 1e-3)), 0.55, 1);
const view = normalize(toEye.xz.add(vec2(1e-4, 0)));
const bush = float(1).sub(smoothstep(size.mul(0.7), size,
  length(vec2(dot(at, vec2(view.y.negate(), view.x)),
              dot(at, view).mul(sinE))))).mul(has);
```

- **Numbers.** Cells 4.3 m (terrain, 110 to 1,900 m), 11 m and 34 m
  (far plain, to 9 km); dot size 0.12 to 0.23 of a cell.
- **Verdict: FAILED.** `0c9b50d` answered r7's "Far plain bare: No
  scrub past 110 m"; r8 2 still measures high-rim's plain at 1.29
  against 3.47, town-from-above 1.32 against 5.53. At the golden
  lenses the dots are under a pixel or two and read as speckle (play3
  27: "the sand is one speckle").
- **Gotcha.** The `sinE` clamp at 0.55 caps the stretch at about 1.8x,
  so from a rim at grazing angles a dot is still a flat smear
  (inference).

#### 31. The dust storm as one uniform everywhere (C22)

- **What.** `air.dust` (0 to 1) mixes `stormCol()` (peach, brighter to
  the sun, rolled by the cloud texture) into horizon, sky, fog, cloud
  and far mesas at 0.85, adds `dust * 0.007` to fog density, and adds
  a sun-side lit-dust term to the ambient. `air.ts:55-58`,
  `air.ts:96`, `light.ts:114-115`.

```ts
const stormCol = (k, d) => {
  const roll = C(d.xz.div(abs(d.y).add(0.7)).mul(0.3)
    .add(vec2(air.time.mul(0.012), 0.3)));
  return vec3(1.0, 0.5, 0.3).mul(k.mul(0.55).add(0.68))
    .mul(roll.r.mul(0.7).add(roll.g.mul(0.3)).mul(0.62).add(0.7));
};
...
a.addAssign(vec3(1.0, 0.5, 0.24).mul(air.dust)
  .mul(toSun.mul(toSun).mul(0.65).add(0.35)).mul(2));
```

- **Effect.** `golden/storm-d` before: the Needle a ghost in flat
  beige; after: the Needle and canyon wall read, in pink-brown. Det
  0.78 to 1.53, sd 0.088 to 0.079.
- **Verdict: FAILED.** r4 "Storm hides the butte: Dust 0.026 a metre
  -> 0.011"; r6 "Storm is one tone"; r8 5 "Storm is one muddy value.
  No sky, no depth ... sd F 0.082, P 0.105 ... Darkest one percent: F
  0.318, P 0.200". R2 G3 and G6: "the storm one even, muddy veil".
- **Gotcha.** One colour mixed at one weight everywhere compresses the
  whole frame into the dust's value. A storm needs value structure:
  near dark, far bright, a sun hole, sheets of different density
  (section 4).

### D: surfaces

#### 32. Rock: strata, jointed blocks, tilted normals (D24, D28)

- **What.** The terrain's `MeshPhysicalNodeMaterial`
  (`terrainNode`, `mat.ts:263-591`). Colour: a strata `DataTexture`
  read by warped height, darkened and dusted to measured RGB; a
  procedural block grid (`blockOf`, columns 11 m wide, courses 5 to
  13 m tall since `ef0a4fe`) with each block's colour set by its turn
  to the sun; joints at least a pixel wide at any range; laminations
  and partings along the beds; varnish streaks. Normal: each block
  tilts its own way (`normalNode`, `mat.ts:546-569`).

```ts
const blockOf = (along, y) => {
  const warp = N(vec2(along.div(190), y.div(150))).rg.sub(0.5);
  const u = along.div(11).add(warp.x.mul(2.2));
  const col = floor(u);
  const tall = h(vec2(col, 9.1)).mul(8).add(5);
  const v = y.div(tall).add(warp.y.mul(0.8)).add(h(vec2(col, 3.7))
    .mul(5.3));
  ...
};
const jointW = max(float(0.3), length(wp.sub(cameraPosition))
  .mul(0.0035));
rock.mulAssign(float(1).sub(fall(0.0, jointW, blk.z).mul(0.4)
  .mul(faceC)));
...
const tilt = side.mul(clamp(turn, -cap, cap))
  .add(vec3(0, clamp(lean, -cap, cap), 0));   // cap = 0.55
const nw = normalize(n.add(tilt.mul(face).mul(facet * 2)...));
```

- **Numbers.** Rock tint (0.86, 0.65, 0.78) then pale-bed split;
  blocks 11 m by 5 to 13 m; joint 0.3 m or 0.35% of distance, 40% dark;
  facet 0.9, tilt cap 0.55, eased underground; lamination 20% at
  `sin(sy * 5.5)`, partings 38%; varnish 14%.
- **Effect.** The single most visible change: `golden/widows-needle-d`
  det 2.30 to 3.94, `canyon-d` 2.81 to 3.77, `perdition-d` 2.17 to
  3.19; the run's own box measure of Main Street's butte 2.87 to 3.85
  against the painting's 3.80 (`LOOK` r8). Sunlit tone: `LOOK` r4
  "the Main Street mesa 181,89,63 against 158,80,67 (it was
  203,81,47)".
- **Cost.** Desktop only for the normal (`surface.rich`); phone keeps
  the block colours but no tilt (`mat.ts:570-576`). Not measured.
- **Verdict: FAILED as rock form, WORKED as tone.** Named in every
  round: r1 "crack net on rock", r2 "Soot on cliffs", r3 "Blotchy
  cliffs", r5 "Dark triangles on walls" and "White band in saw teeth",
  r7 14 "The cliff reads as wood grain", r8 1 "Rock faces are smeared
  where the paintings cut clean blocks" in 14 frames. R2 G1 (which fell
  8 to 7): "Mesa faces close up wear a cellular 'flagstone' pattern
  that reads as a tiled stencil, not layered rock, and it is in most
  daylight frames". r7 holding still credits the sunlit tone: "The
  near mesas and buttes in sun ... carry the look."
- **Gotcha.** A rock face's form is in its silhouette and its cast
  shadows, and a normal tilt makes neither. `LOOK` r8 says it plainly:
  the near cliffs "want ledges and rubble in the mesh, which no shader
  gives" (Lazy K 1.84 against 3.77). The block grid is also projected
  along x or z by the wall's rounded normal, so any wall that turns
  shows the grid as a regular cell pattern: the "stencil" (inference).

#### 33. Rounded normals as a vertex attribute beside the facets (D30)

- **What.** `roundedNormals()` (`src/world/terrain.ts:131-176`) sums
  area-weighted face normals per welded vertex at load and writes an
  `Int8` `sn` attribute; the material reads it as a varying and uses
  it to decide sand against rock, to light loose ground, to pick the
  wall's axis for blocks, and to smooth the terminator where a wall
  grazes the sun (`grazed`, `mat.ts:536-545`).

```ts
const vSn = varying(attribute('sn', 'vec4').xyz);
const upOf = (n) => mix(n.y, normalize(vSn).y, 0.85);
...
const grazed = (n) => {
  const sn = normalize(vSn);
  const a = dot(n, air.sunDir);
  const b = dot(sn, air.sunDir);
  const k = float(1).sub(smoothstep(0.1, 0.42, abs(b)));
  const lone = /* facet disagrees with its slope about the sun */ ...;
  return normalize(mix(n, sn, max(k, lone)));
};
```

- **Effect.** r4 "Triangle faults on banks -> Rounded normals"
  (`a0bcb03`); r5 "Dark triangles on walls", "White band in saw
  teeth", "Zigzag sand edge" all fixed by reading `sn`
  (`43b2b79`, `e529798`). `golden/west-portal` harlequin slope of r1
  is gone.
- **Cost.** A load-time pass (logged as ms); 4 bytes a vertex.
- **Verdict: WORKED.** None of those faults returned.
- **Gotcha.** Any per-facet decision (sand or rock, block pattern,
  lit or not) on a voxel mesh comes out as a harlequin of triangles;
  decide by a smooth normal, light by the facet.

#### 34. Ground: lit-edge stones, ruts, prints, plates (D24, E40)

- **What.** In `terrainNode`: a 512x512 detail `DataTexture` made in
  code (Voronoi joints, per-cell tone, stones as flat discs, grain;
  `detail.ts:23-90`). Stones are read three times at 21, 8, 5.1 and
  2.7 m tiles; each stone's sunward edge is found by sampling one
  texel toward the sun. Road ruts come from a baked road ramp texture;
  prints, trodden pocks, ripples, drifts, clods and plates are more
  reads. `mat.ts:407-519`.

```ts
const stone = (scale, shift, reach) => {
  const uv = wp.xz.div(scale).add(shift);
  const here = D(uv).b.sub(0.5);
  const toSun = abs(D(uv.add(sunXZ.mul(reach))).b.sub(0.5));
  const body = abs(here);
  return vec4(smoothstep(0.06, 0.12, here),
    smoothstep(0.06, 0.12, here.negate()),
    max(body.sub(toSun), 0), max(toSun.sub(body), 0));
};
...
alb.mulAssign(float(1).add(clamp(st.z, 0, 0.5).mul(0.9))
  .sub(clamp(st.w, 0, 0.5).mul(0.9)));
```

- **Numbers.** Small stones fade 14 to 60 m, plates and clods 50 to
  170 m; ruts at 0.74 m from the road's centre line, a second pair 2.7
  m out, 36% dark (halved in `4e4ee9e`), berms +12%.
- **Effect.** `golden/main-street-d` before: cream street with one
  wandering line; after: red earth with stones, ruts and plates. det
  2.50 to 3.50; `camp-d` 2.39 to 3.42.
- **Verdict: WORKED near, FAILED past ~60 m.** r7 holding:
  "Near-ground grain. The pebble and speckle under the camera in
  `camp-d`, `hollow-d`, `pump-house-d`, `play` and `play-p`." But r8 19
  "main-street, x 800-1440, y 650-900: bare. Detail F 1.48, P 3.30";
  r8 12 town-from-above ground "No tufts, ruts or prints"; play3 27 "the
  sand is one speckle". Ruts churned 5 commits (`progress.md` §c).
- **Gotcha.** Every layer fades out before it is sub-pixel (correct,
  against shimmer), so at golden distances the ground is back to one
  tone. A mid scale (patches of 5 to 30 m: plant litter, wash
  channels, darker hardpan) that survives to 300 m was missing
  (inference from r8 1's "the middle scale is missing").

#### 35. Almost no mirror on dry ground and rock (D27)

- **What.** `m.specularIntensityNode = mix(0.03, 1, glossV)` on the
  terrain (`mat.ts:580`); rock gloss near zero (`20e5e3f`).
- **Effect.** r3 "Glassy pale sheets: Rock had a mirror -> Next to
  none"; the ground toward the low sun stopped burning to white
  (`ce28629`).
- **Verdict: WORKED.**
- **Gotcha.** `MeshStandardNodeMaterial`'s default 4% F0 at a grazing
  14-degree sun is a mirror; dry sand and sandstone want ~1%.

#### 36. Emitters from albedo over 1: windows, lanterns (D33)

- **What.** `litNode` turns any vertex colour over 1 into emission:
  `glow = max(alb - 1, 0) * 5` (`mat.ts:203`). Lit windows are
  modelled in the `MeshBuilder` as a room in vertex colour: dark floor
  band, lamplit wall brighter toward the lamp, the lamp, drapes, blind
  or half curtain, sometimes a figure's shadow, dark sash bars
  (`src/world/props/town.ts:304-420`).

```ts
const GLASS_LIT: Col = [2.05, 1.02, 0.3];  // was 2.5, 1.45, 0.52
const GLASS_DIM: Col = [1.2, 0.58, 0.19];
// Hollow lantern glass, src/world/places/mines-north.ts:40
const GLASS: Col = [3.0, 2.05, 1.05];  // was 6.5,3.4,1.0 then 3.15,2.3,2.0
```

- **Effect.** `golden/hollow-d` after: discrete amber lanterns.
  `docs/look/caves/README.md`: saturated yellow 1.14% to 0.25% of the
  frame (painting 0.22%).
- **Verdict: NEUTRAL.** Glass colour churned: (6.5, 3.4, 1.0)
  "clipped to pure saturated yellow" (r7 10), (3.15, 2.3, 2.0) read
  "white" (r8 8), (3.0, 2.05, 1.05) after (`83d0af1`, not yet seen by
  a critic). Windows: r6 "flat yellow panes ... 249,181,90" ->
  (2.05, 1.02, 0.3) (`c5688f8`); r7 still "flat windows" at the
  saloon; r8 12 "Few windows are lit". The room-behind-the-window
  geometry (`ffde283`) was never praised by name.
- **Gotcha.** An emitter with no blue clips to saturated yellow; one
  with too much goes white. Through a hue-preserving curve (entry 4) the
  target is the painted pixel's ratio, about R:G:B = 3 : 2 : 1.

#### 37. Paint that is not one flat colour: mottle in model space (D24)

- **What.** `mottle()` multiplies every lit albedo by a blotch and a
  fine tooth from the cloud texture, sampled in `positionGeometry` so
  it rides with moving things. Desktop only. `mat.ts:94-100`.

```ts
const blotch = texture(c, vec2(p.x.add(p.z.mul(0.37)),
  p.y.add(p.z.mul(0.61))).div(2.3)).r;
const tooth = texture(c, vec2(p.z.add(p.x.mul(0.43)),
  p.y.sub(p.x.mul(0.29))).div(0.47)).b;
return float(1).add(blotch.sub(0.55).mul(0.3 * amount))
  .add(tooth.sub(0.5).mul(0.2 * amount));
```

- **Numbers.** +/-15% blotch at 2.3 m, +/-10% tooth at 0.47 m;
  amount 1.4, 0.55 on rimmed figures.
- **Verdict: UNPROVEN.** `b3ca0bb`. No round credits or blames it;
  r8 15 "Built things are flat, one colour to a face" with it on.

#### 38. A grain attribute: timber streaks, masonry cracks (D26, D27)

- **What.** `MeshBuilder` writes a signed-byte `grain` vec4 per vertex
  (grain axis xyz, w = +127 timber, -127 masonry; boxes and lofts much
  longer than wide are timber by shape; `src/chars/build.ts:52`,
  `build.ts:422`). `built()` in `mat.ts:112-142` draws streaks and
  contour-line grain along the axis, darker end grain, and on masonry
  a few cracks and patches from the detail texture. Desktop only.

```ts
const ax = normalize(g4.xyz.add(vec3(0, 1e-4, 0)));
const along = dot(p, ax);
const across = dot(p, cross(ax, nG));
const streak = texture(c, vec2(along.mul(0.23), across.mul(6.1))).r
  .sub(0.5);
const field = texture(c, vec2(along.mul(0.1).add(0.37),
  across.mul(3.3).add(0.21))).b;
const f = fract(field.mul(6));
const line = float(1).sub(smoothstep(0.04, 0.13,
  min(f, float(1).sub(f))));
const timber = float(1).add(streak.mul(0.62))
  .mul(float(1).sub(line.mul(0.32))).mul(float(1).sub(end.mul(0.22)));
```

- **Effect.** Close timber shows grain; mission blocks barely change.
- **Verdict: FAILED at golden range.** `ce10f65`, `d82f476` answered
  r7 7 "Timber is one colour per face" and 13 "Masonry is blank". r8
  15: "mission, ruin wall ... detail F 0.91, P 2.27. One flat orange
  per block. A crack is three thin lines." R2 G2: "Many built faces
  are one flat colour." My mission-d det: 2.18 to 2.19.
- **Gotcha.** The masonry term is gated to patches by
  `smoothstep(0.54, 0.66, ...)` and only darkens by up to 30%, so most
  of a wall gets nothing (inference). Built-surface detail at 20 to
  60 m needs geometry or a real texture set, not one more multiplier.

#### 39. Clapboard, shingle, joinery as geometry (E36, E37)

- **What.** Not a shader: the building grammar and prop kit write
  real lapped clapboard (`clapboard()`, `town.ts:103`), board and
  batten, shingle courses with a grain down the slope
  (`roofPlane`, `town.ts:188`), sawn members (`joinery.ts`: `tbox`,
  `trod`, `beam`, `planks`), coopered barrels, all in vertex colour
  inside merged cell meshes.
- **Numbers.** Clapboard 0.21 m courses lapped 0.03 m, boards 2.2 to
  4.8 m long, about one board in eight newer or older; `tbox` is 12
  triangles, as a box is.
- **Effect.** `golden/main-street-d` after: fronts with lapped boards
  and trim.
- **Cost.** `docs/look/props/README.md`: +0.7% to +2.8% triangles, +0
  draws per lens.
- **Verdict: WORKED near, FAILED from above.** r8 scores the saloon
  7.5 and calls it "the model for the rest"; r8 holding: "The saloon
  front. Sign lettering is crisp, trim is clean". But r8 12
  "Town-from-above: chequer roofs on bare red ground ... detail F
  1.85, P 4.84" and r7 18 "Roofs are light with oversized shingles".
- **Gotcha.** Geometry detail costs almost nothing in a merged cell
  and shows on both tiers; it was the cheapest detail the run bought.
  Shingle rows at 100 m need a mip-safe texture or normal map, not
  more triangles.

#### 40. The river as a node shader (E45)

- **What.** A `ShaderPort` entry (`river`, `src/base/ports.ts:120-199`)
  that rebuilds the old GLSL river in TSL: three octaves of value noise
  for ripples, finite-difference normal, Schlick-style fresnel,
  analytic sky and canyon-wall reflection, jade to teal by depth from a
  baked bed texture, boils, foam at the bank, crest lines cut from a
  bent noise field, and its own haze. Writes depth and a full veil.

```ts
const fres = pow(float(1).sub(max(dot(n, V), 0)), 5).mul(0.97).add(0.03);
const body = mix(vec3(0.34, 0.56, 0.36), vec3(0.02, 0.25, 0.2),
  smoothstep(0.2, 3.2, d)).toVar();
...
const bent = cq.mul(2.2).add(vec2(vnoise(cq.mul(1.3).add(7.7)),
  vnoise(cq.yx.mul(1.1).add(2.3))).sub(0.5).mul(1.6));
const ridge = float(1).sub(abs(vnoise(bent).mul(2).sub(1)));
const crest = smoothstep(0.9, 0.97, ridge).mul(patch)
  .mul(smoothstep(0.4, 1.4, d)).mul(0.55);
```

- **Effect.** `golden/canyon-d` after: lighter teal with crests.
- **Verdict: NEUTRAL.** r5 and r6 holding: "The canyon river. Its
  colour and its pale shore line match." r7 6 "Squared foam lines on
  the river" -> `6c7aa2b`; r8 17 "white zigzags ... sand meets teal on
  a clean line. No foam, no wet band". R2 G6: "The river is a static
  pattern of repeated white strokes."
- **Gotcha.** Ridged value noise cut with a tight `smoothstep` follows
  the noise lattice: right angles and square spirals. Domain-warp
  first. Shore foam needs the scene depth under the water, which this
  shader does not read (it reads a baked bed height).

#### 41. The Mother Lode: beds, and veins as isoline distance (E47)

- **What.** `src/base/lode.ts`: walls read by angle round the
  chamber (`atan`), three nested bed scales with a light lip and dark
  undercut; floor plates; veins drawn as the distance to a contour of
  a noise field, `|fract(F) - 0.5| / |grad F|`, with the gradient taken
  across three texels; each vein lights the rock a stride round it in
  the emissive.

```ts
const F = N(vuv).r.add(N(vuv.mul(5.3)).g.sub(0.5).mul(0.028)).mul(5);
const e = 1.5 / 256;
const rise = vec2(N(vuv.add(vec2(e, 0))).r.sub(N(vuv.sub(vec2(e, 0))).r),
  N(vuv.add(vec2(0, e))).r.sub(N(vuv.sub(vec2(0, e))).r));
const slope = length(rise).mul(5 / (2 * e)).div(mix(float(75),
  float(65), plan));
const dist = abs(fract(F).sub(0.5)).div(max(slope, 0.05));
const core = fall(wide.mul(0.35), wide, dist).mul(run);
const halo = fall(wide, 0.6, dist);
```

- **Effect.** `golden/mother-lode-d` before: a dark void of white
  scribble and floating shards; after: a lit cavern with blue stone,
  veins and crystals. `docs/look/caves/README.md`: wall detail 0.60 to
  2.82 (painting 2.98), floor lum 0.167 to 0.312 (0.330).
- **Verdict: WORKED, partly.** Scores r1 1, r7 4.0, r8 5.5. R2 G1:
  "the step into the blue-white crystal Mother Lode still reads as the
  same handmade zone". r8 10: "the wall is a diamond chequer ... The
  cave is lighter and flatter than painted."
- **Gotcha.** A TSL `toVar` (`silverV`) assigned inside `colorNode`'s
  `Fn` reached the emissive and metalness nodes as zero: the veins lit
  nothing until their light was recomputed in the emissive itself
  (`docs/look/caves/README.md`; NEXT still lists `silverV` as dead).

### E, L: form and budget

#### 42. Fewer draws: far blocks, a phone LOD, bone-sphere culling (L89)

- **What.** (a) Static pieces gathered into 100 and 200 m blocks that
  draw as one index range of shared buffers once wholly past 75 or
  150 m (`src/world/blocks.ts`, `Blocks.seeAll` at `gfx.ts:492`).
  (b) On the phone, far rock blocks simplified with three's bundled
  `MeshoptSimplifier` to 0.15 m and 0.3 m error, borders locked
  (`terrain.ts:178-214`). (c) Skinned bodies culled by a sphere round
  their bones (`src/render/movers.ts:55`).

```ts
const [out] = S.simplify(idx, pos, 3, 0, err,
  ['LockBorder', 'ErrorAbsolute']);
geo.setIndex(new THREE.BufferAttribute(out, 1));
geo.setDrawRange(0, Infinity);
```

- **Effect.** None visible, by design (`budget`: RMSE within the noise
  of two shots of one build).
- **Cost.** `budget`: Main Street desktop 1,179 to 601 draws with far
  blocks (triangles x1.41); phone far LOD 145k triangles saved at Main
  Street; bodies: camp 72 draws and 108k. Phone totals over 19 lenses
  6,534 to 4,240 draws, 31.26M to 10.25M triangles. Worst phone lens
  after: 299 draws (Widow's Needle), 1.02M triangles (Main Street).
- **Verdict: WORKED.** `b427d08`, `f96fd86`, `f463ddb`, `72a6643`.
  The 600 m block level was "close to a wash" and removed.
- **Gotcha.** A block drawn whole is drawn even when half is off
  screen: draws halve but triangles rise. On WebGPU that trade is
  right.

#### 43. Vegetation: an ecosystem kit (E41, E42, E43)

- **What.** Outside `src/base`: species per country, saguaro, cholla,
  sage, juniper and so on as faceted code meshes in
  `src/world/props/nature.ts`, placed by `src/world/scatter.ts`; still
  ones merged into cells. Leaves sway on a material of their own
  (`windPos`, `mat.ts:22-33`, `59fb697`).
- **Effect.** `golden/lazy-k-d`, `camp-d` after: grass tufts, sage,
  saguaro with arms.
- **Verdict: FAILED.** r8 13 "One plant, evenly spread. Bushes that
  read as rock shards" (camp, Long Drop, west portal, Lazy K,
  high rim). R2 G2: "one kind of cactus, grass and dry shrub scattered
  evenly at predictable intervals".
- **Gotcha.** Solid faceted canopies with flat normals read as stone
  under a low sun; foliage needs alpha cards or a wrap-lit, normal-
  bent canopy (section 4). The saguaro arm fix `3700819` moved every
  plant in the world because scatter draws from one random stream
  (put back in `79aff41`).

### H, I: effects and camera

#### 44. The `ShaderPort` shim for old `ShaderMaterial`s (H69)

- **What.** `renderer.library.addMaterial(ShaderPort,
  'ShaderMaterial')` (`ports.ts:245-247`): whenever the WebGPU renderer
  meets a `ShaderMaterial`, it builds a `ShaderPort` node material
  instead, which finds the shader by a phrase in its GLSL source and
  rebuilds the look in TSL, following the original's uniforms by
  reference. No match: drawn as nothing, warned once, counted in
  `stat.unported`. `ports.ts:209-243`.

```ts
const PORTS: [string, Port][] = [
  ['tBed', river],
  ['vC.rgb * vC.a', vertexGlow],
  ['vF.rgb * abs(vF.a)', facets],
  ['uCol.rgb * uCol.a', ring],
  ['position.y / 5.0 + 0.5', pillar(5, 0.5, 1.6, 0.55, 3.0, 9.0, 2.2)],
  ...
];
class ShaderPort extends THREE.NodeMaterial {
  setup(builder) {
    const src = (this.fragmentShader ?? '') + (this.vertexShader ?? '');
    const hit = PORTS.find(([k]) => src.includes(k));
    glowOnly(this);
    if (hit) hit[1](this, this.uniforms ?? {});
    else { console.warn('base: no port ...'); nothing(this, {}); }
    return super.setup(builder);
  }
}
```

- **Verdict: WORKED as a bridge, a trap as a home.** The whole game
  ran on WebGPU the same evening without touching the effect files
  (`e93e78c`). But after the old renderer was deleted (`f2d29da`,
  02:03), `8ab0bf3` (03:30) still wrote new effects as GLSL strings
  that never run, plus a port keyed to that string. At head 10
  `ShaderMaterial` constructions in 8 files remain (`progress.md` §b).
- **Gotcha.** A shim that draws unknown shaders as nothing fails
  silent in a still frame; watch `stat.unported`. Port the effect
  into its own file as nodes and delete the GLSL.

#### 45. Particles as instanced quads, faceted dust (H70)

- **What.** WebGPU draws a `Points` sprite one pixel wide, so
  `particleTwin()` (`ports.ts:255-326`) builds an
  `InstancedBufferGeometry` quad that reads the game's own point
  buffers as instanced attributes and sizes in pixels in a
  `vertexNode`. Dust is a 5 to 7-sided "cut stone", lit from above in
  the ground's hue; glows (negative alpha) are a cubed radial core;
  premultiplied custom blending; near fade 0.5 to 1.6 m; writes a veil
  for the occlusion pass.

```ts
const seg = float(Math.PI * 2).div(floor(seed.mul(3)).add(5));
const ang = atan(corner.y, corner.x).add(seed.mul(40)).add(Math.PI * 8);
const reach = cos(seg.mul(0.5)).div(cos(ang.sub(floor(ang.div(seg))
  .add(0.5).mul(seg))));
const r2 = select(glow, dot(corner, corner),
  dot(corner, corner).div(reach.mul(reach)));
...
m.blending = THREE.CustomBlending;
m.blendSrc = THREE.OneFactor;
m.blendDst = THREE.OneMinusSrcAlphaFactor;
```

- **Effect.** Dust no longer reads as pale coins or dark discs.
- **Verdict: NEUTRAL.** `223f12b`, `84e7c1d`. R2 G6 stays 6:
  "Hits on flesh and tin are small sparks with little weight".
- **Gotcha.** `adopt()` (`gfx.ts:309-325`) finds `Points` every 20
  frames and hides them behind their twin: a particle system added
  mid-play shows nothing for up to 20 frames (inference).

#### 46. Hit flash as a hot amber rim (H69)

- **What.** In `litNode`, the struck body's emissive mixes to a
  fresnel rim, `pow(1 - N.V, 2.6)`, in (3, 1.9, 1.1), with 1.5% across
  the middle. `mat.ts:251-252`.

```ts
const edge = pow(float(1).sub(max(dot(normalView,
  positionViewDirection), 0)), 2.6);
m.emissiveNode = mix(glow, u.uFlashCol.mul(edge.mul(0.9).add(0.015)),
  u.uFlash);
```

- **Effect.** R1 G6 weakness "The player's hit flash turns the whole
  drifter into a flat white silhouette" is not in R2.
- **Verdict: WORKED.** `576bd06`, `942f841`. play3 17 still has phone
  frames washing pale in one fight; play3's own guess is "a hit flash
  or a knocked-down tint that holds for seconds, added to bloom".

#### 47. A screen-door mask for posts before the lens (I75)

- **What.** `lensMask()` (`mat.ts:151-166`) in `m.maskNode` for
  timber (`grain.w > 0`): pixels of a post within 0.45 to 0.8 m of the
  line from lens to chest, or within a metre of the lens, are
  discarded on an interleaved-gradient dither. Shadows keep the post.

```ts
const gone = max(onLine, atLens).mul(max(g4.w, 0)).mul(air.lensAt.w);
const door = fract(fract(dot(screenCoordinate.xy,
  vec2(0.06711056, 0.00583715))).mul(52.9829189));
return gone.mul(1.02).lessThanEqual(door);
```

- **Verdict: NEUTRAL.** `d82f476`. play3 8 still: "poles, bushes and
  townsfolk stand between lens and hero in about 16 of 410 desktop
  frames". It masks only timber in merged cells; plants and people
  need their own fade. R2 G4 rose 5 to 6, mostly for golden framing.
- **Gotcha.** A merged cell is one draw and cannot fade one post by
  opacity; a per-pixel mask keyed on a vertex attribute can.

### A: tuning

#### 48. Live look dials, then baked (A4)

- **What.** `dial(name, default)` read `?k=name:value,...` from the
  URL (`air.ts:19-20` at `7529fb3^`), so a shot could be re-taken with
  new numbers without a rebuild. `7529fb3` baked every dial to its
  value and deleted the mechanism.
- **Effect.** The four frames shot before and after the bake differ by
  0.5 to 1.4% (`LOOK` r8).
- **Verdict: WORKED** as a tool; `NEXT` now says "Tune by editing it".
- **Gotcha.** `src/base/` is `// @ts-nocheck`: a missing TSL import or
  a duplicate `const` passes `tsc` and fails in the browser (`NEXT`,
  "Traps").

---

## 2. The ten that did the most for the screenshots

Ranked by how much of every frame they changed, with the evidence.

1. **Calibrated palette: a desaturated key, a lavender sky, measured
   albedos** (entries 12, 21, 24). Daylight frames went from bleached
   cream to rich red earth (main-street lum 0.543 to 0.417); every
   critic round r3 to r8 lists the palette as holding up; R2 G3 7 to 8.
2. **Tiered sun shadows plus the evening glow** (9, 10, 11). Long
   shadows in sun and in cliff shade; r4 "lit to shadow ... ratio
   matches (0.70 vs 0.68)"; r7 "Every figure and post has a dark line at
   the ground".
3. **The sky: analytic gradient, thickness-lit deck, lobed cumulus**
   (24, 25, 26). After seven rounds of cloud faults, r8 holding: "The
   skies ... are painterly". Every outdoor golden changed.
4. **Rock block colour by turn to the sun, with pixel-wide joints**
   (32, the colour half only). Biggest detail gains: widows-needle 2.30
   to 3.94, canyon 2.81 to 3.77, perdition 2.17 to 3.19. Double-edged:
   R2 reads it as a "flagstone" stencil (see failures).
5. **The near-ground shader: lit-edge stones, ruts, plates** (34).
   main-street det 2.50 to 3.50, camp 2.39 to 3.42; r7 holding
   "Near-ground grain".
6. **Hue-preserving tone map with luminance contrast in the darks and
   a top-tenth lift** (4). Killed r5's magenta shade and r7's "no
   brightest point".
7. **Tamed emitters: bloom threshold 1.15 at 0.22, emitter colour
   ratios** (5, 36). Hollow det 1.60 to 2.84, saturated yellow 1.14% to
   0.25%; R1's "storefronts bloom to uniform gold" gone in R2.
8. **One-pass GTAO with a haze veil, plus the contact disc** (2, 18).
   Desktop contact: lum 0.203 under the boots against 0.335 beside
   (r8 19).
9. **Building and prop geometry in vertex colour** (39). The saloon
   is the best frame at 7.5 and "the model for the rest" (r8), for
   +1 to 3% triangles and no draws.
10. **The underground light set: directional cave fill, light meter,
    vein light** (8, 15, 41). Mother Lode 1 (r1) to 5.5 (r8), Hollow 2
    (r1) to 5.5 (r8).

---

## 3. The failures and traps, ranked

By time spent against what it bought. Each with its technical cause.

1. **Rock form from a shader** (32). 8+ `Base:` commits on blocks and
   beds alone, named in all eight rounds, and R2 G1 fell 8 to 7 on
   it. Cause: the bake's surface-nets mesh is smooth at the scale of
   ledges, and a tilted normal makes neither silhouette nor cast
   shadow; a block grid projected along x or z reads as a regular
   cell pattern on every wall. `LOOK` r8: "no shader gives rubble and
   ledges".
2. **Far mesas in the sky shader** (28). Three passes, named in r7,
   r8, play3 and R2 (G1, G4, gap 8). Cause: a silhouette made of
   `step` and `clamp` per bearing cell is a trapezoid by construction.
3. **Clouds by trial** (25, 26). Eight commits back and forth (bars,
   puffs, wisps, bars, lobes) before the recipe held. Cause: a 2D
   noise field on a dome has no shape grammar; what read was the
   explicit construction (lobes on a base, lit by height and a
   two-tap march), which could have been the first try.
4. **Shade colour by trial** (12). Eight commits swinging violet to
   warm. Cause: the ambient is eleven ad hoc terms, so a fix for one
   frame moves the others; colour was matched to painted RGB, frame
   by frame.
5. **The dust storm** (31). Three passes, still "one muddy value"
   (r8 5, R2 G3, G6). Cause: one colour mixed at 0.85 into sky, haze
   and cloud alike, and fog density that grows with distance only; no
   near-dark/far-bright structure, no sky gap.
6. **Built surfaces by multiplier** (37, 38). Two commits, a new
   vertex attribute through the builder, and mission det 2.18 to 2.19.
   Cause: desktop-only, gated to patches, 20 to 30% amplitude; at
   golden distances the texture frequencies are sub-pixel.
7. **Far land by shader dots** (30). r8 2 measures the plain at a
   third of the painting's detail. Cause: one dot per 4 to 34 m cell
   is one or two pixels at the golden lenses; no geometry, no
   impostors.
8. **Auto exposure that cannot tell a shirt from a scene** (8, 19).
   Suspected in play3 13, 17, 20 and r8 18 (NEXT). Cause: a mean
   and a top-eighth meter on the whole frame, plus a fixed face key.
9. **The phone tier's silent losses.** The rock's `mrtNode` asked for
   a `normal` target the phone's pass does not have, and the phone drew
   no rock for five commits (`c0c2c8c` to `dc09c27`, fixed `63fa983`);
   the phone has no GTAO, so no contact shadow (r8 19, R2 G3).
10. **Lattice-shaped noise** (40, 41). Square foam on the river (r7 6),
    vein stair-steps, the Mother Lode's "diamond chequer" (r8 10).
    Cause: value noise and a hashed grid cut with tight `smoothstep`
    show their lattice; warp the domain first.
11. **GLSL written after the GLSL renderer was gone** (44). `8ab0bf3`
    authored new effects as `ShaderMaterial` strings that never run,
    plus a string-keyed port. Cause: the shim made the old pattern
    still "work".
12. **A TSL variable that never arrived** (41). `silverV` set in
    `colorNode` reads zero in `metalnessNode`/`emissiveNode`; vein light
    had to be recomputed in the emissive. Still dead at head (NEXT).

---

## 4. Never tried, though the critic and reviewers ask for it

From r8's ranked list, play3 and R2's gaps, with the technique that
would most likely answer each.

| Missing (source)                        | Likely technique                 |
|-----------------------------------------|----------------------------------|
| Ledges, rubble on near cliffs (r8 1, 5) | Bed-hardness displacement in bake|
| Far mesas with real edges (r8 3, R2 G1) | Impostor cards or low-poly ring  |
| Far land filled (r8 2, R2 G2)           | Instanced far scatter, HLOD      |
| Needle's lit flank (r8 6)               | Per-shot kicker or bounce light  |
| Storm with value and sky (r8 5, R2 G3)  | Layered/froxel dust, sun hole    |
| Haze without a ruled edge (r8 4)        | One horizon function for both    |
| Plants that read as leaves (r8 13)      | Alpha cards, bent-normal canopy  |
| Roof shingle rows from above (r8 12)    | Mip-safe roof texture or normals |
| Lamp shadows in caves (r8 11)           | Point-light shadow, 1 to 3 lamps |
| Phone contact shadow (r8 19, R2 G3)     | Stronger disc, capsule shadows   |
| River shore and reflections (r8 17)     | Depth-fade foam, planar or SSR   |
| Hits with weight (R2 G6)                | Light-emitting hit, hit-stop     |

- **Ledges in the mesh.** The sibling study wrote the recipe down and
  only the talus was ported: Signal Dunes pushes a wall out by
  `max(0, hard - 0.6) * 4.2` m and cuts it back by
  `max(0, 0.3 - hard) * 1.6` m per 7.5 m bed, so hard beds stand as
  ledges (`docs/look/siblings/README.md` §1). In Brasscap that belongs
  in the bake's density function (`tools/bake`), which the run never
  touched for form.
- **Far mesas.** Render the zone's own buttes from far into
  `RenderTarget` impostor cards (or keep 1 to 2k-triangle meshes on a
  ring at 2 to 8 km) so the skyline carries real eroded outlines and
  takes the same fog.
- **Far scatter.** An `InstancedMesh` per species of billboard cards
  or 20 to 60-triangle stand-ins out to 2 km, in mixed clumps, would
  give the "trees, scrub, cactus, tracks" of r8 2. The shader dots
  stop at a pixel.
- **The Needle.** The sun does not reach it at this hour (`LOOK`
  r7); the painting cheats. A light only that shot sees (a
  `DirectionalLight` on one layer, or an emissive bounce term on the
  rock keyed to a world box) is the honest cheat.
- **The storm.** Depth bands of dust with their own density and
  colour (near dark and dense, far bright), a sun in-scatter lobe
  toward the sun, and a sky gap; three's `VolumeNodeMaterial` fog
  volumes were on the manual's list and unused (`progress.md` §b).
- **Unused WebGPU pieces** (`progress.md` §b): `CSMShadowNode`,
  `LightProbeGrid`, `ssgi`, `ssr`, fog volumes, `dof`, `motionBlur`,
  compute particles. Of these, a probe grid for the fill (entry 12)
  and fog volumes for the storm map onto open faults.

---

## 5. Renderer migration notes: WebGL to `WebGPURenderer` and TSL

**What ported easily.**

- The lit material. `makeLit` kept its API and got a hook
  (`litBase.make = litNode`, `gfx.ts:528`); `litNode` returns a
  `MeshStandardNodeMaterial` with `colorNode`, `roughnessNode`,
  `emissiveNode`, `positionNode` (wind), `maskNode` and
  `m.uniforms` so the game keeps poking tint, flash and opacity. The
  whole game ran on it in about 30 minutes (`7110063` 21:13 to
  `e93e78c` 21:41).
- Fog and sky as scene nodes: `scene.fogNode` (any material with
  `fog: true` takes it) and `scene.backgroundNode`.
- A painted ambient as a real light: subclass `THREE.Light`, register
  an `AnalyticLightNode` with `registerNode`, add to
  `builder.context.irradiance` (entry 12). Every node material
  receives it.
- Old uniforms: `uniform(u.value).onRenderUpdate(() => u.value)`
  follows a number the game writes each frame (`ports.ts:18`).
- Post: `pass`, `mrt`, `ao`, `traa`, `bloom`, `fxaa` are drop-in
  nodes in a `RenderPipeline`.

**What broke, and the fix.**

- **Points are one pixel.** WebGPU has no point size; every `Points`
  cloud became an instanced quad mesh reading the same buffers
  (entry 45).
- **Unported `ShaderMaterial`s draw as nothing.** The shim keys on a
  GLSL phrase; an unmatched shader is invisible with one console
  warning (entry 44). Watch `window.__base.unported`.
- **MRT outputs must match the pass.** A material whose `mrtNode`
  names a target the pass lacks draws nothing: the phone lost all its
  rock for five commits (`63fa983`). Guard with the tier
  (`if (surface.targets) m.mrtNode = ...`, `mat.ts:588`).
- **MRT blending.** Only the colour target blends unless you call
  `setBlendMode` on the others (`gfx.ts:171`, `81eb4cc`).
- **`positionLocal` on an `InstancedMesh`** already includes the
  instance matrix; use `positionGeometry` for the raw shape
  (entry 18).
- **Reversed `smoothstep` edges are undefined in WGSL.** The base
  uses `fall(a, b, x) = 1 - smoothstep(a, b, x)` everywhere
  (`air.ts:42`).
- **`flatShading` from screen derivatives** loses precision 30 km out
  on the phone; state the normal (entry 29).
- **Warm-up.** three's `compileAsync` compiles for the canvas, which
  the pipeline never draws the scene to; the base overrides it to
  render one whole frame (`gfx.ts:269-272`).
- **Instanced matrices** are sized on first draw: keep a fixed count
  and hide spares at scale 0 (`gfx.ts:352-354`).
- **TSL `toVar` across material nodes.** A variable assigned in
  `colorNode` did not reach the emissive or metalness (entry 41).
- **`// @ts-nocheck` on all of `src/base`.** A missing TSL import
  passes `tsc` and fails at runtime; NEXT tells you to curl the
  transformed module and grep for "Transform failed".
- **Draws cost two to three times more.** 9.0 ms against 3.3 ms for
  the same Main Street frame before the cull work (`LOOK`); "fewer
  draws is the lever". Shadow passes run inside the one render call,
  so `renderer.info` has no separate shadow column (`budget`).

**The phone tier, `pickTier()` at `gfx.ts:57-89`.**

| Setting           | Phone                     | Desktop                   |
|-------------------|---------------------------|---------------------------|
| Chosen when       | touch and min side < 600  | otherwise; `?tier=` forces|
| DPR cap           | 2                         | 2                         |
| Near shadow       | 40 m, 2048, every 2nd     | 24 m 2048 each, 100 m /5th|
| Near map reach    | 40 m, behind 60 m         | 40/60 and 70/110 m        |
| Zone shadow       | 2048, drawn once          | 4096, drawn once          |
| Screen passes     | none (no GTAO, TRAA)      | one (MRT normal, velocity)|
| AA                | MSAA 4 then FXAA in gamma | TRAA                      |
| Point lights      | 12, no clustering         | 48, `ClusteredLighting`   |
| Fixed lamps       | baked pool map            | real lights               |
| Surface detail    | off (`surface.rich`)      | mottle, grain, block tilt |
| Far rock          | meshopt 0.15 / 0.3 m      | full                      |
| Shafts            | none (no depth target)    | 24 taps                   |

- Biases: phone near -0.0004 / normal 0.06, zone -0.0006 / 0.6;
  desktop near -0.0003 / 0.04, mid -0.0004 / 0.14, zone -0.0006 /
  0.45.
- `NEXT`'s trap: "the phone tier has no ambient occlusion, bloom or
  facet normals". (Bloom is in fact on both tiers in `gfx.ts:190`;
  the phone lacks GTAO, TRAA, shafts and the block normal.)

**Draws and triangles** (`budget`, phone 402x874 at dpr 2, desktop
1440x900, the frames that redraw the near shadow map):

| Lens            | Phone draws | Phone tris | Desk draws | Desk tris |
|-----------------|------------:|-----------:|-----------:|----------:|
| main-street     |         296 |      1.02M |        412 |     1.65M |
| widows-needle   |         299 |      0.85M |        357 |     1.21M |
| high-rim        |         230 |      0.87M |        310 |     1.52M |
| canyon          |         223 |      0.52M |        259 |     0.68M |
| mother-lode     |         156 |      0.24M |        170 |     0.26M |
| storm           |         299 |      0.85M |        357 |     1.21M |

- Ceilings: phone 314 draws, 1,075,000 triangles; desktop 600 and
  2,650,000. `npm run budget:check` passes.
- Before the cull work (`ba6cc08`) the phone lenses were 6,534 draws
  and 31.26M triangles together; after (`653a65f`) 4,240 and 10.25M.
- Frame time: headless desktop browser, median 16.2 to 16.5 ms, p95 20
  to 24 ms, render call 2.7 to 3.6 ms. A 4x CPU throttle "did not move
  either number, so it is no stand-in for a phone". **No real-phone
  frame time exists.** Jake's iPhone 17 Pro baseline on the old
  renderer was 58 to 60 fps at 671k triangles and 184 draws (`LOOK`).
