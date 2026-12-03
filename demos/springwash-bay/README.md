# Springwash Bay · West W10b riding oval

A stable washbay outside the original course and board pullout, with an open-front timber shelter, split slate roof, coursed limestone trough and copper spout. The two exportable modules are authored in meters; the small runoff apron is included as an editable scene fixture. Water is static modeled shading, not a simulation or a gameplay feature.

The local scene uses the W10b reference origin (-80, 0, -148), with the pinned cue placements from `project/layouts/w10b-riding-start-cues.json` and `project/layouts/w10b-riding-course-study.json` at art `9e7359d1d640306e2d81f81949b606fb6232fda4`. Original cue and tree GLBs are not duplicated. Place the exact seven files from `pins.json` in `project/` beside the serving root's `demos/` folder. Use Three.js 0.187 mounted at `/__brasswick_deps__/three`.

Run `node capture.mjs http://127.0.0.1:8058/demos/springwash-bay/ /absolute/output` with a local HTTP server and Playwright/Chromium. `kit.mjs` contains seeded form, material and construction parameters. `proof.json` records GLB reimport and static lane/approach samples; no native riding, collision or timing behavior was modified or tested.
