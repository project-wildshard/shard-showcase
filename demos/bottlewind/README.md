# Bottlewind · East E8b north shoulder

Two new original world-art modules, a low fluted-glass windbreak and a cast metal drought-grass planter, installed as static review geometry outside the north mouth of the Big Pallet Pit. Nine tinted glass panes make up the windbreak; the independent planter appears twice. GLB transmission and volume extensions are preserved and tested on reimport; browsers without those features may show different glass.

The preview preserves the exact E8b pit and four threshold lantern placements in local coordinates (zone origin 96, 0, -206). Terrain, distant work yards and pallet stacks are review staging. This is not a modification to either original model, live collision, wind, weather, traversal or combat.

Serve with Three.js 0.187 at `/__brasswick_deps__/three` and place both original GLBs in `project/` relative to the serving root:

- `e8b-big-pallet-pit.glb`: 37816bad3b38f8b8d72b8fe87af478488ee1243c9f6cfed9b92f5d7336ce799f
- `e8b-pit-shoulder-lantern.glb`: 687d40bf813a923400695aec3a0ed7af68fb6090ce69063abd81d9fbe5476f76

The two models are in the earlier Big Pallet Pit and threshold catalogue sections. Lantern pivot positions are from `project/layouts/e8b-pit-threshold-proof.json` at art commit 611d1c593ed918ed340714219e6bcb3d90912c9d. Use `node capture.mjs http://127.0.0.1:8056/demos/bottlewind/ /absolute/output` with Playwright and optional CHROMIUM_BINARY and CHROMIUM_EXTRA_ARGS. Both new GLBs are reimported with dimensions checked. Source mesh and materials are in `kit.mjs`.
