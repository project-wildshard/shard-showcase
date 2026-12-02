# Siltlock Bend

A static art dry fit of the missing road between the Gauntlet forecourt and Titan approach. The last paved span of the exact WSC-SCENE-007 forecourt donor ends at world x=152. Round 5 documents the entire Titan shortcut at x=120–222, z=124–136; the Titan lane turns south at x=208–222, z=136–197. The exact G3 junction donor already covers that lane from z=169. This scene fills those gaps with 70 m of eastbound and 33 m of southbound road. It keeps the separate westward G3 opening, places the archived Titan surface arch at (216, 0, 229) at the documented crown-review scale, and fills only the visible, cropped plaza context. New grading, stripes, waterworks and planting are staging, not archive geometry.

- **WSC-MODULE-088**: a 10.60 m modular stone sediment interceptor with two water cells, cast-iron weirs, paired curved oxidized-copper pipe risers, manual wheels and a rail. Approximately 327 KB.
- **WSC-PROP-143**: a 1.87 m porcelain chainage marker with a bronze cap and cast socket. Approximately 46 KB.

The editable procedural source is `kit.mjs`; geometry and canvas lettering are deterministic. The two GLBs exclude surroundings, props, lighting and cameras. `scene.mjs` contains the full composition, new grading, ground dressing and measurements. No native collision, gameplay, encounter or route state is altered.

Install Three 0.187.0, Playwright 1.65.0 and a Chromium compatible with Playwright. From the repository root, link `__brasswick_deps__` to the dependencies' `node_modules` and this demo's `node_modules` to the same directory. Serve the repo root with HTTP. Run, using `CHROMIUM_BINARY` and optional JSON array `CHROMIUM_EXTRA_ARGS` as needed:

```sh
node demos/siltlock-bend/bake.mjs http://127.0.0.1:5357/demos/siltlock-bend/
node demos/siltlock-bend/capture.mjs http://127.0.0.1:5357/demos/siltlock-bend/ /tmp/siltlock
```

The capture checks hash the donor assets, compare 33 paired road seam samples, sample both road planes at 2,288 positions, and cast 468 horizontal rays across the new lanes and the G3 opening. The paired seam checks use the actual exported support meshes; the raised markings are not floor samples. These are static scene measurements and Chromium desktop and portrait frames, not a traversal or physical phone test.
