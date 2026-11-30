"""Publish a small exact subset of the pinned canonical Climb Yard mesh."""
from pathlib import Path
import bpy, json, sys
from mathutils import Vector
base, out=map(Path,sys.argv[sys.argv.index('--')+1:])
root=Path(__file__).resolve().parents[2]
expected=json.loads((root/'scripts/blender/west-climb-rock/expected.json').read_text())
parity=json.loads((base/'parity.json').read_text())['matched_signature']
assert parity in [expected['semantic_signature'],expected['normalized_semantic_signature']]
bpy.ops.wm.open_mainfile(filepath=str(base/'climb-rock-editable.blend'))
bpy.ops.object.select_all(action='DESELECT')
prefix=['CLIMB | deck A and ladder','CLIMB | deck B and ladder','CLIMB | deck C and ladder','CLIMB | bridge AB','CLIMB | bridge BC']
found=[]
for p in prefix:
 (o,)=[o for o in bpy.context.scene.objects if o.type=='MESH' and o.name.startswith(p)]
 o.location+=Vector((146,44,0));o.select_set(True);found.append(o.name)
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB',use_selection=True,export_apply=True)
print('Exact source subset at glTF world origin offset [-146, 0, 44]:',found)
