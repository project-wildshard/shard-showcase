"""Export untransformed lower climb mesh donors from the original Blender scene recipe."""
import bpy, hashlib, json, os, runpy, sys
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[2]
recipe=root/'scripts/blender/showcase-studies/vault_climb_room.py'
out=Path(sys.argv[-1]).resolve()
os.environ['WSC_METADATA_ONLY']='1'
try:
    runpy.run_path(str(recipe),run_name='__main__')
except SystemExit as exc:
    if exc.code != 0:
        raise
old=root/'project/layouts/e10c-vault-room-03-study.json'
replay=out/old.name
assert replay.read_bytes()==old.read_bytes(), 'Room 3 geometry report differs from the archive'
bpy.context.view_layer.update()
selected=[]
for o in sorted(bpy.context.scene.objects,key=lambda a:a.name):
    if o.type!='MESH' or o.name.startswith(('Section label plaque','Landing label plaque','Landing plane dash')):
        continue
    xs=[(o.matrix_world@Vector(p)).x for p in o.bound_box]
    if min(xs) > 4.01:
        continue
    selected.append(o)
assert any(o.name.startswith('01 wall ladder') for o in selected)
assert all(not o.name.startswith('Deck at upper mark') for o in selected)
bpy.ops.object.select_all(action='DESELECT')
for o in selected:
    o.select_set(True)
bpy.context.view_layer.objects.active=selected[0]
path=out/'e10c-room3-lower-donor.glb'
bpy.ops.export_scene.gltf(filepath=str(path),export_format='GLB',use_selection=True,export_animations=False)
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
(out/'donor-proof.json').write_text(json.dumps({
    'scope':'Exact authored lower climb Blender selection; excluded projection-only annotation and upper room assets. Local GLTF, original transforms retained.',
    'recipe':sha(recipe),'layout_report':sha(old),'donor_glb':sha(path),
    'objects':[o.name for o in selected],
    'gltf_local_to_world':[186,-50,-64]
},indent=2)+'\n')
