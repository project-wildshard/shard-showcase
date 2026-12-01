# Farrier Bend · W10b

An infield view of the W10b far turn. The composition replays the original 38 m centerline bend, 12 m riding strip, two fence lines and archived R03/R04 ring poses. The cast horse vane and two dry-stone banks are on the infield side of the inner fence. The vane is a fixed landmark, not a wind simulation or checkpoint. Far terrain, greenery and flowers are browser study dressing.

- WSC-MODULE-069: 6.78 m low dry-stone turf bank. Both infield installations use the same asset.
- WSC-PROP-119: 3.36 m cast horse vane on a timber shaft and stone base.
- Measurements use 1,869 vertical samples across the sampled bend and the exact new model vertices against the analytic inner edge. They do not establish mounted frame rate, collision, a timed lap or phone acceptance.

From the art root install Three.js 0.187 and Playwright 1.65 in scratch, expose its node_modules from both this demo and `__brasswick_deps__`, and serve the root. Open `demos/farrier-bend/?view=ride`; other views are `curve` and `detail`. Run `node demos/farrier-bend/bake.mjs <demo-url>` for asset export and reimport checks, and `node demos/farrier-bend/capture.mjs <demo-url> <scratch-output>` for six frames and fit checks. Set `CHROMIUM_BINARY` and optional `CHROMIUM_EXTRA_ARGS` if not using Playwright's browser.
