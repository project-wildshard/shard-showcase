# Brasswick Coppersmith · Workshop Lane

A real 3D workshop behind one street-facing bay: mezzanine shelf, drawn copper vessels, hanging pans, bench, apron and a warm lamp. The original model used opaque teal glass. Here, an off-axis render of the small lit room from the exterior camera's transformed eye is mapped into only that glass pocket, so objects shift in depth as the camera moves. The lead lattice, downspout, frame and curved copper canopy stay in place. No furniture protrudes into the street.

`studio.mjs` is the editable source of the whole room, procedural vessel profiles and browser assembly. It has no generated images, external art, new catalogue IDs or baked asset duplicates. The reference pass keeps the old glass. Both cuts use the same route, original exterior lights, and exterior exposure. The cost of the extra render pass is included separately in the proof.

## Reproduce

In a scratch tree, restore the seven donor paths in `pins.sha256` from art commit `3bc8c267fdec6f4dc6d68deb1ab23d27ef015362`. Do not replace newer tracked files in an active branch. Link Three.js 0.187.0 and Playwright 1.65.0 as `__brasswick_deps__` at the root and `node_modules` in both demo directories.

```sh
node --test demos/brasswick-plaza/street.test.mjs
python demos/brasswick-coppersmith/prepare.py
python -m http.server 8076 --bind 127.0.0.1
# Second shell; use Playwright Chromium or CHROMIUM_BINARY:
node demos/brasswick-coppersmith/capture.mjs http://127.0.0.1:8076/demos/brasswick-coppersmith/ /tmp/brasswick-coppersmith
```

`?mode=yard` turns on the new shop. This is a static archived scene with an authored walkthrough, not a native building interior, player controller or device-performance benchmark.
