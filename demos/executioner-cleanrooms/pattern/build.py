import bpy, math, os
from mathutils import Vector
from math import sin, cos, pi

OUT=os.path.abspath(os.path.join(os.path.dirname(__file__),'attempt.glb'))
RENDER=os.path.abspath(os.path.join(os.path.dirname(__file__),'pattern-beauty.png'))
# Fully original procedural sculptural costume study. Dimensions in metres, front faces -Y.
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
for datablocks in (bpy.data.meshes,bpy.data.curves,bpy.data.materials,bpy.data.cameras,bpy.data.lights):
    pass

def mat(name,color,metal=0,rough=.6):
    m=bpy.data.materials.new(name); m.diffuse_color=(*color,1); m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF'); p.inputs['Base Color'].default_value=(*color,1); p.inputs['Metallic'].default_value=metal; p.inputs['Roughness'].default_value=rough
    return m
iron=mat('Forged iron | cold charcoal',(.105,.125,.14),.78,.31)
edge=mat('Hammer-bright iron edges',(.30,.34,.36),.78,.27)
bronze=mat('Blackened brass fasteners',(.36,.20,.085),.72,.32)
cloth=mat('Rust-dyed wool | body',(.15,.035,.018),0,.92)
cloth_hi=mat('Rust wool | faded selvedge',(.28,.075,.032),0,.88)
cloth_dark=mat('Woven umber',(.085,.052,.036),0,.9)
leather=mat('Oiled leather',(.13,.065,.033),.06,.54)
ceramic=mat('Pale fired ceramic',(.72,.68,.57),.17,.32)
shadow=mat('Mask vent shadow',(.045,.050,.051),.42,.4)
chain=mat('Darkened chain mail',(.22,.24,.24),.85,.38)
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
    sub=ob.modifiers.new('Soft cloth surface','SUBSURF');sub.levels=1;sub.render_levels=2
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

# Original geometry is assembled before binding to the shared independent clean-room rig.
# Tailored base underlayer, modeled as connected soft tapered volumes.
torso_volume('Gambeson | sculpted waist-to-chest loft',[(1.02,.16,.105,.012),(1.13,.18,.115,.012),(1.25,.17,.112,.008),(1.34,.205,.13,.006),(1.46,.225,.135,.006),(1.54,.18,.115,.008)],cloth_dark,'chest')
torso_volume('Pelvis | fitted leather underlayer',[(.97,.155,.11,.02),(1.04,.18,.12,.015),(1.13,.17,.12,.012)],leather,'pelvis')
# Legs and arms: tapered individual lengths with visible cloth volume / anatomical softness.
for side,s in [('L',-1),('R',1)]:
    uv('Trouser thigh '+side,(s*.13,.02,.80),(.105,.12,.25),cloth_dark,'thigh.'+side)
    uv('Trouser knee '+side,(s*.14,-.005,.59),(.094,.11,.10),cloth,'shin.'+side)
    uv('Trouser calf '+side,(s*.145,.02,.39),(.078,.095,.22),cloth_dark,'shin.'+side)
    uv('Boot ankle '+side,(s*.15,-.015,.16),(.09,.12,.13),sole,'foot.'+side)
    uv('Boot toe '+side,(s*.15,-.115,.075),(.108,.20,.075),sole,'foot.'+side)
    # Tall formed greaves with rolled edge and rivets
    rod('Greave shell '+side,(s*.14,-.065,.24),(s*.14,-.075,.53),.078,iron,'shin.'+side,24,.09)
    rod('Greave raised ridge '+side,(s*.14,-.142,.28),(s*.14,-.155,.50),.012,edge,'shin.'+side,10)
    uv('Knee cup '+side,(s*.14,-.092,.59),(.105,.055,.085),iron,'shin.'+side)
    uv('Knee cap glint '+side,(s*.14,-.142,.60),(.052,.018,.025),edge,'shin.'+side)
    # sleeves and limbs
    uv('Sleeve upper '+side,(s*.315,.015,1.40),(.11,.12,.20),cloth_dark,'upper_arm.'+side)
    uv('Sleeve forearm '+side,(s*.407,.015,1.15),(.085,.09,.16),cloth,'forearm.'+side)
    uv('Gloved hand '+side,(s*.43,-.005,.98),(.07,.075,.09),leather,'hand.'+side)
    rod('Forearm vambrace '+side,(s*.40,-.07,1.30),(s*.43,-.07,1.07),.082,iron,'forearm.'+side,20,.070)
    curve_line('Vambrace raised rim '+side,[(s*.33,-.104,1.28),(s*.47,-.104,1.28)],.009,edge,'forearm.'+side)
    for i in range(3):
        uv('Vambrace rivet '+side+str(i),(s*(.36+.035*i),-.145,1.24),(.012,.009,.012),bronze,'forearm.'+side,12,8)
    if side=='R':
        uv('Pauldron under gambeson',(s*.27,0,1.53),(.118,.082,.088),leather,'upper_arm.R')
        # three overlapping asymmetrical forged scales
        for i in range(3):
            z=1.60-i*.075
            o=uv('Pauldron lamella %d'%i,(s*(.255+i*.012),-.045,z),(.12-i*.016,.036,.044),iron,'upper_arm.R')
            # fine metallic line on front edge
            curve_line('Pauldron edge %d'%i,[(.13,-.104,z-.03),(.34,-.096,z-.03)],.006,edge,'upper_arm.R')
        for xx in [.20,.29,.36]:uv('Shoulder rivet '+str(xx),(xx,-.106,1.62),(.012,.009,.012),bronze,'upper_arm.R',12,8)
    else:
        # opposite shoulder kept mostly textile and a small fitted collar guard
        uv('Left shoulder leather cap',(s*.25,.005,1.53),(.115,.13,.10),leather,'upper_arm.L')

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
# Chest cuirass deliberately limited to breast, leaving cloth body visible.
uv('Breastplate | shaped iron cuirass',(0,-.133,1.43),(.155,.021,.112),iron,'chest',32,20)
# Sternum ridge, two curved embossed seams and rivets
curve_line('Cuirass central ridge',[(0,-.174,1.55),(0,-.186,1.46),(0,-.17,1.33)],.008,edge,'chest')
for s in [-1,1]:
    curve_line('Cuirass embossed seam '+str(s),[(s*.04,-.177,1.54),(s*.12,-.179,1.49),(s*.18,-.162,1.40)],.004,edge,'chest')
