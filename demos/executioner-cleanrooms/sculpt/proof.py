"""Render an inspection image from a generated sculpt .blend (no reused art)."""
import bpy, math
from mathutils import Vector

bpy.ops.mesh.primitive_plane_add(size=200, location=(0,0,0))
floor=bpy.context.object; floor.name='Proof floor'
m=bpy.data.materials.new('Neutral studio floor');m.diffuse_color=(.055,.064,.072,1);m.use_nodes=True
m.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=(.055,.064,.072,1)
m.node_tree.nodes.get('Principled BSDF').inputs['Roughness'].default_value=.86;floor.data.materials.append(m)
def aim(o,p):o.rotation_euler=(Vector(p)-o.location).to_track_quat('-Z','Y').to_euler()
def area(name,loc,power,color,size,target):
    d=bpy.data.lights.new(name,'AREA');d.energy=power;d.color=color;d.shape='DISK';d.size=size
    o=bpy.data.objects.new(name,d);bpy.context.collection.objects.link(o);o.location=loc;aim(o,target)
area('Large cool key',(-3.5,-4.5,4.7),600,(.72,.82,1),3,(0,0,1.1))
area('Warm rust rim',(2.2,1.7,3.2),900,(1,.36,.14),2,(0,0,1.1))
area('Soft front fill',(2.7,-4,1.9),260,(1,.78,.56),2.4,(0,0,1))
bpy.ops.object.camera_add(location=(.75,-6.3,2.08));cam=bpy.context.object;cam.name='Sculpt proof camera';aim(cam,(0,0,1.0));cam.data.type='ORTHO';cam.data.ortho_scale=2.25;bpy.context.scene.camera=cam
s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=48;s.cycles.use_denoising=False
s.render.resolution_x=1000;s.render.resolution_y=1300;s.render.resolution_percentage=100
s.render.image_settings.file_format='PNG';s.render.film_transparent=False
s.world.color=(.025,.025,.025);s.view_settings.view_transform='AgX'
s.render.filepath=__import__('os').path.join(__import__('os').path.dirname(__file__),'sculpt-proof.png')
bpy.ops.render.render(write_still=True)
