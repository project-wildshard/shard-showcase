# West Stables: W10a Tack Porch

Two original, standalone static GLBs: WSC-MODULE-038 (oak tack porch with terracotta half-round tiles, sandstone pavers and a rain gutter) and WSC-PROP-084 (curved leather saddle, cloth underpad, iron fittings and oak stand). Both are generated from `tack.mjs`; they do not include terrain, lights, cameras or donor assets. The browser demo uses the exact saved GLBs by default. Textures are seeded canvas maps embedded in the exports. `scene.mjs` combines indexed geometry per material and retains board and stone color variation as vertex colors.

The preview origin corresponds to archived Three.js position (−56, 0, −108). It reuses the tracked paddock trough, feed bin, mounting block and rail. Houses, grass and horizon are scenic context only. The new porch is placed clear of the archived chute envelope, not in the shipped zone. See the [W10a plan](../../docs/plans/kitchen-sink-v2/slices/W10a-loaner-horse-paddock.md) and [paddock chute study](../../project/journal/2026-11-24-w10a-paddock-chute.md) for the placement constraints. The original W10 riding-course image informs the white rails and dry ground, not the porch design.

## Rebuild and verify

From the repository root, link a dependency directory containing Three.js 0.187.0 and Playwright 1.65.0 as `__brasswick_deps__`, and link that directory to `demos/paddock-tack/node_modules` for the capture script. Start a local static server at the root, then run:

```sh
BAKE_ASSETS=1 node demos/paddock-tack/capture.mjs \
  http://127.0.0.1:5356/demos/paddock-tack/ /tmp/paddock-tack-proof
```

Omit `BAKE_ASSETS=1` to check checked-in exports without modifying them. Playwright uses its installed Chromium or the executable in `CHROMIUM_BINARY`; an optional JSON array in `CHROMIUM_EXTRA_ARGS` is forwarded to launch. The harness captures an overview, a saddle detail and a placement view at desktop and emulated portrait widths. It checks the reimported bounds, spacing and seven upward rays under the front fascia. These are static art checks, not pathfinding, horse collision, real-phone rendering or West riding integration.
