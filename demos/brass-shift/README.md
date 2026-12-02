# Brass Shift · Court 3 to Titan Lane

A ribbed copper weather canopy and a separate brass shift clock above
the E11d sidewalls. WSC-MODULE-096 and WSC-PROP-155 are authored by
kit.mjs and exported separately in glTF Y-up, metres. Relative to the
archived junction origin [198,0,186], the canopy sits at [-4.5,4,0],
the clock at [-7.33,5.19,0] and faces west. The clock is decorative.
The original gate, floor, opening and wall did not change.

Use the exact donor g3-titan-lane-junction.glb (SHA-256
d8d061f6f206b886971c245e97b0d5692a21daba339011fa7fc5791c8c75de62)
at project/g3-titan-lane-junction.glb. It is available from the current
art catalogue or from scripts/blender/showcase-studies/g3_titan_junction.py.
See project/journal/2026-11-24-g3-titan-junction.md for source pedigree.
Keep the donor out of the deliverable. Distant roof and stack meshes
are staged only and not bundled.

Run the same browser stage before and after with Three.js 0.187.0
and Playwright 1.65.0. Serve the root, expose Three.js node_modules
through __brasswick_deps__, and make Playwright resolvable from this
folder. Then:

    node demos/brass-shift/capture.mjs http://127.0.0.1:8678/demos/brass-shift/ /tmp/brass-shift

Checks compare the original and combined 537 floor samples exactly,
sweep the two corridors from 0.22 to 3.9 m, verify six contacts and
check GLB bounds by reimport. No native movement or playable deploy.
