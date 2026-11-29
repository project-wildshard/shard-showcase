"""Batch original Wildshard weapons: tailored silhouette, rigid joints, useful sockets."""
from pathlib import Path
import bpy, bmesh, json, math, sys
from mathutils import Vector

ROOT=Path(__file__).resolve().parents[3]
OUT=ROOT/"art/weapons/forge-roster"
SCRATCH=Path(sys.argv[sys.argv.index("--")+1]) if "--" in sys.argv else OUT
selected=set(sys.argv[sys.argv.index("--")+2:]) if "--" in sys.argv else set()
# For individual refreshes, write only the requested assets to scratch.
if selected: OUT=SCRATCH
OUT.mkdir(parents=True,exist_ok=True);SCRATCH.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene;S.render.fps=30
# Each row is a unique silhouette, not just a skin; values are art metres.
# id, label, motion family, handle length, head thickness, accent, head outline.
rows=[
 ("015","Dock Cleaver","chop",.37,.105,(.89,.27,.074),[(-.10,.13),(.21,.15),(.27,.33),(.25,.94),(.11,1.15),(-.21,1.07),(-.19,.5),(-.12,.36)]),
 ("016","Line Pike","thrust",1.15,.055,(.10,.73,.64),[(-.095,.62),(.085,.62),(.085,.87),(.22,.98),(.19,1.14),(.07,1.25),(0,1.96),(-.105,1.31),(-.17,1.13),(-.19,.98),(-.085,.90)]),
 ("017","Rivet Maul","chop",.70,.24,(.81,.48,.13),[(-.39,.82),(-.29,.68),(-.12,.68),(-.12,.58),(.12,.58),(.15,.70),(.31,.70),(.43,.79),(.43,1.03),(.30,1.17),(-.29,1.17),(-.41,1.04)]),
 ("018","Harbor Hook","sweep",.54,.08,(.22,.58,.87),[(-.09,.18),(.12,.16),(.18,.45),(.36,.54),(.49,.69),(.51,.91),(.36,1.09),(.10,1.11),(-.02,.99),(.19,.98),(.32,.86),(.29,.73),(.17,.65),(-.06,.61),(-.13,.43)]),
 ("019","Cinder Axe","chop",.56,.085,(.91,.19,.085),[(-.15,.29),(.06,.31),(.17,.73),(.48,.88),(.52,1.09),(.42,1.28),(.24,1.16),(.01,1.05),(-.16,1.13),(-.29,.98),(-.28,.82),(-.09,.78)]),
 ("020","Relay Baton","sweep",.26,.13,(.62,.57,.96),[(-.1,.12),(.10,.12),(.088,.36),(.16,.46),(.16,.84),(.108,.98),(-.11,.98),(-.16,.85),(-.16,.47),(-.088,.37)]),
 ("021","Beacon Lance","thrust",.88,.08,(.95,.37,.10),[(-.10,.48),(.10,.48),(.13,.78),(.28,.98),(.28,1.27),(.18,1.37),(.15,1.08),(.045,1.16),(0,1.71),(-.06,1.17),(-.16,1.09),(-.21,1.40),(-.30,1.30),(-.28,.99),(-.12,.80)]),
 ("022","Slipfin","sweep",.32,.053,(.11,.76,.61),[(-.08,.13),(.08,.14),(.15,.29),(.09,.49),(.14,.74),(.08,1.04),(-.038,1.28),(-.18,1.13),(-.235,.87),(-.16,.65),(-.235,.46),(-.12,.37)]),
 ("023","Counterweight Flail","chop",.52,.11,(.80,.23,.34),[(-.33,.83),(-.23,.68),(-.08,.73),(0,.64),(.08,.73),(.23,.68),(.33,.83),(.31,1.09),(.20,1.21),(-.21,1.21),(-.34,1.07)]),
 ("024","Glassbreaker Fan","sweep",.30,.096,(.27,.71,.95),[(-.09,.13),(.10,.13),(.10,.33),(.42,.54),(.49,.72),(.25,.91),(0,.99),(-.28,.91),(-.49,.71),(-.42,.56),(-.10,.33)]),
 ("025","Rail Needle","thrust",.48,.053,(.93,.73,.23),[(-.07,.16),(.07,.16),(.085,.4),(.165,.48),(.112,.58),(.055,.68),(.04,1.48),(0,1.79),(-.044,1.48),(-.067,.67),(-.15,.54),(-.16,.43),(-.09,.37)]),
 ("026","Flux Lantern","sweep",.39,.10,(.035,.61,.54),[(-.13,.24),(.13,.24),(.17,.41),(.15,.50),(.07,.58),(-.07,.58),(-.15,.50),(-.17,.41)]),
 ("027","Tide Key","chop",.65,.095,(.57,.25,.075),[(-.12,.38),(.13,.38),(.14,.72),(.31,.82),(.37,1.06),(.25,1.22),(.105,1.18),(.09,1.01),(.16,.97),(.12,.89),(-.10,.89),(-.155,.96),(-.10,1.05),(-.137,1.22),(-.30,1.20),(-.38,1.045),(-.31,.83),(-.13,.72)]),
 ("028","Breakwater Harpoon","thrust",.91,.075,(.14,.52,.47),[(-.068,.32),(.095,.32),(.106,.61),(.079,.93),(.120,1.22),(.175,1.53),(.144,1.735),(.066,1.93),(.035,1.747),(-.022,1.598),(-.115,1.491),(-.270,1.445),(-.222,1.367),(-.162,1.284),(-.139,1.03),(-.100,.80)]),
 ("029","Bell Foundry Hammer","chop",.66,.128,(.70,.34,.12),[(-.102,.42),(.103,.42),(.139,.72),(.263,.812),(.276,.964),(.156,1.069),(-.124,1.085),(-.218,.967),(-.202,.790),(-.121,.695)]),
 ("030","Silt Sickle","sweep",.51,.071,(.55,.237,.097),[(-.077,.30),(.076,.32),(.104,.61),(.175,.79),(.215,.96),(.166,1.145),(.048,1.29),(-.117,1.358),(-.324,1.321),(-.438,1.203),(-.431,1.081),(-.38,1.154),(-.284,1.209),(-.142,1.204),(-.036,1.12),(.008,.988),(-.068,.783),(-.101,.590)]),
 ("031","Gull Trident","thrust",1.04,.066,(.117,.54,.48),[(-.092,.55),(.092,.55),(.129,.78),(.116,1.01),(.076,1.29),(.072,1.52),(.035,1.83),(0,2.04),(-.030,1.83),(-.060,1.55),(-.078,1.27),(-.10,.96),(-.134,.77)]),


 ("032","Ember Censer","chop",.61,.18,(.96,.24,.044),[(-.098,.55),(.098,.55),(.175,.72),(.215,.90),(.166,1.08),(.073,1.194),(-.070,1.194),(-.166,1.08),(-.215,.90),(-.175,.72)]),
 ("033","Reef Chisel","thrust",.50,.078,(.057,.58,.44),[(-.085,.33),(.085,.33),(.122,.57),(.106,.91),(.097,1.19),(.109,1.46),(-.045,1.57),(-.104,1.42),(-.095,1.19),(-.115,.83),(-.127,.56)]),

]

