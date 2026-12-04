# Brasswick Dyers’ Court · rear postern study

An eye-height camera walks out of the old Workshop Lane postern and into a paved dyers’ court. On the left is a weathered clay-roofed hall; on the right, shallow drying cloth and tubs. The original deciduous tree and all street architecture stay in place. A deliberately open passage separates the two rear walls, with a more distant roofline beyond.

All new geometry, material grain, and cloth profiles are in `court.mjs`. No baked render texture, mesh duplicates, or separate catalogue IDs. This study compares both cuts against the same historical lane, not the later coppersmith interior composition. Its staged location is not a claim about the native map.

## Reproduce

Restore the seven paths in `pins.sha256` from art commit `3bc8c267fdec6f4dc6d68deb1ab23d27ef015362` in a disposable preview tree. Do not overwrite current branch files to do this. Link Three.js 0.187.0 and Playwright 1.65.0 as root `__brasswick_deps__` and demo `node_modules`.

```sh
python demos/brasswick-dyers-court/prepare.py
python -m http.server 8076 --bind 127.0.0.1
# Second shell; use Playwright Chromium or CHROMIUM_BINARY
node demos/brasswick-dyers-court/capture.mjs http://127.0.0.1:8076/demos/brasswick-dyers-court/ /tmp/brasswick-dyers-court
```

`?mode=yard` shows the new court. `proof.json` checks both browser cuts along the same walk, the archived floor and sightline, and the unchanged tree and postern. No native traversal, collision or real-device frame-rate claim.
