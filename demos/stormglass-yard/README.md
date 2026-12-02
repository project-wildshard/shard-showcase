# Stormglass Yard (E5 / E9, static art)

This study dresses the original Band 5 north approach, beacon perimeter and
west exit. It uses the six boundary segments from the archived Round 5
rehearsal and all four exact ground-control origins and facings from
`project/layouts/e9-beacon-ground-control-proof.json`. Four 4 × 12 × 4 m
pedestals, the fitted seats and the original beacon models stay in place.
World coordinates are translated by `[-179, 0, -66]` for the Three.js scene;
the yard dressing is editorial. Lights at corners 1 and 3 are shown active
to read against the others, not to imply quest state. Add `?unlit` for the
all-ready amber view. Rain is a fixed sample and the yard has one low-resolution
planar reflection. This is not a weather/quest implementation or a deployment
of the native game.

- **WSC-PROP-100** – Stormglass gooseneck service lamp. Bent iron tube, exposed
  copper feed, ribbed shade and partially caged lens. Standalone asset is
  3.28 m high; scene sets actual lights separately.
- **WSC-MODULE-051** – Stormglass drain cassette. 2.46 × 1.16 m, aligned to
  local X. Walls below local Y=0 are meant to fit a trench. The study shows
  the flush grate above the visible floor, not a drain cavity or water simulation.

Both pieces have lean procedural source in `fixtures.mjs` and exact GLB
reimport proofs. The pinned tower, seat, switch and charged lamp use path and
digest values from the existing E9 fit; no donor binaries were copied into
this scene.

With Three r187 served at the existing `__brasswick_deps__` import map and
Playwright/Chromium configured, serve the art checkout root and point
`URL` at `/demos/stormglass-yard/` with a trailing slash:
```sh
node demos/stormglass-yard/bake.mjs "$URL"
node demos/stormglass-yard/capture.mjs "$URL" /tmp/stormglass
```
`?view=court`, `?view=switch` and `?view=runoff` set static cameras. The
desktop and emulated portrait check ray-tests floor coverage and lateral
clearance at two heights on the authored inspection route linking north,
four near-control points and the west exit. It checks asset placement and
lens state; it does not validate player-controller physics, part activation,
combat, physical phone, or synchronized storm behavior.

### Stormglass Rainprint

WSC-VFX-003 replaces only the old reflective puddle in this local study:
the procedural silhouette and feathered lip reveal the original paving,
one 384 × 384 reflection is distorted by wind and raindrop rings, and the
beacons, drain grates and terrain are unchanged. The puddle isn't an added
collider or simulated water. Its editable source is `rainprint.mjs`.
Use `?rainprint&view=waterline`, `court` or `lip`, with optional `&t=.90`
for a fixed phase or `&motion` for animation that respects reduced motion.
Use `capture-rainprint.mjs` for same-camera comparisons, finite phase checks
and geometric proof; `capture-rainprint-motion.mjs URL FRAMES_DIR` produces
36 actual browser frames, encodable as 12 fps H.264.
