"""Extract the unchanged Hook 1 assembly, translating its pivot to ground level."""
import sys
from pathlib import Path
import bpy
from mathutils import Matrix
prefix = "ZIP | Hook 1 pole"
parts = sorted((o for o in bpy.context.scene.objects if o.type == "MESH" and o.name.startswith(prefix)), key=lambda o:o.name)
assert len(parts) == 5, [o.name for o in parts]
bpy.ops.object.select_all(action="DESELECT")
shift = Matrix.Translation((150, -44, 0))
for o in parts:
    o.matrix_world = shift @ o.matrix_world
    o.select_set(True)
out = Path(sys.argv[sys.argv.index("--") + 1]).resolve()
bpy.ops.export_scene.gltf(filepath=str(out), export_format="GLB", use_selection=True, export_apply=True)
