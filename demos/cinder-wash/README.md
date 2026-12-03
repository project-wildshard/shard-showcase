# Cinder Wash · East E5b Showcase Zone

A rest point outside the archived optional open foreman's shed. The arc of glazed clinker and individually cut oak slats sets a lower silhouette than wall or roof. The enamel washstand sits separately on a braced iron frame, with copper plumbing and modeled folded linen. The two exports are original and standalone. The concrete apron, ground markings, drains, background and light are review staging, not reusable assets or native placement.

- WSC-MODULE-102: curved tiled bench. Continuous tiled bed; timber ends, fastenings, and relief are modeled.
- WSC-PROP-161: enamel washstand. Lathed bowl and rim; trap, tap, valves and cloth have separate geometry.
- Three.js parametric editable source is `kit.mjs` and assembled in `study.mjs`; GLBs are under `assets/`. Pins and results are in `proof.json`.

## Reproduce

Three.js 0.187.0, Playwright 1.65.0 and Chromium. Put a symlink to their installation's node_modules at `__brasswick_deps__` in the repository root and at `demos/cinder-wash/node_modules`. Serve the repo root on localhost, then:

```sh
python -m http.server 5484 --bind 127.0.0.1
# separate terminal:
node demos/cinder-wash/capture.mjs 'http://127.0.0.1:5484/demos/cinder-wash/?repo' /tmp/cinder-wash
```

The `?repo` flag loads donor GLBs from `public/assets/wildshard-art/` and the archive from `project/layouts/e5b-keycard-shed-walk.json`. Use the original bytes at `ce84783dc9633a548b199a528f724e6937beeca0`; see the proof's SHA-256 map. A standalone harness can put these six files directly under its `project/` and omit `?repo`. Three camera angles have separate landscape and portrait compositions; the arrival camera has a matching baseline. Reimports check both exports' bounds.

The shed, desk and card never move. Height comparisons use the unchanged shed and concrete apron in the entrance corridor. Forward probes check new geometry across the 1.25 m opening, and lines to the archived card match their incoming first intersections. This is not a door or item interaction, runtime collision check, or physical device playtest. The alternative Amber Service Bay shelter is not combined with this study.
