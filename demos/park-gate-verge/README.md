# Juniper Verge · Park Gate approach

A quiet W5a landscape slice, following the W07 mockup's sequence: warm paving and green verges open onto three cyan lanes, three orange kickers and the D7 walls. This is the approach and the three run-ups, not the whole park or a playable board demo.

- `kit.mjs` is the editable source for WSC-MODULE-041 (cast-stone rain garden, broken curb lip, gravel and curved sedges) and WSC-PROP-087 (cast stand with beveled enamel and brass direction inlays). Units are meters, +Y up; face of sign is +Z. `bake.mjs` produces their standalone GLBs and checks exact bounds after a browser reimport.
- `scene.mjs` pins the W5a lane layout from `scripts/blender/west-hover/assemble.py`: local X = world Z − 143 and local Z = −world X − 112. Existing 45 m strip meshes and 2.4 / 3.6 / 4.8 m kickers stay at archived offsets without rescaling; only the staging materials on the strips and walls change. D7 walls are staged at the two source offsets. The planted approach and tree positions are local art decisions, not canonical placement.
- `capture.mjs` checks six cameras, exact strip extents and kicker toes, and 865 downward paved-trail ray hits. The clearance measurement is against the new cell and wayfinder bounds only. No native collision, drainage simulation, hoverboard mechanics, or physical-device verification.

To rebuild, provide Three.js 0.187 at the root `__brasswick_deps__` alias and Playwright accessible to this directory. Serve the repo root over HTTP; then run `node demos/park-gate-verge/bake.mjs <study-url>` and `node demos/park-gate-verge/capture.mjs <study-url> <output-dir>`. Set `CHROMIUM_BINARY` and JSON `CHROMIUM_EXTRA_ARGS` to use a non-default Chromium build.

## Park Gate to Juniper Verge

Add `?crossing` to see the route from the original Park Gate datum through a wooded approach to the previous Juniper Verge path. The connected view opens on the camera scrubber. Add `&view=gatewalk` for the gate, `junction` for the existing path overlap, or `rest` for the new bench. The original study's three views and lane layout remain available without `?crossing`.

Park Gate uses the source world X/Z (−95, 60), which maps to local (−83, −17), and the nominal 12 m opening from the W0b plan. The masonry and signage are editorial. The 122.68 m local route starts just inside the gate and ends on the established verge, overlapping the known pavement before the unchanged run-ups. The new forest terrain and fixtures are local art, not native coordinates beyond the original source anchors.

**WSC-PROP-098 Juniper rest bench:** 2.21 m hardwood slats with a canted back, dark iron brace and two stone feet. The two placements reuse one editable recipe and one standalone, dimension-checked GLB.

```sh
node demos/park-gate-verge/bake-gate.mjs http://127.0.0.1:5357/demos/park-gate-verge/
node demos/park-gate-verge/capture-gate.mjs http://127.0.0.1:5357/demos/park-gate-verge/ /tmp/park-crossing-captures
```

Automated checks cover the visual ground ribbon, fixture clearance, old verge overlap and nine scrubber positions. They do not test native gate traversal, terrain collision or real phone performance.

## Copperwing Overlook (W5a art extension)

Use `?overlook` for the new spectator pocket and `?overlook&view=terrace` or
`?overlook&view=runout` to inspect the seats and look back toward the basin.
This dressing extends the west shoulder of the existing concrete pad. It is
editorial, not an archived spectator structure or native player route. The
three 45 m run-ups, kicker toes, 2.4/3.6/4.8 m crests and both D7 walls retain
their prior geometry and positions. The new stone apron connects visual grade
without entering the ride lanes. The metalwork is patinated copper over
laminated timber, visually distinct from the orange ride surfaces.

- **WSC-MODULE-050**: Copperwing overlook canopy, edit `pavilion()` in
  `overlook.mjs`. This is the full standalone roof, ribs, footings and lamps;
  pivot is centered at grade.
- **WSC-PROP-099**: Dry-set overlook terrace seat, edit `bleacher()` in
  `overlook.mjs`. It includes the stone tiers, timber seats and inset enamel;
  front faces local +X, grade is at Y=0.
- The grading, dressing and path live in `buildOverlook()`; the distant oak
  is local view dressing, not a new inventory row. The same cameras accept
  `&fulltrees` to compare the original oak geometry with the distant proxy.

Reuse the local Three/Chromium setup above. Bake and reimport the standalone
assets with `node demos/park-gate-verge/bake-overlook.mjs "$URL?overlook"`.
Capture and recheck both 1320 × 800 and emulated 402 × 874 with
`node demos/park-gate-verge/capture-overlook.mjs "$URL" /tmp/overlook-check`.
The proof covers visible art geometry and its effect on the nearby approach;
it is not a frame-rate measurement, collision bake or physical iPhone test.
