"""Slag Transfer: editable Blender source. In Blender the front is -Y, Z up.
Usage: blender -b -t 4 --python build.py -- /absolute/output/directory
"""
import bpy, math, random, sys
from mathutils import Vector
from pathlib import Path
from math import sin, cos, pi
OUT = Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else Path.cwd()
OUT.mkdir(parents=True, exist_ok=True)
rng = random.Random(474)
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)

def mat(name, rgba, metal=0., rough=.65):
    o=bpy.data.materials.new(name)
    o.diffuse_color=(*rgba,1)
    o.use_nodes=True
    s=o.node_tree.nodes.get('Principled BSDF')
    s.inputs['Base Color'].default_value=(*rgba,1)
    s.inputs['Metallic'].default_value=metal
    s.inputs['Roughness'].default_value=rough
    return o
brick=[mat(f'Fired brick / lot {i}',(.19+.015*i,.083+.006*i,.045+.005*i)) for i in range(9)]
pave=[mat(f'Basalt setts / lot {i}',(.061+.006*i,.056+.006*i,.050+.006*i)) for i in range(8)]
roof=[mat(f'Weathered zinc / lot {i}',(.086+.010*i,.145+.010*i,.134+.008*i),.54,.55) for i in range(5)]
mortar=mat('Dark lime joints',(.14,.115,.083))
coping=mat('Sawn gritstone',(.27,.212,.151))
steel=mat('Oxide red enamel',(.245,.070,.038),.44,.47)
fade=mat('Oxide red enamel / rubbed edges',(.394,.143,.066),.40,.5)
deep=mat('Blackened structural steel',(.038,.049,.05),.64,.55)
bright=mat('Worn iron and rivets',(.28,.31,.29),.75,.44)
safety=mat('Ochre transfer markings',(.73,.374,.058),.15,.52)
bone=mat('Warm lettering',(.71,.62,.43))
brass=mat('Aged brass',(.44,.245,.089),.64,.39)
glass=mat('Smoky amber lamp glass',(.72,.32,.085),.1,.24)
gs=glass.node_tree.nodes['Principled BSDF']
gs.inputs['Emission Color'].default_value=(1,.33,.046,1)
gs.inputs['Emission Strength'].default_value=1.8
soot=mat('Soot on pan surfaces',(.021,.017,.015),.06,.87)

GROUP='module'
parts={'module':[], 'prop':[]}
def mesh(name,verts,faces,m):
    d=bpy.data.meshes.new(name)
    d.from_pydata(verts,[],faces); d.update()
    o=bpy.data.objects.new(name,d)
    bpy.context.collection.objects.link(o)
    d.materials.append(m)
    parts[GROUP].append(o)
    return o
def box(name,p,s,m,angle=0):
    a,b,c=[i/2 for i in s]
    v=[(p[0]+x*cos(angle)-y*sin(angle),p[1]+x*sin(angle)+y*cos(angle),p[2]+z)
       for x,y,z in [(-a,-b,-c),(a,-b,-c),(a,b,-c),(-a,b,-c),(-a,-b,c),(a,-b,c),(a,b,c),(-a,b,c)]]
    return mesh(name,v,[(3,2,1,0),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7)],m)
def beam(name,a,b,w,d,m):
    a,b=Vector(a),Vector(b); dz=(b-a).normalized()
    dx=dz.cross(Vector((0,0,1)))
    if not dx.length: dx=Vector((1,0,0))
    dx.normalize(); dy=dz.cross(dx)
    v=[p+dx*k*w/2+dy*l*d/2 for p in (a,b) for k,l in ((-1,-1),(1,-1),(1,1),(-1,1))]
    return mesh(name,v,[(3,2,1,0),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7)],m)
