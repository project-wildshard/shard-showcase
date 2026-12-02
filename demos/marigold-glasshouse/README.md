# Marigold Glasshouse · West Range Gate Garden

WSC-MODULE-095 is a curved-glass volunteer seed exchange with verdigris
framing, warm accent panels, a copper ridge, flagstones and planted trays.
WSC-PROP-154 is the separate ceramic seed-jar cabinet with four drawers.
The procedural authored source for both is kit.mjs. Export axes are glTF
Y-up, metres. House origin [-31.1, 0.012, 105.8]. Cabinet offset from the
house's XZ origin [-1.63, 0.198, 0.48], yaw PI/2.

The original garden footprints and the 78.9 m centreline are sourced from
scripts/blender/west-range-scenery/assemble.py and
demos/native-range-gate-walk/sample.mjs at
d5e424a6fe364225c61b9c2de0c64d298cd9bce6. No superseded scene mesh has
been copied. study.mjs reconstructs the immediate support paths from their
actual dimensions. The hill forms, trees and grasses are staging, not an
assertion of material parity with the native scene. A localized connector
bridges a retained curb outside the walking envelope. The checks sample
for new geometry on the archived route and rays through the glasshouse
door. They are not native walking, collision or phone hardware tests.

## Rebuild and capture

Use Three.js 0.187.0 and Playwright 1.65.0. Serve the checkout root over
HTTP. Link the dependency directory as __brasswick_deps__ at the served
root and make Playwright available to the capture script. Then run:

    node demos/marigold-glasshouse/capture.mjs http://127.0.0.1:8677/demos/marigold-glasshouse/ /tmp/marigold

CHROMIUM_BINARY and CHROMIUM_EXTRA_ARGS can select an existing browser.
Both GLBs are exported and reimported with bounds and transparency checks.
The captures and one same-camera before use the same browser stage.
