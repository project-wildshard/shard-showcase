# Garnet Cut · East Band 3

A retaining shelf and hand winch for an art-only quarry edge beside original
Round 5 screen anchor 01. GLTF Y-up, metres. Keep the shelf and winch as
separate assets. The shelf origin is East [223, 0, -234.45]. The winch uses
the shelf-local transform [8.3, 0, 3.32], yaw 0.20 radians.

- WSC-MODULE-094: layered ironstone shelf, with editable slab profiles,
  per-facet colours and generated stone maps in kit.mjs.
- WSC-PROP-153: cable drum, oxidized end rims, crank, frame and sleeper pads,
  produced by the same procedural source. This is a static environment prop.
- study.mjs mounts 19 copies of the existing screen unchanged. The sculpted
  distant skyline, flat floor and grain are preview staging. They are not
  baked into either GLB.
- proof.json records reimported bounds and geometry checks. The additions
  leave the archived field on the flat review grade. No native movement,
  collision, enemy/encounter, or deployment changes are claimed.

## Rebuild and capture

Serve the repository root over HTTP. The two pinned dependencies from
art checkpoint 9218f09f04ac599c5aa60ac9c65e4d6f2d512311 are the existing
project/layouts/e3-screen-grid-proof.json (Git blob
80f1c3a10c0372e63f2a8552a4920ea7e89c26d9) and that fixture's
e3-suspended-pillar-screen.glb (SHA-256
b97aac0a7b80e50f2c2d066e51e89cbf32c1ccbed65b83cfd776c9b03c65f69e).
Supply the GLB in project/layouts/ for the standalone preview; the same
binary is in the public catalogue media, and its pinned digest is in the
fixture. It is not copied into this asset commit.

Install Three.js 0.187.0 and Playwright 1.65.0 in a scratch directory.
Expose that directory's node_modules as __brasswick_deps__ at the served
root, and make the Playwright package resolvable from this folder. Run:

    node demos/garnet-cut/capture.mjs http://127.0.0.1:8676/demos/garnet-cut/ /tmp/garnet-cut

The capture script writes a matching before view, six browser screenshots,
two separate GLBs and the proof receipt. CHROMIUM_BINARY and
CHROMIUM_EXTRA_ARGS can point to an already-installed browser.
