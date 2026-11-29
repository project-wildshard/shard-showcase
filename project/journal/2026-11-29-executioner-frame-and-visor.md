# Executioner cleanrooms 04 and 05: distinct armor reads

04 keeps its orthographic hull workflow. The torso backing is recessed behind
two separate breast shells and three abdominal lames, so the edge breaks are
geometry, not lines painted across one rounded cuirass. Broad smoke and wear
are stored in the breast shells' vertex colors. The first fit allowed the
backing to intersect the shell; the final fit pulls the backing inside.

05 keeps its Three.js ruled-surface workflow. The visor is now two separate
ivory profiles with an actual opening between them. Cheek returns and a
rolled upper lip shelter the sight on a dark backing. This does not use the
hull build's source geometry or rig.

Rebuild from the repo root using the Forge Yard's pinned dependencies:

```sh
npm --prefix demos/forge-yard ci
bash demos/executioner-cleanrooms/build-all.sh visual-hull runtime
node demos/executioner-cleanrooms/verify-attempts.mjs visual-hull runtime
bash scripts/blender/forge-walker/build-work-armor.sh
npm --prefix demos/forge-yard run build
python -m http.server 5356
# In a second shell, with Chromium available to Playwright:
CLEANROOM_DEVICE=portrait node demos/forge-yard/cleanroom-smoke.mjs http://127.0.0.1:5356/demos/forge-yard/ /tmp/exec-review visual-hull runtime
```

For a matched comparison, provide `CLEANROOM_BASELINE` pointing to a directory
containing the original rebuilt `visual-hull.glb` and `runtime.glb`. This swaps
only the corresponding model responses. Both versions share the existing
camera, Walker, challenge rules, and accepted input path. The receipt records
the matched local Chromium runs and the independently preserved animation
keys. It does not certify physical-phone performance, full-set clipping, a
native rollout, or the requested AAA visual target.
