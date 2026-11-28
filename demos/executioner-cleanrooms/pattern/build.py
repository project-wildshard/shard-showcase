import bpy, math, os, sys
from mathutils import Vector
from math import sin, cos, pi

ARGS=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
OUT=os.path.abspath(ARGS[ARGS.index('--out')+1] if '--out' in ARGS else os.path.join(os.path.dirname(__file__),'attempt.glb'))
RENDER=os.path.abspath(os.path.join(os.path.dirname(__file__),'pattern-beauty.png'))
# Fully original procedural sculptural costume study. Dimensions in metres, front faces -Y.
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
for datablocks in (bpy.data.meshes,bpy.data.curves,bpy.data.materials,bpy.data.cameras,bpy.data.lights):
    pass

def mat(name,color,metal=0,rough=.6):
    m=bpy.data.materials.new(name); m.diffuse_color=(*color,1); m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF'); p.inputs['Base Color'].default_value=(*color,1); p.inputs['Metallic'].default_value=metal; p.inputs['Roughness'].default_value=rough
    return m
iron=mat('Forged iron | cold charcoal',(.079,.096,.111),.80,.48)
edge=mat('Hammer-bright iron edges',(.212,.236,.253),.83,.39)
bronze=mat('Blackened brass fasteners',(.236,.125,.057),.74,.48)
cloth=mat('Rust-dyed wool | body',(.15,.035,.018),0,.92)
cloth_hi=mat('Rust wool | faded selvedge',(.28,.075,.032),0,.88)
cloth_dark=mat('Woven umber',(.085,.052,.036),0,.9)
leather=mat('Oiled leather',(.13,.065,.033),.06,.54)
ceramic=mat('Pale fired ceramic',(.57,.53,.447),.11,.47)
shadow=mat('Mask vent shadow',(.045,.050,.051),.42,.4)
gorget=mat('Tempered gorget | black oxide',(.044,.049,.052),.62,.78)
sole=mat('Boot leather',(.09,.068,.052),.08,.62)

def mesh_obj(name, verts, faces, material, bone=None):
    me=bpy.data.meshes.new(name+'Mesh'); me.from_pydata(verts,[],faces); me.materials.append(material); me.update()
    ob=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(ob)
    if bone: bind(ob,bone)
    return ob
ARM=None
BINDINGS=[]
BONE_MAP={'upper_arm.L':'upperL','forearm.L':'foreL','hand.L':'handL','thigh.L':'thighL','shin.L':'shinL','foot.L':'footL','upper_arm.R':'upperR','forearm.R':'foreR','hand.R':'handR','thigh.R':'thighR','shin.R':'shinR','foot.R':'footR','root':'root','pelvis':'pelvis','chest':'chest','neck':'neck','head':'head'}
def bind(ob,bone):
    BINDINGS.append((ob,BONE_MAP.get(bone,bone)))

def uv(name,loc,scale,material,bone,seg=24,rings=16):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=rings,location=loc); o=bpy.context.object; o.name=name; o.scale=scale; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.data.materials.append(material); [setattr(p,'use_smooth',True) for p in o.data.polygons]; bind(o,bone); return o

def bevel_box(name,loc,scale,material,bone,bevel=.04,rotation=None):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc); o=bpy.context.object; o.name=name; o.dimensions=scale; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if rotation:o.rotation_euler=rotation
    o.data.materials.append(material); b=o.modifiers.new('Soft forged edges','BEVEL'); b.width=bevel;b.segments=3
    n=o.modifiers.new('Weighted corner normals','WEIGHTED_NORMAL');bind(o,bone);return o

def rod(name,a,b,r,material,bone,vertices=16,r2=None):
    a,b=Vector(a),Vector(b); d=b-a
    bpy.ops.mesh.primitive_cone_add(vertices=vertices, radius1=r, radius2=r if r2 is None else r2, depth=d.length, location=(a+b)/2)
    o=bpy.context.object;o.name=name;o.rotation_mode='QUATERNION';o.rotation_quaternion=d.to_track_quat('Z','Y');o.data.materials.append(material);be=o.modifiers.new('Forged edge glint','BEVEL');be.width=.012;be.segments=2;bind(o,bone);return o

