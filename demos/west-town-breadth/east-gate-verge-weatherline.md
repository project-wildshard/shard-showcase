# East Gate road shoulders

The optional `?preset=east-gate-weatherline` ties the original road seam into the repaired gate verges. Its shader uses original world coordinates for clay, limestone chips, moss and slightly smoother wet runoff. Both meshes, source floor and colliders stay unchanged. The new finish is bounded to the first 26 m east of the gate.

Run `node east-gate-verge-weatherline-test.mjs` for the donor contract, or `node capture-east-gate-verge-weatherline.mjs <review-url> <output-directory>` for six matched Chromium comparisons. The route is an in-engine camera preview, not a gameplay test.
