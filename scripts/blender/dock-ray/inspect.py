"""Render the exact Slipwake Ray game mesh in two matched orientations."""
import bpy,sys
from pathlib import Path
from mathutils import Vector

model,out=sys.argv[sys.argv.index('--')+1:];out=Path(out);out.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=model)
s=bpy.context.scene
for o in bpy.data.objects:
    if o.animation_data:o.animation_data_clear()
s.world=bpy.data.worlds.new('Salt sky');s.world.use_nodes=True
b=s.world.node_tree.nodes.get('Background');b.inputs[0].default_value=(.087,.123,.145,1);b.inputs[1].default_value=.43
def aim(o,p):o.rotation_euler=(Vector(p)-o.location).to_track_quat('-Z','Y').to_euler()
for n,position,power,color,size in [('Cold key',(-2.5,-4,4.8),650,(.75,.91,1),3.3),
    ('Bronze rim',(2.7,1.4,4),800,(1,.63,.36),2.4),('Soft bounce',(2,-3,.10),200,(.67,.89,1),2.3)]:
    a=bpy.data.lights.new(n,'AREA');a.energy=power;a.color=color;a.size=size
    o=bpy.data.objects.new(n,a);s.collection.objects.link(o);o.location=position;aim(o,(0,0,1.08))
d=bpy.data.cameras.new('Matched foil inspection');c=bpy.data.objects.new(d.name,d);s.collection.objects.link(c)
d.type='ORTHO';d.ortho_scale=2.82;s.camera=c
s.render.engine='CYCLES';s.cycles.samples=32;s.cycles.use_denoising=False
s.render.resolution_x=690;s.render.resolution_y=534;s.render.resolution_percentage=100
s.render.image_settings.file_format='PNG'
for n,position in [('prow',(2.80,-4.55,3.65)),('plan',(-.29,-1.60,5.90))]:
    c.location=position;aim(c,(0,.22,1.05));s.render.filepath=str(out/(n+'.png'))
    bpy.ops.render.render(write_still=True)
