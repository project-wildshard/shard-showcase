# Oreline Arrival · E02 Copperline Yard

An eye-height walk from the old road into Copperline Yard via the existing retired transfer gallery. The sign, low segmented curbs, and bollards dress the shoulders without widening or narrowing either service lane. This is an archived art slice, not the playable map, vehicle or machinery logic.

The editable assembly and painted sign texture are generated in `arrival.mjs`. Dimensions are metres, Y up. The established Portal and Drive catalogue IDs stay unchanged; no assets are copied into this study.

## Reproduce

In a disposable tree, place this directory at `demos/oreline-arrival`. Restore `demos/oreline-portal/{prepare.py,study.mjs,kit.mjs,pins.json}` from art commit `4002f02a244b654e0404f9b2b5bda28ba043fb02`. Restore `demos/copperline-yard/{scene.mjs,kit.mjs}` and the six GLBs listed by the portal pins, with their original paths, from `91a7c64ecc0a1d11f0ab96692d47fc535de5bbca`. Do not replace files in a current working branch to reproduce the historical build.

Link Three.js 0.187.0 and Playwright 1.65.0 in the demo's `node_modules` and root `__brasswick_deps__`, then:

```sh
python demos/oreline-arrival/prepare.py
python -m http.server 8076 --bind 127.0.0.1
# Second shell: use Playwright Chromium or set CHROMIUM_BINARY
node demos/oreline-arrival/capture.mjs http://127.0.0.1:8076/demos/oreline-arrival/ /tmp/oreline-arrival
```

Query `?mode=yard` to see the arrival dressing; omit it for the reference pass. `proof.json` records static clearance rays and matched browser renderer counts, not native collision, gameplay, or iPhone FPS.
