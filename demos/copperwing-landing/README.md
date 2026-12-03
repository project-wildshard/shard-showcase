# Copperwing Landing · W5a Hover Park

This is a small spectator landing and eye-height camera study, not a new
map, collider, or hover control. It retains the v491 Copperwing Meadow
pavilion, original terrace seats, apron, meadow, and three run-ups.
A low limestone curb with timber and brass rails marks the old deck edge.
A weathered copper sight dial leads the turn toward the run-ups; marker
stones sit outside the approach. All shapes are seeded source, not baked
duplicates of the archive.

Edit the spectator geometry and path in `landing.mjs`. Run
`python demos/copperwing-landing/prepare.py` with the exact files from
`demos/copperwing-meadow/` art checkpoint
`5d208a6757ee4a84f1521696033fd484683f2cc5` and the upstream park-gate-verge
inputs referenced by that original study. The script verifies the pins
and creates only disposable preview modules.

Serve Three.js 0.187.0 at `/__brasswick_deps__/three`, then run
`node demos/copperwing-landing/capture.mjs
http://127.0.0.1:8074/demos/copperwing-landing/ /absolute/output`
with Playwright and Chromium available. Original and new cuts have the
same camera/lighting apart from the new furniture’s own shadows. The
script checks walking-envelope samples, all three run-ups and nine view
rays past the rail. Counts are browser workload, not device frame rates.
