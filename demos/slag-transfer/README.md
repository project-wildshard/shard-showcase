# Slag Transfer · East Band 1

An off-route covered reclaim bay in the First Freight art yard, behind the original first-cover lane. The platform and export trolley are separate static assets. The occupied bay adds a destination and an industrial use, not a working freight system.

- **WSC-MODULE-092 Slag Transfer bay:** 12.11 m overall; riveted structural portals, weathered standing-seam zinc, a raised ridge light and two short embedded trolley rails. The floor and rail are aligned to the apron; the brick back wall encloses the material side.
- **WSC-PROP-151 Clinker pan trolley:** independently movable export. Set the cart origin at the rail center and 2.5 mm above the bay datum; the track gauge is 1.04 m. The flanged wheels straddle the rail while the machined tires sit on the head.
- Layout reuses the exact First Freight scene and its three archive-driven cover transforms. The new bay origin is (20.55, 0, -23.70), not a map-authoritative anchor. Only one optional decorative crate is omitted and a study lamp moved; the archive covers, road and weighbridge are untouched.

## Rebuild on Blender 4.3+

From repository root run:

```sh
blender -b -t 4 --python demos/slag-transfer/build.py -- /tmp/slag-transfer
```

The recipe produces two local-origin GLBs and an editable Blender assembly file. The committed .blend is small and can be opened directly; separate slot mesh collections by their named materials. The exact model source is the script, which keeps the original part construction editable. Regenerate after design changes. Geometry and measured placement, not a baked screenshot, define the asset.

## In-context check

Serve the art repo root with Three.js 0.187.0 at `/__brasswick_deps__/`, and Playwright 1.65 installed or linked in this demo. Open `demos/first-freight/?slag=1&view=transfer`. The `trolley` and `tracking` views inspect the rail and the approach. `slag=before` restores the original dressing and uses the same camera.

```sh
node demos/slag-transfer/capture.mjs http://127.0.0.1:5357/demos/first-freight/ /tmp/slag-proof
```

The checks preserve the old weighbridge and cover receipts and independently sample the road, apron clearances, and rail head. Desktop and portrait Chrome are emulated viewport captures, not a native or handheld device test. No scene in the production game is modified.