def torso_volume(name,sections,material,bone,sides=32):
    # Tailored ring-loft with shaped waist and taper; deliberately not a primitive ball.
    verts=[]
    for z,rx,ry,yc in sections:
        for i in range(sides):
            a=2*pi*i/sides
            verts.append((rx*cos(a),yc+ry*sin(a),z))
    faces=[]
    for j in range(len(sections)-1):
        for i in range(sides):
            a=j*sides+i;b=j*sides+(i+1)%sides
            faces.append((a,b,b+sides,a+sides))
    faces.append(tuple(range(sides-1,-1,-1)))
    faces.append(tuple((len(sections)-1)*sides+i for i in range(sides)))
    ob=mesh_obj(name,verts,faces,material,bone)
    for p in ob.data.polygons:p.use_smooth=True
    bevel=ob.modifiers.new('Soft cloth underlayer silhouette','SUBSURF');bevel.levels=1;bevel.render_levels=1
    return ob

def flat_strap(name,points,width,material,bone,thickness=.012):
    pts=[Vector(p) for p in points]; verts=[]
    for i,p in enumerate(pts):
        tang=(pts[min(i+1,len(pts)-1)]-pts[max(0,i-1)]).normalized()
        side=Vector((-tang.z,0,tang.x)).normalized()*width/2
        verts.extend([tuple(p-side),tuple(p+side)])
    faces=[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(pts)-1)]
    ob=mesh_obj(name,verts,faces,material,bone); solid=ob.modifiers.new('Leather strap thickness','SOLIDIFY');solid.thickness=thickness
    bevel=ob.modifiers.new('Soft leather strap edges','BEVEL');bevel.width=.008;bevel.segments=2
    return ob

def surface_panel(name, upper, lower, width_top, width_bottom, material, bone, folds=5, rows=16, cols=18, asym=0):
    # panel is built in 3D with deliberately articulated selvage, cross-grain folds and weighted hems
    U=Vector(upper); L=Vector(lower); axis=L-U; across=Vector((1,0,0)); verts=[]
    for j in range(rows+1):
        t=j/rows; center=U+axis*t; w=width_top*(1-t)+width_bottom*t
        for i in range(cols+1):
            u=i/cols*2-1
            pleat=(.018*sin((u+1)*pi*folds/2 + .7*t)+.008*sin((u+1)*pi*folds*1.7-2*t))*(sin(pi*t)**.55)
            # cloth falls forward in a soft arc and curls toward the side edges
            y=0.045*sin(pi*t)+.035*abs(u)**1.8 + pleat + asym*.018*u
            z=center.z - .025*(u*u)*t
            x=center.x+u*w/2
            verts.append((x,center.y+y,z))
    faces=[]
    for j in range(rows):
        for i in range(cols):
            k=j*(cols+1)+i; faces.append((k,k+1,k+cols+2,k+cols+1))
    ob=mesh_obj(name,verts,faces,material,bone)
    s=ob.modifiers.new('Wool thickness','SOLIDIFY');s.thickness=.014;s.offset=0
    # Densely sampled cut patterns already resolve the authored folds.
    # Smooth the evaluated shell without globally subdividing hidden backs and rims.
    relaxed=ob.modifiers.new('Relax pattern folds','SMOOTH');relaxed.factor=.17;relaxed.iterations=2
    # seam piping follows both long edges, plus a doubled stitched hem
    for side in [-1,1]:
        pts=[]
        for j in range(rows+1):
            t=j/rows; u=side*.94; center=U+axis*t; w=width_top*(1-t)+width_bottom*t
            y=.045*sin(pi*t)+.035*abs(u)**1.8+.018*sin((u+1)*pi*folds/2+.7*t)*(sin(pi*t)**.55)+asym*.018*u
            pts.append((center.x+u*w/2,center.y+y-.006,center.z-.025*u*u*t))
        curve_line(name+' | selvedge',pts,.004,cloth_hi,bone)
    hem=[]
    for i in range(cols+1):
        u=i/cols*2-1; t=1; w=width_bottom; y=.035*abs(u)**1.8+asym*.018*u
        hem.append((L.x+u*w/2,L.y+y-.006,L.z-.025*u*u))
    curve_line(name+' | double-stitched hem',hem,.005,cloth_hi,bone)
    return ob