def pin(name,a,b,r,m,n=16,r2=None):
    a,b=Vector(a),Vector(b); dz=(b-a).normalized()
    dx=dz.cross(Vector((0,0,1)))
    if not dx.length: dx=Vector((1,0,0))
    dx.normalize(); dy=dz.cross(dx)
    v=[p+rr*(dx*cos(2*pi*i/n)+dy*sin(2*pi*i/n)) for p,rr in ((a,r),(b,r2 or r)) for i in range(n)]
    f=[tuple(range(n-1,-1,-1)),tuple(range(n,n*2))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    o=mesh(name,v,f,m)
    for face in list(o.data.polygons)[2:]: face.use_smooth=n>=12
    return o
def lettering(s,p,size,m,spacing=1.1):
    data=bpy.data.curves.new(s,'FONT')
    data.body=s;data.size=size;data.space_character=spacing;data.align_x='CENTER';data.align_y='CENTER'
    data.extrude=.0018
    o=bpy.data.objects.new(s,data);bpy.context.collection.objects.link(o)
    o.location=p;o.rotation_euler=(pi/2,0,0);data.materials.append(m)
    parts[GROUP].append(o)
    return o

# Deep platform with staggered masonry and chamfer-like facing reveal.
box('Platform core',(0,0,-.13),(11.6,5.8,.26),mortar)
for row in range(11):
    y=-2.65+row*.527
    for col in range(16):
        x=-5.66+(col+.5*(row%2))*.731
        if x>5.61: continue
        box('Basalt setts',(x,y,.013),(.708,.504,.033+rng.random()*.014),rng.choice(pave))
for x in [-5.34+i*.97 for i in range(12)]:
    box('Gritstone dock nosing',(x,-2.91,-.02),(.956,.28,.235),coping)
    box('Nosing wear strip',(x,-3.045,.104),(.918,.035,.025),bright)
for x in (-5.4,5.4):
    box('End cheek wall',(x,.2,.24),(.51,5.02,.45),mortar)
    box('End coping',(x,.2,.52),(.64,5.20,.14),coping)
box('Backing pier and lime joints',(0,2.24,1.04),(11.48,.33,2.08),mortar)
for j in range(14):
    for i in range(39):
        x=-5.65+(i+.5*(j%2))*.295
        if x>5.65: continue
        box('Recess-jointed fired brick',(x,2.048,j*.147+.083),(.277,.095,.132),rng.choice(brick))
box('Wall coping',(0,2.24,2.13),(11.57,.54,.16),coping)

# Parallel embedded trolley rails with timber/dark elastomer isolators.
for y in (-.52,.52):
    box('Trolley rail slot',(0,y,.047),(10.3,.20,.03),deep)
    box('Trolley rail head',(0,y,.072),(10.3,.057,.047),bright)
    for n in range(19):
        x=-4.86+n*.54
        box('Retaining cleat',(x,y,.063),(.227,.14,.030),deep)
        for dy in (-.073,.073): pin('Cleat bolt',(x,y+dy,.079),(x,y+dy,.097),.023,bright,6)
for x in (-5.3,5.3):
    box('Travel end stop',(x,0,.256),(.24,1.33,.29),steel)
    box('Travel end stop wear strip',(x,0,.415),(.24,1.33,.035),safety)

# Structural portal: leg flanges and a repeated riveted queen-post truss.
def column(x,y):
    box('Gritstone column bed',(x,y,.16),(.62,.58,.30),coping)
    box('Column foot plate',(x,y,.335),(.59,.53,.064),deep)
    box('Flat web',(x,y,2.02),(.087,.28,3.35),steel)
    for d in (-.14,.14):
        box('H-section flange',(x+d,y,2.02),(.057,.32,3.35),steel)
        box('Flange lip',(x+d,y-.162,2.02),(.016,.02,3.34),fade)
    for dx in (-.198,.198):
        for dy in (-.17,.17): pin('Column anchor',(x+dx,y+dy,.366),(x+dx,y+dy,.455),.059,bright,6)
    for z in (.67,1.03,2.92,3.23,3.58):
        for dx in (-.07,.07): pin('Clipped head rivet',(x+dx,y-.161,z),(x+dx,y-.193,z),.031,bright,8)
for x in (-5.1,0.,5.1):
    for y in (-2.18,1.84): column(x,y)
    beam('Lower portal chord',(x,-2.49,3.47),(x,2.2,3.47),.20,.16,steel)
    peak=(x,-.12,4.88)
    for y in (-2.56,2.26):
        beam('Raking upper chord',(x,y,3.66),peak,.20,.17,steel)
        beam('Diagonal web',(x,y*.52,3.47),peak,.085,.10,steel)
    beam('King post',(x,-.12,3.47),peak,.14,.12,steel)
    for y in (-2.18,1.84):
        for d in (-1,1):
            if abs(x+d*.57)>5.5: continue
            beam('Portal knee brace',(x,y,2.98),(x+d*.71,y,3.64),.11,.11,steel)
for y in (-2.18,1.84):
    beam('Continuous lintel',(-5.63,y,3.62),(5.63,y,3.62),.18,.24,steel)
    beam('Lintel rim',(-5.63,y-.015,3.752),(5.63,y-.015,3.752),.25,.037,fade)

# Rolled zinc seam roofs with a raised daylight strip at ridge.
for i in range(24):
    x=-5.72+i*.485
    for s in (-1,1):
        y1=-.12+s*.21; y2=-.12+s*2.64
        beam('Cold-rolled roof pan',(x,y1,4.88),(x,y2,3.70),.485,.05,roof[(i*17+s)%5])
        beam('Standing zinc lock seam',(x+.238,y1,4.926),(x+.238,y2,3.746),.027,.041,roof[4])
for i in range(12):
    x=-5.74+i*.978
    box('Ridge skylight curb',(x,-.12,4.87),(.974,.51,.11),deep)
    box('Smoked ridge glazing',(x,-.12,4.959),(.928,.419,.081),roof[3])
box('Ridge glazing cap',(0,-.12,5.014),(11.76,.097,.045),bright)
for y in (-2.77,2.53):
    pin('Continuous gutter',(-5.86,y,3.65),(5.86,y,3.65),.083,roof[1])
    for x in (-5.49,5.49):
        pin('Downspout',(x,y,3.65),(x,y,.42),.064,roof[1])
        for z in (3.28,2.15,.91): pin('Pipe band',(x,y,z),(x,y,z+.05),.078,bright)

# Back-of-house louver bays reduce rain entry into the sheltered loading face.
for x in (-4.02,-2.27,2.27,4.02):
    for dx in (-.81,.81):
        beam('Louver jamb',(x+dx,2.14,2.25),(x+dx,2.14,3.45),.07,.11,deep)
    for j in range(7):
        blade=box('Pitched rain louver',(x,2.134,2.33+j*.168),(1.59,.22,.071),roof[(j+3)%5])
        # Rotate around the blade's own mesh center, leaving its board fit exact.
        yz=Vector((0,2.134,2.33+j*.168))
        for v in blade.data.vertices:
            rel=v.co-yz
            v.co.y=yz.y+rel.y*cos(.49)-rel.z*sin(.49)
            v.co.z=yz.z+rel.y*sin(.49)+rel.z*cos(.49)
for x in (-4.31,4.31):
    for y in (-.94,.94):
        pin('Reclaim drain standing pipe',(x,y,.049),(x,y,.40),.054,deep)
        pin('Brass cleanout cap',(x,y,.394),(x,y,.43),.075,brass,12)

# Sign, fixture glow and caution marking break-up.
for x in (-2.56,2.56):
    box('Enamel transfer bay board',(x,-2.386,3.382),(2.51,.10,.48),deep)
    box('Board lip',(x,-2.447,3.581),(2.41,.019,.023),brass)
    box('Board lip',(x,-2.447,3.186),(2.41,.019,.023),brass)
    lettering('SLAG TRANSFER' if x<0 else '02   /   RECLAIM', (x,-2.446,3.390),.235,bone)
    pin('Pendant stem',(x,-.82,3.53),(x,-.82,3.25),.034,deep)
    pin('Spun lamp shade',(x,-.82,3.13),(x,-.82,3.27),.28,deep,32,.12)
    pin('Amber glass',(x,-.82,3.103),(x,-.82,3.14),.168,glass,24)
for n in range(23):
    x=-5.01+n*.453
    box('Scuffed dock edge chevron',(x,-2.51,.043),(.19,.44,.008),safety,pi/4)

GROUP='prop'
# Low ore pan trolley, y axle directions and robust continuous rolled rim.
box('Welded trolley underframe',(0,0,.34),(1.67,1.33,.18),deep)
for x in (-.62,.62):
    pin('Solid axle',(x,-.67,.246),(x,.67,.246),.076,bright)
    for y in (-.52,.52):
        pin('Wheel flange',(x,y-.105,.246),(x,y-.056,.246),.173,deep,28)
        pin('Wheel flange',(x,y+.056,.246),(x,y+.105,.246),.173,deep,28)
        pin('Machined tire',(x,y-.101,.246),(x,y+.102,.246),.153,bright,28)
        pin('Hub',(x,y-.127,.246),(x,y+.127,.246),.078,steel,20)
        for k in range(5):
            a=k*2*pi/5
            yy=y+(.136 if y>0 else -.136)
            pin('Hub nut',(x+.048*cos(a),yy,.246+.048*sin(a)),(x+.048*cos(a),yy+.017,.246+.048*sin(a)),.017,bright,6)
def ring(a,b,z,corner=.13):
    return [(x*a + dx*corner,y*b+dy*corner,z) for x,y,dx,dy in
      [(-1,-1,1,0),(1,-1,-1,0),(1,-1,0,1),(1,1,0,-1),(1,1,-1,0),(-1,1,1,0),(-1,1,0,-1),(-1,-1,0,1)]]
rings=[ring(.64,.48,.40),ring(1.03,.72,1.17),ring(.978,.666,1.17),ring(.59,.431,.48)]
for j in range(3):
    mesh(['Tapered hopper walls','Rolled steel lip','Dark hopper interior'][j],rings[j]+rings[j+1],
        [(i,(i+1)%8,(i+1)%8+8,i+8) for i in range(8)],[steel,bright,soot][j])
mesh('Pan floor',rings[-1],[tuple(range(8))],soot)
for y in (-1,1):
    for x in (-.59,-.31,.31,.59):
        beam('Pressed stiffener',(x,y*.491,.468),(x*1.22,y*.713,1.115),.043,.074,fade)
    box('Trolley inventory plate',(0,y*.626,.814),(.42,.039,.21),deep)
lettering('S / 02',(0,-.650,.815),.117,bone)
for x in (-1.02,1.02):
    pin('Coupler shaft',(x*.50,0,.323),(x*1.16,0,.323),.082,bright)
    box('Coupler pad',(x*1.16,0,.322),(.135,.273,.147),deep)
# Low charcoal pile with clinker facets and exposed furnace-glass edges.
clinker=[mat(f'Slag / {i}',(.058+.011*i,.041+.004*i,.033+.004*i),.08,.82) for i in range(6)]
for i in range(155):
    x=rng.uniform(-.81,.81); y=rng.uniform(-.50,.50)
    e=(x/.89)**2+(y/.60)**2
    if e>1: continue
    z=.74+.33*(1-e)+rng.uniform(-.08,.035)
    radius=rng.uniform(.038,.122)
    v=[(x,y,z+radius*.8),(x,y,z-radius*.53)]
    for k in range(5):
        a=2*pi*k/5+rng.uniform(-.18,.18)
        p=radius*rng.uniform(.72,1.24)
        v.append((x+p*cos(a),y+p*sin(a),z+rng.uniform(-.027,.035)))
    mesh('Fractured clinker',v,[(0,2+k,2+(k+1)%5) for k in range(5)]+[(1,2+(k+1)%5,2+k) for k in range(5)],rng.choice(clinker))
# Join by material for predictable browser draw calls; mesh origins preserve local part coordinates.
def batch(group):
    by={}
    for o in parts[group]:
        if o.type=='MESH': by.setdefault(o.data.materials[0].name,[]).append(o)
        else: by[o.name]=[o]
    out=[]
    for name,objs in by.items():
        bpy.ops.object.select_all(action='DESELECT')
        for o in objs: o.select_set(True)
        bpy.context.view_layer.objects.active=objs[0]
        if len(objs)>1: bpy.ops.object.join()
        o=bpy.context.view_layer.objects.active; o.name=name
        out.append(o)
    return out
for group,name in (('module','slag-transfer-module'),('prop','clinker-pan-trolley')):
    objects=batch(group)
    bpy.ops.object.select_all(action='DESELECT')
    for o in objects: o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(OUT/(name+'.glb')),export_format='GLB',use_selection=True,export_apply=True)
bpy.context.preferences.filepaths.save_version=0
scene=bpy.context.scene
for o in list(scene.objects):
    if o.type=='FONT' and o.data.body=='S / 02': o.location.x-=1.84
    elif o.name in {p.name for p in objects if p.type=='MESH'}: o.location.x-=1.84
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'slag-transfer.blend'),compress=True)
