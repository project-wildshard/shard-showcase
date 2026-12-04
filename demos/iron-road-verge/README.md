# Iron Road Verge · W0a / M07 outer East Gate

An archived 31 m eye-height approach along Iron Road. The original East Gate, split seam, paving, grade, recessed drains and landmark silhouettes remain. Damp silt follows the inner shoulder; dark chips and bunchgrasses blend into the old outer stone bank. The scene swaps out only the near field of the original spherical shrub stand-ins.

The material and authored seed rules are editable in `verge.mjs`. No texture, GLB or generated preview is duplicated, and no new catalogue ID is allocated.

## Reproduce

In a **disposable** tree, restore all 17 paths in `pins.json` from art commit `ac51afa2d59eaab061bedfd47a10c4fa22be3a48`. The pins cover two existing scene modules and 15 unchanged GLBs. Do not replace newer files in an active branch.

Link Three.js 0.187.0 and Playwright 1.65.0 at root `__brasswick_deps__` and at demo `node_modules`. Then:

```sh
python demos/iron-road-verge/prepare.py
python -m http.server 8076 --bind 127.0.0.1
# Second shell: use Playwright Chromium or set CHROMIUM_BINARY
node demos/iron-road-verge/capture.mjs http://127.0.0.1:8076/demos/iron-road-verge/ /tmp/iron-road-verge
```

`?mode=yard` enables the revision; the default shows the original art with the same camera and exposure. `proof.json` checks the sampled walk, original gate opening, preserved datum and geometry clear of each drain footprint. Browser renderer totals are not native collision or hardware performance measurements.