def curve_line(name,pts,thick,material,bone):
    cu=bpy.data.curves.new(name,'CURVE');cu.dimensions='3D';cu.resolution_u=1;cu.bevel_depth=thick;cu.bevel_resolution=2
    sp=cu.splines.new('POLY');sp.points.add(len(pts)-1)
    for p,co in zip(sp.points,pts):p.co=(*co,1)
    o=bpy.data.objects.new(name,cu);bpy.context.collection.objects.link(o);o.data.materials.append(material)
    bpy.context.view_layer.objects.active=o;o.select_set(True);bpy.ops.object.convert(target='MESH');o=bpy.context.object;o.select_set(False);bind(o,bone);return o

def lasted_boot(side,sign):
    # The profiles are sections perpendicular to the last, not overlapping ellipsoids.
    sections=[(.108,.045,.107,.034),(.082,.061,.186,.024),(.030,.068,.207,.024),(-.025,.070,.167,.023),(-.083,.083,.114,.022),(-.152,.086,.089,.022),(-.205,.071,.077,.023),(-.233,.046,.062,.029),(-.240,.010,.052,.036)]
    def sweep(name,rings,material):
        n=24;verts=[];faces=[]
        for y,w,top,base in rings:
            mid=base+(top-base)*.33
            for j in range(n):
                a=j/n*2*pi;power=.68 if sin(a)>0 else .23
                dz=(top-mid if sin(a)>0 else mid-base)*(1 if sin(a)>0 else -1)*abs(sin(a))**power
                verts.append((sign*.15+w*cos(a),y,mid+dz))
        for k in range(len(rings)-1):
            for j in range(n):
                faces.append((k*n+j,k*n+(j+1)%n,(k+1)*n+(j+1)%n,(k+1)*n+j))
        faces.append(tuple(reversed(range(n))))
        faces.append(tuple(range((len(rings)-1)*n,len(rings))))
        return mesh_obj(name,verts,faces,material,'foot.'+side)
    sweep('Boot | continuous leather last '+side,sections,leather)
    sweep('Boot | narrow stacked sole '+side,[(y,w+.004,base+.013,.0017 if abs(y)<.19 else .0057) for y,w,_zt,base in sections],sole)
    curve_line('Boot | instep seam '+side,[(sign*.15+x,-.081,.113-max(0,abs(x)-.014)*.52) for x in [-.067,-.049,-.03,0,.03,.049,.067]],.0025,cloth_hi,'foot.'+side)

def formed_greave(side,sign):
    # A noncircular, open-backed shell follows the front of the shin.
    rings=[(.228,.056,-.109,.043),(.263,.062,-.117,.050),(.343,.065,-.134,.057),(.443,.079,-.145,.058),(.510,.083,-.148,.059),(.533,.068,-.143,.048)]
    n=24;v=[];faces=[]
    for z,w,front,sweep in rings:
        for j in range(n+1):
            u=j/n*2-1
            v.append((sign*.142+w*u,front+sweep*u*u-.008*(1-abs(u))**4,z+.009*u*u))
    for k in range(len(rings)-1):
        for j in range(n):
            b=k*(n+1)+j
            faces.append((b,b+1,b+n+2,b+n+1))
    o=mesh_obj('Greave | fitted front shell '+side,v,faces,iron,'shin.'+side)
    shell=o.modifiers.new('Drawn plate thickness','SOLIDIFY');shell.thickness=.008;shell.offset=-1
    bevel=o.modifiers.new('Rolled edge','BEVEL');bevel.width=.0025;bevel.segments=2
    for index,name in [(0,'outside'),(n,'inside')]:
        pts=[v[k*(n+1)+index] for k in range(len(rings))]
        curve_line('Greave dark bound rim '+side+' '+name,pts,.0035,edge,'shin.'+side)

def hull_surface(name,rows,material,bone,steps=22):
    verts=[tuple(section(2*j/steps-1)) for section in rows for j in range(steps+1)]
    faces=[]
    for row in range(len(rows)-1):
        for j in range(steps):
            k=row*(steps+1)+j
            faces.append((k,k+1,k+steps+2,k+steps+1))
    o=mesh_obj(name,verts,faces,material,bone)
    for poly in o.data.polygons:poly.use_smooth=True
    solid=o.modifiers.new('Drawn plate thickness','SOLIDIFY');solid.thickness=.008;solid.offset=-1
    bevel=o.modifiers.new('Worked edge','BEVEL');bevel.width=.002;bevel.segments=2
    return o,verts[-(steps+1):]

