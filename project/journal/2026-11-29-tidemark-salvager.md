# Walker: Tidemark Salvager

A selectable rescue diver outfit for Walker. Its silhouette is a high collar and oval copper observation port, bowed sea-worn steel bib, and staggered rescue cylinders rather than the Kiln Surveyor's peaked brim and round back dial. Real concentric geometry makes a recess for the smoked lens. Bottle-green canvas, marine hide and vermilion closures separate cloth, armor, and service points. The short back panels are cut to leave the knees clear rather than dragging past them.

Rebuild from editable Blender Python and the existing Walker .blend with `WALKER_PRESET=tidemark-salvager bash scripts/blender/forge-walker/build-work-armor.sh /tmp/salvager.blend`. The optional output is an editable working .blend, not a second checked-in source. Generate front/back inspection images with `blender -b /tmp/salvager.blend -t 5 --python-exit-code 1 --python scripts/blender/forge-walker/inspect_work_armor.py -- /tmp/salvager-inspect`. Add `?hero=tidemark-salvager` to the local Forge Yard to select it. Default Walker is unchanged.

The exported GLB matches all 18 joint transforms, all three socket transforms and the animation keys of all 12 base clips. This is a mesh and materials change, not a new actor, new movement, or production deployment.

Second fit: replaced the faceted kneecaps and gloves, tapered the shin covers, and carried the canvas color through the fitted pelvis. The exact second-fit GLB loaded in 402 × 874 Chromium. Normal touch controls cleared the lane and vent, landed a 41-point first counter, finished with 120 HP, and reset. The rig check and result are in `art/actors/forge-walker/tidemark-salvager-proof.json`. No physical device test or production release.
