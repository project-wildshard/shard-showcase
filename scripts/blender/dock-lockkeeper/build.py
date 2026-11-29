"""Rebuild the original bronze lock-gate automaton and nine rigid-body clips."""
import bpy, math, sys
from mathutils import Vector
from pathlib import Path
D=Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else Path(__file__).resolve().parents[3]/'art/actors/dock-lockkeeper'
D.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.scene.render.fps=30
def mat(n,c,m,r,e=0):
    a=bpy.data.materials.new(n); a.diffuse_color=(*c,1); a.use_nodes=True
    p=a.node_tree.nodes['Principled BSDF']
    for k,v in [('Base Color',(*c,1)),('Metallic',m),('Roughness',r),('Emission Color',(*c,1)),('Emission Strength',e)]:
        p.inputs[k].default_value=v
    return a
bronze=mat('Cast manganese bronze',(.30,.144,.062),.78,.38)
rim=mat('Machined bronze bevel',(.65,.37,.158),.81,.31)
dark=mat('Deep blue-grey iron',(.042,.064,.072),.69,.39)
rubber=mat('Graphite seals',(.012,.017,.016),.25,.63)
jade=mat('Oxidized green ceramic',(.063,.226,.183),.40,.46)
signal=mat('Amber furnace glass',(.97,.23,.035),.17,.27,2.2)
white=mat('Warm white aperture',(.78,.56,.315),.26,.28,1.4)
groups={}
def add(bone,o,n,m):
    o.name=n; o.data.materials.append(m); groups.setdefault(bone,[]).append(o)
    return o
def surface(bone,n,m,rows,N=32,phase=0,arc=math.tau):
    # Elliptical cross sections in the XZ plane, ordered along Y.
    verts=[(x+rx*math.cos(phase+arc*j/(N if arc==math.tau else N-1)), y,
            z+rz*math.sin(phase+arc*j/(N if arc==math.tau else N-1))) for x,y,z,rx,rz in rows for j in range(N)]
    faces=[]; closed=arc==math.tau
    for i in range(len(rows)-1):
        for j in range(N if closed else N-1):
            f=(j+1)%N; faces.append((i*N+j,i*N+f,(i+1)*N+f,(i+1)*N+j))
    if closed:
        faces.extend([tuple(reversed(range(N))),tuple(range((len(rows)-1)*N,len(rows)*N))])
    mesh=bpy.data.meshes.new(n); mesh.from_pydata(verts,[],[tuple(reversed(f)) for f in faces]); mesh.update()
    o=bpy.data.objects.new(n,mesh); bpy.context.collection.objects.link(o)
    for p in mesh.polygons: p.use_smooth=len(p.vertices)==4
    return add(bone,o,n,m)
def torus(bone,n,p,R,r,m):
    bpy.ops.mesh.primitive_torus_add(major_segments=32,minor_segments=8,location=p,rotation=(math.pi/2,0,0),major_radius=R,minor_radius=r)
    o=bpy.context.object
    for poly in o.data.polygons:poly.use_smooth=True
    return add(bone,o,n,m)
def cyl(bone,n,p,r,d,m,axis='Y',v=16,bevel=True):
    rot={'X':(0,math.pi/2,0),'Y':(math.pi/2,0,0),'Z':(0,0,0)}[axis]
    bpy.ops.mesh.primitive_cylinder_add(vertices=v,radius=r,depth=d,location=p,rotation=rot)
    o=bpy.context.object
    if bevel:
        mod=o.modifiers.new('Machined edge','BEVEL');mod.width=min(.013,r*.14);mod.segments=2
        o.modifiers.new('Face normals','WEIGHTED_NORMAL')
    return add(bone,o,n,m)
def rod(bone,n,a,b,r,m):
    a,b=Vector(a),Vector(b);o=cyl(bone,n,(a+b)/2,r,(b-a).length,m,axis='Z',v=10)
    o.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler()
    return o
def panel(bone,n,path,front,back,m):
    v=[(x,y,z) for y in (front,back) for x,z in path];q=len(path)
    f=[tuple(range(q)),tuple(reversed(range(q,q*2)))]+[(i,i+q,(i+1)%q+q,(i+1)%q) for i in range(q)]
    mesh=bpy.data.meshes.new(n);mesh.from_pydata(v,[],f);mesh.update()
    o=bpy.data.objects.new(n,mesh);bpy.context.collection.objects.link(o)
    b=o.modifiers.new('Beaten rolled edges','BEVEL');b.width=.018;b.segments=2
    o.modifiers.new('Face normals','WEIGHTED_NORMAL')
    return add(bone,o,n,m)