def lamella(name,profile,material,bone):
    # Each drafted strip is cambered over the deltoid in the front/back
    # direction. Different overlaps at its ends preserve a readable lip.
    def section(x,y,z,depth,arch):
        return lambda u:(x-.012*u*u,y+depth*u,z-arch*u*u+.008*u)
    return hull_surface(name,[section(*row) for row in profile],material,bone)

def shaped_cuirass():
    profile=[(1.281,.111,-.171,.062,.005),(1.310,.142,-.192,.072,.014),
             (1.366,.172,-.216,.083,.014),(1.421,.191,-.225,.097,.012),
             (1.470,.194,-.217,.095,.014),(1.520,.167,-.198,.077,.012),
             (1.547,.119,-.178,.058,.004)]
    def row(z,w,y,camber,frown):
        return lambda u:(w*u,y+camber*u*u,z-frown*u*u+.008*u)
    _,top=hull_surface('Cuirass | continuous worked breast shell',[row(*v) for v in profile],iron,'chest',30)
    curve_line('Cuirass | rolled collar rim',top[1:-1:2],.0048,edge,'chest')
    for sign in [1,-1]:
        side=[row(*v)(sign*.90) for v in profile[1:-1]]
        curve_line('Cuirass | burnt side fold '+str(sign),[(x,y-.006,z) for x,y,z in side],.0034,edge,'chest')

# Original geometry is assembled before binding to the shared independent clean-room rig.
# Tailored base underlayer, modeled as connected soft tapered volumes.
torso_volume('Gambeson | sculpted waist-to-chest loft',[(1.02,.16,.105,.012),(1.13,.18,.115,.012),(1.25,.17,.112,.008),(1.34,.205,.13,.006),(1.46,.225,.135,.006),(1.54,.18,.115,.008)],cloth_dark,'chest')
torso_volume('Pelvis | fitted leather underlayer',[(.97,.155,.11,.02),(1.04,.18,.12,.015),(1.13,.17,.12,.012)],leather,'pelvis')
# Legs and arms: tapered individual lengths with visible cloth volume / anatomical softness.
for side,s in [('L',-1),('R',1)]:
    uv('Trouser thigh '+side,(s*.13,.02,.80),(.105,.12,.25),cloth_dark,'thigh.'+side)
    uv('Trouser knee '+side,(s*.14,-.005,.59),(.094,.11,.10),cloth,'shin.'+side)
    uv('Trouser calf '+side,(s*.145,.02,.39),(.078,.095,.22),cloth_dark,'shin.'+side)
    lasted_boot(side,s)
    formed_greave(side,s)
    uv('Knee cup '+side,(s*.14,-.096,.584),(.091,.048,.075),iron,'shin.'+side)
    curve_line('Knee raised rim '+side,[(s*.14+x,-.141+.010*abs(x)/.061,.617-.010*abs(x)/.061) for x in [-.061,-.044,-.027,0,.027,.044,.061]],.0045,edge,'shin.'+side)
    # sleeves and limbs
    uv('Sleeve upper '+side,(s*.315,.015,1.40),(.11,.12,.20),cloth_dark,'upper_arm.'+side)
    uv('Sleeve forearm '+side,(s*.407,.015,1.15),(.085,.09,.16),cloth,'forearm.'+side)
    uv('Glove palm '+side,(s*.43,-.010,.987),(.047,.057,.058),leather,'hand.'+side,20,12)
    for i,length in enumerate([.048,.060,.055,.043]):
        x=s*(.396+i*.020)
        a=(x,-.027,.962)
        b=(x+s*.006,-.042,.962-length*.62)
        c=(x+s*.009,-.058,.962-length)
        rod('Glove proximal digit '+side+str(i),a,b,.012,leather,'hand.'+side,8,.010)
        rod('Glove tucked fingertip '+side+str(i),b,c,.010,leather,'hand.'+side,8,.008)
        uv('Glove knuckle '+side+str(i),(x,-.039,.962),(.012,.011,.011),leather,'hand.'+side,10,8)
    rod('Glove thumb '+side,(s*.402,-.032,1.010),(s*.381,-.089,.971),.017,leather,'hand.'+side,10,.011)
    rod('Forearm vambrace '+side,(s*.40,-.07,1.30),(s*.43,-.07,1.07),.082,iron,'forearm.'+side,20,.070)
    curve_line('Vambrace raised rim '+side,[(s*.33,-.104,1.28),(s*.47,-.104,1.28)],.009,edge,'forearm.'+side)
    for i in range(3):
        uv('Vambrace rivet '+side+str(i),(s*(.36+.035*i),-.145,1.24),(.012,.009,.012),bronze,'forearm.'+side,12,8)
    if side=='R':
        uv('Pauldron under gambeson',(s*.26,.007,1.51),(.105,.092,.069),cloth_dark,'upper_arm.R')
        shelves=[
         [( .150,.004,1.578,.089,.035),(.202,.002,1.633,.116,.055),(.256,.003,1.647,.135,.084),(.303,.003,1.623,.135,.079),(.328,.008,1.594,.123,.063)],
         [( .241,.000,1.599,.115,.073),(.286,.005,1.619,.135,.084),(.326,.006,1.575,.132,.087),(.356,.009,1.532,.116,.076)],
         [( .285,.006,1.546,.114,.077),(.327,.006,1.566,.132,.084),(.368,.011,1.512,.123,.076),(.388,.016,1.475,.098,.055)],
        ]
        for i,profile in enumerate(shelves):
            _,lip=lamella('Forged full shoulder lames '+str(i),profile,iron,'upper_arm.R')
            curve_line('Worn rolled shoulder lip '+str(i),lip[1:-1:2],.0038,edge,'upper_arm.R')
        for x,y,z in [( .227,-.097,1.598),(.259,.111,1.575),(.332,-.101,1.530),(.363,.100,1.503)]:
            uv('Set brass shoulder rivet',(x,y,z),(.010,.008,.010),bronze,'upper_arm.R',12,8)
    else:
        # Keep one side textile. This asymmetric sleeved cap lies under
        # the hanging cut mantle instead of reading as a ball joint.
        uv('Capped felt sleeve',(s*.247,.007,1.509),(.092,.103,.071),cloth_dark,'upper_arm.L')
        surface_panel('Russet shoulder short flap',(-.220,-.115,1.574),(-.263,-.141,1.452),.154,.132,cloth,'upper_arm.L',folds=2,rows=8,cols=11,asym=-.6)