def mat(name,c,metal=.72,r=.33,em=0):
    a=bpy.data.materials.new(name);a.diffuse_color=(*c,1);a.use_nodes=True
    n=a.node_tree.nodes["Principled BSDF"];n.inputs["Base Color"].default_value=(*c,1);n.inputs["Metallic"].default_value=metal;n.inputs["Roughness"].default_value=r
    if em:n.inputs["Emission Color"].default_value=(*c,1);n.inputs["Emission Strength"].default_value=em
    return a
body=mat("Charcoal blue steel",(.065,.100,.123)); edge=mat("Tool nickel",(.25,.36,.42),.92,.24)
bronze=mat("Reclaimed bronze",(.42,.23,.085)); wrap=mat("Grip composite",(.034,.028,.030),.08,.56)
floor=mat("Forge floor",(.021,.033,.043),.16,.47)
label_material=mat("Printed labels",(.68,.82,.80),0,.48,.8)
def bevel(o,s):
    m=o.modifiers.new("Forged edges","BEVEL");m.width=s;m.segments=1
    n=o.modifiers.new("Facet normals","WEIGHTED_NORMAL");n.keep_sharp=True
def link(o,c,m):
    for old in list(o.users_collection):old.objects.unlink(o)
    c.objects.link(o);o.data.materials.append(m);return o
def tube(c,name,x,y,z,r,l,m,axis=True,v=10):
    bpy.ops.mesh.primitive_cylinder_add(vertices=v,radius=r,depth=l,location=(x,y,z),rotation=(math.pi/2,0,0) if axis else (0,0,0))
    o=bpy.context.object;o.name=name;link(o,c,m);bevel(o,min(r*.2,.014));return o
