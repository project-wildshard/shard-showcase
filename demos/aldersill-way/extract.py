"""Select the unmodified W08 render meshes by exact original name prefixes."""
import json
import sys
from pathlib import Path
import bpy
from mathutils import Vector

target = Path(sys.argv[sys.argv.index("--")+1]).resolve()
parts = ["ZIP | West Gate pier", "ZIP | West Gate cap", "ZIP | West Gate beam", "ZIP | West curtain", "ZIP | Main Street measured section", "ZIP | West Gate exterior approach", "ZIP | Zip House full measured mass", "ZIP | Zip House rooftop plane"]
bpy.ops.object.select_all(action="DESELECT")
s = bpy.context.scene
data = {}
for prefix in parts:
    matching = sorted((o for o in s.objects if o.type == "MESH" and o.name.startswith(prefix)), key=lambda o:o.name)
    assert matching, prefix
    pixels = [o.matrix_world @ Vector(v) for o in matching for v in o.bound_box]
    data[prefix] = {"parts": len(matching), "minXZy": [min((v.x,v.z,-v.y)[i] for v in pixels) for i in range(3)], "maxXZy": [max((v.x,v.z,-v.y)[i] for v in pixels) for i in range(3)]}
    for o in matching:
        o.select_set(True)
bpy.context.preferences.filepaths.use_file_compression = False
bpy.ops.export_scene.gltf(filepath=str(target), export_format="GLB", use_selection=True, export_apply=True)
print(json.dumps(data))