# Long narrow shoulder mantle in rust wool, layered like a cut ceremonial sash.
surface_panel('Rust shoulder mantle | left fall',(-.17,-.11,1.60),(-.34,-.065,1.17),.26,.21,cloth,'chest',folds=4,asym=-.3)
surface_panel('Rust shoulder mantle | right fall',(.12,-.11,1.60),(.29,-.07,1.25),.24,.19,cloth_hi,'chest',folds=5,asym=.2)
# Tailored waist belt + buckle with separate iron tongue.
curve_line('Waist belt front', [(-.20,-.146,1.10),(-.11,-.165,1.08),(0,-.17,1.075),(.11,-.165,1.08),(.20,-.146,1.10)],.026,leather,'pelvis')
bevel_box('Forged belt buckle',(0,-.196,1.085),(.09,.025,.07),bronze,'pelvis',.015)
bevel_box('Buckle inset',(0,-.212,1.085),(.045,.012,.028),iron,'pelvis',.006)
# Distinct patterned panels: asymmetrical split apron + two side tails, sculpted with fine repeated pleats.
surface_panel('Apron | central long split panel',(0,-.157,1.06),(0,-.10,.31),.23,.27,cloth,'pelvis',folds=7,rows=22,cols=22,asym=-.25)
surface_panel('Apron | left narrow panel',(-.13,-.10,1.05),(-.23,-.04,.42),.20,.18,cloth_hi,'pelvis',folds=5,asym=.4)
surface_panel('Apron | right swept tail',(.12,-.10,1.05),(.32,.02,.47),.18,.15,cloth,'pelvis',folds=6,asym=.65)
surface_panel('Coat | rear left split',(-.12,.12,1.08),(-.20,.16,.39),.22,.20,cloth_dark,'pelvis',folds=6,asym=-.35)
surface_panel('Coat | rear right split',(.11,.12,1.08),(.25,.16,.36),.23,.18,cloth,'pelvis',folds=5,asym=.45)
# Woven geometric seam motif: repeating diagonal lozenge stitches along apron face.
for k in range(7):
    z=.48+k*.075
    x=-.065 if k%2==0 else .065
    curve_line('Apron diamond stitch %02d'%k,[(x,-.183,z),(x+.035,-.183,z+.022),(x+.07,-.183,z),(x+.035,-.183,z-.022),(x,-.183,z)],.0025,cloth_hi,'pelvis')
