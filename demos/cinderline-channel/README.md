# Cinderline Channel

A finish study for Hover Park's original paired 45 m launch walls and eight-metre flat channel. The old orange surface is replaced in the browser only with worn warm aggregate, teal shoulders and thin gold edge cues. The byte-pinned geometry, metal coping, seams, and the original route inlays remain in the same world positions. Nothing is added to the wall surface. The new enamel board sits off the north approach and shows the paired-wall profile rather than promising a particular riding behavior.

- **WSC-KIT-011, Cinderline channel finish:** world-scale procedural surface shader, not a replacement model. Edit the colors, wear and markings in `finish.mjs`.
- **WSC-PROP-146, Hover channel board:** original reusable enamel and cast-metal marker. Edit its model, lettering and diagram in `kit.mjs`; standalone GLB is 45,184 bytes.

The browser compares 3,741 samples on finished and original meshes, checks shared geometry buffers and world transforms, and verifies 99 board-clearance rays. A/B capture holds the same camera, park, inlays and board in both versions and toggles only the finish. This is not a native riding, collision, scoring, or phone playtest.

Rebuild the exact park context outside the checkout with Blender 4.3.2; the full export is intentionally not committed. Set up the Three, Playwright and Chromium links per [Siltlock Bend](../siltlock-bend/README.md). Serve the repository root and run:

```sh
blender -b -t 6 --python-exit-code 1 --python scripts/blender/west-hover/build.py -- --output /tmp/cinderline-park
ln -s /tmp/cinderline-park/hover-park-WIP.glb demos/cinderline-channel/park-source.glb
node demos/cinderline-channel/bake.mjs http://127.0.0.1:5358/demos/cinderline-channel/
node demos/cinderline-channel/capture.mjs http://127.0.0.1:5358/demos/cinderline-channel/ /tmp/cinderline-views
```

`?finish=old` switches to the exact before surface under the same light. Blender outputs can vary in bytes across versions; if needed, confirm the local validator's normalized parity against the tracked expectation and then update the reviewed receipt before running captures.
