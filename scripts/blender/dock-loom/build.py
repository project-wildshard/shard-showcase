"""Cinder Loom: original curved ceramic, woven cage and rigid hover animation."""
import bpy, math, sys
from pathlib import Path
from mathutils import Vector
D=Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else Path(__file__).resolve().parents[3]/'art/actors/dock-loom'
D.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.scene.render.fps=30
def mat(n,rgb,m,r,e=0):
    x=bpy.data.materials.new(n);x.diffuse_color=(*rgb,1);x.use_nodes=True
    p=x.node_tree.nodes['Principled BSDF']
    for k,v in [('Base Color',(*rgb,1)),('Metallic',m),('Roughness',r),('Emission Color',(*rgb,1)),('Emission Strength',e)]:
        p.inputs[k].default_value=v
    return x
cream=mat('Salt-pitted kiln ceramic',(.52,.389,.222),.20,.42)
rim=mat('Hammered reddish bronze',(.415,.213,.088),.76,.37)
iron=mat('Blackened steel web',(.053,.079,.087),.71,.44)
green=mat('Sea-green kiln glaze',(.072,.293,.226),.29,.34)
ember=mat('Cinder coals under glass',(.74,.112,.018),.16,.28,1.9)
white=mat('Pilot flame ivory',(.91,.676,.288),.20,.26,1.1)
groups={}
def mesh(n,b,m,v,f):
    g=bpy.data.meshes.new(n);g.from_pydata(v,[],f);g.update()
    o=bpy.data.objects.new(n,g);bpy.context.collection.objects.link(o);g.materials.append(m)
    for p in g.polygons:p.use_smooth=len(p.vertices)==4
    groups.setdefault(b,[]).append(o);return o
def lathe(n,b,m,p,rows,N=28):
    x,y,z=p
    verts=[(x+r*math.cos(j*math.tau/N),y+r*math.sin(j*math.tau/N),z+h) for h,r in rows for j in range(N)]
    faces=[tuple(range(N-1,-1,-1)),tuple(range((len(rows)-1)*N,len(rows)*N))]
    for i in range(len(rows)-1):
        for j in range(N):
            a=i*N+j;c=i*N+(j+1)%N;faces.append((a,c,c+N,a+N))
    return mesh(n,b,m,verts,faces)
def band(n,b,m,r,z,start,end,wide,thick,rise=0,N=26):
    # Four-sided swept profile, with a tapered last turn at either end.
    v=[]
    for j in range(N):
        t=j/(N-1);a=start+(end-start)*t
        taper=.54+.46*math.sin(math.pi*t)**.55
        for d,h in [(-wide/2,-thick/2),(wide/2,-thick/2),(wide/2,thick/2),(-wide/2,thick/2)]:
            rad=r+d*taper
            v.append((rad*math.cos(a),rad*math.sin(a),z+rise*t+h*taper))
    f=[(3,2,1,0),tuple(range(len(v)-4,len(v)))]
    for i in range(N-1):
        for j in range(4):
            a=i*4+j;c=i*4+(j+1)%4;f.append((a,c,c+4,a+4))
    return mesh(n,b,m,v,[face[::-1] for face in f])
lathe('Tapered hover spindle','body',iron,(0,0,0),[(.68,.055),(.72,.18),(.82,.29),(1.00,.30),(1.15,.224),(1.26,.13)])
lathe('Glazed exhaust bell','body',green,(0,0,0),[(.55,.097),(.60,.15),(.67,.19),(.74,.167)])
lathe('Recessed hover lamp','body',ember,(0,0,0),[(.55,.077),(.59,.11),(.63,.12)])
lathe('Vitrified amber core','core',ember,(0,0,0),[(1.18,.072),(1.25,.141),(1.36,.171),(1.51,.133),(1.61,.071),(1.66,.018)])
lathe('Pilot glass crown','core',white,(0,0,0),[(1.59,.060),(1.62,.071),(1.68,.055),(1.72,.023)])
lathe('Wheel hub below core','wheel',rim,(0,0,0),[(1.12,.18),(1.16,.224),(1.20,.205),(1.24,.185)])
for i in range(3):
    a=math.tau*i/3
    band('Swept copper carrier','wheel',rim,.436,1.13,a-.51,a+.56,.075,.048,.19)
    band('Dark carrier return','wheel',iron,.336,1.16,a-.32,a+.42,.12,.059,.038)
    band('Fine glazed rim','wheel',green,.467,1.18,a-.22,a+.52,.03,.021,.16)
    n='petal'+str(i);x,y=.437*math.cos(a),.437*math.sin(a)
    lathe('Porcelain shroud '+n,n,cream,(x,y,0),[(.99,.063),(1.08,.084),(1.24,.126),(1.38,.119),(1.55,.085),(1.73,.055),(1.80,.029)],22)
    lathe('Hand-buffed ceramic lip '+n,n,rim,(x,y,0),[(1.14,.097),(1.17,.106),(1.21,.112),(1.24,.121)],20)
    lathe('Glazed guide '+n,n,green,(x,y,0),[(1.74,.046),(1.78,.045),(1.81,.031),(1.84,.014)],16)
    # Three narrow dark bands follow the front curvature. They are not a
    # rectangular decal: each turns into the ceramic sides on both ends.
    for j,(z,ro) in enumerate(((1.30,.125),(1.385,.119),(1.46,.107))):
        o=band('Smoked shroud vent %d'%j,n,iron,ro,z,a-.70,a+.70,.006,.020,.014,N=12)
        for vertex in o.data.vertices:vertex.co.x+=x;vertex.co.y+=y
    lathe('Riveted runner socket '+n,n,rim,(x,y,0),[(1.012,.077),(1.042,.086),(1.071,.095),(1.090,.101)],20)