# Fitted wool gambeson panels visible around and beneath the deliberately partial breastplate.
surface_panel('Gambeson | tailored front chest',(-.17,-.165,1.52),(.17,-.165,1.28),.16,.16,cloth_dark,'chest',folds=3,rows=14,cols=16)
# Continuous formed front plate, shaped to the cloth instead of perched on it.
shaped_cuirass()
# Leather crossbody baldric, narrow strap crosses front torso.
flat_strap('Baldric | flat fitted leather', [(-.22,-.160,1.54),(-.18,-.159,1.48),(-.10,-.212,1.417),(-.024,-.226,1.353),(.055,-.200,1.308),(.13,-.170,1.25),(.21,-.140,1.19)],.052,leather,'chest')
for i in range(6):
    x,y,z=[(-.189,-.165,1.499),(-.123,-.209,1.435),(-.056,-.236,1.38),(.018,-.221,1.330),(.099,-.191,1.27),(.165,-.164,1.223)][i]
    uv('Baldric brass stud %02d'%i,(x,y,z),(.009,.008,.009),bronze,'chest',10,6)
# The throat reads as one matte, protected silhouette at combat distance.
# A soft undercollar moves with the neck. The shallow formed steel bib stays
# attached to the chest, so turning the head does not swing the hardware.
uv('Throat | padded undercollar',(0,-.028,1.635),(.100,.114,.077),cloth_dark,'neck',20,12)
def throat_bib():
    verts=[]; faces=[]; n=30; rows=10
    for j in range(rows+1):
        t=j/rows
        for i in range(n+1):
            u=2*i/n-1
            x=u*(.149-.040*t)
            y=-.151+.040*u*u-.016*sin(pi*t)+.012*t
            z=1.494+.128*t+(.038-.008*t)*u*u+.005*u
            verts.append((x,y,z))
    for j in range(rows):
        for i in range(n):
            k=j*(n+1)+i
            faces.append((k,k+1,k+n+2,k+n+1))
    bib=mesh_obj('Throat | formed blackened bib',verts,faces,gorget,'chest')
    for poly in bib.data.polygons: poly.use_smooth=True
    shell=bib.modifiers.new('Folded steel gauge','SOLIDIFY')
    shell.thickness=.007; shell.offset=-1
    curve_line('Throat | rolled upper welt',verts[-n-1::2],.0038,gorget,'chest')
    for x in (-.111,.119):
        uv('Throat | recessed pin',(x,-.147,1.566),(.007,.004,.007),gorget,'chest',10,6)
throat_bib()
# A single tailored hood wraps the head; the negative-Y opening is finished with binding.
# Each drafted section has a different opening angle so cloth hangs rather than ending in a circular hole.
hood_rings=[
    (1.565,.179,-.016,.125,1.00),
    (1.606,.174,-.002,.135,1.02),
    (1.661,.154,.009,.143,1.05),
    (1.724,.146,.007,.149,1.00),
    (1.787,.155,.014,.158,.91),
    (1.851,.150,.016,.157,.84),
    (1.908,.131,.019,.141,.86),
    (1.949,.084,.021,.092,.95),
    (1.967,.025,.020,.032,.97)]
hood_v=[]; hood_f=[]; steps=32
for j,(z,w,cy,d,open_angle) in enumerate(hood_rings):
    for i in range(steps+1):
        u=i/steps
        a=-open_angle+(pi+2*open_angle)*u
        falloff=(1-j/(len(hood_rings)-1))**2
        swell=(.011*sin(10*a+.9*j)+.006*sin(17*a-.42*j))*falloff
        hood_v.append(((w+swell)*cos(a),cy+(d+swell)*sin(a),z+.008*sin(4*a)*falloff))
for j in range(len(hood_rings)-1):
    for i in range(steps):
        k=j*(steps+1)+i
        hood_f.append((k,k+1,k+steps+2,k+steps+1))
