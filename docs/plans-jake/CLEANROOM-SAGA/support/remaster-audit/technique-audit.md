# The 92 techniques, audited against the two rooms

> Written by: Claude (Opus), 2026-12-03, for A34 (RA8). Generated from
> the manual's §7, RA3's grid (`progress.md` §b) and the two technique
> ledgers (`techniques-brasscap.md`, `techniques-cratefall.md`).

**API check.** All 83 three.js names the manual and its reference
notes cite exist: 80 in three 0.187 itself, three in the libraries they
name (three-mesh-bvh, three-vrm, Rapier). Nothing is invented.

**Tally.** untried 35, worked 32, mixed 13, unproven 8, failed 4.

- *worked*: every ledger entry for it says WORKED.
- *mixed*: some entries worked, some failed or were neutral.
- *failed*: every entry failed.
- *unproven*: tried, but only neutral or unproven entries.
- *untried*: no entry in either ledger.

Status columns are RA3's at head: `P` present, `p` partial, `-`
absent, `n` not for this room, `?` not judged.


## A. Direction

| Id | Technique | B | C | Verdict |
|---|---|---|---|---|
| A1 | Style commitment | P | P | untried |
| A2 | Hero frames | p | P | worked |
| A3 | Time-of-day keys | n | p | untried |
| A4 | Colour script | p | p | worked |
| A5 | Reference numbers | p | p | untried |

## B. Light

| Id | Technique | B | C | Verdict |
|---|---|---|---|---|
| B6 | Linear, wide-range, end to end | P | P | untried |
| B7 | Sun shadows | P | p | worked |
| B8 | Contact | p | p | worked |
| B9 | Occlusion on indirect light on | p | p | worked |
| B10 | Bounce light | p | p | mixed |
| B11 | Tinted shadows | P | P | worked |
| B12 | Local lights, many and motivat | p | P | mixed |
| B13 | Reflections | - | p | untried |
| B14 | Light through thin things | p | p | worked |
| B15 | Cloud shadows | P | P | unproven |

## C. Atmosphere, sky, weather

| Id | Technique | B | C | Verdict |
|---|---|---|---|---|
| C16 | One atmosphere model | p | p | worked |
| C17 | Aerial perspective | P | p | worked |
| C18 | Directed fog | P | p | worked |
| C19 | Clouds | p | p | worked |
| C20 | Night sky | n | P | untried |
| C21 | Light in the air | p | p | worked |
| C22 | Weather as one table | p | p | failed |
| C23 | Rain, snow and drying | n | P | untried |

## D. Surfaces

| Id | Technique | B | C | Verdict |
|---|---|---|---|---|
| D24 | Three scales on every surface | p | P | mixed |
| D25 | No repeat, anywhere | p | p | unproven |
| D26 | Wear with a cause | p | p | mixed |
| D27 | Material identity | p | p | mixed |
| D28 | Relief | p | p | failed |
| D29 | Edges that catch light | p | p | worked |
| D30 | Ground that blends by cause | p | p | worked |
| D31 | Wet surfaces | n | P | untried |
| D32 | Decals and signs | p | P | worked |
| D33 | Windows with rooms behind them | p | ? | unproven |

## E. Form, terrain, vegetation, distance

| Id | Technique | B | C | Verdict |
|---|---|---|---|---|
| E34 | Silhouette first | p | p | worked |
| E35 | A world laid out on purpose | p | p | untried |
| E36 | Buildings by grammar | P | p | worked |
| E37 | Props from profiles | p | p | worked |
| E38 | Density where the eye goes | p | p | mixed |
| E39 | Terrain with a history | p | p | mixed |
| E40 | Ground that takes a mark | - | - | worked |
| E41 | Grass as a lit field | p | p | failed |
| E42 | An ecosystem | P | p | mixed |
| E43 | Trees with volume | p | p | failed |
| E44 | Wind that has weight | p | p | untried |
| E45 | Water | p | p | unproven |
| E46 | Far distance | p | p | mixed |
| E47 | Interiors | p | p | worked |

