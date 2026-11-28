"""Fit one load-bearing diagonal leather junction to the forged chest shell."""
import math, sys
from mathutils import Vector
from mathutils.bvhtree import BVHTree
import bpy

scene = bpy.context.scene
collection = bpy.data.collections['Executioner | Editable Form']
rig = collection.objects['Executioner | pose skeleton']
plate = collection.objects['Cuirass | compound curvature breastplate']
rig.data.pose_position = 'REST'
scene.frame_set(1)
bpy.context.view_layer.update()
deps = bpy.context.evaluated_depsgraph_get()
evaluated = plate.evaluated_get(deps)
sample_mesh = evaluated.to_mesh()
surface = BVHTree.FromPolygons(
    [evaluated.matrix_world @ v.co for v in sample_mesh.vertices],
    [tuple(p.vertices) for p in sample_mesh.polygons],
)
evaluated.to_mesh_clear()

def material(name, color, roughness, metallic):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*color, 1.)
    m.use_nodes = True
    bs = m.node_tree.nodes['Principled BSDF']
    bs.inputs['Base Color'].default_value = m.diffuse_color
    bs.inputs['Roughness'].default_value = roughness
    bs.inputs['Metallic'].default_value = metallic
    return m

hide = material('Cured leather | chest suspension',(.111,.039,.016),.80,0)
binding = material('Cured leather | waxed bound edge',(.158,.083,.041),.65,0)
brass = material('Hammered brass | tilted lock plate',(.287,.156,.059),.49,.68)
sewing = material('Canvas | smoke-tan saddler thread',(.253,.171,.088),.91,0)
materials = [hide,binding,brass,sewing]
verts, faces, slots, polished = [], [], [], []

def panel(indices, slot, smooth=False):
    faces.append(tuple(indices)); slots.append(slot); polished.append(smooth)

def add(p):
    verts.append(tuple(p))
    return len(verts)-1

# Planar coordinates define the cut. Each seam vertex is then fitted to the
# existing compound-curved chest, preserving its local tilt instead of floating.
upper = Vector((-.127, 0, 1.516))
lower = Vector((.087, 0, 1.254))
axis = (lower-upper).normalized()
across = Vector((-axis.z, 0, axis.x))
def pos(t, u, relief):
    p = upper.lerp(lower,t)+across*(u+.006*math.sin(math.pi*t))
    hit, _, _, _ = surface.ray_cast(Vector((p.x,-.65,p.z)),Vector((0,1,0)),.76)
    if hit is None:
        raise ValueError(f'harness point off plate: {t:.3f} {u:.3f}')
    p.y = hit.y-relief
    return p

def width(t):
    return .021-.006*(2*t-1)**4

rows, rails = 21, (-1.,-.88,-.71,0,.71,.88,1.)
top=[]
for i in range(rows):
    t=i/(rows-1)
    top.append([add(pos(t,u*width(t), .0045+.0052*(1-u*u))) for u in rails])
for i in range(rows-1):
    for j in range(len(rails)-1):
        panel((top[i][j],top[i+1][j],top[i+1][j+1],top[i][j+1]),0 if 1<j<4 else 1)
for edge in (0,len(rails)-1):
    side=[]
    for i in range(rows):
        t=i/(rows-1)
        side.append(add(pos(t,rails[edge]*width(t),-.001)))
    for i in range(rows-1):
        f=(top[i][edge],side[i],side[i+1],top[i+1][edge])
        panel(f if edge==0 else f[::-1],0)
for i in (0,rows-1):
    t=i/(rows-1)
    bottom=[add(pos(t,u*width(t),-.0012)) for u in rails]
    for j in range(len(rails)-1):
        f=(top[i][j],bottom[j],bottom[j+1],top[i][j+1])
        panel(f if i==0 else f[::-1],0)

# Stitches are small diamond sections, not contrasting dashed paint.
for center in [i/31. for i in range(2,30)]:
    if .19<center<.31: continue
    for sign in (-1,1):
        u=.76*width(center)*sign
        f=tuple(add(pos(t,d,.0096)) for t,d in [(center-.0044,u),
                (center,u+.0009),(center+.0044,u),(center,u-.0009)])
        panel(f[::-1],3)

def clasp(t, u, length, span, relief, slot):
    # Rounded facets follow the belt bedding without projecting a hard square.
    rings=[]
    for layer, scale in [(relief-.004, .83),(relief,1.),(relief+.0027,.76)]:
        rings.append([add(pos(t+math.cos(k*math.tau/10)*length*scale,
                  u+math.sin(k*math.tau/10)*span*scale,layer)) for k in range(10)])
    for a,b in zip(rings,rings[1:]):
        for i in range(10):
            j=(i+1)%10
            panel((a[i],a[j],b[j],b[i]),slot,True)
    panel(rings[-1],slot,False)

clasp(.245, 0, .067, .0185, .0154, 2)
clasp(.245, 0, .038, .010, .0182, 0)
clasp(.904, 0, .060, .018, .0138, 2)
clasp(.904, 0, .033, .011, .0171, 0)
for t in (.095,.833,.973):
    clasp(t,0,.010,.0036,.010,2)

mesh=bpy.data.meshes.new('Curved harness leather, binding, rivets and stitched edge')
mesh.from_pydata(verts,[],faces)
for m in materials:
    mesh.materials.append(m)
for p, slot, smooth in zip(mesh.polygons,slots,polished):
    p.material_index=slot
    p.use_smooth=smooth
mesh.validate(verbose=True)
mesh.update()
obj=bpy.data.objects.new('Chest suspension harness | chest fitted',mesh)
collection.objects.link(obj)
obj.parent=rig
obj.parent_type='BONE'
obj.parent_bone='chest'
bpy.context.view_layer.update()
from mathutils import Matrix
obj.matrix_world=Matrix.Identity(4)
# Keep the original raised seam outside the route; the underlying plate is
# untouched. Leave no duplicate as the straps are an additive chest fixture.
rig.data.pose_position='POSE'
scene.frame_set(1)
scene['executioner_chest_harness'] = 'Fitted leather with oxide fasteners on the original chest bone'
bpy.ops.wm.save_as_mainfile(filepath=sys.argv[sys.argv.index('--')+1],compress=True)
