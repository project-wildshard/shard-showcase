# Cedar Landing · W7b Zip House
An art-only exit-side study for the West zipline roof. The retained W08 pad, decorative cable, tie-downs and cap are unmodified meshes from the existing Blender reconstruction. The full W08 Blender file is regenerated rather than committed; extract.py selects the group by archived name, without changing transforms. Roof surround, lighting and terrain are static staging.

- WSC-MODULE-084: editable cedar egress ramp with metal shoes and handrails.
- WSC-PROP-139: tilted cedar-fin screen with inset amber decorative lenses.
- Rebuild the donor with scripts/blender/west-zip/build.py using its usual temporary output, then run Blender headless on west-zip-route-editable.blend with extract.py and an output file named w08-landing-pinned.glb after the double dash.
- Serve the repo root with Three.js available at the import map path; run bake.mjs and capture.mjs on the hosted demo directory. No native carry, pad collider, egress collision or playable deployment change.

The source GLB still contains the entire original perimeter rail. The comparison cuts only its eastern strip in the browser. Add ?view=route&rail=archive to compare the unchanged railing in the same scene. The proposed juncture retains a sampled 47.5 mm lip at entry and 15 mm at the lower roof; no traversal or native install claim.