surface('body','Tapered cast pressure hull',dark,[(0,-.46,1.17,.47,.52),(0,-.32,1.19,.59,.59),(0,.05,1.23,.61,.61),(0,.30,1.22,.50,.54),(0,.46,1.22,.32,.41)])
surface('body','Verdigris upper bonnet',jade,[(0,-.31,1.63,.28,.16),(0,-.18,1.69,.40,.20),(0,.12,1.70,.43,.20),(0,.30,1.62,.36,.16)])
torus('body','Bronze rolled outer seal',(0,-.468,1.18),.476,.058,bronze)
torus('body','Narrow gasket seam',(0,-.523,1.18),.409,.024,rubber)
cyl('piston','Reciprocating burner sleeve',(0,-.42,1.18),.262,.45,dark)
cyl('piston','Brass aperture',(0,-.675,1.18),.215,.10,rim)
cyl('piston','Recessed furnace glass',(0,-.735,1.18),.144,.038,signal)
torus('piston','Glass keeper wire',(0,-.754,1.18),.136,.017,white)
for i in range(10):
    a=i*math.tau/10
    cyl('body','Captive bronze bolt',(math.cos(a)*.48,-.518,1.18+math.sin(a)*.48),.031,.026,rim,v=6)
for q,k in [(-1,'L'),(1,'R')]:
    for i in range(2):
        a=math.pi/2 if q<0 else -math.pi/2
        phase=a+i*math.pi/2+.05
        # Two convex shutter quadrants per hinge; each has a narrow inlay.
        for n,m,y,rmin,rmax in [('Forged quadrant',bronze,-.57,.032,.412),('Outer rolled edge',rim,-.594,.363,.405)]:
            angles=[phase+j*(math.pi/2-.10)/13 for j in range(14)]
            pts=[(math.cos(t)*rmax,1.18+math.sin(t)*rmax) for t in angles]+[(math.cos(t)*rmin,1.18+math.sin(t)*rmin) for t in angles[::-1]]
            panel('shutter_'+k,n,pts,y,y+.055,m)
    cyl('body','Hinge barrel',(q*.45,-.51,1.18),.09,.32,dark,axis='Z')
    rod('body','External braided feed', (q*.32,.27,1.50),(q*.50,.17,.88),.043,rim)
    for n,y in enumerate((-.32,.31)):
        rod('bogie_'+k,'Suspension ram',(q*.39,y,.92),(q*.65,y,.42),.082,dark)
        cyl('bogie_'+k,'Enclosed track sprocket',(q*.61,y,.34),.194,.25,bronze,axis='X')
        cyl('bogie_'+k,'Wheel relief',(q*.751,y,.34),.092,.028,rim,axis='X')
    runs=[(y,.34+z) for y in (-.24,-.12,0,.12,.24) for z in (-.208,.208)]
    for end in (-1,1):
        for j in range(9):
            a=-math.pi/2+j*math.pi/8
            runs.append((end*(.32+.208*math.cos(a)),.34+.208*math.sin(a)))
    for y,z in runs:
        cyl('bogie_'+k,'Forged track link',(q*.625,y,z),.049,.217,rubber,axis='X',v=8,bevel=False)
    cyl('body','Exhaust shoulder',(q*.31,.30,1.48),.091,.49,dark,axis='Z')
    torus('body','Exhaust band',(q*.31,.30,1.72),.081,.013,rim).rotation_euler.x=0
defs={'root':((0,0,0),None),'body':((0,0,.94),'root'),'piston':((0,-.32,1.18),'body'),
      'shutter_L':((-.45,-.51,1.18),'body'),'shutter_R':((.45,-.51,1.18),'body'),
      'bogie_L':((-.51,0,.41),'root'),'bogie_R':((.51,0,.41),'root')}
arm=bpy.data.armatures.new('Lockkeeper seven-joint rig')
rig=bpy.data.objects.new('WSC-ENM-021 Bronze Lockkeeper',arm);bpy.context.collection.objects.link(rig)
bpy.ops.object.select_all(action='DESELECT');rig.select_set(True);bpy.context.view_layer.objects.active=rig
bpy.ops.object.mode_set(mode='EDIT')
for name,(p,parent) in defs.items():
    b=arm.edit_bones.new(name);b.head=p;b.tail=(p[0],p[1],p[2]+.135)
    if parent:b.parent=arm.edit_bones[parent]
