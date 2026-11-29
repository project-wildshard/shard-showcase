"""Editable Blender generator for two non-colliding Forge Yard wall props."""
import bpy, sys
from math import sin, cos, tau, pi
from mathutils import Vector
from pathlib import Path

bpy.ops.wm.read_factory_settings(use_empty=True)
out=Path(sys.argv[sys.argv.index('--')+1]);out.mkdir(parents=True,exist_ok=True)
def material(name,c,metal=0,rough=.45,emission=0):
    m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*c,1);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough
    p.inputs['Emission Color'].default_value=(*c,1);p.inputs['Emission Strength'].default_value=emission
    return m
frame=material('Blued cast iron',(.085,.132,.145),.55,.54)
steel=material('Dark gasket and case steel',(.031,.043,.045),.58,.68)
copper=material('Rolled copper',(.39,.174,.082),.72,.40)
bronze=material('Dull worn bronze',(.32,.211,.108),.69,.55)
enamel=material('Weathered cream enamel',(.50,.52,.43),.23,.58)
salt=material('Blue-green oxide',(.067,.213,.177),.44,.75)
light=material('Warm amber dial glass',(.9,.347,.043),.26,.29,2.4)
jade=material('Jade sight glass',(.057,.42,.337),.26,.31,1.3)
mark=material('Chalk dial markings',(.13,.113,.065),.12,.7)

def obj(name,v,f,m):
    me=bpy.data.meshes.new(name);me.from_pydata(v,[],f);me.update()
    o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o)
    me.materials.append(m)
    for p in me.polygons:p.use_smooth=len(p.vertices)<=4
    return o

def turned(name,c,rings,m,n=32,front=False):
    v=[];faces=[]
    for h,r in rings:
        for k in range(n):
            a=k*tau/n;x=r*cos(a);y=r*sin(a)
            v.append((c[0]+x,c[1]-h,c[2]+y) if front else (c[0]+x,c[1]+y,c[2]+h))
    for i in range(len(rings)-1):
        for j in range(n):
            a=i*n+j;b=i*n+(j+1)%n
            faces.append((a,b,b+n,a+n))
    faces.extend((tuple(reversed(range(n))),tuple(range(len(v)-n,len(v)))))
    return obj(name,v,faces,m)

def pipe(name,points,r,m,n=14,closed=False):
    v=[];faces=[];p=list(map(Vector,points))
    for i,c in enumerate(p):
        d=(p[(i+1)%len(p)]-p[(i-1)%len(p)] if closed else p[min(i+1,len(p)-1)]-p[max(0,i-1)]).normalized()
        east=Vector((0,1,0))
        if abs(d.dot(east))>.99:east=Vector((1,0,0))
        x=d.cross(east).normalized();y=d.cross(x).normalized()
        v.extend(tuple(c+r*(x*cos(j*tau/n)+y*sin(j*tau/n))) for j in range(n))
    for i in range(len(p) if closed else len(p)-1):
        k=(i+1)%len(p)
        for j in range(n):
            a=(j+1)%n
            faces.append((i*n+j,i*n+a,k*n+a,k*n+j))
    if not closed:faces.extend((tuple(reversed(range(n))),tuple(range(len(v)-n,len(v)))))
    return obj(name,v,faces,m)

def bezel(name,x,y,z,r,w,m):
    return pipe(name,[(x+r*cos(k*tau/40),y,z+r*sin(k*tau/40)) for k in range(40)],w,m,12,True)

def plaque(name,x,y,z,w,h):
    uv=[(-1,-.80),(-.84,-1),(.84,-1),(1,-.8),(1,.8),(.84,1),(-.84,1),(-1,.8)]
    v=[(x+i*w/2,y+d,z+j*h/2) for d in (-.055,.055) for i,j in uv]
    f=[tuple(range(8)),tuple(reversed(range(8,16)))]+[(i,i+8,(i+1)%8+8,(i+1)%8) for i in range(8)]
    o=obj(name,v,f,frame)
    b=o.modifiers.new('Rolled mounting edge','BEVEL');b.width=.023;b.segments=3
    o.modifiers.new('Crisp weighted face normals','WEIGHTED_NORMAL')
    for q in (-1,1):
        for s in (-1,1):
            turned('Hex mounting head',(x+q*w*.39,y-.052,z+s*h*.39),
                [(0,.042),(.014,.045),(.024,.037)],bronze,6,True)

