# Copper Relay · E10c Training Vault Room 2

Static walk-up to the Room 3 climb. Placement uses the tracked Room 2 donor
recipe, the original 2.432 m threshold and first tread, and the Room 3
ladder at its documented offset. It does not recreate the full climb.
The open and sealed donor selections are separate static views, not a
trigger or an animated door.

`kit.mjs` is the editable source for WSC-MODULE-053 (Copper Relay inset)
and WSC-PROP-102 (Vault prism lantern). It retains the named material
groups, sweep curves, cross sections and dimensions needed to re-export
the standalone GLBs. `scene.mjs` owns all new dressing, the three camera
poses and material overrides; it never writes to the archived donors.

Serve the art branch root over HTTP. Make the repo's
`__brasswick_deps__` symlink point to a node_modules directory with
Three.js 0.187.0, and make Playwright available next to this demo.
Set `CHROMIUM_BINARY` and optionally `CHROMIUM_EXTRA_ARGS` (JSON).
Then run `node demos/vault-copper-relay/bake.mjs <demo-url>` to export and
confirm GLB reimports, and `node demos/vault-copper-relay/capture.mjs
<demo-url> /tmp/vault-copper-relay` for six views and a geometry receipt.

The 8.7 m route received 792 floor rays per view. A 54.5 mm dip at
one plate seam belongs to the original geometry just inside the room;
the sampled threshold interior is flat within 0.002 m. Across the
0.9 m test strip, 45 aperture rays were clear with the open mesh, blocked
with the sealed mesh, and intersected none of the new fixtures. The
archived stock-motor result is separate. No waves, Room 1 join, native
install, or physical iPhone test.
