# Foundry Executioner: local detail lens

The usual overhead view and wide minimum distance make the cloth, mask and wind-up hard to judge in the actual spar. The optional detail lens lowers pitch from 24° to 15° and moves closer, while keeping the 63° horizontal viewing direction. The camera fits both actor bounds and samples the edge of the fixed heat ring. In portrait it gives the ring priority over additional zoom. This does not change the model, controls or combat.

Follow the [draped shoulder build](2026-11-28-executioner-draped-mantle.md) for the exact generated GLB and local server. Append `&lens=detail` to that spar URL (remove any alternate flank framing flag). Run `node demos/forge-yard/detail-lens-smoke.mjs` against the local server with its Chromium environment. The staged comparison is the same close-range encounter with no player movement, not a claim about every possible obstacle or a physical phone.

The projected height is a per-frame estimate from world base and standing model height using the actual WebGL camera. The picture is a late wind-up frame from each route and may not be the exact same animation tick. The photos show a more useful view of the editable character during gameplay, not a graphical upgrade to the default yard or a release.

Actual standing late-wind-up height estimate: desktop 211.7 → 271.9 px, portrait 218.1 → 234.0 px. Both optional-lens versions kept the sampled warning ring within the viewport. Standing hit, desktop step out and portrait Chromium timed touch ended on 94, 120 and 120 HP. 33 tests.