def enamel_tag(name,x,z,y,w=.24):
    # Layered silhouette studs, no UV-text labels baked into the mesh.
    for i,fraction in enumerate((1,.72,.44)):
        l=w*fraction
        pipe(name,[(x-l/2,y,z-.031*i),(x+l/2,y,z-.031*i)],.011,enamel,8)

def strainer():
    plaque('Wall casting for duplex salt strainers',0,.040,1.02,1.72,1.76)
    for q in (-1,1):
        x=q*.394
        turned('Spun oxidation chamber',(x,-.244,0),[(.322,.095),(.37,.15),(.45,.224),(.548,.249),
           (.943,.249),(1.045,.218),(1.112,.156),(1.176,.121)],salt)
        turned('Black gasket strip',(x,-.244,0),[(1.052,.221),(1.083,.223),(1.109,.208)],steel)
        turned('Bolted bronze bonnet',(x,-.244,0),[(1.101,.206),(1.139,.224),(1.167,.215),(1.208,.149),
           (1.243,.122),(1.263,.092)],bronze)
        for i in range(8):
            a=i*tau/8
            turned('Bonnet stud',(x+.188*cos(a),-.244+.188*sin(a),1.152),
                 [(0,.019),(.019,.021),(.029,.015)],steel,6)
        for z in (.533,.909):
            turned('Rolled copper lock band',(x,-.244,z),[(0,.242),(.012,.258),(.046,.259),(.060,.247)],copper)
        for i in range(9):
            a=pi*1.06+i*pi*.88/8
            pipe('Case casting flute',[(x+.246*cos(a),-.244+.246*sin(a),.625),
                (x+.247*cos(a),-.244+.247*sin(a),.704),
                (x+.245*cos(a),-.244+.245*sin(a),.818)],.014,bronze,8)
        path=[(x,-.247,1.247),(x,-.247,1.443)]+[(q*(.237+.157*cos(i*pi/20)),-.247,1.443+.157*sin(i*pi/20)) for i in range(1,11)]+[(0,-.247,1.60)]
        pipe('Sweep-bent thin-wall inlet',path,.077,copper,20)
        turned('Union collar',(x,-.245,1.265),[(0,.110),(.074,.110),(.087,.097)],bronze,12)
        turned('Amber status jewel',(x,-.511,.792),[(0,.062),(.014,.06),(.018,.049)],steel,22,True)
        turned('Recessed amber jewel',(x,-.531,.792),[(0,.038),(.016,.037),(.020,.023)],light,22,True)
        enamel_tag('Fired enamel stripes',x,.677,-.496,.14)
    turned('Center inlet neck',(0,-.247,1.54),[(0,.095),(.08,.10),(.20,.10),(.213,.082)],bronze,14)

