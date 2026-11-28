# Foundry Executioner: local stage and camera comparisons

Build the seven-action boots model as documented in the boots entry, then `npm run build` in `demos/forge-yard`. Serve the repo locally. Begin with `?opponent=executioner&recovery=step&costume=glove&gait=stalk&reaction=play&face=cowl&turn=step&special=bellows&boots=forge`.

- Append `&light=furnace` for the opt-in light pass. One 1024² shadow map replaces contact discs with actor-cast shadows, warms the key and lowers the floor fill. It changes neither the arena geometry nor damage. Actual WebGL Bellows A/B: identical actor positions in both sampled viewports and 94 HP after standing in the pulse.
- Append `&frame=steady` for the alternate right-flank camera. The previous +112° camera separates the silhouettes at the cost of reversing the fixed-camera screen derivative of world-right; the alternate eases toward +16° and stays positive. Continuous keyboard-right and trusted right-stick routes measured positive minimum derivatives, +0.0328 desktop and +0.0586 portrait, versus −0.0237/−0.0372 in the +112° route. These are sampled positive-projection checks, not an iPhone playtest or a claim about player comfort.
- Baseline rendering and input remain unchanged by default. The existing stage and player model are visibly prototypes. The lighting test isolates shadows rather than attempting to fix the scene with grading alone.

Proof and reproducible browser scripts in `demos/forge-yard`. 32 Node tests. No production game deployment.
