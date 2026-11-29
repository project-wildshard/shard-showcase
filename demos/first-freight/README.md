# First Freight · Band 1 apron

An original wet-weather art study for the first industrial yard north of Iron Road. The tracked Round 5 archive in `project/layouts/e1-first-cover-cradle-proof.json` supplies the three first-cover transforms and the 17 m overall road envelope. This is a different, wider archived segment than the 12.5 m immediate East Gate study; it does not claim a native seam between the two scenes. The sheds, weighbridge placement, rain puddles and road dressings are new local art choices, not authoritative Band 1 coordinates.

- **WSC-MODULE-040 Freight weighbridge:** shallow 3.6 × 8.4 m footing cassette, rolled steel, alternating raised slip treads and worn yellow landing stripes. Source factory `deck()` uses its top surface as the local datum; it extends below the apron.
- **WSC-PROP-086 Scale dial cabinet:** cast dial, indexed ticks, steel enclosure, cased conduit and hold-downs. Static indicator only.
- Visual donors include the first-cover cradle, pallets, gantry, dock, floodlight, shed, corrugated fence, container and shipping crates. No mobs, scale logic, traffic simulation, actual wet surface physics or production gameplay.

## Rebuild

Use Three.js 0.187.0 and Playwright 1.65.0, linked as `__brasswick_deps__` from repository root and `demos/first-freight/node_modules`. Serve the repository root locally; point the commands at the demo directory. If using an external Chromium browser, set `CHROMIUM_BINARY` and optional JSON `CHROMIUM_EXTRA_ARGS`.

```sh
node demos/first-freight/capture.mjs http://127.0.0.1:5356/demos/first-freight/ /tmp/first-freight
node demos/first-freight/bake.mjs http://127.0.0.1:5356/demos/first-freight/
```

The harness captures arrival, deck and cabinet views on desktop and emulated portrait Chromium and checks the reimported archived cover spacing and 357 vertical floor probes over the local apron/deck. The bake command exports and reimports each original standalone GLB and records bounds, triangle counts and exact hashes. Static artwork proof is not an actor or vehicle collision test.