def slab(c,name,pts,z,t,m,back=None):
    n=len(pts);v=[(x,y,z+h) for h in (0,t) for x,y in pts]
    f=[tuple(reversed(range(n))),tuple(range(n,n*2))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    g=bpy.data.meshes.new(name);g.from_pydata(v,[],f)
    b=bmesh.new();b.from_mesh(g);bmesh.ops.recalc_face_normals(b,faces=list(b.faces));b.to_mesh(g);b.free();g.update()
    o=bpy.data.objects.new(name,g);c.objects.link(o);g.materials.append(m)
    if back:
        g.materials.append(back)
        for p in g.polygons:
            if len(p.vertices)==4:p.material_index=1
    bevel(o,min(t*.28,.021));return o
def aim(o,point):o.rotation_euler=(Vector(point)-o.location).to_track_quat("-Z","Y").to_euler()
def attach(o,rig,bone):
    w=o.matrix_world.copy();o.parent=rig;o.parent_type="BONE";o.parent_bone=bone
    bpy.context.view_layer.update();o.matrix_world=w
def clip(rig,name,keys):
    for f,(grip_z,grip_y,head_z) in keys:
        for n,z,y in (("grip",grip_z,grip_y),("head",head_z,0)):
            p=rig.pose.bones[n];p.rotation_euler.z=math.radians(z);p.location.y=y
            p.keyframe_insert(data_path="rotation_euler",frame=f,group=n);p.keyframe_insert(data_path="location",frame=f,group=n)
    a=rig.animation_data.action;a.name=name;rig.animation_data.action=None
    t=rig.animation_data.nla_tracks.new();t.name=name;t.strips.new(name,1,a)
def orb(c,name,xyz,scale,ma):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,location=xyz)
    o=bpy.context.object;o.name=name;o.scale=scale;link(o,c,ma)
    for f in o.data.polygons:f.use_smooth=True
    return o
def ring(c,name,xyz,r,t,ma,angle=0):
    bpy.ops.mesh.primitive_torus_add(major_segments=26,minor_segments=8,location=xyz,major_radius=r,minor_radius=t,rotation=(0,angle,0))
    o=bpy.context.object;o.name=name;link(o,c,ma)
    for f in o.data.polygons:f.use_smooth=True
    return o
