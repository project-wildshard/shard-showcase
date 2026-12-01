"""Select an unedited, local W0b art window; keep every exported transform in map space."""
import bpy
import json
from pathlib import Path
import sys
from mathutils import Vector

town, destination = map(Path, sys.argv[sys.argv.index("--") + 1:])
bpy.ops.wm.open_mainfile(filepath=str(town))
d = bpy.context.evaluated_depsgraph_get()
bpy.ops.object.select_all(action="DESELECT")
picked = []
for src in bpy.context.scene.objects:
    if src.type != "MESH" or src.hide_render:
        continue
    pts = [src.matrix_world @ Vector(corner) for corner in src.evaluated_get(d).bound_box]
    # Blender +Y maps to glTF -Z. No clipping, remesh, transform application
    # or relocation of the donor surfaces beyond the exporter's axis conversion.
    if min(v.x for v in pts) > -97 or max(v.x for v in pts) < -151:
        continue
    if min(v.y for v in pts) > 28 or max(v.y for v in pts) < -27:
        continue
    src.select_set(True)
    picked.append(src.name)
assert sum(n.startswith("ZIP | West Gate pier") for n in picked) == 2
assert "ZIP | West Gate beam" in picked
assert any(n.startswith("ZIP | West Gate exterior approach") for n in picked)
bpy.ops.export_scene.gltf(filepath=str(destination / "w0b-west-gate-donor.glb"),
                          use_selection=True, export_format="GLB", export_apply=True,
                          export_animations=False, export_cameras=False, export_lights=False)
(destination / "donor-nodes.json").write_text(json.dumps(sorted(picked), indent=2) + "\n")
