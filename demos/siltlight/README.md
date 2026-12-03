# Siltlight · West W9a Ferncut Mouth

A dusk art study outside the original cave profile. A low limestone shelf with glowing cup lichen and a cluster of three stylized moths sit in the verge beyond the slate marker. Their movement is decorative only. The archived four liner stations, approach floor, marker and runnel stay in place.

- **WSC-MODULE-105**: textured stone shelf and modeled lichen. The tiny growing cups have a low-emission material; the added pool of light is a scene light, not embedded in the asset.
- **WSC-PROP-164**: three moths, with patterned wings, bodies, antennae and one four-second glTF flight clip. The wing shapes and printed pattern are procedural. The exported clip animates body translation and orientation as well as both wings on each moth.
- **Editable**: `kit.mjs` builds the geometry, generated texture maps and animation. `study.mjs` contains fit checks and reimport verification.

These are original meshes, not items, NPCs, combat effects or changes to the main map. `prepare.py` uses the pinned Ferncut Mouth stage, shared Bracken Deck kit and archived W9a liner profile as recorded in `pins.json`. No donor copies or generated context file ship with the two assets.

```sh
python demos/siltlight/prepare.py
python -m http.server 5494 --bind 127.0.0.1
# In a second terminal:
node demos/siltlight/capture.mjs http://127.0.0.1:5494/demos/siltlight/ /tmp/siltlight
```

Link Three 0.187.0 and Playwright 1.65.0's node_modules to the root as `__brasswick_deps__` and to the demo as `node_modules`. Set `CHROMIUM_BINARY` for standalone Chromium. Add `?play` to the local browser preview for live looping. The stable browser stills use three frozen phases. The shot with the same arrival camera hides only the new objects and local fill light. The shipped proof checks glide samples, wing flaps on reimport, loop closure, static floor and opening clearance. No physics or physical-device test.
