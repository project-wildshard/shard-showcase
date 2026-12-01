# Galesplit Tors · W7a/W7b

An asymmetrical double tor gives the West grapple summit a recognizable far-side silhouette. The tall weathered column, split lower shoulder and talus are one reusable module; a wind-hooked pine is separately reusable. All silhouettes and rock bedding are procedural; no generated texture or third-party mesh. The surrounding valley/grass is illustrative.

Two standalone GLBs can be regenerated with the pinned browser from `bake.mjs`. For the context, from the repository root run `blender -b -t 6 --python-exit-code 1 --python scripts/blender/west-zip/build.py -- --output /tmp/galesplit-w08` and symlink its `west-zip-route-WIP.glb` as `demos/galesplit-tors/w08-reference.glb`. Do not commit that 12 MB rebuild. Follow the Leeward Drip dependency and HTTP setup, then set `W08_PARITY=/tmp/galesplit-w08/parity.json` and run `capture.mjs` against this demo URI for six screenshots and fit diagnostics.

The original W08 build and outboard ring are referenced, not edited. W7a five-hook geometry and W7b launch remain in place. X separation measures against an expanded sampled route, not new native collision, a zipline carry test, or a claimed playable level update.
