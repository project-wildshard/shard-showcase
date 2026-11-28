"""Export original Walker rig, clips and sockets, with only the selected costume."""
import bpy, sys
from pathlib import Path
kit=bpy.data.collections['Walker | Yard Warden']
r=next(o for o in kit.objects if o.type=='ARMATURE')
a=r.animation_data
r.data.pose_position='POSE'
assert a.action is None
for track in a.nla_tracks:track.mute=False
bpy.ops.object.select_all(action='DESELECT')
for o in kit.objects:
    if not o.get('exclude_work_armor_export'):
        o.select_set(True)
out=Path(sys.argv[sys.argv.index('--')+1])
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB',use_selection=True,
                          export_apply=True,export_animation_mode='NLA_TRACKS')