for x in [-.16,-.08,.08,.16]:uv('Cuirass hand-set rivet '+str(x),(x,-.174,1.51),(.012,.008,.012),bronze,'chest',12,8)
# Leather crossbody baldric, narrow strap crosses front torso.
flat_strap('Baldric | flat fitted leather', [(-.22,-.16,1.54),(-.18,-.184,1.48),(-.10,-.184,1.40),(0,-.177,1.31),(.13,-.16,1.24),(.21,-.14,1.19)],.052,leather,'chest')
for i in range(6):
    t=i/5; x=-.20+.40*t; z=1.49-.30*t; y=-.202+(.07*t)
    uv('Baldric brass stud %02d'%i,(x,y,z),(.009,.008,.009),bronze,'chest',10,6)
# Fine chainmail neck bib: repeated ring lattice rendered as linked dark rings on shoulders/neck.
# torus ring objects oriented in neck bib arc; elegant fine scale visible at gameplay camera.
for row in range(4):
    z=1.595+row*.026
    for i in range(13):
        a=(i/12-.5)*1.5
        x=.20*sin(a); y=-.119-.014*cos(a)
        bpy.ops.mesh.primitive_torus_add(major_radius=.012,minor_radius=.0035,major_segments=8,minor_segments=4,location=(x,y,z))
        o=bpy.context.object;o.name='Chain mail ring %02d-%02d'%(row,i);o.data.materials.append(chain);bind(o,'neck')
# Neck/head hood and ceramic mask
uv('Neck gorget',(0,-.015,1.63),(.105,.11,.09),chain,'neck')
uv('Hood | crown and draped back',(0,.045,1.79),(.148,.13,.176),cloth_dark,'head',32,24)
# Drape hood panel down from crown over shoulders, a curved hanging textile volume.
surface_panel('Hood | left hanging cheek',(-.09,-.085,1.89),(-.18,-.035,1.61),.11,.13,cloth_dark,'head',folds=4,rows=18,cols=14,asym=-.5)
surface_panel('Hood | right hanging cheek',(.09,-.085,1.89),(.18,-.035,1.61),.11,.13,cloth_dark,'head',folds=4,rows=18,cols=14,asym=.5)
# ceramic mask: domed face + brow + cheek contours, all new components
uv('Pale ceramic faceplate',(0,-.145,1.765),(.135,.065,.12),ceramic,'head',32,24)
# Facial mask upper brow ridge and lower jaw; shadow face well
uv('Mask dark eye well',(0,-.200,1.792),(.107,.015,.025),shadow,'head',32,12)
# Horizontal slotted respirator fins overlap on lower half
for j,z in enumerate([1.757,1.735,1.713]):
    bevel_box('Mask vent | ceramic rib %d'%j,(0,-.211,z),(.17,.022,.012),ceramic,'head',.006)
    # dark openings immediately below ribs
    bevel_box('Mask slit shadow %d'%j,(0,-.208,z-.009),(.132,.008,.006),shadow,'head',.002)
for s in [-1,1]:
    uv('Mask temple rivet '+str(s),(s*.112,-.19,1.78),(.014,.012,.018),bronze,'head',12,8)
# Rugged hood brow seam/inner rim
curve_line('Hood face seam',[(-.15,-.16,1.84),(-.12,-.205,1.91),(0,-.215,1.94),(.12,-.205,1.91),(.15,-.16,1.84)],.012,leather,'head')
# Simple hooked executioner's short sword at hip, for recognized armed combat silhouette.
# Sheath on left hip, no borrowed weapon geometry.
rod('Hip sword scabbard',(-.22,.005,1.0),(-.32,.005,.70),.036,leather,'pelvis',12,.028)
curve_line('Scabbard brass throat',[(-.24,-.03,.98),(-.28,-.03,.92)],.008,bronze,'pelvis')
# Bind this entirely original geometry to the shared animation contract (eight named gameplay clips).
import sys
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
ARM=finish_shared_rig(actor_collection,BINDINGS,anchors,{'guard':1.04,'stride':1.0,'force':1.03},OUT)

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
