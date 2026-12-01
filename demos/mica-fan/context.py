"""Regenerate a local review crop from the exact W8b overlay builder."""
import bpy,runpy,sys
from pathlib import Path
from mathutils import Vector
base,out,target=sys.argv[sys.argv.index('--')+1:]
repo=Path(__file__).resolve().parents[2]
sys.argv=[sys.argv[0],'--',base,out]
got=runpy.run_path(str(repo/'scripts/blender/rock-scramble/build.py'))
prefixes=('CLIMB | crag','CLIMB | native cave','CLIMB | native lookout',
          'CLIMB | north chimney','CLIMB | southern ground','CLIMB | bridge C Rock')
want=list(got['parts'])+[o for o in bpy.context.scene.objects if o.type=='MESH' and o.name.startswith(prefixes)]
assert len(want)>12, [o.name for o in want]
bpy.ops.object.select_all(action='DESELECT')
for o in want:
    t=o.matrix_world.copy();t.translation-=Vector((-216,-72,0))
    o.matrix_world=t;o.select_set(True)
bpy.ops.export_scene.gltf(filepath=target,export_format='GLB',use_selection=True,export_apply=True)
