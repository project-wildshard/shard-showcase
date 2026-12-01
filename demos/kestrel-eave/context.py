"""Export the exact retained local roof components from the rebuilt W08 .blend."""
import bpy, sys
from mathutils import Vector
dest=sys.argv[sys.argv.index('--')+1]
prefixes=('MODULE-008','PROP-035','PROP-033 | landing','Illustrative roof tie-down',
          'W08 illustrative cable','ZIP | Zip House','ZIP | West curtain','ZIP | West Gate',
          'ZIP | Main Street','ZIP | West Gate exterior approach')
want=[o for o in bpy.context.scene.objects if o.type=='MESH' and o.name.startswith(prefixes)]
assert len(want)>20
assert any(o.name.startswith('PROP-035') for o in want)
assert any(o.name.startswith('Illustrative roof tie-down') for o in want)
bpy.ops.object.select_all(action='DESELECT')
# Preserve original matrices, only subtract the convenient roof-local origin
# in Blender's (+X,+Z,-Y) to Three.js (+X,+Y,+Z) conversion.
for o in want:
    t=o.matrix_world.copy()
    t.translation-=Vector((-115,16.5,12))
    o.matrix_world=t
    o.select_set(True)
bpy.ops.export_scene.gltf(filepath=dest,export_format='GLB',use_selection=True,export_apply=True)
