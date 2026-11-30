# Copper Roof Span · Movers station 6

This is a static W6c art study of the bridge from Movers station 6 to the tank roof. It follows the W09 Movers landmark and reconstructs the archived design from `scripts/blender/west-movers-roof/junction.py`: source anchors (-168, 18, -103) and (-190, 18, -104), 22.0227 m span, 1.60 m clear plank width, 0.65 m rest sag, and tank roof at Y=18 m on a 16 m radius shell. Local X = −world X − 168, local Z = world Z + 103. The rebuilt structure, terrain and fixtures are local art placement only.

- WSC-MODULE-043 tension shoe: two cast rope-anchor towers with inset cheek plates, brass fittings and a ribbed sill. Separate model, +Y up, clear direction along local Z. Sill sits slightly below nominal deck Y=0 in its own asset coordinates.
- WSC-PROP-089 copper ridge vent: raised lock seams and recessed louver slats under a thin curved copper hood. Static art with no airflow or mechanics.
- `kit.mjs` is editable Three.js source, and `bake.mjs` exports standalone GLBs and checks reimport dimensions. `capture.mjs` checks six Chromium views and five ray samples across each of 54 plank centers. Does not measure gaps with an actor or replace the native W6c proof.

Serve the repository root over HTTP with Three 0.187 at the `/__brasswick_deps__` alias and Playwright available to this directory. Run `node demos/copper-roof-span/bake.mjs <study-url>` and `node demos/copper-roof-span/capture.mjs <study-url> <output-dir>`. Optional `CHROMIUM_BINARY` and JSON `CHROMIUM_EXTRA_ARGS` pick a compatible browser binary.