hood_f.append(tuple(range((len(hood_rings)-1)*(steps+1),len(hood_v))))
hood=mesh_obj('Hood | cut crown and hanging folds',hood_v,hood_f,cloth_dark,'head')
smooth=hood.modifiers.new('Relax bias folds','SUBSURF');smooth.levels=1
shell=hood.modifiers.new('Folded wool thickness','SOLIDIFY');shell.thickness=.009;shell.offset=-1
for side,i in [('- side',0),('+ side',steps)]:
    points=[hood_v[j*(steps+1)+i] for j in range(len(hood_rings))]
    curve_line('Hood opening | folded edge '+side,points,.005,cloth_hi,'head')

# The upper enamel and lower steel are now different formed shells with real vent gaps.
# No shadow boxes are laid almost coplanar over a white ellipsoid.
def formed_band(name,sections,material):
    v=[];f=[];n=20
    for z,w,y,wrap in sections:
        for i in range(n+1):
            t=2*i/n-1
            v.append((w*t,y+wrap*t*t,z+.006*t*t))
    for j in range(len(sections)-1):
        for i in range(n):
            a=j*(n+1)+i
            f.append((a,a+1,a+n+2,a+n+1))
    o=mesh_obj(name,v,f,material,'head')
    rim=o.modifiers.new('Drawn shell thickness','SOLIDIFY');rim.thickness=.005;rim.offset=-1
    bevel=o.modifiers.new('Narrow rounded edge','BEVEL');bevel.width=.002;bevel.segments=2
    return o
uv('Mask backing | recessed only',(0,-.092,1.770),(.110,.055,.116),shadow,'head',24,16)
formed_band('Faceplate | pale enamel brow',[(1.817,.106,-.190,.048),(1.838,.108,-.182,.048),(1.874,.092,-.169,.044),(1.910,.062,-.151,.035),(1.924,.021,-.142,.010)],ceramic)
formed_band('Faceplate | dark jaw edge',[(1.678,.047,-.136,.02),(1.688,.068,-.159,.036),(1.698,.080,-.166,.041)],iron)
for j,(z,w,y) in enumerate([(1.712,.078,-.177),(1.735,.087,-.188),(1.758,.095,-.194),(1.782,.101,-.193),(1.805,.104,-.193)]):
    formed_band('Gilled respirator | dark rolled slat '+str(j),[(z,w,y+.006,.037),(z+.006,w,y,.039),(z+.013,w*.97,y+.002,.040)],iron if j%2==0 else edge)
for side in [-1,1]:
    uv('Pivot at mask temple '+str(side),(side*.103,-.142,1.804),(.009,.010,.012),bronze,'head',12,8)
# Simple hooked executioner's short sword at hip, for recognized armed combat silhouette.
# Sheath on left hip, no borrowed weapon geometry.
rod('Hip sword scabbard',(-.22,.005,1.0),(-.32,.005,.70),.036,leather,'pelvis',12,.028)
curve_line('Scabbard brass throat',[(-.24,-.03,.98),(-.28,-.03,.92)],.008,bronze,'pelvis')
# Bind this entirely original geometry to the shared animation contract (eight named gameplay clips).
sys.path.insert(0,os.path.dirname(os.path.dirname(__file__)))
from rig import finish as finish_shared_rig
actor_collection=bpy.data.collections.new('PATTERN | original cloth-first actor')
bpy.context.scene.collection.children.link(actor_collection)
for ob in list(bpy.context.scene.objects):
    if ob.type in {'MESH','CURVE'}:
        for old in list(ob.users_collection): old.objects.unlink(ob)
        actor_collection.objects.link(ob)
anchors={'root':(0,0,0),'pelvis':(0,0,1.00),'chest':(0,0,1.30),'neck':(0,0,1.58),'head':(0,-.02,1.72),
 'upperL':(-.24,0,1.50),'foreL':(-.38,0,1.25),'handL':(-.43,-.02,1.02),
 'upperR':(.24,0,1.50),'foreR':(.38,0,1.25),'handR':(.43,-.02,1.02),
 'thighL':(-.13,0,1.0),'shinL':(-.14,0,.59),'footL':(-.15,-.03,.16),
 'thighR':(.13,0,1.0),'shinR':(.14,0,.59),'footR':(.15,-.03,.16),'apron':(0,-.12,1.04)}
