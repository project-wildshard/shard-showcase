# RA8-C: the graphics techniques of the Cratefall remaster

> Written by: Claude (lane RA8-C of the remaster audit, Opus)

> **State:** done, 2026-12-03. Read only: `git show`, `log`, `grep`
> on the room `~/projects/game-demos/showcase-zone-clean-room`.

What the run built in three.js and Blender, with the code, the
numbers that made it look right, and whether it paid off. No process.

- Range: base `0386cf2` to head `f565b75` (plus the ten run commits
  before the base, from `a62e5f6`). three 0.187, `WebGLRenderer`
  (`src/gfx/renderer.ts:107`). File:line is at `f565b75`.
- "Exp N" is row N of `docs/LOOK.md`, "Experiments, one line each".
  "R N" is that file's blind critic round N. Composites are
  `docs/media/remaster/<name>.jpg` at `f565b75`. Golden pairs are
  `0386cf2:docs/media/golden/now/<frame>.jpg` (before) against
  `17710a1:` (the re-shoot of `f565b75`), looked at for this file.
- Reviews: `docs/REVIEW-R2.md` (at `5b8326f`) and `docs/REVIEW-R3.md`
  (commit `8f0fa5f`, judging `f565b75`). G1 look 7 to 8, G5 biomes
  8 to 7, graphics 7.17 both times.
- Cost: the room's own draw-cost tables, `cee314e` and `8aa4ed8`
  (desktop browser at 402 x 874, phone tier; no phone was used). Over
  the whole run: draw calls within 3 of baseline, triangles +1 to 4 %
  (+7 % board park at night), no shader program added. Nothing below
  has a frame-rate number.
- Verdicts: WORKED (kept, visible, critic stopped naming it or a
  review credits it), FAILED (reverted, "No", or made worse), NEUTRAL
  (kept, small or unproven). "Inference" marks my own reading.

## 0. How the room draws (unchanged by the run)

Everything the run did sits on four pieces that were already there.
Knowing them explains most verdicts below.

1. **Global chunk patching.** `installLighting()` appends GLSL to
   `THREE.ShaderChunk.lights_pars_begin` and string-replaces lines in
   `lights_fragment_begin` (`src/gfx/lighting.ts:130-290`), so every
   `MeshStandardMaterial` in the game gets the zone lighting. Each
   material then adds its own `onBeforeCompile` patch on top (30
   patches in 18 files at head). The world material alone is 388
   lines of `onBeforeCompile`; the game compiles 123 programs.
2. **The lamp bake.** Every static emitter is baked into a 512^2,
   six-layer `DataArrayTexture` over the 500 m zone: rgb = light on
   the ground, a = lamp height, plus layers holding the xz offset to
   the lamp and its height above ground. One fetch per fragment
   rebuilds a directional light from it (`lighting.ts:12-21`,
   `:303-335`). Hundreds of lamps cost one texture read.
3. **The streak map.** A 512 x 32 `DataTexture` filled on the CPU each
   frame: columns are azimuth across the view, rows log-distance, so
   each lamp's reflection on wet ground is a run of texels down one
   column (`lighting.ts:84-95`, shading at `:373-389`).
4. **The post chain.** HalfFloat MSAA target, 6-mip bloom, half-res
   obscurance, screen-space god rays, a brightest-channel ACES tone
   map, pivot contrast, a coloured toe lift, CAS sharpening
   (`renderer.ts:174-262`). `git diff 0386cf2 f565b75 --
   src/gfx/renderer.ts` is empty: the run never touched the image.

The two frames every one of the 38 critics called the best (the town
gate at night, the storm beacon; LOOK.md, every round) are pieces 2,
3 and 4: wet cobbles carrying lamp streaks, one brightest point, god
rays. The run's form work never displaced them (inference: light
made the best screenshots, form fixes made fewer complaints).

## 1. Ledger

42 entries, grouped by manual §7 group. Every one of the 108
experiments is in exactly one entry; the index is at the end.

### A. Direction and camera

#### L1. A composed first frame (A2, I78)

- **What:** the new-game spawn moved 22 m west onto the street so the
  first frame holds the clock tower, its arch, Odell at 10 m and sunlit
  cobbles, not the fountain in a building's shadow. A constant.
- **Where:** `src/world/layout.ts:33`, used at `src/game.ts:189`.
  Exp 9, `058c015`.

```ts
export const ARRIVAL = { x: -30, z: 6, yaw: -Math.PI / 2 };
const at = fresh ? { x: ARRIVAL.x, y: this.terrain.h(ARRIVAL.x,
  ARRIVAL.z), z: ARRIVAL.z, yaw: ARRIVAL.yaw } : this.resolvePos(...);
```

- **Values:** camera yaw down the street axis; a quest giver at 10 m
  as the mid-ground figure.
- **Seen:** golden `02-first-frame-d` pair: fountain clutter and a
  shadowed foreground become a street with a vanishing point, a
  landmark and a person. `arrival-target-before-now.jpg`.
- **Cost:** none.
- **Verdict:** WORKED. LOOK.md: "the largest single move on a hero
  frame so far". R3 G1 names "C/arrival.png" as a first-frame wow.
- **Gotcha:** none; the cheapest win of the run. Shoot the hero frame
  first and move the camera before touching any shader.

#### L2. Loading screen is a game frame (J83, rule 10)

- **What:** the painted loading art swapped for a capture of the
  running game (`public/ui/loading-square*.webp`). Exp 3, `c7fe437`.
- **Seen:** loading screen.
- **Cost:** none.
- **Verdict:** WORKED. R2 G1: "the loading screen's painted background
  reads like AI concept art"; R3 does not name it.
- **Gotcha:** a painted promise the renderer cannot keep reads as a
  downgrade the moment the game starts.

#### L3. Duel camera leans for two opponents (I75)

- **What:** the melee follow camera's `meleeDuel` lean, which put one
  opponent beside the hero, now applies for one or two.
- **Where:** `src/game.ts:490`. Exp 32, `0e60607`.

```ts
meleeDuel: this.mobs.inCombat >= 1 && this.mobs.inCombat <= 2 &&
  (this.combat.kind === 'sword' || this.combat.kind === 'spear'),
```

- **Seen:** `fight-framing-before-after.jpg`: the mite clears the
  hero's shoulder.
- **Verdict:** NEUTRAL. Visible in the frame, but the fight frame
  stayed on the critic's list to R38 for the warning ring, and R3 G4
  still names "the first fight's auto-turn framed the Blast Wall while
  the attacker slipped behind the frame".
- **Gotcha:** the camera rule has no notion of the threat's screen
  position; a lean by count is a proxy.

### B. Light

#### L4. Lower midday sun (B, rule 3)

- **What:** midday sun elevation 59 to 41 degrees. Exp 1, `4523aba`.
- **Verdict:** FAILED, reverted. "02 and 08 could not be told apart;
  11's foreground fell into one flat brown shade."
- **Gotcha:** with a stylised grade and a tinted shadow term
  (`yardShade`, below) the sun's height changes little; shade colour
  and form carry the read. Lowering the sun into a bowl of cliffs
  just puts more of the frame in one shade value.

#### L5. Ground-light pools baked into the lamp map (B12)

