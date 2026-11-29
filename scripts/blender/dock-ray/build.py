"""Slipwake Ray: curved hydrofoil shells and rigid fin animation."""
import bpy, math, sys
from pathlib import Path
from mathutils import Vector
D=Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else Path(__file__).resolve().parents[3]/'art/actors/dock-ray'
D.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.scene.render.fps=30
def mat(n,rgb,m,r,e=0):
    x=bpy.data.materials.new(n);x.diffuse_color=(*rgb,1);x.use_nodes=True
    p=x.node_tree.nodes['Principled BSDF']
    for k,v in [('Base Color',(*rgb,1)),('Metallic',m),('Roughness',r),('Emission Color',(*rgb,1)),('Emission Strength',e)]:
        p.inputs[k].default_value=v
    return x
jade=mat('Oil-green folded foil',(.071,.221,.200),.54,.34)
blue=mat('Washed indigo marine enamel',(.036,.105,.175),.66,.37)
bronze=mat('Hot copper spar edge',(.46,.20,.08),.68,.33)
black=mat('Black bellows',(.048,.059,.064),.37,.62)
ivory=mat('Ivory marine ceramic',(.56,.45,.27),.39,.44)
light=mat('Mint glass cells',(.103,.62,.43),.24,.23,1.35)

groups={}
def mesh(n,b,m,v,f):
    g=bpy.data.meshes.new(n);g.from_pydata(v,[],f);g.update()
    o=bpy.data.objects.new(n,g);bpy.context.collection.objects.link(o);g.materials.append(m)
    for p in g.polygons:p.use_smooth=True
    groups.setdefault(b,[]).append(o)
    return o

def section(n,b,m,rows,segments=32):
    v=[(x+w*math.cos(math.tau*j/segments),y,z+h*math.sin(math.tau*j/segments))
       for y,x,z,w,h in rows for j in range(segments)]
    f=[tuple(range(segments)),tuple(reversed(range(len(v)-segments,len(v))))]
    for i in range(len(rows)-1):
        for j in range(segments):
            k=i*segments+j;l=i*segments+(j+1)%segments
            f.append((l,k,k+segments,l+segments))
    return mesh(n,b,m,v,f)

section('Swept tapered ray hull','body',jade,[
    (-.54,0,.974,.035,.040),(-.46,0,1.000,.129,.092),(-.29,0,1.057,.215,.137),(-.06,0,1.091,.242,.159),
    (.167,0,1.082,.218,.133),(.390,0,1.067,.128,.097),(.553,0,1.019,.058,.045),(.625,0,.98,.024,.025)])
section('Armored prow keel','body',ivory,[
    (-.548,0,.943,.034,.018),(-.45,0,.932,.117,.042),(-.24,0,.925,.187,.061),(-.019,0,.913,.193,.059),
    (.206,0,.913,.121,.051),(.398,0,.93,.049,.021)])
section('Ribbed tail throat','tail',black,[(.40,0,1.039,.057,.042),(.52,0,1.010,.055,.040),(.68,.024,.972,.049,.035),
    (.83,.045,.926,.040,.028),(1.02,.061,.881,.023,.018),(1.19,.033,.855,.009,.011)])
section('Dorsal cap and raised spine','body',blue,[(-.405,0,1.067,.066,.034),(-.30,0,1.175,.086,.053),
    (-.087,0,1.238,.111,.086),(.155,0,1.214,.093,.061),(.37,0,1.154,.060,.040),(.555,0,1.059,.025,.017)])
for side in (-1,1):
    for i in range(3):
        x=side*(.126+.032*i);y=-.420+.067*i;z=1.060+.025*i
        section('Recessed mint optic','body',light,[(y-.008,x*.89,z,.023,.011),(y+.009,x,z,.027,.018),
                (y+.040,x*1.04,z+.011,.020,.010)],12)

def foil(n,joint,side,m,x0,x1,le0,te0,le1,te1,h0,h1,thick,N=14,S=20):
    # A closed airfoil with a raised leading ridge and sharp trailing edge.
    v=[];f=[]
    for i in range(N+1):
        t=i/N;x=x0+(x1-x0)*t
        front=le0+(le1-le0)*t-.090*math.sin(math.pi*t)
        back=te0+(te1-te0)*t+.095*math.sin(math.pi*t)
        z=h0+(h1-h0)*t+.037*math.sin(math.pi*t)
        for j in range(S):
            a=math.tau*j/S;q=(1-math.cos(a))*.5
            v.append((side*x,front+(back-front)*q,z+(thick*(1-.73*t)*math.sin(a))*(1-.54*q)+.057*q*q))
    f += [tuple(reversed(range(S))),tuple(range(len(v)-S,len(v)))]
    for i in range(N):
        for j in range(S):
            a=i*S+j;b=i*S+(j+1)%S;f.append((a,b,b+S,a+S))
    o=mesh(n,joint,m,v,[x[::-1] for x in f] if side>0 else f)
    return o
