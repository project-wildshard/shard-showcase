# Amber Service Bay · Showcase Zone East / E5b

An exterior art study around the archive's **optional open-door** E5b shed, not the live map. The original open shell stays at its local origin, the desk at `[-0.70,0.2145,-0.46]` and the keycard at `[-0.38,1.128,-0.36]`. The corridor and desk target are intentionally separate from the new rain bay. Arrivals see a low zinc roof with standing seams and downspout, a brass-trimmed enamel E5 plate, runoff slots and a weathered service apron. Study-side lighting, lights, skyline, containers, fence and puddles are not part of either new export.

- **WSC-MODULE-065** Copperleaf rain awning. Standalone with feet, folded roof, ribs, gutter and downspout.
- **WSC-PROP-114** E5 service placard. The stencil is geometric, not a font or decal dependency. Includes rear mounts.
- **Editable**: `kit.mjs` and `scene.mjs`; the shared Three helpers in the versioned Bracken Deck study are unchanged.

Install Three 0.187.0 and Playwright 1.65.0 outside the checkout. Link the dependency directory to `__brasswick_deps__` in the repository root and `node_modules` in this demo. Use system Chromium via `CHROMIUM_BINARY` or Playwright Chromium. Serve the repository root over localhost:

```sh
python -m http.server 5357 --bind 127.0.0.1
# separate terminal:
node demos/amber-service-bay/bake.mjs http://127.0.0.1:5357/demos/amber-service-bay/
node demos/amber-service-bay/capture.mjs http://127.0.0.1:5357/demos/amber-service-bay/ /tmp/amber-bay
```

Switch cameras with `?view=arrival`, `rain` or `desk`. The capture verifies six hashes, checks 759 floor-plan points from the ramp onward against floor and new dressing (flat paint and seams below 27 mm excluded), reuses six archived desk eyelines and captures three desktop and portrait browser views. This is not actor motion, console/GPU throughput, collision, lock/pickup, detection, alarm or real iPhone QA. The original shed/control gameplay is unchanged.
