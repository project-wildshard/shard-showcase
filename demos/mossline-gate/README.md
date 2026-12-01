# Mossline Gate · W0b West Gate exterior

An art pass on the west approach to the archived West Town shell, not a replacement gate. Its original piers, beam, two road surfaces and Zip House stay fixed. The street-side nameplate uses the existing West Gate kit at the documented 90° fit; only the three studio limestone/paving surfaces get a procedural finish. Scene coordinates are translated by [128,0,0] to center the donor. The two reusable additions are a planted dry-stone verge bed (WSC-MODULE-066, 3.96 m long) and a cast compass guidepost (WSC-PROP-115, 2.37 m tall). Heather, pine scenery and curb dressing stay outside the central road and are not baked into the standalone exports.

## Rebuild

The committed donor is the narrow offline review input. It holds 116 mesh primitives, not the regenerated 14 MB GLB or Blend; its objects and placements can be rebuilt with the versioned scripts. The whole original build passed semantic geometry parity (2,692 primitives). The crop selects overlapping source objects on map coordinates without clipping their faces or changing their positions. Some wall or ground objects extend past the crop window intentionally.

```sh
T=/tmp/mossline-rebuild
mkdir -p "$T"
blender -b -t 6 --python-exit-code 1 --python scripts/blender/west-town/build.py -- --output "$T/town"
blender -b -t 6 --python-exit-code 1 --python demos/mossline-gate/crop.py -- "$T/town/whole-town-editable.blend" "$T"
```

Run Node with Three 0.187.0 and Playwright 1.65.0 installed outside the checkout. Link their node_modules path to `__brasswick_deps__` in the repo root and `node_modules` beside this readme. Set `CHROMIUM_BINARY` for system Chromium or use Playwright Chromium. Then serve the repository root on localhost:

```sh
python -m http.server 5357 --bind 127.0.0.1
# separate terminal:
node demos/mossline-gate/bake.mjs http://127.0.0.1:5357/demos/mossline-gate/
node demos/mossline-gate/capture.mjs http://127.0.0.1:5357/demos/mossline-gate/ "$T/captures"
```

Use `?view=arrival`, `?view=town` or `?view=detail`. All 1,691 central floor/clearance samples and 164 horizontal opening rays passed, measured against exact render geometry and new dressing. The pier opening is 12 m from the fit archive. Desktop and portrait Chromium views were inspected; native collision, mobile GPU performance, and real-iPhone six-gate acceptance have not been tested.