for s,k in [(-1,'R'),(1,'L')]:
    foil('Forged broad foil '+k,'wing'+k,s,jade,.156,.724,-.215,.513,.057,.648,1.071,1.133,.078)
    foil('Indigo hinged tip '+k,'tip'+k,s,blue,.677,1.104,.073,.638,.433,.508,1.135,1.224,.049)
    foil('Copper leading spar '+k,'wing'+k,s,bronze,.199,.693,-.251,-.184,.012,.112,1.086,1.147,.025,N=13,S=12)
    foil('Copper tip binding '+k,'tip'+k,s,bronze,.697,1.092,.053,.126,.423,.47,1.149,1.237,.016,N=12,S=12)
    foil('Articulated spade rudder '+k,'tail',s,blue,.030,.194,.818,1.216,.961,1.068,.902,.876,.033,N=12,S=12)

defs={'root':((0,0,0),None),'body':((0,0,1.02),'root'),
 'wingL':((.172,.10,1.068),'body'),'wingR':((-.172,.10,1.068),'body'),
 'tipL':((.696,.352,1.135),'wingL'),'tipR':((-.696,.352,1.135),'wingR'),
 'tail':((0,.446,1.035),'body')}
a=bpy.data.armatures.new('Slipwake Ray articulated foil')
rig=bpy.data.objects.new('WSC-ENM-023 Slipwake Ray',a);bpy.context.collection.objects.link(rig)
bpy.ops.object.select_all(action='DESELECT');rig.select_set(True);bpy.context.view_layer.objects.active=rig
bpy.ops.object.mode_set(mode='EDIT')
for n,(p,k) in defs.items():
    b=a.edit_bones.new(n);b.head=p;b.tail=(p[0],p[1],p[2]+.12)
    if k:b.parent=a.edit_bones[k]
bpy.ops.object.mode_set(mode='OBJECT')
def bind(o,k):
    bpy.context.view_layer.update();w=o.matrix_world.copy()
    o.parent=rig;o.parent_type='BONE';o.parent_bone=k;bpy.context.view_layer.update();o.matrix_world=w
for n,objects in groups.items():
    bpy.ops.object.select_all(action='DESELECT')
    for o in objects:o.select_set(True)
    bpy.context.view_layer.objects.active=objects[0]
    if len(objects)>1:bpy.ops.object.join()
    bind(objects[0],n)
for n,p,b in [('ground',(0,0,0),'root'),('weak',(0,-.391,1.11),'body'),('attack',(0,-.54,.87),'body')]:
    o=bpy.data.objects.new(n+'_socket',None);o.location=p;bpy.context.collection.objects.link(o);bind(o,b)

# pose = lift, nose tilt, wing curl, spine yaw, tip curl
idle=(0,0,0,0,0);wake=(-.04,-.19,.42,.018,.24)
poses={
 'Idle':[(1,idle),(19,(.057,.03,.117,.025,-.08)),(39,idle)],
 'Move':[(1,idle),(8,(.075,.14,.21,.11,-.23)),(21,(-.035,.03,-.21,-.08,.24)),(33,idle)],
 'Turn':[(1,idle),(9,(.08,-.014,.22,.24,-.33)),(20,idle)],
 'Windup':[(1,idle),(18,(.025,-.055,.26,0,.16)),(42,wake)],
 'Attack':[(1,wake),(9,(.16,.14,-.59,.04,-.42)),(18,(.045,-.045,.34,-.02,.22)),(25,idle)],
 'Special':[(1,wake),(7,(.22,.24,.65,0,.37)),(14,(-.14,-.29,-.58,0,-.55)),(23,(.01,.12,.22,0,.29)),(32,idle)],
 'Recover':[(1,(.016,-.04,-.17,0,-.18)),(15,(-.06,.025,.10,.039,.12)),(31,idle)],
 'Hit':[(1,idle),(4,(.13,.18,.35,-.20,.34)),(11,idle)],
 'Defeat':[(1,idle),(13,(.095,.23,-.28,-.22,-.21)),(25,(-.78,.16,.68,.31,.60)),(43,(-.78,.16,.68,.31,.60))]
}
for label,frames in poses.items():
    for frame,(lift,tilt,curl,yaw,tip) in frames:
        for bone in rig.pose.bones:
            bone.rotation_mode='XYZ';bone.location=(0,0,0);bone.rotation_euler=(0,0,0)
        rig.pose.bones['body'].location.y=lift
        rig.pose.bones['body'].rotation_euler=(tilt,yaw,yaw*.28)
        rig.pose.bones['tail'].rotation_euler=(.34*tilt,.51*yaw,-.34*yaw)
        for side,k in [(1,'L'),(-1,'R')]:
            rig.pose.bones['wing'+k].rotation_euler=(.10*curl,.24*curl*side,curl*side)
            rig.pose.bones['tip'+k].rotation_euler=(.16*tip,.20*tip*side,tip*side)
        for bone in rig.pose.bones:
            for prop in ('rotation_euler','location'):bone.keyframe_insert(data_path=prop,frame=frame,group=bone.name)
    a=rig.animation_data.action;a.name=label;rig.animation_data.action=None
    track=rig.animation_data.nla_tracks.new();track.name=label;track.strips.new(label,1,a)
bpy.ops.export_scene.gltf(filepath=str(D/'ray.glb'),export_format='GLB',export_animation_mode='NLA_TRACKS')