assert selected <= {r[0] for r in rows}, selected
for i,(id,label,family,handle,t,accent,poly) in enumerate(rows):
    if selected and id not in selected: continue
    c=bpy.data.collections.new(label);S.collection.children.link(c)
    m=mat(label+" enamel",accent,.34,.35,.21); base=min(y for _,y in poly);tip=max(poly,key=lambda q:q[1]);p=(0,0,0)
    tube(c,"Leather grip",0,-handle*.32,0,.049,handle*.47,wrap)
    tube(c,"Steel shaft",0,(base-handle)*.5,0,.037,base+handle,body)
    for k in range(5):tube(c,"Grip wrap",0,-handle*.13-k*handle*.085,0,.051,.013,bronze if k in (0,4) else wrap)
    tube(c,"Pommel",0,-handle+.035,0,.058,.06,bronze,v=6)
    lead=slab(c,"Forged profile",poly,-t*.5,t,body,edge)
    cx=sum(x for x,_ in poly)/len(poly);cy=sum(y for _,y in poly)/len(poly)
    detail=[]
    if id=="015":
        # Dense spine, exposed edge and a small copper repair shoe. No
        # color-filled inset repeats the blade silhouette on either face.
        lead.data.materials[0]=edge
        spine=[(-.13,.20),(.075,.23),(.12,.39),(.105,.82),(.018,1.061),
               (-.177,1.067),(-.182,.73),(-.157,.45)]
        tooth=[(-.16,.375),(.166,.40),(.180,.48),(.132,.535),(-.175,.508)]
        fuller=[(-.133,.55),(-.077,.52),(-.028,.76),(-.050,.950),(-.113,.978)]
        for sign in (-1,1):
            detail.append(slab(c,"Raised forge-black spine",spine,sign*.046-.014,.028,body))
            detail.append(slab(c,"Heat-stained copper heel shoe",tooth,sign*.064-.016,.032,bronze))
            detail.append(slab(c,"Recessed blue enamel fuller",fuller,sign*.064-.003,.006,m))
            for x,y in [(-.111,.446),(.111,.457),(-.119,.904)]:
                detail.append(tube(c,"Flush copper pin",x,y,sign*.078,.013,.010,bronze,False,12))
    elif id=="017":
        # A folded tool head with turned end dies. Their octagonal flanges
        # and circular recesses read at a distance, even with enamel muted.
        cheek=[(-.286,.771),(-.11,.703),(.096,.716),(.292,.817),
               (.240,1.041),(.082,1.112),(-.199,1.080),(-.314,.982)]
        bridge=[(-.121,.771),(.111,.758),(.14,.896),(.068,.999),(-.071,1.003),(-.147,.910)]
        for sign in (-1,1):
            detail.append(slab(c,"Raised rough forged steel cheek",cheek,sign*.12-.021,.042,body))
            detail.append(slab(c,"Heat-stained brass service plate",bridge,sign*.151-.015,.030,bronze))
            for x,y in [(-.237,.924),(.179,.923),(-.02,.863)]:
                detail.append(tube(c,"Recessed press pin",x,y,sign*.145,.025,.020,edge,False,10))
            for x,r,d,name,ma in [(.346,.151,.122,"Forged die flange",body),(.399,.134,.048,"Turned die face",edge),(.423,.085,.012,"Recessed dark strike pad",wrap)]:
                o=tube(c,name,sign*x,.924,0,r,d,ma,False,12)
                o.rotation_euler.y=math.pi/2
                detail.append(o)
    elif id=="021":
        # Separate nickel spear and cast runners leave an open throat in side view.
        # Keep the old mounting depth and the highest-point tip socket.
        bpy.data.objects.remove(lead,do_unlink=True)
        profile=[(-.104,.48),(.101,.48),(.083,.76),(.069,1.05),(.044,1.35),(0,1.71),
                 (-.056,1.34),(-.089,1.05),(-.103,.77)]
        lead=slab(c,"Forged profile",profile,-.038,.076,edge,body)
        for side in (-1,1):
            shoulder=[(.077,.675),(.224,.773),(.294,.927),(.287,1.115),(.245,1.284),
                      (.185,1.386),(.171,1.327),(.208,1.184),(.218,1.040),(.177,.925),(.091,.862)]
            jaw=[(.232,.891),(.281,.959),(.264,1.155),(.231,1.252),(.206,1.208),(.228,1.089),(.216,.953)]
            detail.append(slab(c,"Bronze open runner",[(side*x,y) for x,y in shoulder],-.057,.114,bronze,body))
            detail.append(slab(c,"Charcoal runner inlay",[(side*x,y) for x,y in jaw],.055,.012,body))
            detail.append(slab(c,"Charcoal runner inlay",[(side*x,y) for x,y in jaw],-.067,.012,body))
            for z in (-.053,.053):
                detail.append(tube(c,"Burnished runner stud",side*.132,.837,z,.021,.023,edge,False,10))
        core=mat("Beacon amber behind smoke glass",(.86,.239,.037),.20,.22,1.14)
        for sign in (-1,1):
            detail.append(slab(c,"Tapered oil-blue central fuller",[(-.035,.535),(.035,.535),(.029,.807),(0,1.28),(-.028,.816)],
                               sign*.043-.004,.008,body))
            detail.append(slab(c,"Pinhole enamel sight",[(-.022,.793),(.012,.793),(.016,.992),(.002,1.105),(-.015,.998)],
                               sign*.050-.002,.004,core))
    elif id=="024":
        # Ribs carry a genuinely open nickel frame, not a plate with painted spokes.
        bpy.data.objects.remove(lead,do_unlink=True)
        curve=[(-.48,.716),(-.448,.764),(-.369,.833),(-.272,.898),(-.175,.943),(-.088,.977),
               (0,.99),(.088,.977),(.175,.943),(.272,.898),(.369,.833),(.448,.764),(.48,.716)]
        band=curve+[(x*.926,y-.050) for x,y in curve[::-1]]
        lead=slab(c,"Forged profile",band,-.032,.064,edge,body)
        root=slab(c,"Cupped blue steel fan hub",[(-.094,.13),(.094,.13),(.107,.258),(.171,.364),(.135,.435),(-.134,.435),(-.174,.358),(-.101,.257)],
                  -.055,.11,body,bronze)
        detail.append(root)
        blue=mat("Glassbreaker cold enamel",(.084,.295,.385),.26,.28,.26)
        for i in (0,2,4,6,8,10,12):
            ex,ey=curve[i];bend=ex*.5
            w=.034 if i==6 else .025
            cx=ex*.15
            path=[Vector((cx,.33)),Vector((bend,.613)),Vector((ex*.978,ey-.014))]
            # Offsets are perpendicular to each centerline section. Axis-only
            # offsets cross each other on the most sharply swept left rib.
            sides=[]
            for sign in (-1,1):
                edge_path=[]
                for j,center in enumerate(path):
                    d=(path[min(len(path)-1,j+1)]-path[max(0,j-1)]).normalized()
                    end_scale=(1,1,.56)[j]
                    edge_path.append(tuple(center+sign*Vector((-d.y,d.x))*w*end_scale))
                sides.append(edge_path)
            rib=sides[0]+sides[1][::-1]
            detail.append(slab(c,"Bent spring-steel rib",rib,-.025,.05,body,edge))
            if i in (2,6,10):
                for sign in (-1,1):
                    detail.append(slab(c,"Blue narrow fired rib inlay",[(cx-.007,.39),(cx+.006,.39),(bend+.008,.612),
                               (ex+.004,ey-.077),(ex-.006,ey-.071),(bend-.008,.615)],sign*.031-.004,.008,blue))
        for sign in (-1,1):
            detail.append(tube(c,"Bronze flared fan pivot",0,.357,sign*.068,.091,.028,bronze,False,16))
            detail.append(tube(c,"Smoked hinge cap",0,.357,sign*.087,.047,.012,body,False,14))
    elif id=="026":
        # A floating glaze core inside interlocking rails. No flat infill;
        # ambient light can pass through the cage in side view.
        luminous=mat("Flux ceramic captive light",(.035,.56,.44),.14,.30,1.65)
        detail.append(orb(c,"Glazed flux seed",(0,.76,0),(.107,.150,.102),luminous))
        detail.append(ring(c,"Bronze outer gimbal",(0,.76,0),.241,.023,bronze))
        detail.append(ring(c,"Nickel cross gimbal",(0,.76,0),.206,.018,edge,math.pi/2))
        detail.append(tube(c,"Gimbal outer cap",0,1.015,0,.064,.086,body,v=8))
        for k in (-1,1):
            detail.append(orb(c,"Glazed counterweight",(k*.235,.755,0),(.033,.051,.042),edge))
        tip=(0,1.058)
    elif id=="027":
        # The concave Tide Key jaws are open. Dark cheek plates and a copper
        # collar support the silhouette rather than filling the jaw gap.
        for sign in (-1,1):
            detail.append(slab(c,"Oxidized yoke shoe",[(-.138,.53),(.143,.53),(.131,.738),(.212,.814),(.169,.866),(-.166,.872),(-.222,.814),(-.138,.731)],sign*.047-.011,.022,bronze))
            for x,y in [(-.096,.619),(.101,.619),(-.205,.899),(.206,.897)]:
                detail.append(tube(c,"Countersunk lock pin",x,y,sign*.067,.019,.014,edge,False,10))
        lead.data.materials[0]=body
    elif id=="028":
        # Twisted swept blade: a pronounced concave trailing barb, narrow
        # sharpened edge, and a stand-off brass runner with a real air gap.
        lead.data.materials[0]=edge
        inner=[(-.087,.45),(.052,.45),(.046,.90),(.094,1.262),(.136,1.553),(.095,1.746),
               (.024,1.620),(-.076,1.511),(-.177,1.449),(-.140,1.382),(-.117,1.262),(-.091,.91)]
        rail=[(-.077,.53),(-.178,.596),(-.213,.70),(-.227,.91),(-.194,1.098),(-.135,1.205),
              (-.120,1.142),(-.151,1.012),(-.162,.896),(-.148,.730),(-.071,.662)]
        detail.append(slab(c,"Cast counter-current runner",rail,-.080,.160,bronze,body))
        for sign in (-1,1):
            detail.append(slab(c,"Heat darkened harpoon spine",inner,sign*.038-.012,.024,body))
            detail.append(slab(c,"Shallow sea-glass fuller",[(-.056,.665),(.018,.66),(.011,.895),(.049,1.25),
                               (.086,1.475),(.041,1.415),(-.032,1.208),(-.062,.908)],sign*.054-.003,.006,m))
            detail.append(tube(c,"Runner foot bronze pin",-.065,.613,sign*.072,.025,.022,bronze,False,12))
        for y in (.302,.372,.442):
            detail.append(tube(c,"Forged socket collar",0,y,0,.065,.043,body if y!=.372 else bronze,v=14))
    elif id=="029":
        # Offset bell-shaped peen cast as successive circular sections. The
        # last face is actually recessed, not a dark plate applied over a flat cap.
        rings=[(.104,.076),(.181,.114),(.286,.121),(.369,.162),(.403,.189),
               (.452,.202),(.482,.183),(.482,.137),(.445,.121)]
        n=24;v=[];f=[]
        for x,r in rings:
            for j in range(n):
                a=math.tau*j/n
                v.append((x,.891+r*math.cos(a),r*math.sin(a)))
        for i in range(len(rings)-1):
            for j in range(n):f.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
        f += [tuple(reversed(range(n))),tuple(range(len(v)-n,len(v)))]
        mesh=bpy.data.meshes.new("Bell die");mesh.from_pydata(v,[],f);mesh.update()
        bm=bmesh.new();bm.from_mesh(mesh);bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));bm.to_mesh(mesh);bm.free()
        bell=bpy.data.objects.new("Hollow bell die",mesh);c.objects.link(bell);detail.append(bell)
        for material in (bronze,edge,body):mesh.materials.append(material)
        for face in mesh.polygons:
            face.material_index=2 if face.index>=7*n else 1 if face.index>=5*n else 0
            face.use_smooth=face.index<n*(len(rings)-1)
        bevel(bell,.006)
        counter=[(-.41,.840),(-.354,.780),(-.201,.766),(-.138,.811),(-.140,.997),(-.244,1.029),(-.355,1.002),(-.410,.945)]
        detail.append(slab(c,"Forged counterweight wedge",counter,-.107,.214,body,edge))
        for sign in (-1,1):
            detail.append(tube(c,"Normalized round cheek washer",-.048,.878,sign*.084,.103,.042,bronze,False,20))
            detail.append(tube(c,"Hex pin",-.048,.878,sign*.11,.05,.031,body,False,6))
        tip=(.468,1.082)
    elif id=="030":
        # The crescent is a succession of forged cross-sections. At every
        # section the inside edge is thin and the outside spine is rounded.
        bpy.data.objects.remove(lead,do_unlink=True)
        stations=[((-.081,.30),(.084,.30),.033),((-.088,.46),(.084,.46),.037),
          ((-.081,.64),(.113,.65),.041),((-.048,.79),(.171,.78),.040),
          ((.003,.949),(.216,.961),.035),((-.049,1.108),(.166,1.145),.033),
          ((-.152,1.202),(.056,1.287),.027),((-.285,1.197),(-.120,1.355),.024),
          ((-.365,1.146),(-.313,1.320),.019),((-.435,1.085),(-.426,1.098),.003)]
        # A cubic interpolant rounds the plan view without losing the
        # different cross-section at the ferrule and at the thin hook tip.
        def smooth_sections(stations):
            flat=[(*a,*b,w) for a,b,w in stations]
            for i in range(len(flat)-1):
                p,q,r,s=(flat[max(0,i-1)],flat[i],flat[i+1],flat[min(i+2,len(flat)-1)])
                for j in range(4):
                    t=j/4
                    x,y,u,v,w=(.5*(2*b+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t)
                                  for a,b,c,d in zip(p,q,r,s))
                    yield (x,y),(u,v),w
            yield stations[-1]
        stations=list(smooth_sections(stations))
        v=[];f=[]
        for inside,outside,w in stations:
            for u,z in [(0,-.0015),(.31,-w),(.87,-w*.61),(1,0),(.87,w*.61),(.31,w),(0,.0015)]:
                v.append((inside[0]+(outside[0]-inside[0])*u,inside[1]+(outside[1]-inside[1])*u,z))
        count=7
        for i in range(len(stations)-1):
            for j in range(count):
                a=i*count+j;b=i*count+(j+1)%count;f.append((a,b,b+count,a+count))
        f.extend((tuple(reversed(range(count))),tuple(range(len(v)-count,len(v)))))
        mesh=bpy.data.meshes.new("Forged crescent sections");mesh.from_pydata(v,[],f);mesh.update()
        bm=bmesh.new();bm.from_mesh(mesh);bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));bm.to_mesh(mesh);bm.free()
        lead=bpy.data.objects.new("Forged profile",mesh);c.objects.link(lead)
        mesh.materials.append(edge);mesh.materials.append(body)
        for face in mesh.polygons:face.material_index=0 if face.index%count in (0,5,6) else 1
        bevel(lead,.0025)
        throat=[(-.112,.367),(.117,.352),(.109,.516),(.148,.658),(.106,.717),(-.11,.643),(-.121,.512)]
        detail.append(slab(c,"Oval copper ferrule",throat,-.048,.096,bronze,body))
        for sign in (-1,1):
            for x,y in [(-.055,.402),(.066,.514),(-.067,.599)]:
                detail.append(tube(c,"Flush ferrule pin",x,y,sign*.052,.016,.010,body,False,10))
        tip=(-.435,1.085)
    elif id=="031":
        # Independent forged fork tines leave two open channels. The sides
        # are curved inward slightly, distinct from the narrow center blade.
        lead.data.materials[0]=edge
        for side in (-1,1):
            tine=[(.084,.715),(.222,.789),(.348,.924),(.410,1.087),(.410,1.378),
                  (.371,1.560),(.281,1.807),(.295,1.542),(.291,1.348),(.283,1.160),
                  (.222,1.025),(.109,.907)]
            detail.append(slab(c,"Swept open fork tine",[(side*x,y) for x,y in tine],-.036,.072,body,edge))
            for sign in (-1,1):
                runner=[(.241,.903),(.329,1.005),(.350,1.207),(.336,1.530),(.314,1.593),(.308,1.235),(.284,1.035),(.221,.927)]
                detail.append(slab(c,"Worn bronze reinforcing rib",[(side*x,y) for x,y in runner],sign*.041-.005,.010,bronze))
        bridge=[(-.254,.817),(-.127,.714),(-.098,.532),(.098,.532),(.127,.714),(.254,.817),
                (.196,.889),(.105,.841),(-.105,.841),(-.196,.889)]
        detail.append(slab(c,"Forged fork root ferrule",bridge,-.050,.100,bronze,body))
        for sign in (-1,1):
            detail.append(slab(c,"Sea glass spine inlay",[(-.024,.761),(.029,.761),(.024,1.311),(.010,1.654),(-.012,1.636),(-.027,1.270)],
                               sign*.039-.003,.006,m))
            detail.append(tube(c,"Dark fork socket rivet",0,.650,sign*.057,.043,.017,body,False,12))
    elif id=="032":
        # Solid ceramic core inside an open cage. Ribs run from the ferrule
        # to the cap; no opaque decorative slab behind the slots.
        bpy.data.objects.remove(lead,do_unlink=True)
        lead=orb(c,"Forged profile | fired ember core",(0,.883,0),(.128,.191,.128),m)
        for y,l,rad in [(.583,.115,.078),(.708,.102,.139),(1.068,.094,.146),(1.135,.052,.099),(1.172,.032,.059)]:
            detail.append(tube(c,"Turned dark metal cage collar",0,y,0,rad,l,bronze if y in (.708,1.068) else body,v=16))
        for i in range(7):
            a=i*math.tau/7
            vs=[];faces=[]
            for j in range(10):
                t0=j/9; y=.697+.387*t0; bend=a+.37*math.sin(t0*math.pi*.88)
                rad=.112+.105*math.sin(t0*math.pi)**.88
                width=.063+.049*math.sin(math.pi*t0)
                for da,rr in [(-width,rad-.028),(width,rad-.028),(width,rad),(-width,rad)]:
                    vs.append((rr*math.cos(bend+da),y,rr*math.sin(bend+da)))
            for j in range(9):
                for k in range(4):
                    v=j*4+k;w=j*4+(k+1)%4;faces.append((v,w,w+4,v+4))
            faces.extend(((3,2,1,0),(36,37,38,39)))
            me=bpy.data.meshes.new("Curved cage rib");me.from_pydata(vs,[],faces);me.update()
            bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));bm.to_mesh(me);bm.free()
            o=bpy.data.objects.new("Forged open cage rib",me);c.objects.link(o);me.materials.append(body)
            for f in me.polygons:f.use_smooth=f.index%4 in (0,2)
            bevel(o,.006);detail.append(o)
        tip=(0,1.188)
    elif id=="033":
        # Unequal facets converge on a real bevel, rather than an extruded
        # silhouette with a triangle pasted on the front.
        bpy.data.objects.remove(lead,do_unlink=True)
        profiles=[
            (.355,-.077,.074,.047,0),(.52,-.115,.115,.068,-.006),
            (.694,-.121,.120,.062,-.013),(.905,-.106,.103,.054,-.020),
            (1.212,-.096,.107,.049,-.013),(1.405,-.103,.109,.040,-.025),
            (1.477,-.096,.099,.023,-.037),(1.535,-.069,.051,.006,-.044),
        ]
        v=[];f=[]
        for y,l,r,d,x in profiles:
            for u,z in [(.0,0),(.20,-d*.76),(.53,-d),(.81,-d*.63),(1,0),(.84,d*.49),(.42,d*.89),(.16,d*.65)]:
                end=max(0,(y-1.405)/.13)
                v.append((l+(r-l)*u,y+end*(.045-.098*u),z))
        for j in range(len(profiles)-1):
            for i in range(8):
                a=j*8+i;b=j*8+(i+1)%8;f.append((a,b,b+8,a+8))
        f.extend((tuple(reversed(range(8))),tuple(range(len(v)-8,len(v)))))
        me=bpy.data.meshes.new("Asymmetric thickness sections");me.from_pydata(v,[],f);me.update()
        bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));bm.to_mesh(me);bm.free()
        lead=bpy.data.objects.new("Forged profile | skew chisel blade",me);c.objects.link(lead)
        me.materials.append(body);me.materials.append(edge);me.materials.append(bronze)
        for face in me.polygons:
            face.material_index=1 if face.index>=5*8 or face.index%8 in (0,3,4,7) else 0
        bevel(lead,.003)
        detail.append(slab(c,"Keyed bronze ferrule",[(-.111,.329),(.111,.329),(.122,.429),(.091,.533),(-.089,.557),(-.126,.454)],-.059,.118,bronze,body))
        for sign in (-1,1):
            detail.append(slab(c,"Channeled green inset",[(-.052,.628),(-.024,.600),(-.013,.673),(-.028,1.214),(-.046,1.225)],
                sign*.054-.004,.008,m))
            detail.append(tube(c,"Seated ferrule fastener",-.041,.440,sign*.063,.022,.014,body,False,8))
        tip=(-.069,1.58)
    else:
        main=[(cx+(x-cx)*.61,cy+(y-cy)*.64) for x,y in poly]
        for sign in (-1,1):
            detail.append(slab(c,"Color-backed wear plate",main,sign*t*.5-(.008 if sign<0 else 0),.008,m))
            for x,y in [(cx-.035,cy-.085),(cx+.035,cy-.085),(cx,cy+.11)]:
                detail.append(tube(c,"Countersunk rivet",x,y,sign*(t*.5+.012),.012,.012,bronze,False,8))
    gd=bpy.data.armatures.new(label+" rig");rig=bpy.data.objects.new(id+" "+label,gd);c.objects.link(rig)
    bpy.ops.object.select_all(action="DESELECT");rig.select_set(True);bpy.context.view_layer.objects.active=rig;bpy.ops.object.mode_set(mode="EDIT")
    core=gd.edit_bones.new("grip");core.head=(0,0,0);core.tail=(0,.08,0)
    h=gd.edit_bones.new("head");h.head=(0,base,0);h.tail=(0,base+.08,0);h.parent=core
    bpy.ops.object.mode_set(mode="OBJECT")
    for q in rig.pose.bones:q.rotation_mode="XYZ"
    for name,position in (("grip_socket",p),("tip_socket",(*tip,0))):
        o=bpy.data.objects.new(name,None);o.location=position;c.objects.link(o);bpy.context.view_layer.update()
        attach(o,rig,"head" if name=="tip_socket" else "grip")
    for o in c.objects:
        if o.type=="MESH":attach(o,rig,"head" if o in [lead,*detail] else "grip")
    if family=="thrust": hit=(0,.45,0);wind=(-13,-.175,-5)
    elif family=="chop":hit=(-49,.06,-8);wind=(45,-.05,7)
    else:hit=(-61,.08,-10);wind=(32,-.04,8)
    clip(rig,"Ready",[(1,(0,0,0)),(10,wind),(25,(0,0,0))])
    clip(rig,"Attack_"+family,[(1,(0,0,0)),(9,wind),(14,hit),(19,(-12,0,-3)),(31,(0,0,0))])
    bpy.ops.object.select_all(action="DESELECT")
    for o in c.objects:o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(OUT/(id+".glb")),export_format="GLB",use_selection=True,export_apply=True,export_animation_mode="NLA_TRACKS")
    for o in c.objects:
        if o.type=="EMPTY" and o.name.endswith("_socket"):o.name=label+" • "+o.name
    if selected: continue
    for track in rig.animation_data.nla_tracks:track.mute=True
    S.frame_set(1)
    rig.location=((i%4-1.5)*1.36,(((len(rows)-1)//4)*.5-i//4)*3.01,0)
    curve=bpy.data.curves.new(label,"FONT");curve.body=label;curve.size=.125;curve.align_x="CENTER";curve.materials.append(label_material)
    caption=bpy.data.objects.new(label+" caption",curve);c.objects.link(caption);caption.location=(rig.location.x,rig.location.y-1.33,.001)

if selected: sys.exit(0)
bpy.ops.mesh.primitive_plane_add(size=18,location=(0,0,-.18));bpy.context.object.data.materials.append(floor)
world=bpy.data.worlds.new("Forge ambient");S.world=world;world.use_nodes=True;world.node_tree.nodes["Background"].inputs["Strength"].default_value=.35
for n,p,E,m,h in (("Cool",(-3,2,6),1600,(.64,.82,1),6),("Warm",(4,-3,4),1250,(1,.54,.29),4)):
    light=bpy.data.lights.new(n,"AREA");light.energy=E;light.size=h;light.color=m
    o=bpy.data.objects.new(n,light);S.collection.objects.link(o);o.location=p;aim(o,(0,0,0))
c=bpy.data.cameras.new("Kit board");o=bpy.data.objects.new("Kit board",c);S.collection.objects.link(o);S.camera=o
o.location=(0,.44,14);o.rotation_euler=(0,0,0);c.type="ORTHO";c.ortho_scale=13.2
S.render.engine="CYCLES";S.cycles.use_denoising=False;S.cycles.samples=36
S.render.resolution_x=1020;S.render.resolution_y=1320;S.render.resolution_percentage=100;S.render.image_settings.file_format="PNG"
S.render.filepath=str(SCRATCH/"forge-roster.png")
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/"forge-roster.blend"),compress=True)
bpy.ops.render.render(write_still=True)
