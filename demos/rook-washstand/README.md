# Rook Washstand · West W1a Main Street

A limestone handwashing trough on two carved pedestals, with an enamel city plaque and a bronze valve above the basin. The water is a local ambient loop; the fixture is static and does not alter native pathing or add game interaction.

- **WSC-MODULE-115:** limestone trough, trestles and drain.
- **WSC-PROP-174:** bronze spout and enamel backplate, with a shared assembly datum at the trough's center at grade.
- **WSC-VFX-005:** deterministic bowl surface, looping splash drops and trickle in `water.mjs`. Not included in the static GLBs. Use `washWater()`, align its root with the assembly datum, and feed elapsed seconds to `setTime`. Coordinates are Y-up metres.

Restore the nine asset donors and two sources pinned from art commit `5a0c37ecdda79b60b48501430566b54f895632ce`. They are not duplicated. `kit.mjs` is editable geometry/material source, `prepare.py` derives the local browser entry, and `study.mjs` fits the models. Install external Three 0.187.0 and Playwright 1.65.0, link that node_modules directory at the repository root as `__brasswick_deps__` and in the demo as `node_modules`.

```sh
python demos/rook-washstand/prepare.py
python -m http.server 5497 --bind 127.0.0.1
# In a second shell:
node demos/rook-washstand/capture.mjs http://127.0.0.1:5497/demos/rook-washstand/ /tmp/rook-washstand
```
