# 11 — Storm Courier stationary-grid root motion diagnostic
Private failed-forward test, not an animation release. This branches #09 and changes no character geometry, garment geometry, skinning, shading, hair, or clip tracks. The existing browser-generated walk and reach trace agrees exactly with #09. A common visual translation moves the original native wearer and attached jacket together, with the lighting and 100mm floor grid staying stationary.

## Reproduce
Keep as a sibling of #09 under anime-cleanroom. Run sha256sum -c source-dependencies.sha256 from this directory. Use Three.js 0.187.0, Playwright 1.65.0 and @sparticuz/chromium 143.0.4 under ../../capture-runtime/deps/node_modules. Run node capture.cjs here; all assets are served by local Playwright routing. Runtime proof and 16 matched 1200×1540 PNGs are included. Baseline and fitted images share exact camera and skeletal pose at each of eight times.

## Measurement and findings
- Marker groups use 12 fixed mesh vertices each at heel, midsole, toe, on both feet, selected in the neutral pose. A contact tag requires the marker median height to lie within 35 mm of current lowest sole; it is only a geometric heuristic, not contact force. The sampler steps by 10 ms. Fits use windows of at least five samples and center each window separately to avoid mixing unrelated world contact points.
- 21 windows. Even the best shared speed points backward: -1.263 m/s along a +Z-facing model, -2.374 m over two cycles. Horizontal RMS falls from 125.36 to 57.50 mm overall, but worst sampled heel window span degrades from 361 to 449 mm. This fails both forward and foot-lock acceptance, not merely polish.
- Existing closest-sole vertical error stays 4.17 mm (no vertical translation or clip modification). Earliest/latest marker residual across the two cycles is 3.32 micrometers. Motion comparison tests common skinned translation error of 2.78e-17 m at one monitored coat vertex.
- No IK added. Next valid change is to author forward leg stance phases before seeking an external root speed; never compensate this clip by labeling backward travel forward.