## F. Characters

| Id | Technique | B | C | Verdict |
|---|---|---|---|---|
| F48 | Bodies in code | P | - | untried |
| F49 | People as numbers | p | - | untried |
| F50 | A head that holds a close-up | p | p | worked |
| F51 | Eyes | p | p | mixed |
| F52 | A face that acts | - | p | mixed |
| F53 | Skin, hair, cloth, metal | p | p | mixed |
| F54 | Character light | p | P | unproven |
| F55 | Cloth and hair that move | p | ? | untried |
| F56 | Enemies as designed shapes | p | p | untried |
| F57 | Townsfolk who live there | p | ? | worked |
| F58 | Crowds | n | - | untried |

## G. Motion

| Id | Technique | B | C | Verdict |
|---|---|---|---|---|
| G59 | Walk cycles driven by distance | P | ? | untried |
| G60 | Weight | p | ? | untried |
| G61 | Feet, hands and eyes on target | p | ? | worked |
| G62 | Blends that never pop | p | ? | untried |
| G63 | Attack anatomy | p | ? | untried |
| G64 | The hit chain | p | ? | untried |
| G65 | Mass sets timing | p | ? | untried |
| G66 | Nothing idles frozen | p | ? | untried |
| G67 | Response | ? | ? | untried |

## H. Combat effects

| Id | Technique | B | C | Verdict |
|---|---|---|---|---|
| H68 | One telegraph grammar | p | p | mixed |
| H69 | Effects with a shape | p | p | worked |
| H70 | Particles | p | p | unproven |
| H71 | Heat, glass and shock | - | ? | untried |
| H72 | The world answers | p | p | untried |
| H73 | Sound that follows the picture | p | p | untried |

## I. Camera and lens

| Id | Technique | B | C | Verdict |
|---|---|---|---|---|
| I74 | A spring arm that respects wal | P | p | untried |
| I75 | Composed follow | p | p | unproven |
| I76 | Shake as trauma | p | p | untried |
| I77 | A real lens | - | ? | untried |
| I78 | Directed moments and a film | p | p | worked |

## J. HUD

| Id | Technique | B | C | Verdict |
|---|---|---|---|---|
| J79 | A quiet HUD | p | p | untried |
| J80 | HUD in the world's language | p | p | untried |
| J81 | Interface in motion | ? | ? | untried |
| J82 | Feedback with a hierarchy | p | ? | untried |
| J83 | The first ten seconds | P | P | worked |

## K. The image

| Id | Technique | B | C | Verdict |
|---|---|---|---|---|
| K84 | Stable and sharp | P | p | worked |
| K85 | Exposure that adapts | p | p | unproven |
| K86 | Tone map, then a small authore | P | P | worked |
| K87 | Bloom as a lens | p | p | worked |

## L. Budget

| Id | Technique | B | C | Verdict |
|---|---|---|---|---|
| L88 | Budget first | p | p | worked |
| L89 | One draw per kind | p | p | worked |
| L90 | Half-resolution and history | p | p | worked |
| L91 | Governors and warm-up | p | p | untried |
| L92 | Measure on the phone | - | - | untried |

## Where the verdict is not plain "worked"

- **B10 Bounce light** (mixed):
  - unproven: B ledger, "13. Directional fill: each shaded block by its
    turn (B10)"
  - neutral: C ledger, "L7. Lit ground bounces onto walls (B10)"
- **B12 Local lights, many and motivated** (mixed):
  - neutral: B ledger, "17. Fixed lamps baked into a top-down map (B12,
    L)"
  - neutral: C ledger, "L6. More lamp share at night (B12, hero frame
    06)"
- **B15 Cloud shadows** (unproven):
  - neutral: B ledger, "23. Cloud shadows (B15)"
