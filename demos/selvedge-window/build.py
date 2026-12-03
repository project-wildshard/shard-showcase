"""Blender 4+: rebuild both Selvedge Window catalogue meshes without external inputs."""
import bpy, sys, math, random, zlib, struct, tempfile
from pathlib import Path
from mathutils import Vector
from math import pi, sin, cos
OUT=Path(sys.argv[sys.argv.index('--')+1])
OUT.mkdir(exist_ok=True,parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
rng=random.Random(485)
def mat(name,c,r=.65,m=0):
    a=bpy.data.materials.new(name); a.diffuse_color=(*c,1);a.use_nodes=True
    d=a.node_tree.nodes.get("Principled BSDF")
    for key,val in [('Base Color',(*c,1)),('Roughness',r),('Metallic',m)]:d.inputs[key].default_value=val
    return a
ash=mat('Fumed white oak',(.20,.104,.053),.75)
end=mat('Fresh end grain',(.40,.235,.106),.73)
stain=mat('Oxide red',(.224,.081,.055),.62)
aged=mat('Forged charcoal',(.093,.096,.086),.53,.61)
bronze=mat('Brushed brass',(.44,.25,.098),.47,.71)
wash=mat('Copper verdigris',(.113,.268,.22),.59,.52)
dyes=[mat(n,c,.82) for n,c in [('Indigo',(.055,.148,.179)),('Ochre',(.54,.300,.086)),('Madder',(.37,.089,.079)),('Rust',(.375,.19,.081)),('Ivory',(.615,.528,.365)),('Blue flax',(.212,.317,.351)),('Shadow weave',(.055,.070,.066)),('Raspberry',(.29,.124,.156))]]
ink=mat('Ink black',(.032,.028,.023),.91)
sport=mat('Cord',(.47,.364,.229),.92)
def bitmap(name,w,h,rows):
    def chunk(tag,data):return struct.pack('>I',len(data))+tag+data+struct.pack('>I',zlib.crc32(tag+data)&0xffffffff)
    data=b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>2I5B',w,h,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(rows,8))+chunk(b'IEND',b'')
    with tempfile.TemporaryDirectory() as tmp:
        p=Path(tmp)/(name+'.png');p.write_bytes(data)
        image=bpy.data.images.load(str(p));image.name=name;image.pack()
    return image
def threadmap(kind):
    # Different weave and motif per hanging, with narrow actual selvedges.
    mid=[(64,102,105),(127,63,62),(123,146,156)][kind]
    hi=[(211,190,144),(195,152,87),(207,195,165)][kind]
    second=[(120,150,146),(173,112,86),(153,97,86)][kind]
    W,H=176,240;rows=bytearray()
    r=random.Random(593+kind*25)
    for i in range(H):
        rows.append(0)
        v=i/(H-1)
        for j in range(W):
            u=j/(W-1); x=u-.50;y=v-.50
            b=min(u,1-u)
            color=mid
            if .025<b<.032 or .101<b<.116 or .872<v<.879 or .924<v<.941:color=hi
            if .045<b<.087:
                chain=abs(sin(v*27*pi))*.5+.10
                q=abs((b-.066)/.021)
                color=hi if q<chain else second
            if .124<u<.876 and .097<v<.843:
                if kind==0:
                    stem=.117*sin((v-.135)*pi*4.3)
                    bands=[(.41+stem,.18,.66),(.59-stem,.37,.79)]
                    for k,(cx,l,h) in enumerate(bands):
                        if l<v<h and abs(u-cx)<.009:color=second
                        for m in range(5):
                            vy=l+.042+m*.075;dx=u-(.41 if k==0 else .59)-((1 if k==0 else -1)*.117*sin((vy-.135)*pi*4.3))
                            dy=v-vy
                            lead=(-1 if (m+k)%2 else 1)
                            qx=lead*dx
                            if ((qx-.028)/.045)**2+((dy-.37*qx)/.016)**2<1:color=hi
                elif kind==1:
                    rad=abs(x)/.32+abs(y)/.32
                    if .934<rad<1.006 or .78<rad<.802 or .28<rad<.31:color=hi
                    if rad<.77 and abs(x*y+(sin(x*21)*.007))<.0044:color=second
                    if ((abs(x)<.013 and .1<abs(y)<.235) or (abs(y)<.012 and abs(x)<.18)):color=hi
                else:
                    for k in range(9):
                        uy=.716-k*.064; ax=abs(x)
                        if ax<.291 and abs(v-uy-.132*ax)<.007:
                            color=second if k%2 else hi
                        if .011<abs(ax-.313)<.013 and abs(v-uy)<.007:color=hi
            # Long and short alternating interlace plus fine yarn grain.
            weave=.98+.041*cos(j*pi*.76)*cos(i*pi*.84)+.041*sin(j*2.12+i*.30)+.04*(r.random()-.5)
            rows.extend(max(0,min(255,round(p*weave))) for p in color)
    m=mat('Woven panel '+str(kind+1),(1,1,1),.81)
    t=m.node_tree.nodes.new('ShaderNodeTexImage');t.image=bitmap('panel-weave-'+str(kind+1),W,H,rows)
    m.node_tree.links.new(t.outputs['Color'],m.node_tree.nodes.get('Principled BSDF').inputs['Base Color'])
    return m
woven=[threadmap(i) for i in range(3)]
def attach(o,ma):
    o.data.materials.append(ma);return o
def box(name,p,dim,ma,bev=.019,theta=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=p,rotation=(0,0,theta))
    o=bpy.context.object;o.name=name;o.dimensions=dim
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bev:
        b=o.modifiers.new('Worn rounded edges','BEVEL');b.width=bev;b.segments=2
        n=o.modifiers.new('Face-weighted normals','WEIGHTED_NORMAL');n.keep_sharp=True
    return attach(o,ma)
def cyl(name,a,b,r,ma,n=14,rt=None):
    a,b=Vector(a),Vector(b)
    bpy.ops.mesh.primitive_cone_add(vertices=n,radius1=r,radius2=rt if rt is not None else r,depth=(b-a).length,location=(a+b)/2)
    o=bpy.context.object;o.name=name;o.rotation_mode='QUATERNION';o.rotation_quaternion=(b-a).to_track_quat('Z','Y')
    for p in o.data.polygons:p.use_smooth=len(p.vertices)==4
    return attach(o,ma)
def tor(name,r,minor,p,ma,axis=(0,0,1),n=32):
    bpy.ops.mesh.primitive_torus_add(major_segments=n,minor_segments=8,location=p,major_radius=r,minor_radius=minor)
    o=bpy.context.object;o.name=name;o.rotation_mode='QUATERNION';o.rotation_quaternion=Vector(axis).to_track_quat('Z','Y')
    for p in o.data.polygons:p.use_smooth=True
    return attach(o,ma)
def mesh(name,vs,faces,ms,idx=None):
    g=bpy.data.meshes.new(name);g.from_pydata(vs,[],faces);g.update()
    o=bpy.data.objects.new(name,g);bpy.context.collection.objects.link(o)
    for a in ms:g.materials.append(a)
    for p in g.polygons:
        p.use_smooth=True
        if idx:p.material_index=idx[p.index]
    return o
def tube(name,pts,rad,ma,n=8):
    P=list(map(Vector,pts));vs=[];fs=[]
    for i,p in enumerate(P):
        ax=(P[min(len(P)-1,i+1)]-P[max(0,i-1)]).normalized()
        u=ax.cross(Vector((1,0,0)))
        if u.length<.002:u=ax.cross(Vector((0,1,0)))
        u.normalize();v=ax.cross(u).normalized()
        for j in range(n):vs.append(p+rad*(cos(j*2*pi/n)*u+sin(j*2*pi/n)*v))
        if i:
            for j in range(n):
                a=(i-1)*n+j;b=(i-1)*n+(j+1)%n
                fs.append((a,b,b+n,a+n))
    fs.extend((tuple(reversed(range(n))),tuple(range((len(P)-1)*n,len(P)*n))))
    return mesh(name,vs,fs,[ma])
def catmull(ps,subs=4):
    p=list(map(Vector,ps));out=[]
    for i in range(len(p)-1):
        a,b,c,d=p[max(0,i-1)],p[i],p[i+1],p[min(len(p)-1,i+2)]
        for q in range(subs):
            t=q/subs;out.append((2*b+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3)/2)
    return [*out,p[-1]]
def textile(name,cx,top,y,w,L,base,border,phase=0):
    # Continuous weave geometry with folded hem and different weight across the drape.
    U,V=30,28;vs=[];fs=[]
    for j in range(V+1):
        v=j/V
        for i in range(U+1):
            u=i/U
            x=cx+(u-.5)*w*(1-.032*sin(v*pi))+.021*v*sin(u*5+phase)
            d=.042*sin(u*4.4*pi+v*4.9+phase)*(.22+.78*sin(v*pi*.74))+.018*cos(u*14+v*10)
            yy=y-.108*sin(v*pi*.95)+d+.04*v*v*sin(u*3+phase)
            z=top-L*v+.037*v**5*cos(u*pi*2.5+phase)+.005*sin(u*16+v*5)
            vs.append((x,yy,z))
            if i and j:
                a=j*(U+1)+i;fs.append((a-U-2,a-U-1,a,a-1))
    o=mesh(name,vs,fs,[woven[round(phase/1.2)]])
    uv=o.data.uv_layers.new(name='UVMap')
    for loop in o.data.loops:
        i=loop.vertex_index
        uv.data[loop.index].uv=(i%(U+1)/U,1-i//(U+1)/V)
    so=o.modifiers.new('Wool edge thickness','SOLIDIFY');so.thickness=.0035
    for j in range(17):
        a=vs[V*(U+1)+round(j*U/16)];b=(a[0]+.007*sin(j*2.4),a[1]+.008*sin(j),a[2]-.028-.011*cos(j*1.8))
        cyl('Knotted fringe',a,b,.0042,dyes[border],5,.0021)
def rack():
    for x in [-1.16,1.16]:
        box('Ash foot', (x,0,.06),(.33,.58,.12),ash,.045)
        cyl('Tapered turned upright',(x,0,.07),(x,0,2.10),.082,ash,16,.052)
        for z in [.24,1.86]:
            cyl('End collar',(x,0,z-.041),(x,0,z+.041),.086,bronze,16)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=8,radius=.087,location=(x,0,2.14));attach(bpy.context.object,bronze)
        cyl('Side tie',(x,.14,.21),(x,-.265,.12),.034,aged,10)
    ps=[]
    for k in range(30):
        t=k/29;x=(t-.5)*2.32
        ps.append((x,0,1.90+.25*sin(pi*t)**.77))
    tube('Bent ash hanging bow',ps,.057,ash,10)
    cyl('Lower stretcher',(-1.14,0,.27),(1.14,0,.27),.042,aged,12)
    for j,(x,z,w,L,c,h) in enumerate([(-.73,1.98,.67,1.28,0,4),(.015,2.11,.74,1.56,2,1),(.755,1.98,.61,1.13,5,4)]):
        textile('Woven hanging '+str(j+1),x,z,-.055,w,L,c,h,j*1.2)
        for a in [x-w*.40,x+w*.40]:tor('Drapery ring',.061,.011,(a,-.01,z+.017),bronze,(1,0,0),16)
    for x in [-.94,.94]:
        for y in [-.129,.129]:cyl('Face pin',(x,y,.29),(x,y,.333),.022,bronze,8)
def roll(n,cx,y,z,L,r,a,m):
    # Winding levels and inner core give the bolt honest end geometry.
    d=Vector((cos(a),sin(a),.04*sin(n+1))).normalized()
    c=Vector((cx,y,z));lo,hi=c-d*L/2,c+d*L/2
    cyl('Wound textile bolt',lo,hi,r,dyes[m],22)
    for j,f in enumerate([.28,.49,.75,.90]):
        for s,p in [(-1,lo),(1,hi)]:tor('Wound textile edge',r*f,.0065,p+d*s*.007,dyes[(m+(1 if j%2 else 4))%len(dyes)],d,20)
    cyl('Cut cardboard core',lo-d*.013,hi+d*.013,r*.18,end,16)
    for t in [-.28,.28]:
        c2=c+d*(L*t);cyl('Bolt twine',c2-d*.012,c2+d*.012,r+.006,sport,22)
def handcart():
    for x in [-.53,.53]:
        box('Ash side rail',(x,0,.485),(.095,1.31,.105),stain,.017)
        box('Rail spring bracket',(x,-.12,.333),(.072,.32,.068),aged)
        box('End cap',(x,.58,.49),(.124,.070,.135),aged)
    for i in range(9):box('Cart deck',(-.475+i*.119,0,.519),(.109,1.16,.052),ash if i%3 else end,.008)
    for y in [-.52,.52]:
        box('Bench tie',(0,y,.417),(1.10,.079,.080),ash)
    cyl('Through axle',(-.77,-.17,.33),(.77,-.17,.33),.051,aged)
    for x in [-.659,.659]:
        c=Vector((x,-.17,.33))
        tor('Hard iron tire',.294,.035,c,aged,(1,0,0))
        tor('Ash felloe',.252,.033,c,stain,(1,0,0))
        a,b=c+Vector((-.059,0,0)),c+Vector((.059,0,0));cyl('Turned hub',a,b,.086,bronze,16)
        for j in range(10):
            angle=j*2*pi/10
            d=Vector((0,cos(angle),sin(angle)));cyl('Wheel spoke',c+d*.055,c+d*.245,.021,ash,7,.016)
        for j in range(8):
            a=j*pi/4;v=c+Vector((0,.287*cos(a),.287*sin(a)));cyl('Tire rivet',v-Vector((.027,0,0)),v+Vector((.027,0,0)),.011,bronze,7)
    for x in [-.47,.47]:cyl('Loading foot',(x,.43,.022),(x,.52,.417),.037,aged,10,.049)
    path=catmull([(-.42,.54,.48),(-.43,.68,.54),(-.39,.84,.76),(-.32,.90,.923),(0,.94,.967),(.32,.9,.923),(.39,.84,.76),(.43,.68,.54),(.42,.54,.48)])
    tube('Swan-neck cart pull',path,.036,aged)
    for a in [-.44,.44]:
        for y in [-.35,.18]:cyl('Bolt retaining post',(a,y,.49),(a,y,.79),.024,aged,9)
    rolls=[(-.068,-.37,.657,.91,.115,.07,0),(.04,-.132,.681,.93,.139,-.08,4),(.022,.135,.667,.92,.124,.02,2),(-.052,.391,.644,.86,.10,.06,1),(-.012,-.143,.897,.77,.084,.091,5),(.008,.086,.866,.71,.099,-.109,7)]
    for n,vals in enumerate(rolls):roll(n,*vals)
    for x in [-.42,.34]:
        for y in [-.37,.35]:
            cyl('Retaining eye',(x,y,.54),(x,y,.65),.037,bronze,10,.027)
def wipe():
    for o in list(bpy.data.objects):bpy.data.objects.remove(o,do_unlink=True)
def export(n):
    bpy.ops.object.select_all(action='DESELECT')
    meshes=[o for o in bpy.context.scene.objects if o.type=='MESH']
    for o in meshes:
        bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
        for md in list(o.modifiers):bpy.ops.object.modifier_apply(modifier=md.name)
    bpy.ops.object.select_all(action='SELECT');bpy.context.view_layer.objects.active=meshes[0]
    bpy.ops.object.join();o=bpy.context.object;o.name=n
    bpy.context.scene.cursor.location=(0,0,0);bpy.ops.object.origin_set(type='ORIGIN_CURSOR')
    p=OUT/(n+'.glb')
    bpy.ops.export_scene.gltf(filepath=str(p),export_format='GLB',use_selection=True,export_materials='EXPORT')
    print(n,p.stat().st_size,'bytes',len(o.data.polygons),'polygons')
rack();export('wsc-module-103-selvedge-ash-drape-display');wipe()
handcart();export('wsc-prop-162-selvedge-textile-handcart')
