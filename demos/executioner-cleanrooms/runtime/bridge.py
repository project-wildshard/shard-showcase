"""Import the exact JS geometry, assemble shared clean-room animation harness, preview."""
import bpy, json, sys
from pathlib import Path
from mathutils import Vector
here = Path(__file__).resolve().parent
sys.path.insert(0, str(here.parent))
from rig import finish
args = sys.argv[sys.argv.index('--')+1:]
source, output, *preview = args
data = json.loads(Path(source).read_text())
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
collection = bpy.data.collections.new("Runtime surface Executioner")
scene.collection.children.link(collection)
materials = {}
for key, (r,g,b,metal,rough) in data['palette'].items():
    mat = bpy.data.materials.new(key.title())
    mat.diffuse_color=(r,g,b,1)
    mat.use_nodes=True
    bs=mat.node_tree.nodes.get('Principled BSDF')
    bs.inputs['Base Color'].default_value=(r,g,b,1)
    bs.inputs['Metallic'].default_value=metal
    bs.inputs['Roughness'].default_value=rough
    attr=mat.node_tree.nodes.new('ShaderNodeVertexColor')
    attr.layer_name='RuntimeFinish'
    mat.node_tree.links.new(attr.outputs['Color'],bs.inputs['Base Color'])
    materials[key]=mat
bindings=[]
for spec in data['meshes']:
    seq=spec['vertices']; idx=spec['triangles']
    vertices=list(zip(seq[::3],seq[1::3],seq[2::3]))
    triangles=list(zip(idx[::3],idx[1::3],idx[2::3]))
    mesh=bpy.data.meshes.new(spec['name'])
    mesh.from_pydata(vertices, [], triangles)
    mesh.update()
    color=mesh.color_attributes.new(name='RuntimeFinish',type='FLOAT_COLOR',domain='POINT')
    color.data.foreach_set('color',spec.get('colors',list(materials[spec['mat']].diffuse_color)*len(vertices)))
    for p in mesh.polygons: p.use_smooth=True
    obj=bpy.data.objects.new(spec['name'],mesh)
    collection.objects.link(obj)
    mesh.materials.append(materials[spec['mat']])
    bindings.append((obj,spec['bone']))
actor=finish(collection,bindings,data['anchors'],dict(force=.87,stride=1.09,guard=.96),output)
if preview:
    scene.render.engine='CYCLES'
    scene.cycles.samples=24
    scene.cycles.use_denoising=False
    scene.render.resolution_x=800
    scene.render.resolution_y=960
    scene.render.resolution_percentage=100
    scene.world=bpy.data.worlds.new('Charcoal studio')
    scene.world.use_nodes=True
    background=scene.world.node_tree.nodes.get('Background')
    background.inputs['Color'].default_value=(.14,.17,.2,1)
    background.inputs['Strength'].default_value=.31
    bpy.ops.mesh.primitive_plane_add(size=200000)
    plane=bpy.context.object
    mat=bpy.data.materials.new('Photographic floor')
    mat.diffuse_color=(.054,.063,.068,1)
    plane.data.materials.append(mat)
    def aim(ob,target): ob.rotation_euler=(Vector(target)-ob.location).to_track_quat('-Z','Y').to_euler()
    def light(n,pos,energy,color,size):
        a=bpy.data.lights.new(n,'AREA'); a.energy=energy;a.color=color;a.shape='DISK';a.size=size
        o=bpy.data.objects.new(n,a);scene.collection.objects.link(o);o.location=pos;aim(o,(0,0,1))
    light('Storm skylight',(-3,-4,4.7),525,(.83,.90,1),3)
    light('Copper rim',(2,1,2.8),390,(1,.66,.40),2.15)
    light('Fill',(.9,-2.4,2.3),97,(.70,.8,1),2.7)
    camera=bpy.data.cameras.new('Three-quarter studio')
    o=bpy.data.objects.new('Three-quarter studio',camera);scene.collection.objects.link(o)
    o.location=(2.75,-5.45,1.75); aim(o,(0,0,1.005)); camera.lens=76; camera.clip_end=3000;scene.camera=o
    scene.render.image_settings.file_format='JPEG'
    scene.render.filepath=preview[0]
    bpy.ops.render.render(write_still=True)