for i,(z,r) in enumerate(((.81,.293),(.899,.306),(.997,.303))):
    lathe('Stepped black pressure seal %d'%i,'body',rim,(0,0,0),[(z-.021,r-.004),(z-.010,r+.010),
          (z+.008,r+.011),(z+.020,r-.001)],N=26)
defs={'root':((0,0,0),None),'body':((0,0,.89),'root'),'wheel':((0,0,1.16),'body'),'core':((0,0,1.28),'body')}
for i in range(3):
    a=math.tau*i/3;defs['petal'+str(i)]=((.437*math.cos(a),.437*math.sin(a),1.14),'wheel')
a=bpy.data.armatures.new('Cinder Loom floating mechanism')
rig=bpy.data.objects.new('WSC-ENM-022 Cinder Loom',a);bpy.context.collection.objects.link(rig)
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
for n,p,b in [('ground',(0,0,0),'root'),('weak',(0,-.165,1.42),'core'),('attack',(0,-.004,.60),'body')]:
    o=bpy.data.objects.new(n+'_socket',None);o.location=p;bpy.context.collection.objects.link(o);bind(o,b)
# pose = hover height, wheel yaw, petal opening, bank, core lift
rest=(0,0,0,0,0); ready=(-.14,-.62,.31,.09,.04); ring=(.085,1.14,.53,-.09,.10)
cards={
 'Idle':[(1,rest),(20,(.08,.42,.08,0,.015)),(40,rest)],
 'Move':[(1,rest),(8,(.11,.44,.15,.12,.02)),(19,(-.045,-.21,.025,-.09,.0)),(28,rest)],
 'Turn':[(1,rest),(8,(.06,.48,.13,.15,.022)),(20,rest)],
 'Windup':[(1,rest),(13,(.02,-.36,.12,.055,.022)),(25,ready)],
 'Attack':[(1,ready),(8,ring),(15,(.041,.81,.44,-.05,.06)),(22,(.01,.58,.21,0,.03))],
 'Special':[(1,ready),(8,(.20,1.24,.75,-.12,.28)),(12,(.24,2.18,.92,.03,.39)),(23,(.03,.53,.27,-.025,.12))],
 'Recover':[(1,(.03,.53,.27,-.025,.08)),(14,(.10,.24,.20,.05,.04)),(29,rest)],
 'Hit':[(1,rest),(4,(.18,-.41,.18,.21,.07)),(12,rest)],
 'Defeat':[(1,rest),(10,(.06,1.02,.35,-.19,.15)),(24,(-.56,1.98,.83,.36,0)),(37,(-.56,1.98,.83,.36,0))]
}
for label,frames in cards.items():
    for frame,(y,yaw,fold,bank,lift) in frames:
        for joint in rig.pose.bones:
            joint.rotation_mode='XYZ';joint.rotation_euler=(0,0,0);joint.location=(0,0,0)
        rig.pose.bones['body'].location.y=y;rig.pose.bones['body'].rotation_euler.z=bank
        rig.pose.bones['wheel'].rotation_euler.y=yaw;rig.pose.bones['core'].location.y=lift
        for i in range(3):
            t=i*math.tau/3;rig.pose.bones['petal'+str(i)].rotation_euler=(fold*math.sin(t),0,-fold*math.cos(t))
        for joint in rig.pose.bones:
            for key in ('rotation_euler','location'):joint.keyframe_insert(data_path=key,frame=frame,group=joint.name)
    act=rig.animation_data.action;act.name=label;rig.animation_data.action=None
    track=rig.animation_data.nla_tracks.new();track.name=label;track.strips.new(label,1,act)
bpy.ops.export_scene.gltf(filepath=str(D/'loom.glb'),export_format='GLB',export_animation_mode='NLA_TRACKS')
