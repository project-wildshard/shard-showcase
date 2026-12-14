# The West Gate to Pump House

`?preset=civic-west-gate-to-pump` starts on the existing gate road and uses
the original movement solver to continue through the market and
Watercourt to the Pump House sluice. The shorter `civic-working-watercourse`
walk remains available at its original market start.

The new first street segment runs on surveyed native floor. It carries
the same rain-dark stone finish into the West Gate approach, with a wider
fixed shadow envelope from the existing directional source. No artwork
changes the collision, game controls, route surfaces or live showcase.

Use `west-civic-gate-source-test.mjs` for the actual source GLB route
check, and `capture-civic-west-gate-to-pump.mjs` for matched native views
from the gate onward. The extra route waypoints and look-ahead targets
are in `west-civic-watercourse-walk.mjs`.
