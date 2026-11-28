# Clearer right-flank framing

The normal 63° Forge spar view can stack Walker and the Executioner when
the player crosses to the right. This camera-only opt-in aims toward
112° when the actors line up on that side, with a gradual orbit and
hysteresis. It returns to the normal angle on a clear approach. It does
not touch movement, damage, animation, or world-relative input and does
not replace any default camera.

Reuse the local planted-turn variant and append `&frame=clear`. Run
`spar-framing-smoke.mjs` with the repo served. Both cases use regular
flank movement in the same opt-in spar, with desktop and portrait
Chromium. Frames are close samples of the same route, not pixel-locked
world states. Desktop projected horizontal separation between character
centers increased from about 8 px to 257 px; portrait increased from
59 px to 181 px. Both projected centers remain on screen. Stage cover,
mounting geometry and shots outside the sampled approach can still
block parts of either actor; this is not scenery occlusion detection.
No production game deployment.
