"""Render the exact exported weapon meshes in a neutral, unanimated studio."""
from pathlib import Path
import bpy,sys
from mathutils import Vector

root=Path(__file__).resolve().parents[3]
output=Path(sys.argv[sys.argv.index('--')+1])
ids=sys.argv[sys.argv.index('--')+2:]
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
for i,id in enumerate(ids):
    seen=set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(root/'art/weapons/forge-roster'/f'{id}.glb'))
    for obj in set(bpy.data.objects)-seen:
        if obj.parent is None:
            obj.location.x+=(i-(len(ids)-1)*.5)*1.18
            # Angle the tools independently to show the hollow bell and the trailing barb.
            obj.rotation_euler.z=-.17 if id=='028' else -.61
world=bpy.data.worlds.new('Neutral forge bay');scene.world=world;world.use_nodes=True
world.node_tree.nodes['Background'].inputs[0].default_value=(.112,.146,.173,1)
world.node_tree.nodes['Background'].inputs[1].default_value=.58
def aim(obj,point):
    obj.rotation_euler=(Vector(point)-obj.location).to_track_quat('-Z','Y').to_euler()
for label,pos,power,color,size in [
    ('Warm softbox',(-2,-4,4),480,(1,.88,.69),3.5),
    ('Steel rim',(3,1,2.3),635,(.59,.77,1),2.4),
    ('White bounce',(.25,-3,-.8),175,(.9,.96,1),3.1),
]:
    light=bpy.data.lights.new(label,'AREA');light.energy=power;light.color=color;light.size=size
    obj=bpy.data.objects.new(label,light);scene.collection.objects.link(obj);obj.location=pos;aim(obj,(0,0,.52))
cam=bpy.data.cameras.new('Orthographic details');camera=bpy.data.objects.new(cam.name,cam)
scene.collection.objects.link(camera);camera.location=(.25,-6,1.15);aim(camera,(0,0,.55))
cam.type='ORTHO';cam.ortho_scale=3.48;scene.camera=camera
scene.render.engine='CYCLES';scene.cycles.samples=28;scene.cycles.use_denoising=True
scene.render.resolution_x=940;scene.render.resolution_y=850;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.render.filepath=str(output)
bpy.ops.render.render(write_still=True)
