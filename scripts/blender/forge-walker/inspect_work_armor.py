"""Two matched orthographic views of an editable work-armor .blend."""
import bpy,sys
from pathlib import Path
from mathutils import Vector

out=Path(sys.argv[sys.argv.index('--')+1]);out.mkdir(parents=True,exist_ok=True)
s=bpy.context.scene
s.render.resolution_x=550;s.render.resolution_y=770;s.render.resolution_percentage=100
s.cycles.samples=48;s.cycles.use_denoising=False
s.camera.data.ortho_scale=2.20
for name,xyz in [('front',(2.04,-6,2.20)),('back',(-2.2,6,2.22))]:
    s.camera.location=xyz
    s.camera.rotation_euler=(Vector((0,0,.95))-s.camera.location).to_track_quat('-Z','Y').to_euler()
    s.render.filepath=str(out/(name+'.png'))
    bpy.ops.render.render(write_still=True)
