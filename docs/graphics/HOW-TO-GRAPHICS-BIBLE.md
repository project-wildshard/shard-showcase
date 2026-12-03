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

*To write (GB2).*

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