- **C22 Weather as one table** (failed):
  - failed: B ledger, "31. The dust storm as one uniform everywhere
    (C22)"
- **D24 Three scales on every surface** (mixed):
  - failed: B ledger, "32. Rock: strata, jointed blocks, tilted normals
    (D24, D28)"
  - unproven: B ledger, "37. Paint that is not one flat colour: mottle
    in model space"
  - neutral: C ledger, "L20. A second, larger reading of the rock
    texture (D24, D25)"
- **D25 No repeat, anywhere** (unproven):
  - neutral: C ledger, "L20. A second, larger reading of the rock
    texture (D24, D25)"
- **D26 Wear with a cause** (mixed):
  - failed: B ledger, "38. A grain attribute: timber streaks, masonry
    cracks (D26,"
  - failed: C ledger, "L16. Flat dressing marks on a floor (D26)"
- **D27 Material identity** (mixed):
  - failed: B ledger, "38. A grain attribute: timber streaks, masonry
    cracks (D26,"
- **D28 Relief** (failed):
  - failed: B ledger, "32. Rock: strata, jointed blocks, tilted normals
    (D24, D28)"
- **D33 Windows with rooms behind them** (unproven):
  - neutral: B ledger, "36. Emitters from albedo over 1: windows,
    lanterns (D33)"
- **E38 Density where the eye goes** (mixed):
  - failed: B ledger, "30. Far scrub drawn in the ground shader (E38,
    E46)"
- **E39 Terrain with a history** (mixed):
  - neutral: C ledger, "L22. Joints, faults, run-off and leaning blocks
    in paint (E3"
  - neutral: C ledger, "L23. Ledges cut into the heightfield, out of
    reach only (E39"
  - failed: C ledger, "L29. Density and paint on hills seen through haze
    (E43, E39)"
- **E41 Grass as a lit field** (failed):
  - failed: B ledger, "43. Vegetation: an ecosystem kit (E41, E42, E43)"
- **E42 An ecosystem** (mixed):
  - failed: B ledger, "43. Vegetation: an ecosystem kit (E41, E42, E43)"
- **E43 Trees with volume** (failed):
  - failed: B ledger, "43. Vegetation: an ecosystem kit (E41, E42, E43)"
  - failed: C ledger, "L29. Density and paint on hills seen through haze
    (E43, E39)"
- **E45 Water** (unproven):
  - neutral: B ledger, "40. The river as a node shader (E45)"
- **E46 Far distance** (mixed):
  - failed: B ledger, "28. Far mesas painted into the sky background
    (E46)"
  - failed: B ledger, "30. Far scrub drawn in the ground shader (E38,
    E46)"
  - failed: C ledger, "L13. Varied builds for the far peaks (E46)"
- **F51 Eyes** (mixed):
  - neutral: C ledger, "L34. Eyes: glint, iris colour, white tone, lid
    shade (F51)"
- **F52 A face that acts** (mixed):
  - neutral: C ledger, "L37. Expression and lid values (F52)"
- **F53 Skin, hair, cloth, metal** (mixed):
  - failed: C ledger, "L32. Analytic face regions in the shader, and the
    2 cm bug ("
- **F54 Character light** (unproven):
  - neutral: B ledger, "19. A reflector for talk close-ups (F54)"
  - neutral: C ledger, "L33. Brim shade as a baked height band (F54, B)"
- **H68 One telegraph grammar** (mixed):
  - unproven: C ledger, "L40. The attacker carries the warning's red
    (H68)"
- **H70 Particles** (unproven):
  - neutral: B ledger, "45. Particles as instanced quads, faceted dust
    (H70)"
- **I75 Composed follow** (unproven):
  - neutral: B ledger, "47. A screen-door mask for posts before the lens
    (I75)"
  - neutral: C ledger, "L3. Duel camera leans for two opponents (I75)"
- **K85 Exposure that adapts** (unproven):
  - neutral: B ledger, "8. A light meter: auto exposure from the picture
    (K85)"
