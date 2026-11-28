"""Replace over-decimated throat rings with complete, softly oiled chain."""
import bpy, math, sys
from mathutils import Matrix, Vector

s=bpy.context.scene
r=bpy.data.objects['Executioner | pose skeleton']
o=bpy.data.objects['Throat mail | interleaved riveted links']
r.data.pose_position='REST'
s.frame_set(1)
bpy.context.view_layer.update()
verts, faces=[],[]
# Preserve the original neck envelope. Fewer links and full cross sections
# prevent collapsed rings from turning into isolated glints.
for row in range(5):
    z=1.594+row*.018-(.004 if row==4 else 0.)
    count=(12,13,14,13,12)[row]
    for j in range(count):
        u=(j-(count-1)/2)/((count-1)/2)
        x=.012+u*(.109-row*.006)+(row%2)*.003
        y=-.134+.043*u*u+.012*(row/4)+(.009 if row==4 else 0.)
        ring=Vector((x,y,z))
        tilt=.37 if (row+j)%2==0 else -.37
        across=Vector((math.cos(tilt),math.sin(tilt),0.))
        up=Vector((0.,0.,1.))
        normal=across.cross(up)
        start=len(verts)
        for i in range(8):
            th=i*math.tau/8
            for k in range(4):
                a=k*math.tau/4
                width=.0101+.0022*math.cos(a)
                v=ring+across*(math.cos(th)*width)+up*(math.sin(th)*width*.88)
                v+=normal*(.0018*math.sin(a))
                verts.append(v)
        for i in range(8):
            for k in range(4):
                z0=start+i*4
                z1=start+((i+1)%8)*4
                kn=(k+1)%4
                faces.append((z0+k,z1+k,z1+kn,z0+kn))

mat=bpy.data.materials.new('Oiled steel | full throat rings')
mat.use_nodes=True
mat.diffuse_color=(.080,.077,.067,1.)
p=mat.node_tree.nodes.get('Principled BSDF')
p.inputs['Metallic'].default_value=.76
p.inputs['Roughness'].default_value=.68
mesh=bpy.data.meshes.new('Full rings | throat mail')
mesh.from_pydata(verts,[],faces)
mesh.materials.append(mat)
for f in mesh.polygons:
    f.use_smooth=True
mesh.update()
o.data=mesh
o.matrix_world=Matrix.Identity(4)
s['executioner_full_mail']=True
r.data.pose_position='POSE'
s.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=sys.argv[sys.argv.index('--')+1],compress=True)
