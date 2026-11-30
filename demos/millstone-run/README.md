# Millstone Run — W4b static art

A landscape study for the West Physics Yard's skittles. The archived run
stays 24 × 4 × 6 m, toe X=-42, crest X=-18, center Z=196. Four initial
ball poses and ten pin anchors are from the existing W4b calibration.
The lever stand and bar/yoke origins use the later pinned player-lever
bench anchors; the furniture and body art are not new gameplay. World
coordinates are translated by `[42, 0, -196]` in the Three.js scene.
The scoreboard's center follows the calibration render; its angle and the
spectator path, foliage, flags and fixtures are editorial dressing.

- **WSC-MODULE-052** – Woven Millstone backstop. Twin posts on stone feet,
  sagged hemp mesh and metal ties. The span is 7.16 m; the standalone pivot
  is centered at grade. No catcher or collider behavior is shipped.
- **WSC-PROP-101** – Millstone return cradle. Hardwood side frame, nine
  rollers and paired bronze grips. 2.36 m in length. The rollers are static.

Source and both standalone GLBs are here. The replay-free checks verify
the donor hashes, exact ramp anchors, two reimported GLBs, lane and
spectator paving coverage and local scene clearance at three heights.
No native tally, motion, collision, phone hardware, or live integration
is claimed.

Use the checkout-root static server and the existing Three r187 import map.
With Playwright/Chromium set up, pass a trailing-slash URL:
```sh
node demos/millstone-run/bake.mjs "$URL"
node demos/millstone-run/capture.mjs "$URL" /tmp/millstone
```
Open the scene with `?view=vista`, `?view=catch`, or `?view=release`.
