# Bracken Deck · W8a Climb Yard

Deck B's original 10 m frame, ladder and guard geometry are reused
untouched, alongside adjacent Decks A and C and bridges AB and BC. The
optional rest point adds a slate shade and a brass-inset compass plaque
behind the ladder exit. Planted hills and approach stones are editorial.
This study does not install native climb controls.

The small `canonical-decks.glb` browser fixture contains only those five
source meshes, not the original scene or export. To rebuild it from the
tracked checked Blender recipe:

```sh
blender -b -t 6 --python-exit-code 1 --python scripts/blender/west-climb-rock/build.py -- --output /tmp/bracken-source
blender -b -t 6 --python-exit-code 1 --python demos/bracken-deck/decks.py -- /tmp/bracken-source "$PWD/demos/bracken-deck/canonical-decks.glb"
```

The proof checks the pinned fixture bytes, 10 m deck, ground, and
1.50 m opening. It uses origin [-146, 0, 44] relative to glTF positions.
The two original catalog assets (WSC-MODULE-056 and WSC-PROP-105) have
editable sources in `kit.mjs`. `scene.mjs` owns dressing only. For exports
and screenshots serve the root with Three.js 0.187.0 available through
`__brasswick_deps__`, make Playwright available, and run:

```sh
node demos/bracken-deck/bake.mjs http://127.0.0.1:5357/demos/bracken-deck/
node demos/bracken-deck/capture.mjs http://127.0.0.1:5357/demos/bracken-deck/ /tmp/bracken-captures
```

Set `CHROMIUM_BINARY` for standalone Chromium (and optional JSON
`CHROMIUM_EXTRA_ARGS`). No physical iPhone or playable deploy.