def bake_surface_color(objects):
    # Portable COLOR_0, authored in undeformed assembly coordinates. glTF
    # retains the dye and wear without a shader or external texture.
    groups={
        cloth: 'rust',cloth_hi: 'rust',cloth_dark: 'umber',
        iron: 'plate',edge:'edge',bronze: 'brass',leather:'hide',
        sole:'hide',ceramic:'enamel',gorget:'hide',
    }
    for material in groups:
        p=material.node_tree.nodes.get('Principled BSDF')
        attr=material.node_tree.nodes.new('ShaderNodeVertexColor');attr.layer_name='FoundryFinish'
        material.node_tree.links.new(attr.outputs['Color'],p.inputs['Base Color'])
    bpy.context.view_layer.update()
    for ob in objects:
        if ob.type!='MESH' or not ob.data.materials:continue
        material=ob.data.materials[0]
        family=groups.get(material)
        if family is None:continue
        color=ob.data.color_attributes.new(name='FoundryFinish',type='FLOAT_COLOR',domain='POINT')
        center=ob.matrix_world
        base=material.diffuse_color[:3]
        for v in ob.data.vertices:
            x,y,z=center@v.co
            # Low frequencies survive the phone-distance projection;
            # this is patina and dye variation, not literal weave threads.
            drift=.55*sin(19*x+5*y+7*z)+.27*sin(37*y-13*z)+.18*sin(66*x+27*y+11*z)
            stain=(.5+.5*sin(10.0*x-9.0*y+6.2*z))**3
            rub=(.5+.5*sin(18*x+3*y-8*z))**4
            tint=(1.,1.,1.)
            if family in ('rust','umber'):
                hem=max(0,1-min(1,(z-.28)/.91))
                scale=.82+.26*drift+.14*rub-.18*hem
                tint=(1.11,1.02,.87) if family=='rust' else (.97,.99,1.08)
            elif family in ('plate','edge'):
                wear=(.35+.65*rub)*(.55+.45*max(0,min(1,(-y+.07)/.37)))
                scale=.83+.20*drift+.52*wear
                tint=(1.04+.12*stain,.99,.94-.15*stain)
            elif family=='enamel':
                scale=.88+.12*drift-.24*stain
                tint=(1.05,.99,.88)
            elif family in ('brass','mail'):
                scale=.86+.19*drift+.11*rub
            else:
                scale=.82+.19*drift+.22*rub
                tint=(1.05,1.,.91)
            color.data[v.index].color=(*(max(.001,min(1,c*scale*t)) for c,t in zip(base,tint)),1.)
        ob.data.color_attributes.active_color=color

bake_surface_color(actor_collection.objects)
ARM=finish_shared_rig(actor_collection,BINDINGS,anchors,{'guard':1.04,'stride':1.0,'force':1.03},OUT)

if '--preview' not in ARGS:
    print('WROTE',OUT,os.path.getsize(OUT))
    raise SystemExit(0)

# Ground, studio lights and camera for clear approved-reference comparison.
# Only staging elements omitted from GLB; export armature + actor objects, no camera/ground.
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,0)); floor=bpy.context.object;floor.name='Studio floor';floor.data.materials.append(mat('Studio floor material',(.065,.073,.08),.12,.72))
def area(name,loc,power,color,size,target):
    bpy.ops.object.light_add(type='AREA',location=loc); l=bpy.context.object;l.name=name;l.data.energy=power;l.data.color=color;l.data.shape='DISK';l.data.size=size;l.rotation_euler=(Vector(target)-l.location).to_track_quat('-Z','Y').to_euler()
area('Large warm key',(-3,-4,4),540,(1,.76,.57),3,(0,0,1))
area('Cool fill',(3,-2,2.7),360,(.58,.72,1),2.4,(0,0,1))
area('Warm rim',(1,2,3.2),700,(1,.36,.14),2,(0,0,1.1))
bpy.ops.object.camera_add(location=(2.15,-4.7,1.95));cam=bpy.context.object;cam.name='Pattern hero camera';cam.rotation_euler=(Vector((0,0,1.0))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=2.65;bpy.context.scene.camera=cam
scene=bpy.context.scene;scene.render.engine='BLENDER_EEVEE_NEXT';scene.eevee.taa_render_samples=8;scene.render.resolution_x=480;scene.render.resolution_y=640;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.render.filepath=RENDER;scene.world.color=(.16,.16,.16);scene.view_settings.view_transform='AgX'
bpy.ops.render.render(write_still=True)
print('WROTE',OUT,os.path.getsize(OUT))
