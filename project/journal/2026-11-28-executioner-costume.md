# Executioner experiment: split face, forged asymmetry, articulated apron

The earlier hands/face/armor still read as work-in-progress. This pass
changes the mesh rather than just lighting. The old ceramic oval is split
into distinct brown and pale ceramic with offset contours; the cloth hood
is bent at the crown. The forearm and hero are intentionally unchanged.
Two cut leather apron panels follow hip at the belt and blend onto the
thighs lower down. A separation at the inner seam keeps the two panels
from crossing, and the short cut makes the knee visible through recovery.

```sh
A=art/actors/foundry-executioner
D=demos/executioner-look
blender -b "$A/executioner-return-study.blend" --python-exit-code 1 \
  --python "$A/costume_cut.py" -- /tmp/executioner-costume-study.blend
blender -b /tmp/executioner-costume-study.blend --python-exit-code 1 \
  --python "$A/verify_costume.py"
blender -b "$A/executioner-costume-study.blend" --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- "$D/costume-study.glb"
```

The matched viewer uses `?mesh=./costume-study.glb&motion=return&axis=spar&tone=localized&stage=forge`.
The editable scene and procedural source are tracked; both generated GLBs
stay out of Git. For the optional local fight use Forge Yard with
`?opponent=executioner&recovery=step&costume=split`. The regular Forge Yard
and earlier local variants are not changed.

All 91 evaluated Blender integer frames kept the two altered apron pieces
clear of their same-side trousers and each other. The old right panel
intersected in 91 samples and the left in 42. The face plates and the
sampled mantle/sleeve stayed separate in both versions. This is not an
all-pairs or continuous collision pass. The shorter panels no longer have
the original long drape; the costume still needs stronger lighting-independent
shapes, material depth, and a specific signature for mask and shoulder.