bpy.ops.object.mode_set(mode='OBJECT')
def bind(o,bone):
    bpy.context.view_layer.update();w=o.matrix_world.copy()
    o.parent=rig;o.parent_type='BONE';o.parent_bone=bone;bpy.context.view_layer.update();o.matrix_world=w
for name,objects in groups.items():
    # Join pieces per rigid joint before export, preserving material groups.
    # Avoid one draw call per bolt or tread in the yard.
    bpy.ops.object.select_all(action='DESELECT')
    for o in objects:
        bpy.context.view_layer.objects.active=o
        for modifier in list(o.modifiers):bpy.ops.object.modifier_apply(modifier=modifier.name)
        o.select_set(True)
    bpy.context.view_layer.objects.active=objects[0]
    if len(objects)>1:bpy.ops.object.join()
    o=objects[0];o.name='Lockkeeper '+name+' geometry';bind(o,name)
for n,p,bone in [('ground',(0,0,0),'root'),('weak',(0,-.759,1.18),'piston'),('attack',(0,-.785,1.18),'piston')]:
    o=bpy.data.objects.new(n+'_socket',None);o.location=p;bpy.context.collection.objects.link(o);bind(o,bone)
# Pose tuple: yaw of the two shutters, piston travel along forward -Y, chassis
# pitch, bank, height, bogie articulation. Shared yard contract, original keys.
rest=(0,0,0,0,0,0)
open_=(.91,.02,-.07,0,.035,.07)
clips={
 'Idle':[(1,rest),(21,(.03,0,.021,0,.014,0)),(41,rest)],
 'Move':[(1,rest),(8,(.03,0,.055,.06,.013,.14)),(16,rest),(23,(.03,0,-.033,-.06,.013,-.14)),(31,rest)],
 'Turn':[(1,rest),(8,(.05,0,.02,.09,0,.16)),(18,rest)],
 'Windup':[(1,rest),(10,(.32,-.13,-.11,.04,-.013,.06)),(25,open_)],
 'Attack':[(1,open_),(6,(1.0,.41,.14,0,.064,-.16)),(10,(.92,.41,.06,0,.04,-.10)),(18,(.75,.20,.02,0,0,-.04))],
 'Special':[(1,open_),(5,(1.28,.02,-.18,0,.06,.16)),(10,(1.49,.36,.01,0,.14,-.18)),(17,(1.2,.10,.02,0,.02,.03)),(22,(.75,.20,.02,0,0,-.04))],
 'Recover':[(1,(.75,.20,.02,0,0,-.04)),(13,(.77,.05,-.025,0,-.043,.07)),(29,rest)],
 'Hit':[(1,(.68,.10,0,0,0,0)),(4,(.86,-.137,-.27,.13,.06,.16)),(11,rest)],
 'Defeat':[(1,(.64,.06,0,0,0,0)),(9,(1.0,-.15,-.16,-.18,.08,.16)),(28,(1.34,-.24,.51,.48,-.29,.33)),(36,(1.34,-.24,.51,.48,-.29,.33))]}
for title,frames in clips.items():
    for frame,(yaw,piston,pitch,bank,h,bogie) in frames:
        for joint in rig.pose.bones:
            joint.rotation_mode='XYZ';joint.rotation_euler=(0,0,0);joint.location=(0,0,0)
        for q,k in [(-1,'L'),(1,'R')]:
            rig.pose.bones['shutter_'+k].rotation_euler.y=q*yaw
            rig.pose.bones['bogie_'+k].rotation_euler.x=q*bogie
        rig.pose.bones['piston'].location.z=piston
        rig.pose.bones['body'].rotation_euler=(pitch,0,-bank)
        rig.pose.bones['body'].location.y=h
        for joint in rig.pose.bones:
            for key in ('rotation_euler','location'):joint.keyframe_insert(data_path=key,frame=frame,group=joint.name)
    act=rig.animation_data.action;act.name=title;rig.animation_data.action=None
    track=rig.animation_data.nla_tracks.new();track.name=title;track.strips.new(title,1,act)
bpy.ops.export_scene.gltf(filepath=str(D/'lockkeeper.glb'),export_format='GLB',export_apply=True,export_animation_mode='NLA_TRACKS')
