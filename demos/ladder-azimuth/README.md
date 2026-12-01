# Ladder Azimuth · E10c Room 3

An enamel number plate and shielded amber lights cue the lower climb. The ladder, entry, ledges and near bridge are cropped from the exact authored Room 3 Blender study; the lift and exit are out of scope. Fixture lights sit below the original cyan strips rather than replacing them.

- WSC-PROP-118: cast route plaque with repeatable enamel face, baked as 01 LADDER. The scene also demonstrates 02 LEDGES.
- WSC-MODULE-068: 1.4 m shielded ledge light, independent GLB. Spill lights in the scene are not part of the asset.
- The clearance proof samples the added assets' bounds against the archived approach and ladder reach corridor, and checks visibility through the unchanged donor. This is not a native collision, climb or phone test.

To regenerate the lower donor run `blender -b --python-exit-code 1 --python demos/ladder-azimuth/crop.py -- /absolute/scratch/out` from the branch root with Blender 4.3.2. The wrapper must reproduce the archived layout report byte for byte before it exports the local-space subset and object manifest. For the browser study, install Three.js 0.187 and Playwright 1.65 in scratch and expose its node_modules from both the demo and `__brasswick_deps__`. Serve the repository root and open `demos/ladder-azimuth/?view=entry`; views also include `climb` and `detail`. Run `node demos/ladder-azimuth/bake.mjs <demo-url>` for asset export/reimport and `node demos/ladder-azimuth/capture.mjs <demo-url> <scratch-output>` for the six frames. Set `CHROMIUM_BINARY` and optional `CHROMIUM_EXTRA_ARGS` if not using Playwright's browser.
