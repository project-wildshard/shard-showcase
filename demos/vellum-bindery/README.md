# Vellum Bindery · West Main Street, W0b

A proposed use for the exact archived `TO LET` parcel at X −89 to −75
and Z +6 to +18. The study masks only the placeholder lot and its sign
in the faithfully rebuilt West Town shell. It leaves the original street,
other shops, and obelisk geometries and transforms alone. `?baseline`
shows the original lot from any camera; `?view=street|front|press` changes
the camera. The storefront is closed and has no NPCs, shop mechanics,
collision or modeled upper interior.

- WSC-MODULE-091: edit the limestone shell, shuttered loft, slate hips,
  copper visor, two book displays and procedural lettering in `kit.mjs`.
- WSC-PROP-150: separately exportable bookbinder's handpress with a threaded
  screw, handles and paper stack. Local origin is the bottom of its timber bed.

Rebuild the donor outside the checkout with
`blender -b -t 6 --python-exit-code 1 --python scripts/blender/west-town/build.py -- --output /tmp/vellum-town`.
Symlink the resulting `whole-town-WIP.glb` to `town-source.glb` here.
The donor and native Blender file are deliberately not committed.
Check the fresh normalized parity receipt against the pinned West Town
expected signature; capture verifies the exact donor digest used for these
screenshots. Serve the repository root with Three.js r187 at
`/__brasswick_deps__/`; set up Playwright and Chromium as in Inkstone Arcade.
Run `bake.mjs URL` then `capture.mjs URL OUTPUT`. The static checks verify
the lot envelope, street support and clearance and the shallow recessed
entry before the closed doors. No native traversal or physical-phone test.
