# Oreline Portal · East E02 Copperline Yard

A retired ore transfer gallery over the entrance to Copperline Yard. An oxidized steel truss, folded green hood, visible return rollers, timberless ladders and split cast drive tell the story of a line taken out of service. Both service lanes still run under the span. The drive is set on its own skids outside the lane.

- WSC-MODULE-114: sloped overhead conveyor portal with two trestles and stepped ground pads.
- WSC-PROP-173: retired skid-mounted drive with flanged case, cooling fins, pulley and terminal box.
- Editable geometry and textures in `kit.mjs`; placement and tests in `study.mjs`; separate GLBs under `assets/`. Units are metres, Y up. The portal pivot is midway between supports at foundation level; the drive pivot is at the skid midpoint on grade.

Restore the original Copperline Yard scene, kit, and six donor GLBs at art commit `91a7c64ecc0a1d11f0ab96692d47fc535de5bbca` in their original paths. The pins lock those inputs; no duplicates ship. With Three.js 0.187.0 and Playwright 1.65.0 linked at the root as `__brasswick_deps__` and in the demo as `node_modules`, run:

```sh
python demos/oreline-portal/prepare.py
python -m http.server 5496 --bind 127.0.0.1
# Second shell; use Chromium from Playwright or CHROMIUM_BINARY:
node demos/oreline-portal/capture.mjs http://127.0.0.1:5496/demos/oreline-portal/ /tmp/oreline-portal
```

Static study only. Clearance, footing and GLB round-trip checks apply to the archived Copperline preview, not native traversal, powered machinery, or structural engineering.
