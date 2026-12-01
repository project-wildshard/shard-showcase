# Copperleaf Break

Copperline Yard Band 2's neglected west shoulder hosts two original standalone ecology assets: **WSC-PROP-133 Grey Willow** and **WSC-PROP-134 Coppercap Deadfall**. Sunlit leaf sprays have individually shaped blades; the fallen bough supports bracket fungi and moss. Both are modeled in geometry, not billboards. Source is `kit.mjs`; each mesh is rebuilt from seed with no input textures.

This dressing is an opt-in browser variant over the existing E02-based study; no enemy or encounter changes, no new native collision, no playable publish. Placement and clearance checks live in `placement.mjs`.

Use Three.js r187 and Playwright Chromium, with `__brasswick_deps__` linked to those dependencies at the root. Serve the checkout and set `CHROMIUM_BINARY` and optional `CHROMIUM_EXTRA_ARGS`. Export with `node demos/copperleaf-break/bake.mjs http://127.0.0.1:5357/demos/copperleaf-break/`, then run `node demos/copperleaf-break/capture.mjs http://127.0.0.1:5357/demos/copperline-yard/ /tmp/copperleaf`. The three view selectors are `?habitat=shoulder`, `?habitat=canopy`, and `?habitat=coppercaps`.

Fit samples cover both existing 40 m service lanes and an outer envelope clear of the modeled walls, racks, stacks and containers. Only root and deadfall contact with the local gravel shoulder is deliberate. This is not a traversal certificate for the native game.