def manifold():
    plaque('Gauge station mounting plate',0,.041,1.206,1.17,1.53)
    for q in (-1,1):
        x=q*.385
        path=[(x,-.210,.59),(x,-.210,1.23)]+[(q*(.225+.160*cos(k*pi/20)),-.210,1.23+.160*sin(k*pi/20)) for k in range(1,11)]+[(0,-.210,1.39)]
        pipe('Crossover manifold copper tube',path,.056,copper,20)
        for z in (.70,.94):
            turned('Manifold compression gland',(x,-.21,z),[(0,.084),(.079,.084),(.092,.071)],bronze,8)
    z=1.39
    turned('Rolled gauge body',(0,-.173,z),[(0,.18),(.08,.233),(.136,.248),(.175,.247),(.185,.231)],frame,40,True)
    turned('Recessed fired gauge face',(0,-.353,z),[(0,.207),(.012,.210),(.016,.203)],enamel,40,True)
    bezel('Thick bronze gauge rim',0,-.379,z,.225,.026,bronze)
    for i in range(13):
        a=pi*1.18-i*tau*.72/12
        pipe('Hand stamped tick',[(cos(a)*.165,-.378,z+sin(a)*.165),(cos(a)*.195,-.378,z+sin(a)*.195)],
             .005 if i%3 else .008,mark,8)
    pipe('Offset blue gauge needle',[(-.039,-.388,z-.016),(0,-.391,z),(.108,-.389,z+.108)],.011,salt,10)
    turned('Needle rivet',(0,-.390,z),[(0,.028),(.012,.028),(.016,.02)],bronze,18,True)
    for q in (-1,1):
        x=q*.26
        turned('Sight-glass copper gland',(x,-.244,.87),[(0,.061),(.071,.061)],bronze,16)
        turned('Liquid depth sight glass',(x,-.244,.918),[(0,.038),(.24,.038)],jade,20)
        turned('Upper sight-glass socket',(x,-.244,1.133),[(0,.059),(.073,.059)],bronze,16)
        for zd in (.95,1.01,1.07):
            pipe('Sight glass etched scale',[(x-.021,-.282,zd),(x+.021,-.282,zd)],.006,enamel,8)
    bezel('Drain handwheel',0,-.312,.714,.093,.018,copper)
    for i in range(3):
        a=i*tau/3
        pipe('Drain handwheel spoke',[(0,-.317,.714),(.089*cos(a),-.317,.714+.089*sin(a))],.011,bronze,8)
    turned('Drain valve boss',(0,-.181,.714),[(0,.052),(.138,.055),(.163,.041)],bronze,8,True)

def batch_by_material():
    groups={}
    for o in list(bpy.context.scene.objects):
        bpy.context.view_layer.objects.active=o
        for modifier in list(o.modifiers):
            bpy.ops.object.modifier_apply(modifier=modifier.name)
        m=o.data.materials[0]
        groups.setdefault(m.name,[]).append(o)
    for name,group in groups.items():
        bpy.ops.object.select_all(action='DESELECT')
        for o in group:o.select_set(True)
        bpy.context.view_layer.objects.active=group[0]
        if len(group)>1:bpy.ops.object.join()
        bpy.context.object.name=name

def render(name):
    # Render the exported geometry with a neutral studio setup.
    bpy.ops.object.camera_add(location=(2.5,-6,2.2))
    s=bpy.context.scene;s.camera=bpy.context.object
    s.camera.rotation_euler=(Vector((0,0,1.0))-s.camera.location).to_track_quat('-Z','Y').to_euler()
    s.camera.data.type='ORTHO';s.camera.data.ortho_scale=2.58
    for p,power,color,size in [((-3,-4,4),460,(1,.83,.65),3.5),((3,-1,3),390,(.64,.85,1),3),
          ((0,1.8,3),580,(.76,.99,1),2.5)]:
        bpy.ops.object.light_add(type='AREA',location=p)
        o=bpy.context.object;o.data.energy=power;o.data.color=color;o.data.shape='DISK';o.data.size=size
        o.rotation_euler=(Vector((0,0,1))-o.location).to_track_quat('-Z','Y').to_euler()
    world=bpy.data.worlds.new('Slate studio');world.use_nodes=True
    world.node_tree.nodes['Background'].inputs[0].default_value=(.09,.124,.14,1)
    world.node_tree.nodes['Background'].inputs[1].default_value=.6
    s.world=world;s.render.engine='CYCLES';s.cycles.samples=36;s.cycles.use_denoising=False
    s.render.resolution_x=600;s.render.resolution_y=670;s.render.resolution_percentage=100
    folder=Path(sys.argv[sys.argv.index('--')+2]);folder.mkdir(parents=True,exist_ok=True)
    s.render.filepath=str(folder/(name+'.png'));bpy.ops.render.render(write_still=True)

for name,fn in [('duplex-strainer',strainer),('gauge-manifold',manifold)]:
    bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
    fn()
    batch_by_material()
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.export_scene.gltf(filepath=str(out/(name+'.glb')),export_format='GLB',use_selection=True,export_apply=True)
    if len(sys.argv)>sys.argv.index('--')+2:render(name)