- **What:** `addPool()`: a light with no visible source (a flood
  mast's throw) registered into the same bake as the lamps, ground
  light only, no halo, no wet streak. Used for the west's floods, the
  board park's lanes, the lock-up, the vault's wall lamps and the
  Slagworks ladles.
- **Where:** `src/gfx/lighting.ts:474-479` (API), bake loop `:520`;
  `src/world/west/nightlights.ts:28`, `:58-84`, `:89-107`;
  `src/world/vault.ts:290-293`; `src/world/dressing/bands.ts:377`.
  Exps 6, 15, 21, 26, 34, 40, 49, 73 (`444dd13`, `7da77da`, `a2c014a`,
  `b207d69`, `62b8ff1`, `e1a554a`, `6141411`, `b1c4046`).

```ts
export function addPool(x, y, z, r, g, b, power, reach) {
  const k = power / (Math.max(r, g, b, 1e-4) * 1.12);
  pools.push(x, y, z, r * k, g * k, b * k, reach);
}
// one flood mast: three tighter pools, the third toward the centre
['hover', 0xffd49a, 11, 3, masts, [9, 21, 33], [9, 34, 13]],
for (const d of into) addPool(x + Math.sin(ry) * d, y + from,
  z + Math.cos(ry) * d, _c.r, _c.g, _c.b, power, reach);
```

- **Values:** one hue per yard (amber `0xffb866`, cold white
  `0xd6ecff`, teal `0x7fe3cf`, warm `0xffd49a`); board park pools
  baked from 9 m with radius 13 (was 14 m and 34: a wash); power 34
  (a street lantern is 0.6 on this scale). Warm pools, not near-white,
  against a blue moon (exp 21: the moon drowned white pools).
- **Seen:** `night-west-before-after.jpg` (yards told apart by colour),
  `park-night-pools-`, `park-floods-`, `park-centre-`,
  `lockup-light-`, `vault-lamps-before-after.jpg`.
- **Cost:** no programs, no draws; "Thirteen more baked pools; no
  frame cost" (exp 73). Bake time not measured.
- **Verdict:** WORKED. Exps 6, 15, 21, 26, 34, 40, 49 "Yes"; 73
  partly. The board park's "one pale blue, no falloff" (R2 item 4)
  left the list.
- **Gotcha:** the map is a plan of the ground (one height per texel),
  so walls and cliffs get nothing from it; see L7. Pools wider than
  ~2x their height read as a wash: keep radius small, add more pools.

#### L6. More lamp share at night (B12, hero frame 06)

- **What:** `GRADE.lampNight` 0.85 to 1.5, the uniform that scales the
  whole lamp bake after dark. Exp 10, `0c0e036`.
- **Where:** `src/world/environment.ts:50`, applied `:484`.
- **Seen:** golden `06-town-night-d` pair: hard to tell apart (my
  look); the gate stone is a touch warmer.
- **Verdict:** NEUTRAL ("Partly"). The frame stayed the critics' best
  in every round before and after, so the gain is unproven.
- **Gotcha:** one global gain moves every lamp; the target frame
  wanted more lamps (lanterns on every pier), not brighter ones.

#### L7. Lit ground bounces onto walls (B10)

- **What:** steep fragments read the lamp map 11 m and 24 m out along
  their own horizontal normal and add it as indirect diffuse, fading
  with height above the lamps there.
- **Where:** `src/gfx/lighting.ts:337-347` (patched into three's
  `lights_fragment_begin`). Exps 45, 49 (`b276a50`, `6141411`).

```glsl
if ( yLay < 0.5 && gYardN.y < 0.6 ) {
  vec2 yOut = gYardN.xz / max( length( gYardN.xz ), 1e-3 );
  vec4 yB  = texture( uYardLamp[0], vec3( yUv + yOut*(11/ZONE), 0.0 ) );
  vec4 yB2 = texture( uYardLamp[0], vec3( yUv + yOut*(24/ZONE), 0.0 ) );
  float yBh = max( yB.a, yB2.a ) * LAYER_SPAN + LAYER_BASE0;
  float yBf = exp( -max( 0.0, gYardW.y - yBh ) / 16.0 )
            * ( 1.0 - gYardN.y / 0.6 );
  reflectedLight.indirectDiffuse += material.diffuseColor
    * ( yB.rgb*yB.rgb + 0.6*yB2.rgb*yB2.rgb )
    * ( LAMP_MAX * uYard[2].x * 0.13 * yBf * mix(1.0, gYardAO, 0.6) );
}
```

- **Values:** 0.13 gain (nearly doubled in exp 49), 16 m height
  falloff, two taps at 11 and 24 m; rgb squared (the map stores sqrt).
- **Seen:** `wall-bounce-before-after.jpg`: on my look the two panels
  are barely distinguishable; the lock-up's wall is a little warmer.
- **Cost:** two more texture reads on steep surfaces at night; not
  measured.
- **Verdict:** NEUTRAL. Exp 45 partly; R37 and R38 still name the
  Proving Yard night frame ("near ledges and far cliff one blue",
  "lock-up cliff as crisp as the far ridge").
- **Gotcha:** "three tries at lighting the cliff with lamps of its own
  came first and did nothing, for the same reason" (exp 45): the bake
  cannot light vertical surfaces. A real fix is a second, vertical
  irradiance store (a low-res 3D grid or per-chunk probe) or a few
  true point lights near the camera (the room already has two "hero
  lights", `HEROL`, `lighting.ts:81`).

#### L8. The Slagworks' fires carry by day (B12)

- **What:** the lamp bake's day gain is floored to 1.0 inside the
  Slagworks (it is 0.3 elsewhere), and each hot ladle car registers a
  pool; a cold ladle registers none.
- **Where:** `environment.ts:52`, `:484`; `bands.ts:374-377`, `:471`.
  Exp 58, `c98bad2`.

```ts
YARD[8] = lerp(lerp(Math.max(GRADE.lampDay,
  this.slagMix * GRADE.lampSlag), GRADE.lampNight, lampK),
  GRADE.lampIn, im);
if (!c.mute && !cold) addPool(x, h + 2.7, z, 1, 0.42, 0.1, 30, 7.5);
```

- **Values:** pool colour (1, 0.42, 0.1), power 30, reach 7.5 m.
- **Seen:** `slag-light-before-after.jpg`; golden `12-slagworks-dusk-d`
  pair shows warmer floor near the vats.
- **Verdict:** WORKED ("Yes"). R3 G3 credits "furnace glow in
  Slagworks".
- **Gotcha:** the gain is per zone, so every lamp in the Slagworks
  also burns by day; a per-lamp "is a fire" flag would be cleaner.

#### L9. One light key and one stone per room (B12, D27)

- **What:** each vault chamber gets its own wall material, lamp
  colour and hung lamp ring: limestone/warm, slate/blue-white,
  brick/ember, cast shaft/signal green; each wall lamp throws its own
  pool so walls fall into shade between lamps.
- **Where:** `src/world/vault.ts:64-66` (the key), `:287-293`. Exps 7,
  34 (`b0d6750`, `62b8ff1`).

```ts
// the ring lights the pit and no further; each wall lamp ...
corona(g, 0, 7.4, 9, 3.4, 1.6, 0xff8d3a, 10, 9, 12);
for (const sx of [-1, 1]) for (let i = 0; i < 4; i++)
  addPool(X + sx*13.1, Y + 3.3, -8 + (i + 0.5)*8.5, 1, .55, .23, 9, 6);
```

- **Seen:** `vault-rooms-before-after.jpg` ("four rooms were one grey
  hall; each can now be named from one frame"), `vault-lamps-`.
- **Verdict:** WORKED (both "Yes").
- **Gotcha:** one big pool from the centre fixture washes every wall
  the same; many small pools give falloff, which is what reads as
  "lit".

#### L10. Fake bounce and spill with additive meshes (B10)

- **What:** a lit glass band's light on its plinth, the floor ring
  and its own brass rims, drawn as extra open cylinders and rings with
  `MeshBasicMaterial({ vertexColors, AdditiveBlending, depthWrite:
  false, toneMapped: false })`. Vertex colour bakes the falloff; the
  material colour is set each frame from the bands' colours, rolled
  off with Reinhard so a lit band does not burn the stone out.
- **Where:** `src/world/vault.ts:471` (material), `:523-546`
  (meshes), `:862-867` (per-frame colour). Exps 36, 70, 78
  (`d2a803b`, `33bf5da`, `134d97d`).

```ts
const fade = (geo, bright) => { /* col[i] = k*k per vertex */ };
const floor = new THREE.Mesh(fade(new THREE.RingGeometry(1.86, 4.4,
  40, 4).rotateX(-Math.PI/2), (v) => 0.8 * clamp(1 -
  (Math.hypot(v.x, v.z) - 1.86) / 2.54, 0, 1)), this.bounce);
// per frame: nearest band most, then roll off
this.lamps.forEach((l, i) => { const w = [.6, .3, .17, .1][i] ?? 0;
  this.bounce.color.r += c.r * w; /* g, b */ });
c.setRGB(c.r / (1 + c.r), c.g / (1 + c.g), c.b / (1 + c.b));
```

- **Values:** band weights 0.6/0.3/0.17/0.1; vertex falloff squared;
  `c/(1+c)` roll-off (exp 70: three times stronger with roll-off).
- **Seen:** `machine-bounce-`, `regulator-glow-`,
  `band-rims-before-after.jpg`.
- **Cost:** "Sixteen small additive meshes" (exp 78).
- **Verdict:** WORKED (36 and 78 "Yes", 70 partly); the regulator
  left the critic's list after R24 and again after R37.
- **Gotcha:** additive geometry needs `renderOrder` after the surface
  and `depthWrite: false`, and it lights shadowed and unshadowed parts
  the same. It is the right tool for one hero prop, not a system.

#### L11. A lit glass drum that reads round (B, D)

- **What:** an `onBeforeCompile` patch on `MeshBasicMaterial`: a
  view-facing falloff across the cylinder and a vertical falloff, with
  the exponent growing with the band's own brightness, so an
  over-white band still shows a hot core and amber edges.
- **Where:** `src/world/vault.ts:508-519`. Exps 83, 104 (`02f2b5d`,
  `cb170de`).

```glsl
// vertex
vDrum = vec2(normalize(normalMatrix * vec3(position.x, 0., position.z)).z,
             position.y / 0.17);
// fragment, after color_fragment
float drumL = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b));
diffuseColor.rgb *= (0.1 + 0.9 * pow(max(vDrum.x, 0.), 1.2 + 1.6*drumL))
                  * (1.0 - 0.45 * vDrum.y * vDrum.y);
```

- **Values:** exponent 1.2 at rest to 1.2 + 1.6 x 2.5 = 5.2 for the
  lit band (2.5 x white); 0.1 floor; 0.45 vertical darkening.
- **Seen:** `drum-glass-`, `lit-band-round-before-after.jpg`.
- **Verdict:** WORKED. 83 partly, 104 "Yes"; R37 drops the bands.
- **Gotcha:** a fixed falloff disappears once the emitter is above 1.0
  and the tone map clips it; scale the falloff with luminance (or
  apply it after exposure).

### C. Atmosphere and the far distance

#### L12. The far range as real ground (E46, C17)

- **What:** the painted range cards replaced by a mesh 215 to 610 m
  outside the zone: one height function sampled on a grid that
  follows the square's outline, cut into 12 sectors for frustum
  culling. Ridged "arete" noise with detail gated by the ridge below
  it, domain-warped by 70 m; forest, meadow, bedded rock and snow as
  vertex colour by height, slope and aspect; a crude sky-openness term
  darkens gullies. Its own material subclass replaces `fog_fragment`.
- **Where:** `src/world/vista/ranges.ts:30-39` (arete), `:42-56`
  (height), `:59-77` (haze), `:83-106` (paint), `:108-166` (mesh).
  Exps 5, 29 (`718cc1a`, `4ce4569`).

```ts
const n = 1 - Math.abs(vnoise(x*f, z*f, seed + i*31) * 2 - 1);
sum += amp * n * prev; norm += amp;      // detail gathers on ridges
prev = 0.35 + 0.65 * n; amp *= 0.5; f *= 2.13;
// snow line lower on faces turned from the sun, runs down gullies
const line = 204 + 44 * fbm(x*.004, z*.004, 2, 91) - 24 * north;
// sky openness: above the ground 26 m around = crest, below = gully
paint(c, x, y, z, ay, az, clamp(0.8 + (y - around)*0.045, 0.5, 1.12));
```

```glsl
float air = 1.0 - exp(-uFogX[2].z * 1.55 * vFogDepth);
float fa = mix(air, max(air, yf.a), 0.3);   // yard mist only at foot
gl_FragColor.rgb = mix(gl_FragColor.rgb,
  mix(yf.rgb, uFogX[3].rgb, 0.7), min(fa, 0.94));
```

- **Values:** summits 440 to 510 m out, 160 to 330 m high; rows every
  7 m to 481 m then coarser; passes lowered 42 % where roads leave;
  haze density x1.55 the zone's (exp 29 raised it by half so the range
  sits behind the foothills in value); fog capped at 0.94.
- **Seen:** `skyline-before-after.jpg` (peaks now stand behind the
  town and parallax against the foothills); golden
  `17-storm-beacon-d` pair (a hazed mesh range where a card was).
- **Cost:** "About 51k triangles in 12 sectors, no texture" (exp 5);
  no shadows, no collider; `camera.far` raised to 1500.
- **Verdict:** WORKED. R2 G1: "the distant skyline is a flat painted
  card"; R3 does not name it and credits "the remaster cleaned up
  faces, cliffs and haze".
- **Gotcha:** facets: the range is vertex colour on 7 m cells, so
  crisp snow/rock edges are impossible (R4 named "facets"). Next step
  the run named but did not take: snow and rock by fragment from
  world height and normal.

#### L13. Varied builds for the far peaks (E46)

- **What:** two ridge grains and a per-mountain build, needle to broad
  shoulder, in `rangeH`. Exp 27, `703f518`.
- **Seen:** `far-range-tried.jpg`.
- **Verdict:** FAILED, put back: "most of them also dropped below the
  foothills: from the board park the skyline lost its row of summits".
- **Gotcha:** varying amplitude by noise lowers the average; when a
  silhouette must clear a foreground ridge, vary shape at constant
  peak height (or normalise per massif).

### D. Surfaces

#### L14. Sign lettering as stroke geometry (D32)

- **What:** a 26-letter condensed grotesque defined as straight and
  arc strokes, each letter extruded once into a small solid (front,
  back, walls) and instanced into the merged chunk geometry by
  `props.ts`. No font file, no texture. All 96 signs changed through
  one helper.
- **Where:** `src/world/lettering.ts` (166 lines). Exp 2, `f88bdb0`
  (a run commit just before the base).

```ts
/** `l`: straight x1 y1 x2 y2. `a`: arc cx cy rx ry from to (deg) */
const H = 0.085;           // half the stroke weight, in cap heights
const O_: Stroke = ['a', 0.44, 0.5, 0.355, 0.415, 0, 360];
const GLYPHS = {
  A: { w: .84, s: [['l', .1, 0, .42, 1], ['l', .74, 0, .42, 1],
                   ['l', .22, .3, .62, .3]] },
  C: { w: .78, s: [['a', .44, .5, .355, .415, 40, 320]] }, /* ... */
};
```

- **Values:** stroke weight 0.17 cap height; round bowls via arcs.
- **Seen:** `signs-before-after.jpg`; golden `10-pallet-docks-d` pair
  ("DOCK CRANE 1" pixel letters become drawn capitals).
- **Cost:** not measured; geometry merges into chunk buffers, so no
  draw calls (the cost tables show none added).
- **Verdict:** WORKED. R2 G1: "pixel block lettering ('BRASSWICK', 'THE
  ROCK') draws the eye"; not named in R3.
- **Gotcha:** some interiors still use the old `pixelText` helper
  (`vault.ts:274`, `park-paint.ts:5`); one family means one helper.

#### L15. Ground material by use, at tens of metres (D30, D26)

- **What:** zone-masked branches in the terrain fragment shader: the
  Slagworks floor becomes pale ash, rusty clinker drifts and dark
  cinder haul roads with a rut each side; the Weapon Range and Climb
  Yard get damp/dry earth, wandering trodden paths, scuffed rings and
  chalk at the towers. All from the shared `uNoise` texture.
- **Where:** `src/world/terrain.ts:343-381`. Exps 18 and 22
  (`9d3a539`, `ca2a21b`).

```glsl
float works = smoothstep(121.,127.,vWPos.x) * (1.-smoothstep(243.,249.,
  vWPos.x)) * (1.-smoothstep(73.,79.,abs(vWPos.z))) * (1.-rw);
vec3 w1 = texture2D(uNoise, vWPos.xz * 0.0085 + 0.31).rgb;
float clinker = smoothstep(0.5, 0.58, w1.g + (w2.x - 0.5) * 0.2);
float d = abs(w1.r - 0.5 + (w2.y - 0.5) * 0.015);
float road = 1.0 - smoothstep(0.014, 0.022, d);         // haul road
float rut  = 1.0 - smoothstep(0.0015, 0.004, abs(d - 0.009));
ground = mix(ground, lum * vec3(.46,.45,.48), road * .88)
       * (1.0 - rut * 0.38 * road);
```

- **Values:** noise at 0.0085 /m (features ~100 m), roads as an
  iso-line band of width 0.014 to 0.022 of one noise channel, ruts
  as a thin band 0.009 off its centre; roughness 0.6 on roads.
- **Seen:** `slagworks-floor-before-after.jpg` ("shapes tens of metres
  across read from every camera where flat marks a metre wide did
  not"), `pad-ground-before-after.jpg`.
- **Verdict:** WORKED for the Slagworks (exp 18 "Yes"); NEUTRAL for
  the pads (exp 22 partly: "the tracks follow noise, not the routes").
- **Gotcha:** iso-lines of noise give paths that go nowhere. A path
  should be a distance field to authored polylines between fittings.

#### L16. Flat dressing marks on a floor (D26)

- **What:** 70 then 150 flat slag-spill meshes (dark plates, orange
  cracks, clinker) on the Slagworks floor. Exp 13, `7623ea8`.
- **Verdict:** FAILED twice, reverted: "from a player's eye height a
  flat mark 15 m away is a few pixels tall".
- **Gotcha:** at grazing angles a decal's screen height is its size x
  sin(view angle); at phone resolution anything under ~1 m across is
  gone by 15 m. Put floor variation in the ground shader at 10 to 100
  m scale (L15) and use props with height for the near field.

#### L17. Floor paint and wear as 2 cm boxes (D26, D32)

- **What:** club paint, bays, rulers, hatched boxes, scorch streaks
  and run-in fans built as thin `g.box(..., TH = 0.02, ...)` slabs on
  `T.FLAT`, no collider, merged into the static chunks.
- **Where:** `src/world/west/park-paint.ts:19-40`,
  `src/world/west/yard-paint.ts:26-62`. Exps 8, 14, 37, 55
  (`3706943`, `cc55ce0`, `d2a803b`, `4bd8f1f`).

```ts
export const CREAM = 0xe6dcc4, ORANGE = 0xc2733a, TEAL = 0x4f7f80;
export const TH = 0.02;
for (let x = x0; x - len >= x1; x -= len + gap)
  g.box(len, TH, w, { at: [x - len/2, y + TH/2, z], color, ...PAINT });
```

- **Values:** lines 14 to 18 cm wide ("the first round at 10 cm line
  width showed nothing at all"); wear one tone under the slab, not
  near-black (exp 37: near-black "read as drawn lines").
- **Seen:** `park-paint-`, `yard-paint-`, `park-wear-`,
  `run-in-wear-before-after.jpg`.
- **Verdict:** WORKED on the slab itself (8, 55 "Yes"); 14 and 37
  partly: thin at the critic's distance, faint by day.
- **Gotcha:** boxes avoid z-fighting and need no decal system, but
  every stripe is 12 triangles in the chunk buffers. A projected decal
  or a paint mask texture over the slab would carry soft edges, wear
  and fade for free.

#### L18. A bank of separate boards (E37, D26)

- **What:** the board park bowl's outer bank as ~180 individual boards
  (9 per bay, 22 bays), each two or three butted lengths with
  staggered joints, own tone, a pale new one in 6 %, a scuffed top
  length, a timber ground plate at the foot, a steel coping, and 260
  thin wear strips on each bay's favoured line.
- **Where:** `src/world/west/hover.ts:40-95`. Exps 43, 57, 65, 69
  (`ee86657`, `c98bad2`, `97107c7`, `33bf5da`).

```ts
const j1 = 0.13 + 0.09*hash(i, 25),
      j2 = hash(i, 26) < 0.6 ? 0.45 + 0.3*hash(i, 27) : 1;
piece(0, j1, WORN[...], 0);           // top length, crossed by all
piece(j1, j2, base, 1);
if (j2 < 1) piece(j2, 1, hash(i,30) < .5 ? base : BOARD[...], 2);
```

- **Values:** six board tones, four worn tones; `hash(i, k)` per board
  so nothing else moves; 0.012 m thick.
- **Seen:** `bowl-boards-`, `board-lengths-`, `bowl-foot-`.
- **Cost:** "About 180 more boxes" then "about 400 more"; board park
  night triangles +7 % (503k to 538k, `8aa4ed8`).
- **Verdict:** WORKED (57, 65, 69 "Yes"; 43 partly: "a first version
  with steel plates and black scorch read as bin bags").
- **Gotcha:** real geometry for every board costs triangles where a
  normal-mapped plank texture with a per-board tone (instance colour
  or UV-offset ID) would read the same at 10 m.

#### L19. Ladles that are not copies (E37, D26)

- **What:** the ladle car rebuilt from 3 courses of 16 sides (was one
  10-sided cone): a hot course with low emissive under the rim, a foot
  with `grad` taking floor glow, hoops, trunnions, frozen slag runs,
  a crust of 9 to 14 jittered lumps on the lip. From a per-car RNG
  seeded by its own tilt: height +/-18 %, 30 % cold (no pool), 16 %
  tipped to pour.
- **Where:** `src/world/dressing/kit.ts:763-803`. Exps 76, 94, 102
  (`203689d`, `e1f4b04`, `076f1bd`).

```ts
const v = new Rng(Math.floor((tilt + 2) * 7.3e4));
const state = v.next(), cold = state < 0.3, tipped = state > 0.84;
const sy = v.range(0.82, 1.18), sr = v.range(0.9, 1.07),
      heat = cold ? 0.12 : 1;
g.cyl(1.25, 1.14, 0.6, 16, { at: [0, .65, 0],
  color: cold ? 0x4a3a33 : 0x6a3a2c, emit: 0.3 * heat, ... });
```

- **Seen:** `ladle-shell-`, `lip-crust-`, `ladles-differ-`.
- **Verdict:** WORKED. 102 partly but "the Slagworks is not named at
  all, for the first time since round 24" (R35).
- **Gotcha:** seed variation from the prop's own existing dice, not
  the shared RNG, or every prop built after it moves (the room's
  rule, kept here). The red course "is an even band, with no falloff"
  (exp 76): emissive on a lit standard material wants a gradient too.

### E. Form, rock and terrain

This group took 27 experiments. The pattern: paint did little, form
did a lot, and the biggest single win came from finding which height
function made the shape.

#### L20. A second, larger reading of the rock texture (D24, D25)

- **What:** in the triplanar rock branch of the terrain shader the
  rock array layer is sampled again at 3x scale (wall-plane UVs at
  0.031 /m) and mixed in by 40 m noise patches, plus a macro read at
  1/7 scale that only shows far off (`farK`).
- **Where:** `src/world/terrain.ts:244-252`. Exps 16 and 54 (`298fc23`,
  `4bd8f1f`).

```glsl
vec4 rM = mix(texture(uTexA, vec3(uvZ*.14+.37, ROCK)),
              texture(uTexA, vec3(uvX*.14+.37, ROCK)), bx);
rA.rgb *= mix(1.0, 0.42 + 1.25*dot(rM.rgb, vec3(.3333)), 0.8*farK);
float wall = texture2D(uNoise, vec2(dot(vWPos.xz, vec2(.0092,.0071)),
                       vWPos.y * .019) + .21).b;
vec3 rL = texture(uTexA, vec3((bx > .5 ? vWPos.zy : vWPos.xy)*.031
                  + .37, ROCK)).rgb;
rA.rgb = mix(rA.rgb, rL*1.05, smoothstep(.28,.72, wall) * .62);
```

- **Seen:** `rim-rock-`, `rock-scale-before-after.jpg`.
- **Verdict:** NEUTRAL ("a modest gain"; "partly"). R3 G2 still:
  "the bounding cliffs and quarry floor repeat one high-frequency rock
  grain over large areas".
- **Gotcha:** re-sampling one photo-derived layer at other scales
  gives the same grain bigger; it does not add a new frequency band.
  A separate macro albedo/normal (or a detail normal at 1 to 2 m,
  never tried: NEXT item 3) is what breaks "one grain".

#### L21. Painted shelves and dipping beds (E39, D24)

- **What:** on ground steeper than standing (slope 0.40 to 0.58), the
  rock is banded into 11 m beds along a tilted, folded bedding
  surface; each bed ends in a lit lip (x1.46 warm) over a shade that
  deepens toward its root (-42 %), and shelves run for a stretch then
  stop. The bedding function is shared with the cut ledges (L23) and
  outcrops (L24) so paint and form agree. Copied into the far land
  shader too.
- **Where:** `src/world/terrain.ts:270-283`; duplicate in
  `src/world/vista/beyond.ts` (fragment, after `wallL`). Exps 25, 44,
  50 (`1ed33b7`, `b276a50`, `133c753`); exp 12 (`233c8ed`) failed.

```glsl
float wallK = smoothstep(0.40, 0.58, slope);
float shelfB = (vWPos.y - 2.6*sin(vWPos.x*.021 + vWPos.z*.013)
  - 3.1*sin(vWPos.z*.017 - vWPos.x*.009)
  - 0.13*vWPos.z + 0.08*vWPos.x) / 11.0;      // dip ~7 degrees
shelfB += (texture2D(uNoise, vWPos.xz*.019 + vWPos.y*.004).r - .5)*.3
        + (texture2D(uNoise, vWPos.xz*.083).g - .5) * .12; // ragged
float shelfF = fract(shelfB);
float shelfOn = smoothstep(.36, .46, texture2D(uNoise, vec2(dot(
  vWPos.xz, vec2(.0087,.0061)), floor(shelfB)*.173 + .31)).g) * wallK;
float shelfLip = smoothstep(0.875, 0.89, shelfF);
rA.rgb *= 1.0 - shelfOn * 0.42 * smoothstep(.3,.875, shelfF)
        * (1.0 - shelfLip);
rA.rgb = mix(rA.rgb, rA.rgb*vec3(1.46,1.38,1.22) + .02,
             shelfOn * shelfLip);
```

- **Values:** bed 11 m; dip from the 0.13 z and 0.08 x terms (~7
  degrees); fold amplitude 2.6 + 3.1 m; edge noise 0.3 bed (~3 m);
  shade 0.42, a third lighter after exp 50.
- **Seen:** `shelves-before-after.jpg` (the wall reads as three or
  four benches), `dipping-beds-`, `spurs-gullies-`.
- **Verdict:** WORKED (25, 44, 50 "Yes"). R10 named "level bands from
  foot to peak" (contour lines); after the dip the bands read as
  strata. Exp 12, stronger beds on a 40 degree turf slope, FAILED
  twice ("could not be told apart").
- **Gotcha:** it is painted shade: "the shade does not turn with the
  sun" (exp 25). Level bands read as a contour map; always dip them.
  The 40-line block is pasted into two shaders (terrain and far land);
  it belongs in one shared GLSL chunk.

#### L22. Joints, faults, run-off and leaning blocks in paint (E39)

- **What:** three more procedural layers in the same branch: two
  joint sets cutting each bed into 4.6 x 5.3 m blocks with a per-block
  tone and a dark crack (fade by 240 to 420 m); two steep fault sets
  27 m and 41 m apart with a lighter side; wet/lime streaks down the
  fall line; and a per-block normal tilt so one face is many faces to
  the sun.
- **Where:** `terrain.ts:284-314` (albedo), `:423-426` (normal).
  Exps 39, 42, 48 (`e1a554a`, `ee86657`, `6141411`).

```glsl
float jointRow = floor(shelfB * 2.0);
float jointA = (vWPos.x*.62 + vWPos.z*.78)/4.6 + jointRow*.43 + warp;
float jointB = (vWPos.x*.78 - vWPos.z*.62)/5.3 + jointRow*.29 - warp;
float jointTone = texture2D(uNoise, vec2(floor(jointA)*.173
  + floor(jointB)*.117, jointRow*.091) + .05).g;   // per-block id
// per-block normal lean
vec2 jointLean = texture2D(uNoise, vec2(floor(jointA)*.291
  + jointRow*.153, floor(jointB)*.217) + .41).rg - .5;
hard = normalize(hard + (rtx*jointLean.x*1.7
     + vec3(0,1,0)*jointLean.y*1.1) * jointFade);
```

- **Seen:** `rock-joints-`, `cliff-runoff-`, `cliff-faults-`.
- **Verdict:** NEUTRAL (all three "Partly"; "the leaning blocks
  hardly show on a face in shade"; "the fractures are faint"). R38
  still names the Slagworks: "long streaks, no smaller fracture"; R3
  G1: "large exposed quarry faces read as one textured shell with
  dark striations".
- **Gotcha:** albedo tricks on a 2 m heightfield cannot make a
  silhouette or a cast shadow; under overcast or in shade only the
  albedo shows. Per-cell ID from `floor()` of a rotated grid is a
  cheap Voronoi stand-in and works, but needs a matching normal
  discontinuity at the crack to read as a block.

#### L23. Ledges cut into the heightfield, out of reach only (E39)

- **What:** the terrain's height grid (2 m cells) is stepped into 11 m
  beds (a 0.08 tread and a smoothstep riser) where a flood fill of
  player reach never arrives. The flood seeds the town, outposts and
  ground under every grapple hook; walks up anything under
  `STAND = 1.3` rise/m, falls down anything. After the cut it floods
  again and restores any newly reachable cell. Spurs and gullies scale
  with steepness so they show on 68 degree walls.
- **Where:** `src/world/ledges.ts:46-86` (reach), `:92-135` (cut),
  `:42-43` (spurs). Exps 19 (drawn-only, `8c0b7e6`), 23 (`cf1196b`),
  50, 86 (`9bd382c`).

```ts
const strike = 2.6*Math.sin(x*.021 + z*.013)
  + 3.1*Math.sin(z*.017 - x*.009) + 0.13*z - 0.08*x;
const bed = (before[i] - strike) / BED, q = Math.floor(bed),
      f = bed - q;
H[i] = before[i] + w * ((q + 0.08*f + 0.92*ease(0.4, 0.72, f)) * BED
     + strike - before[i] + spur(x, z, steep));
// no ledge may be a new place to stand
for (let round = 0; round < 12; round++) { const now = reachOf(H...);
  /* restore 5x5 around any cell in now && !reach */ }
```

- **Values:** BED 11 m; fade over the last 7 m before the zone edge
  (was 14 m, which "left [the wall] one smooth fold", exp 86); spur
  height x min(3, steepness); 2,650 vertices stepped, 0 gained.
- **Seen:** `cliff-steps-`, `ledges-`, `wall-ledges-before-after.jpg`.
- **Cost:** CPU at load (flood over the grid, up to 13 passes); not
  measured.
- **Verdict:** NEUTRAL-to-WORKED: 23 and 86 "Partly" ("the upper
  parts of the mountains now break into faces"; "lower flanks did not
  change"). Exp 19, a drawn-only step, sank the hero "to the
  shoulders" on walkable ground.
- **Gotcha:** never let the drawn ground differ from the collided
  ground. On a 50 m wall at 70 degrees an 11 m bed is under three
  2 m cells, so a sharper cut only "fluted it" (exp 25): heightfield
  resolution caps form on steep walls. Steep walls want real meshes
  (L24), not a heightfield.

#### L24. Outcrops: bedded block runs standing out of the wall (E39)

- **What:** walk the ground along each axis in both directions; at
  each bedding line crossed on a face that climbs that way (36 degrees
  plus), out of reach, not on a crest, with ground behind it at 6 m
  and 14 m, lay a 10 to 20 m run of weathered joint blocks on the
  strike (some missing, some with a set-back second course) plus 4 to
  8 fallen stones down-slope. Merged into a solid chunk, no collider.
- **Where:** `src/world/strata.ts:36-104`. Exps 33, 42, 48, 72, 89
  (`62b8ff1`, `ee86657`, `6141411`, `b1c4046`, `00e5d8e`).

```ts
const s = strike(x, z), q = Math.floor((y1 - s)/BED - LIP),
      lip = (q + LIP) * BED + s;
if (lip < y || lip > y1 || lip - last < BED*.7 || lip < 9) continue;
// not on a crest: the wall must go on up behind it
if (H(x+dx*6, z+dz*6) < lip + 3 || H(x+dx*14, z+dz*14) < lip + 5)
  continue;
put(u + w/2, 0, w*1.12, h, d, (deep - d)*0.5);       // a block
if (r.next() < 0.42) put(..., h*.82, w*r.range(.7,.95),
  tall*r.range(.3,.5), d*.7, deep*.24);              // second course
```

- **Values:** blocks 2.8 to 5.4 m wide, 4.2 to 6.8 m tall, 6 to 8.5 m
  deep; 12 % gaps; colour the wall's own stone `0x6e695f` family
  (exp 89: paler and bluer "read as a slab laid against it").
- **Seen:** `outcrops-before-after.jpg` (courses take the light on
  top), `fallen-stone-`, `wall-stone-`.
- **Cost:** exp 77 later "took most of the blocks off again"; the
  `8aa4ed8` table shows no visible cost.
- **Verdict:** WORKED (33 "Yes"); 42, 48, 72, 89 partly. Exp 100,
  fans of fallen stone at the wall foot, FAILED: "wall-coloured stones
  on a wall-coloured slope do not show at the 60 m".
- **Gotcha:** only on the zone's own walls: on the far land's coarser
  ground "a bed sat proud" and hung "like a claw" (exp 77).

#### L25. Big crags as beds of blocks, rounded normals (E42, D29)

- **What:** a crag over 3.5 m is no longer one rock model scaled up
  (its chips became "planes the size of a house") but a run of
  `jointBlock(variant, weathered = true)` blocks; the weathered block
  has a laid-in, nearly level top and normals 60 % blended to smooth
  on the sides, 90 % on the top; each block is darker at its foot
  (`grad`); rim crags take the wall's own pale stone.
- **Where:** `src/world/flora.ts:54-109` (block), `:114-131` (crag),
  `:222-234` (placement rules). Exps 16, 60, 66, 85, 87 (`298fc23`,
  `58f8435`, `97107c7`, `02f2b5d`, `9bd382c`).

```ts
if (weathered) geo.computeVertexNormals();          // smooth copy
const flat = geo.toNonIndexed();
const round = weathered ? Float32Array.from(
  flat.getAttribute('normal').array) : null;
flat.computeVertexNormals();                         // faceted
for (let i = 0; i < n.count; i++) {
  const k = i >= sides ? .1 : .4;         // top all but smooth
  const x = n.getX(i)*k + round[i*3]*(1 - k); /* y, z; normalise */
}
```

- **Values:** k = 0.4 sides, 0.1 top; crown jitter x0.25; crag colour
  `0xc6c2b4`/`0xb6b2a5` on the rim (was a darker blue-grey).
- **Seen:** `rim-crags-`, `weathered-blocks-`, `west-beds-`.
- **Cost:** "All 235 large crags ... about twice the blocks each; not
  measured on a phone".
- **Verdict:** WORKED (60 "Yes"; 16's crags "paid off"); 66, 85, 87
  partly/small.
- **Gotcha:** a model authored at hand size, scaled 10x, scales its
  chips into facets; rebuild large instances from many small ones.
  Flat-shaded normals at 5 m read as a mesh from across a valley.

#### L26. No blades: what to keep off stepped ground (E34)

- **What:** found by switching the cliff's rock dressing off piece by
  piece: scanned cliff panels draped vertex by vertex across cut
  risers stood out as triangular blades; level crag beds on 60 degree
  ground had one end buried and one in the air; outcrops on far peaks
  hung like claws. Rules: no panel where the second difference of
  height over 3/6/9 m exceeds 2.4 m; no level bed on slope > 0.3 in
  the east; outcrops only in zone, away from crests.
- **Where:** `src/world/escarpment.ts:101-109`, `flora.ts:234`,
  `strata.ts:46`, `:52`. Exp 77, `134d97d`.

```ts
const stepped = [-0.89, 0, 0.89].some((t) => { /* along the panel */
  return [3, 6, 9].some((d) => Math.abs(terrain.h(a + nx*d, b + nz*d)
    + terrain.h(a - nx*d, b - nz*d) - 2*h0) > 2.4); });
```

- **Seen:** `no-blades-before-after.jpg` (claws and slabs gone).
- **Verdict:** WORKED ("Yes"; "fewer blocks are drawn than before").
- **Gotcha:** draped decal geometry over a discontinuous heightfield
  always blades. Test curvature before placing.

#### L27. Fix the height function, not the dressing (E34, E39)

- **What:** the "pyramid" over the Slagworks was two height terms
  summed: a 20 m dividing ridge running up a 37 m rim wall. The ridge
  is faded out over 4 to 32 m from the east edge.
- **Where:** `src/world/layout.ts:350-354`. Exp 91, `15b2a19`; exp 90
  (same commit) FAILED.

```ts
// where the ridge north of the Slagworks meets the east rim it runs
// into the wall's foot and ends there
const ridge = ridgeAt(x, z) * (x > 200 && z > 0
  ? smooth(4, 32, HALF - x) : 1);
h += ridge;
```

- **Seen:** `ridge-end-before-after.jpg`: one straight-edged pyramid
  becomes a broken wall 47 m high with a red butte behind it.
- **Verdict:** WORKED (91 "Yes"). The critics' Slagworks item was
  "facets" or "planes" in 20 rounds from R7 to R31; from R32 it is
  "one scale of streak" and never facets again (with L28's 4 m rows,
  exp 97; which of the two ended it is inference). Exp 90, levelling
  the crest and refining the far land ("25k triangles"), changed
  nothing: "three wrong guesses in a row".
- **Gotcha:** when a silhouette is wrong, find which additive height
  term makes it (sample each term along the view) before dressing it.
  The south ridge could not take the same cut: "its crest then read as
  reachable for 40 m".

#### L28. Far land: resample the survey, then densify the mesh (E46)

- **What:** three fixes to the land just outside the zone. The coarse
  height survey (100 m a cell) is read with bicubic Catmull-Rom, not
  bilinear, so cell edges stop being straight creases; added relief is
  band-limited to ~20 m (finer than the mesh made triangular folds);
  the first 100 m of skirt rows go from 8 m to 4 m apart and 3.6 m
  along.
- **Where:** `src/world/vista/beyond.ts:51-64` (curve), `:150`
  (relief), `:178` (rows). Exps 54, 68, 97 (`4bd8f1f`, `33bf5da`,
  `3d063b1`).

```ts
const curve = (p0, p1, p2, p3, t) =>          // Catmull-Rom
  p1 + 0.5*t*(p2 - p0 + t*(2*p0 - 5*p1 + 4*p2 - p3
     + t*(3*(p1 - p2) + p3 - p0)));
return curve(row(j-1), row(j), row(j+1), row(j+2), fz);
m += (fbm(x*.024, z*.024, 2, 71) - .5) * 13 * smooth(8, 60, d);
for (const d of [16, 20, 24, /* ... 4 m to 96 */ 103, 111, ...])
  ROWS.push([d, d < 100 ? 140 : ..., Math.ceil(d*PI/2 /
    (d < 100 ? 4 : d < 220 ? 6 : 7.5))]);
```

- **Seen:** `curved-survey-`, `rock-scale-`, `near-peak-before-after
  .jpg` ("rock with a rounded shoulder and broken faces, not a folded
  sheet").
- **Cost:** "About 18,000 triangles more on a mesh drawn once" (97).
- **Verdict:** WORKED (97 "Yes"), 54 and 68 partly. Exp 80 (paint
  fading further out) FAILED: that peak was zone ground.
- **Gotcha:** measure first (heights along five bearings found the
  peak 3 rows tall). Nyquist applies to heightfields: relief under 2
  mesh cells is aliasing, not detail.

#### L29. Density and paint on hills seen through haze (E43, E39)

- **What:** two tries at the pale hill behind the board park:
  foothill firs doubled to 2,100 on steeper faces (exp 11, `7aeef01`);
  foothill benches every 21 m in `beyondH` (exp 16, `298fc23`,
  `beyond.ts:123-133`, kept).
- **Cost:** exp 11 "80k triangles bought nothing in four views".
- **Verdict:** FAILED (11, reverted); NEUTRAL (benches "barely show
  through the haze").
- **Gotcha:** the hill seen was the zone's own rim, not the far land;
  check which mesh is on screen. Haze at that distance eats value
  contrast, so form must be big (cliff bands) to survive it.

### F. Characters (the residents' faces)

34 experiments. The faces are a Blender-built `folk.glb` (one skinned
mesh, skin from a four-row "cast" atlas `tex/cast-faces.webp` read via
a second UV, `aSkinChart`) shaded by `ModelMaterial`, a patch on the
world material (`src/gfx/models.ts:84-231`). Posed by bones in
`src/entities/humanoid/rig.ts`.

#### L30. One face model for every resident (F50, F57)

- **What:** Odell taken off his own photo-faced model onto the shared
  cast model (`folk`, `skinStudy: 'deepLines'`). Exp 4, `25beaea`;
  `looks.ts:22`.
- **Seen:** `cast-before-after.jpg`; golden `05-dialogue-closeup-d`
  pair: the collar seam and second style gone.
- **Verdict:** WORKED. R2 G1: "NPC faces are photo textures on
  low-poly bodies"; R3: "the remaster cleaned up faces".
- **Gotcha:** the skin is still photo-derived ("the skin is still a
  photograph laid on a simple skull", exp 17); R3 A1 and A7 still call
  faces "plain and doll-like up close".

#### L31. Silhouette ring counts in Blender (F50, F53)

- **What:** more loft sections where a close-up sees a curve: the hard
  hat 14 to 26 segments and 6 to 11 rings, the cap brim 9 to 17
  angles; shoulder caps 3 to 6 rings, sleeves 10 to 14 sides, elbow 4
  to 8 rings (residents only); Brask's pauldron a shallow cop with two
  lames, the mantle hem pushed out to clear a broad chest.
- **Where:** `art/people/folk.py` (hat, cop), `art/people/base.py:405`
  (`round_cap`). Exps 17, 28, 47, 51 (`49fd931`, `7e10d0c`,
  `6141411`, `133c753`).

```python
elif round_cap:
    # the cap turns over in six rings, not three
    R = [(0.052, 0.040, 0.0), (0.046, 0.058, 0.0), (0.037, 0.073, 0.0),
         (0.026, 0.085, 0.0), (0.006, 0.0935, 0.0), (-0.02, 0.097, 0.0),
         (-0.04, 0.0972, -0.001)] + R[3:6]
    # and the elbow bends through eight rings
```

- **Seen:** `odell-head-`, `brask-`, `round-shoulders-`,
  `elbow-rings-before-after.jpg`; golden 05 pair (hat).
- **Cost:** "The model is 3 KB larger" (47).
- **Verdict:** WORKED (17 hat, 28, 47 "Yes"; 51 partly).
- **Gotcha:** R3 still names "Odell's sleeve holes" (Things a finished
  game would not ship, and issue 9): more rings did not fix
  intersections. Silhouette is cheap; check the cloth for holes in the
  dialogue camera after every rebuild.

#### L32. Analytic face regions in the shader, and the 2 cm bug (F53)

- **What:** in the skin branch, face regions are Gaussian blobs and a
  lip outline in rest-pose model space, relative to the head centre
  `uHeadY`: lips redder and wet (roughness -0.3), lids glossy, a cool
  hollow under the eye, flushed matt cheeks, oily nose/brow, and fixed
  shade in the sockets, under the nose, under the lower lip and under
  the cheekbone. Pores from a grain texture within 1.1 to 3.2 m.
- **Where:** `src/gfx/models.ts:154-191`; the reference point
  `src/entities/humanoid/rig.ts:146-160`. Exps 38, 53 (`e1a554a`,
  `4bd8f1f`); fixed in exp 106 (`5cbeb1f`).

```glsl
vec3 q = vRest - vec3(0.0, uHeadY, 0.0);
float ax = abs(q.x), front = smoothstep(.03, .075, q.z);
float lipU = step(-.0925, q.y) * smoothstep(0., .003, -.0925
  + .0118*pow(max(0., 1. - pow(q.x/.042, 2.)), .8) - q.y);
float socket = front*exp(-pow((ax-.056)/.036,2.)-pow((q.y-.008)/.015,2.));
float underNose = front*exp(-pow(q.x/.022,2.)-pow((q.y+.071)/.008,2.));
gTA.rgb *= mix(vec3(1.), vec3(.56,.5,.52), min(1., .62*socket
  + .5*underNose + .42*underLip + .3*noseSide + .26*underCheek));
gTA.rgb *= mix(vec3(1.), vec3(.9,.66,.64), .55*lips);
gTA.a = clamp(gTA.a - .3*lips - .2*lid - .14*oily + .1*cheek, .2, 1.);
```

```ts
// the fix: measure the head joint in the rest pose, before the fit
inst.root.updateMatrixWorld(true);
const restNeck = inst.bones.head
  ? inst.bones.head.getWorldPosition(_nv).y : 0;
applyFit(inst, fit);
mat.headY.value = restNeck + 0.15;
```

- **Values:** lip line at q.y = -0.0925 m, half-width 0.042 m (widened
  to the fitted mouth in 106); socket shade to x0.56; lips x(0.9,
  0.66, 0.64).
- **Seen:** `face-regions-before-after.jpg` (false colour: magenta
  sockets lie on the brows, green lips lie under the nose; after, both
  on target), `every-resident.jpg`.
- **Verdict:** FAILED for 68 experiments, then fixed. `applyFit`
  lifted the head joint 2 cm, the shader measured after it, so every
  region sat 2 cm high from exp 38 (round 8) until exp 106 (after
  R38): "the lips' red and gloss lay on the skin between nose and
  mouth, the sockets' shade lay on the brows". LOOK.md: "the pinched
  brow, the hard lower lip, the bright stare and the moulded look were
  in part this". After the fix: UNPROVEN, no critic has seen it.
- **Gotcha:** analytic masks in model space need a reference that
  cannot drift; bake region masks into the skin atlas or a vertex
  attribute in Blender, where the mesh is. Debug with false colour
  (what found it), not with eyes on a beauty render.

#### L33. Brim shade as a baked height band (F54, B)

- **What:** a hat with a brim (`BRIM_SHADE`: hard hat 0.9, straw 1,
  felt 0.85, cap 0.6) multiplies skin below the brim height by a warm
  dark (0.27, 0.22, 0.24), fading over 13 cm; the eye takes the same
  shade to about half and its glint is cut by 62 %.
- **Where:** `src/gfx/models.ts:135-139`, `:205-206`, `:215`;
  `rig.ts:141`, `:156-161`. Exps 30, 62, 103, 105 (`0e60607`,
  `d68be79`, `64f4e88`, `ad9ec25`).

```glsl
if (vSkinChart.x > .001) diffuseColor.rgb *= mix(vec3(1.),
  vec3(.27,.22,.24), uBrim.y*smoothstep(uBrim.x-.18, uBrim.x-.05,
  vRestY));
float brimEye = uBrim.y*smoothstep(uBrim.x-.18, uBrim.x-.05, vRestY);
outgoingLight *= mix(1.0, .52, brimEye);
```

- **Values:** brim at head joint + 0.21 m; first a cool blue-grey that
  stopped at the brow (30), then warm and down the cheeks (62), a
  third deeper and lower (103), then eyes included (105).
- **Seen:** `brim-shade-`, `brim-shadow-`, `eyes-in-shade-
  before-after.jpg`; my crop of golden 05: brow modestly darker.
- **Verdict:** NEUTRAL. Four iterations, each "Partly" or a fix of the
  last (103 made R37's "dark sockets, two sharp white glints"; 105
  fixed it). R35 named "the brim barely shades his forehead" after
  three of them.
- **Gotcha:** "It is a fixed shade under the hat, not a shadow cast by
  the sun ... it does not move with the hour". A 2048 cascade 120 m
  wide (`QUALITY.high`) cannot resolve a 5 cm brim on a face, so the
  real fix is light: a dialogue-only spot shadow on the speaker, or a
  cone/capsule occluder for the brim in the skin shader. And any shade
  on skin must also go on the eyes: they are a separate surface.

#### L34. Eyes: glint, iris colour, white tone, lid shade (F51)

- **What:** the cornea is detected by material values (roughness <
  0.16 and metalness < 0.1). There the shader adds a fixed view-space
  glint, lifts a dark iris's own colour, darkens bright whites by 26 %,
  and shades the top of the ball under the lid. The white is also
  darkened in the baked texture in Blender (`face_post`).
- **Where:** `src/gfx/models.ts:198-216`; `art/people/base.py:1293-
  1296`. Exps 24, 35, 46, 71, 107 (`1f3a20e`, `62b8ff1`, `b276a50`,
  `b1c4046`, `acd6085`).

```glsl
if (vMR.y < .16 && vMR.x < .1) {        // the cornea, by its material
  float eyeLum = dot(diffuseColor.rgb, vec3(.3, .6, .1));
  outgoingLight *= mix(1., .5, smoothstep(-.0115, -.0045,
                       vRest.y - uHeadY));              // lid shade
  outgoingLight += diffuseColor.rgb*.3*(1. - smoothstep(.2,.55,eyeLum));
  outgoingLight *= mix(1., .74, smoothstep(.45, .8, eyeLum)); // whites
  float glintEye = smoothstep(.4, .8, pow(saturate(dot(normal,
    normalize(vec3(-.2, .08, .98)))), 260.0));
  outgoingLight = mix(outgoingLight, vec3(.95,.93,.9), glintEye*.65);
}
```

```python
rim = np.clip((np.hypot(sx, sy) - .5) / .5, 0, 1)
out[..., :3][sclera] *= scleral_tone * (.86*(1 - .44*upper)
                                        * (1 - .26*rim))[:, None]
```

- **Values:** glint exponent 260 (a quarter the size after exp 46);
  whites -26 %; lid shade 50 % fading out by mid-iris.
- **Seen:** `eye-whites-`, `attending-face-`, `eye-iris-`,
  `lids-and-whites-`, `lid-shade-before-after.jpg`.
- **Verdict:** NEUTRAL. All five "Partly". The eyes were named in
  every round to R38 and are NEXT.md item 1: "Lids do not wrap the
  eye; no gaze". R36: "pinprick lights".
- **Gotcha:** "the glint is a painted light and does not follow the
  sun" (35). Finding the eye by roughness is a trap: any glossy
  unmetalled surface becomes an eye. Give the eye its own material
  slot or attribute. And no shading fixes an eyeball that is "large
  and shallow" under lids that are "shells on a sphere": that is
  geometry (L37).

#### L35. Gaze: head takes 86 %, eyes snap to the rest (F51, G61)

- **What:** while spoken to, the head turns 0.86 of the angle to the
  viewer whatever the body does; the eyes then turn by what is left,
  measured from the head as posed this frame, scaled 0.8 for a
  shallow eyeball, with vergence as if the viewer were 3 m off; eyes
  held on a point jump to it instead of easing. Stills wait for open
  lids and a head toward the lens.
- **Where:** `rig.ts:566-577` (head), `:748-764` (eyes);
  `tools/golden/scenes.js`. Exps 20, 41, 52, 56 (`8c0b7e6`,
  `ee86657`, `4bd8f1f`, `c98bad2`).

```ts
const want = THREE.MathUtils.clamp(Math.atan2(_a.x, _a.z) * 0.86,
                                   -0.8, 0.8);
headAim = headAimOn ? headAim + (want - headAim)*Math.min(1, dt*6)
                    : want;
// eyes: in the head's frame as posed this frame
ey = THREE.MathUtils.clamp(Math.atan2(_a.x, _a.z)*0.8 + glance*0.05,
                           -.4, .4);
const focus = Math.atan2(halfEyeSpacing,
  Math.max(pose.eyeAt ? 3 : .70, pose.focusDistance ?? 16));
if (pose.eyeAt) gazeYaw = ey; else gazeYaw += (ey - gazeYaw)*(...);
```

- **Seen:** `face-gaze-`, `head-to-viewer-`, `eye-contact-before-
  after.jpg`.
- **Verdict:** WORKED (41, 52, 56 "Yes"). Exp 52: "This probably
  explains why the critic kept naming his stare in rounds 9 and 10":
  eyes were aimed from the head's last drawn pose, eased, and a still
  after a camera cut caught them short.
- **Gotcha:** aim from the current frame's pose
  (`updateWorldMatrix(true, false)` first). Convergence on a camera at
  0.7 m reads cross-eyed: clamp focus distance. Stills must avoid
  blinks (`rig.lids`).

#### L36. Fix the skin weights, not the pose (F52, Blender)

- **What:** the face's corner, cheek and brow bones held the wrong
  skin on the fitted head, so no pose could show. Four Blender fixes:
  corner bones weighted at the fitted mouth's real corners (43 mm out,
  not 33) with an asymmetric falloff that takes the cheek; the cheek
  bone also holds the front of the cheek under the eye; the skin under
  each brow follows its brow bone, held along its whole length; the
  lower teeth sit 5 mm down behind the lip (crowns stood 3 mm over it).
- **Where:** `art/people/head.py:206-246` (`weights`, `corner_x`),
  `art/people/anatomy.py:139`, `:170-176`. Exps 75, 82, 88, 96, 98
  (`203689d`, `f95aae0`, `9bd382c`, `41156d2`, `3762a1e`); rebuild
  `public/models/folk.glb`.

```python
dx, dy = (x - k*corner_x)*k, y - Y_MOUTH
w = 0.85*math.exp(-(dx/(0.03 if dx > 0 else 0.019))**2
                  - (dy/(0.027 if dy > 0 else 0.016))**2)
if corner_x is not None:                  # front of the cheek
    wk = max(wk, 0.7*G(ax, 0.05, 0.026)*G(y, -0.05, 0.022)
             * sm(0.3, 0.7, ca))
    wb = 0.8*sm(0.0, 0.02, ax)*(1 - sm(0.088, 0.118, ax)) \
         * G(y, 0.019, 0.014)*sm(0.3, 0.7, ca)   # brow skin
points[low, 1] -= .042          # lower arch down, behind the lip
```

- **Seen:** `parted-lips-`, `real-corners-`, `cheeks-`,
  `brows-that-move-`, `level-brows-before-after.jpg`,
  `brows-ten-residents.jpg`.
- **Verdict:** WORKED (75, 82, 88, 96, 98 all "Yes"). Each followed a
  pose experiment that FAILED for this reason: parted lips 35 and 74
  showed a tooth row; smile 81 pinched ("every pose lever on this
  face is now spent" was wrong); cheek lift 84 moved nothing; brows:
  "no brow pose in 30 rounds had ever shown on a resident" (exp 96).
  79 (lower lid under the smile) "opens a dark gap": not retried.
- **Gotcha:** weights authored for a base skeleton break when a wider
  fitted head is skinned to it. Test each face bone with a large
  exaggerated pose (the run used a 30 mm cheek lift and a difference
  image) before tuning any expression value.

#### L37. Expression and lid values (F52)

- **What:** the `attend` blend (0 to 1 over ~0.3 s while spoken to)
  drives brow lift and tilt, lid open/narrow, a per-person brow skew,
  one-sided corner lift, cheek rise, a head cock, parted lips with
  breath; `lidDrop` floor 0.06; `browRest` -0.22 to level a skin study
  whose painted brows lie in a V.
- **Where:** `rig.ts:766-806`; `fit.ts:86`, `:164`;
  `anim.ts:1149-1151`. Exps 17 (lids), 20, 35, 59, 64, 71, 92, 93,
  99, 101 (`49fd931`, `8c0b7e6`, `62b8ff1`, `58f8435`, `97107c7`,
  `b1c4046`, `c7017a4`, `e1f4b04`, `947bdd6`, `8a4b08e`).

```ts
attend += ((pose.speak !== undefined ? 1 : 0) - attend)
        * Math.min(1, dt*3);
const squint = attend * (k*lean > 0 ? 1.15 : 0.45);
const up = F.smile*.0055 - effort*.0025 - open*.003 + attend*(.0075
  + .042*clamp(F.smile, -.1, .1)) * (k*lean > 0 ? 1.28 : 0.74);
cheekB.position.set(cheekAt.x, cheekAt.y + lift,
                    cheekAt.z + lift*0.35);
```

- **Seen:** `listening-face-`, `open-gaze-`, `even-brows-`,
  `easy-greeting-three-states.jpg`, `whole-smile-`, `half-smile-`;
  my crop of golden 05: a lopsided half-smile under a hard hat.
- **Verdict:** NEUTRAL. Rounds 17 and 19 "asked for opposite things of
  the lids"; R25 asked for cheeks, R28 called the result "a held
  grimace"; "Whether a critic agrees has been a coin toss on this face
  for 28 rounds" (93). R38: "a smile the cheeks and lids ignore". R3:
  "Odell's ... lopsided mouth in the dialogue camera".
- **Gotcha:** every judgment before exp 106 was made on a face shaded
  2 cm off (L32) and, before 96, on brows that could not move (L36);
  NEXT.md says re-judge these values first. Tuning a face by eye on a
  rig with broken weights and a mis-placed shader is noise.

#### L38. A character's own eye colour and size (F51)

- **What:** Odell's irises from pale khaki to dark brown
  (`eyes: 0x4a3524`), eye scale 1.0 to 1.1, lighter lids
  (`lidDrop` 0.105). Exp 67, `33bf5da`; `looks.ts:22`.
- **Seen:** `dark-eyes-before-after.jpg`.
- **Verdict:** WORKED ("The gaze reads from the first glance").
- **Gotcha:** a pale iris vanishes into the white at phone size; for a
  hero close-up pick iris value contrast first.

### H. Combat readability

#### L39. Two warnings on one spot draw as one (H68)

- **What:** two leap telegraphs of the same size on the same ground
  were two additive rings at twice the red. In the instance packer, a
  ring within 0.5 m and 15 % scale of one already packed is folded
  into it (keeps the later timer and fade).
- **Where:** `src/gfx/vfx/ground.ts:167-177`. Exp 95, `a4d59dd`.

```ts
if (t.u.uShape.value === 0) {
  let twin = -1;
  for (let k = 0; k < n && twin < 0; k++) { const p = k*4;
    if (B[p+2] === 0 && C[p+1] === t.u.uInner.value
      && Math.abs(A[p] - m.position.x) < 0.5
      && Math.abs(A[p+2] - m.position.z) < 0.5
      && Math.abs(B[p] - m.scale.x) < 0.15*m.scale.x) twin = p; }
  if (twin >= 0) { B[twin+3] = Math.max(B[twin+3], t.u.uT.value);
    C[twin+2] = Math.max(C[twin+2], t.u.uFade.value); continue; }
}
```

- **Seen:** `one-warning-before-after.jpg` ("fill is half as heavy").
- **Verdict:** WORKED ("Yes"), but the ring stayed on the list (R37,
  R38: "the ring easier to see than the fight"); golden 08 pair shows
  the ring dominant still.
- **Gotcha:** found only by reading the live warning list; additive
  overlays stack silently. Dedupe at pack time.

#### L40. The attacker carries the warning's red (H68)

- **What:** a mob in wind-up with a telegraph sets its rig materials'
  `flash` uniform to the telegraph red, 0.3 to 0.7 with charge; the
  flash is drawn as a rim (`models.ts:194-196`).
- **Where:** `src/systems/mobs.ts:652-654`. Exp 108, `72575f7`.

```ts
else if (st === 'windup' && this.tele) {
  const b = 0.3 + 0.4 * Math.min(1, this.pose.charge);
  if (b > w) { col = TELE_RED; w = b; } }
```

- **Seen:** `attacker-marked-before-after.jpg`.
- **Verdict:** UNPROVEN ("No critic has seen this").
- **Gotcha:** reuses the hit-flash channel, so a hit during wind-up
  wins over it; fine for priority, but note it.

### Interiors

#### L41. Break the mirror (E47, A)

- **What:** mirrored rooms re-dressed one side at a time: the combat
  chamber's east wall becomes an armourer's side; doors get a banner
  one side, an orders board the other; the logic chamber's gear train
  west and examiners' slate east; three bucklers and the next
  chamber's name either side of the far door.
- **Where:** `src/world/vault.ts` (dressing, e.g. `:294-300`). Exps
  31, 61, 63 (`0e60607`, `58f8435`, `d68be79`).
- **Seen:** `vault-walls-`, `chamber-one-sided-`, `combat-wall-`.
- **Verdict:** WORKED (all "Yes").
- **Gotcha:** "the long walls ... stand out of a phone's frame; what
  the frame holds was a mirror" (63): dress what the camera sees.

#### L42. Dressing out-of-frame stores and landings (E38)

- **What:** props along the backs of the Weapon Range, Climb Yard and
  Grapple Course (butts, bales, barrels, mats, rope, drums), and a
  fitter's bench, notices, steam lines and painted threshold at the
  Titan's landing; generic `Geo` boxes and cylinders.
- **Where:** `src/world/west/yard-backs.ts`,
  `src/world/titan-landing.ts`. Exp 18 (`56ca181`, `8d1c2bc`).
- **Seen:** `titan-landing-`, `yard-backs-before-after.jpg`.
- **Verdict:** WORKED for the landing; NEUTRAL for the yards ("a
  camera standing mid-pad still sees mostly sand").
- **Gotcha:** edges get dressed, the middle of a 60 m pad stays empty;
  the middle needs ground variation (L15) or a central feature.

### Experiment index

| Exp | Entry | Exp | Entry | Exp | Entry | Exp | Entry |
|---|---|---|---|---|---|---|---|
| 1 | L4 | 28 | L31 | 55 | L17 | 82 | L36 |
| 2 | L14 | 29 | L12 | 56 | L35 | 83 | L11 |
| 3 | L2 | 30 | L33 | 57 | L18 | 84 | L36 |
| 4 | L30 | 31 | L41 | 58 | L8 | 85 | L25 |
| 5 | L12 | 32 | L3 | 59 | L37 | 86 | L23 |
| 6 | L5 | 33 | L24 | 60 | L25 | 87 | L25 |
| 7 | L9 | 34 | L9 | 61 | L41 | 88 | L36 |
| 8 | L17 | 35 | L34/36 | 62 | L33 | 89 | L24 |
| 9 | L1 | 36 | L10 | 63 | L41 | 90 | L27 |
| 10 | L6 | 37 | L17 | 64 | L37 | 91 | L27 |
| 11 | L29 | 38 | L32 | 65 | L18 | 92 | L37 |
| 12 | L21 | 39 | L22 | 66 | L25 | 93 | L37 |
| 13 | L16 | 40 | L5 | 67 | L38 | 94 | L19 |
| 14 | L17 | 41 | L35 | 68 | L28 | 95 | L39 |
| 15 | L5 | 42 | L22/24 | 69 | L18 | 96 | L36 |
| 16 | L20/25/29 | 43 | L18 | 70 | L10 | 97 | L28 |
| 17 | L31/37 | 44 | L21 | 71 | L34/37 | 98 | L36 |
| 18 | L15/42 | 45 | L7 | 72 | L24 | 99 | L37 |
| 19 | L23 | 46 | L34 | 73 | L5 | 100 | L24 |
| 20 | L35/37 | 47 | L31 | 74 | L36 | 101 | L37 |
| 21 | L5 | 48 | L22/24 | 75 | L36 | 102 | L19 |
| 22 | L15 | 49 | L5/7 | 76 | L19 | 103 | L33 |
| 23 | L23 | 50 | L21/23 | 77 | L26 | 104 | L11 |
| 24 | L34 | 51 | L31 | 78 | L10 | 105 | L33 |
| 25 | L21 | 52 | L35 | 79 | L36 | 106 | L32 |
| 26 | L5 | 53 | L32 | 80 | L28 | 107 | L34 |
| 27 | L13 | 54 | L20/28 | 81 | L36 | 108 | L40 |

## 2. The ten techniques that did the most for the screenshots

Ranked by how much of a hero frame changed and what a reviewer or
critic said after.

1. **Far range as a ridged-noise mesh with vertex-colour snow line and
   its own haze (L12).** R2's "flat painted card" gone from R3;
   `skyline-before-after.jpg`, golden 17 pair; 51k triangles.
2. **Composing the first frame by moving the spawn (L1).** Golden 02
   pair; LOOK.md "the largest single move on a hero frame".
3. **Removing a summed ridge term from the height function (L27).**
   `ridge-end-before-after.jpg`; with the 4 m far-land rows (L28) it
   ended "facets/planes", named in 20 rounds from R7 to R31.
4. **Ground-light pools baked into the lamp map, one hue per place
   (L5, L9).** `night-west-`, `vault-rooms-before-after.jpg`; R2's
   "slab one pale blue" left the list; zero draw cost.
5. **One shared face model plus a modelled hat silhouette (L30,
   L31).** R2 "photo textures on low-poly bodies" gone; golden 05
   pair; R3 "the remaster cleaned up faces".
6. **Dipping, ragged painted shelves tied to the same bedding
   function as the geometry (L21).** `shelves-`, `dipping-beds-`;
   "level bands" stopped being named after R10.
7. **Outcrops and big crags rebuilt as runs of weathered joint blocks
   (L24, L25, L26).** `outcrops-`, `rim-crags-`, `no-blades-`;
   exps 33, 60, 77 all "Yes".
8. **Drawn-capital lettering as extruded stroke geometry (L14).**
   R2's "pixel block lettering" absent from R3.
9. **Skin weights fixed in Blender so the face can move (L36).**
   Exps 75, 82, 88, 96, 98 "Yes"; brows moved for the first time in
   30 rounds. (Close-ups only; R3 still calls the face doll-like.)
10. **Ground shader zones at 10 to 100 m scale: ash, clinker, haul
    roads with ruts (L15).** `slagworks-floor-before-after.jpg`
    where 150 flat props (L16) showed nothing.

Honourable: the Slagworks' lamps by day (L8), the drum glass with a
luminance-scaled falloff (L11), the far-land 4 m rows (L28).

## 3. Failures and traps, ranked by what they cost

1. **A shader mask measured from a drifted reference point (L32).**
   The face regions were computed from a head centre read after
   `applyFit` moved the joint 2 cm. Every face judgment from round 8
   to round 38 was made on lips, sockets and brows shaded in the wrong
   place. Do instead: bake masks where the mesh is (atlas or vertex
   attribute), verify with false colour.
2. **Posing through broken skin weights (L36, L37).** Corner bones
   weighted 1 cm inside the fitted mouth, a cheek bone holding the
   ear, brow skin following the skull, teeth 3 mm proud. Each made a
   pose experiment fail (35, 74, 79, 81, 84) and an expression
   coin-toss for 28 rounds. Do instead: exercise every bone at
   exaggerated values and diff the render before tuning anything.
3. **Painted shade standing in for light (L21, L32, L33, L34).** Brim
   shade, socket shade, shelf shade, block-foot shade, eye glint: all
   fixed in model or world space, none turn with the sun. The brim
   took four tries and caused a new fault (105). Root cause: the
   shadow map cannot resolve centimetre features. Do instead: a
   dialogue-camera spot shadow, capsule/cone occluders, or real
   geometry with a contact-shadow pass.
4. **Detail below the phone's pixel footprint (L16, L17, L29).** Flat
   spills (13), 10 cm lines (14), beds on a hazed turf slope (12),
   beds painted further out (80), wall-coloured fallen stones at 60 m
   (100), 80k triangles of firs (11). Do instead: compute the screen
   size first (size x sin(grazing angle) / distance at 402 px wide).
5. **Dressing a shape whose cause was the height function (L27,
   L28).** Three wrong guesses at the pyramid (90) before sampling the
   summed terms; a peak "three rows of triangles" found by heights
   along five bearings (97). Do instead: probe the height terms and
   mesh density along the view before adding paint or props.
6. **Scaling small assets large (L25).** A hand-sized rock model at
   12 m turns chips into house-sized planes; flat normals at 5 m read
   as mesh. Do instead: assemble large rock from many weathered
   blocks with blended normals.
7. **Draping geometry across a stepped heightfield (L26).** Scanned
   panels and level beds became blades and claws once ledges were
   cut. Do instead: test second-difference curvature before placing.
8. **Heightfield resolution caps form on steep walls (L23).** An 11 m
   bed on a 70 degree wall spans under three 2 m cells; sharper cuts
   only fluted it, drawn-only steps sank the hero (19). Do instead:
   real cliff meshes for walls over ~60 degrees, colliders kept
   equal to what is drawn.
9. **Sampling aliasing in far terrain (L28).** Bilinear survey at 100
   m a cell gives straight creases; relief finer than 2 mesh cells
   gives triangular folds. Do instead: bicubic reads, band-limit
   relief to the mesh, densify where the camera is close.
10. **Identifying a surface by its material values (L34).** The eye
    branch keys on roughness < 0.16 and metalness < 0.1; stacked
    regex patches over patches (`models.ts:125`, `:145`, with a
    `console.warn` if the world shader "changed shape", `:217`). Do
    instead: explicit slots/defines per surface, one patch module.
11. **Fixed falloff on an emitter above white (L11).** A 2.5x band
    clipped flat until the exponent scaled with luminance (104).

## 4. What was never tried that the critics and reviewers ask for

| Gap | Asked by | Likely technique |
|---|---|---|
| Motion (G), 0 commits | R3 A2, A3, A7 | IK, springs, layers |
| Image (K) untouched | none by name | DoF, TAA, exposure |
| Lids that wrap the eye | NEXT 1, all rounds | Blender lid geometry |
| Night depth | R37, R38 | night aerial fog |
| Rain one width | R36 | layered rain by depth |
| Small cliff fracture | R38, R3 G2 | detail normal on rock |
| Flat pale cliffs at noon | R3 G3 | sky occlusion, tint |
| Clay hoodoos | R3 G1 | eroded mesh, strata |
| First-person bow | R3 M9, A3 | modelled viewmodel |
| Odell's sleeve holes | R3 | cloth intersection fix |
| Same cliffs every band | R3 G5 (8 to 7) | per-band rock look |

- **Motion, group G (0 commits; progress.md grid G59 to G67 all
  "?").** R3 A7: "gestures in dialogue barely go past small head
  motion"; A2: "feet on slopes were not measured"; A3: "the hero's
  swing is small next to the effects". Techniques: two-bone IK foot
  planting from a terrain height probe; spring/verlet secondary bones
  for cape, scarf, hair; additive breathing and weight-shift layers on
  idles; anticipation and follow-through frames on attacks.
- **Image, group K.** `renderer.ts` has no diff over the run. There is
  no temporal AA (MSAA on a HalfFloat target plus CAS), exposure is a
  per-key constant (`GRADE.expDay`), no depth of field. Cheapest win
  for the close-ups the reviews keep naming: a dialogue-only DoF
  (half-res depth-weighted gather on `rtMain.depthTexture`, already
  bound in the final pass); golden 05 shows a fully sharp market
  behind Odell. Then TAA with jitter and a neighbourhood clamp; R3 G2
  saw a bench in the scope view become "a screen of dithered texture"
  (inference: texture aliasing that TAA would settle).
- **Lid geometry (NEXT item 1).** "The lids are shells on a sphere
  (`art/people/head.py`, `lid_grid` and `lid_edge`)": a lid with
  thickness that follows the ball, casting real occlusion on the
  sclera. All five eye shader tries (L34) were partial for this.
- **Night depth (R37, R38).** "Lock-up cliff as crisp as the far
  ridge": the night key needs distance haze in the moon's colour, or
  the far ridge lifted toward the sky value. Not attempted.
- **Rain (R36).** "Rain as scratches of one width"; `src/gfx/rain.ts`
  (79 lines) untouched. Width and alpha by view depth, two or three
  layers.
- **Small fracture on cliffs (NEXT item 3).** "A second, smaller scale
  in the cliff's own surface is untried": a tiling detail normal at 1
  to 2 m on triplanar rock, faded by distance.
- **Midday on pale cliffs (R3 G3).** No large-scale occlusion term on
  terrain; a baked sky-visibility per terrain vertex (the range mesh
  has a crude one, L12) would give gullies shade at noon.
- **Biomes (G5 8 to 7).** Inference: making every rim crag and bed
  "the wall's own stone" (exps 16, 89) unified the cliffs across bands;
  R3 G5: "the same pale cliff walls ... run through every band". A
  per-band rock tint and strata palette was not tried.

## 5. WebGPU/TSL: what the abandoned port found

Sources: `docs/LOOK.md` "Stage 0" (spike `03efee8`,
`tools/remaster/gpu-spike.js`); branch `renderer-webgpu`
(`7eec9c5`, `e0e0458`, `c9ebd81`, 15 files, 1,293 lines,
`docs/RENDERER-PORT.md` there); abandoned in `327dd04` ("The owner's
call ... main never carried it").

What blocked, as measured:

- **Freed vertex arrays.** `world/chunks.ts` swaps each chunk's CPU
  arrays for `new Uint8Array(0)` in `onUpload` once WebGL has them.
  The spike copied meshes after upload, so 538 chunk geometries had
  zero-length buffers with non-zero draw ranges. With 30 such chunks
  the page hung over 100 s (26 of 27 s in native code with uncaptured
  WebGPU errors). This, not WebGPU, was the stall.
- **Integer and float positions shared a pipeline.** Chunks store
  position as three shorts on a millimetre grid; leaves and wide
  buffers stay float. three's WebGPU path keys a program by attribute
  name and size, not type, so an Sint program was reused for Float
  data: "Attribute base type Float ... does not match the shader's
  base type Sint", the whole command buffer dropped, nothing drawn.
- **Nothing ports by string.** 123 programs; the world material is
  388 lines of `onBeforeCompile`; `lighting.ts` is ~600 lines spliced
  into three's `lights_*` chunks reading six top-down maps; 37
  hand-written `ShaderMaterial`s; effects ~3,200 lines. Node
  materials have no chunks to `.replace()`.
- **Formats.** The tyre-track map is RGB8; WebGPU has none, so the
  port kept an RGBA copy. Two-sample MSAA does not exist (4 on every
  tier). `snorm8x4`/`unorm8x4` attributes and texture arrays by
  per-vertex layer did work.

What the branch reached: static world, terrain (25 slabs) and sky with
cumulus and a 64 px light probe, as node materials, drawn by a second
scene of stand-ins sharing the WebGL meshes' geometry behind `?gpu`.
Fixes: `KEEP_CPU` (keeps ~138 MB of CPU vertex/index copies; three
widens shorts to 32-bit), one GPU material per world material and
position type with the type in the program key. Every shader branch
written as `select` (all branches evaluated every pixel).

| Frame, desktop | WebGL | WebGPU | Draws |
|---|---|---|---|
| Town, world only | 2.2 ms | 2.0 ms (shadow) | 204 vs 172 |
| Ridge, world+ground | 3.1 ms | 2.4 ms | 215 vs 197 |
| Gate, evening | 5.8 ms | 5.6 ms | 259 vs 445 |

CPU time of the render call, median of 120 frames, Apple Metal; GPU
time not measured. The extra WebGPU draws are one wide 120 m shadow
map against WebGL's two fitted cascades. First frame 81 to 219 ms
with all pipelines built in it. Remaining work was estimated at 18 to
22 sessions (characters 3 to 4, effects 3 to 4, lamp bake 3, post 2,
grass 2, ...).

What a next attempt should do technically:

1. **Fix the data before the renderer.** Keep (or rebuild from
   source) CPU arrays for anything WebGPU must upload, and give each
   position type its own attribute name or material key. These two
   faults cost the spike its result.
2. **Refactor the patches on WebGL first.** Turn every `.replace()`
   into a named GLSL function in one module with a single owner per
   chunk; that list is the port's checklist and makes a TSL twin of
   each a 1:1 job.
3. **Port lighting as a lighting model, not a patch.** Write the lamp
   bake, cloud shadow, warm shadow edge, wet sheen and streak map as
   TSL `Fn`s on a `PhysicalLightingModel` subclass (its direct and
   indirect hooks), with the lamp `DataArrayTexture` sampled by
   `texture(lampTex, uv).depth(layer)` (inference: the branch did not
   get this far; the hook names are three's).
4. **Reuse the sibling room's shim.** Brasscap shipped on
   `WebGPURenderer` with a `ShaderPort` node material that recognises
   each legacy `ShaderMaterial` by a source phrase (`src/base/ports.ts`
   there; progress.md §b): a stopgap for Cratefall's 37 materials.
5. **Port post onto `PostProcessing` nodes,** and take what WebGL
   lacks for free: `TRAANode` (group K's missing TAA) and `GTAONode`
   in place of the half-res obscurance.
6. **Measure on a phone before switching.** Every number above is
   desktop CPU time; neither path was ever timed on a phone.

## Sources

- Room: `git show f565b75:<path>`, `git diff 0386cf2 f565b75`,
  `git show c9ebd81:docs/RENDERER-PORT.md`, `git log` subjects.
- Frames looked at for this file: golden 02, 05 (and a face crop), 06,
  08, 10, 11, 12, 17 pairs; composites skyline, face-regions,
  ridge-end, shelves, outcrops, no-blades, cast-faces, wall-bounce.
- Counts and SHAs cross-checked with [progress.md](progress.md) and
  [progress-commits.csv](progress-commits.csv).
