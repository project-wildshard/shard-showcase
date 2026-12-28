import bpy,bmesh,math,os
from mathutils import Vector,Quaternion
from math import sin,cos,pi
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.abspath('base-male.glb'))
A=bpy.data.objects['Armature'];B=bpy.data.objects['Body'];F=bpy.data.objects['Face']
for o in list(bpy.data.objects):
 if o not in (A,B,F): bpy.data.objects.remove(o,do_unlink=True)
def mat(name,c,rough=.8,metal=0):
 m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal;return m
ink=mat('01 • raven fibre',(.022,.032,.059),.48);lightink=mat('02 • raven glint',(.047,.066,.101),.43);silver=mat('03 • pearl flash',(.60,.68,.69),.56);silverdark=mat('04 • pearl root',(.27,.34,.39),.6)
indigo=mat('05 • deep indigo',(.036,.071,.15));shadow=mat('06 • lapel navy',(.018,.035,.073));rim=mat('07 • midnight blue braid',(.098,.19,.30));ivory=mat('08 • warm linen',(.76,.69,.49));brass=mat('09 • aged brass',(.60,.33,.072),.32,.67);rust=mat('10 • oxblood cotton',(.30,.055,.026));rustlight=mat('11 • cinnabar woven edge',(.51,.113,.043));pants=mat('12 • ink canvas',(.049,.052,.066));boot=mat('13 • waxed leather',(.077,.047,.034),.45);sole=mat('14 • heels',(.022,.022,.021))
def bone(name):return 'J_Bip_C_'+name
def mesh(name,vs,fs,material,binding=None):
 m=bpy.data.meshes.new(name);m.from_pydata(vs,[],fs);m.update();o=bpy.data.objects.new(name,m);bpy.context.collection.objects.link(o);m.materials.append(material)
 for f in m.polygons:f.use_smooth=True
 if binding:
  vg={}
  for i,v in enumerate(vs):
   for b,w in (binding(v) if callable(binding) else [(binding,1)]):
    if w<=0:continue
    if b not in vg:vg[b]=o.vertex_groups.new(name=b)
    vg[b].add([i],w,'REPLACE')
  md=o.modifiers.new('Native skin','ARMATURE');md.object=A
 return o
def loopmesh(name,rings,m,bind,cap=True):
 n=len(rings[0]); fs=[(j*n+k,j*n+(k+1)%n,(j+1)*n+(k+1)%n,(j+1)*n+k) for j in range(len(rings)-1) for k in range(n)]
 if cap:fs.extend([tuple(range(n-1,-1,-1)),tuple(range((len(rings)-1)*n,len(rings)*n))])
 return mesh(name,[v for L in rings for v in L],fs,m,bind)
def gm(name,pts,width,deep,m,bind=bone('Head')):
 # hand-directed wind locks, cross-sections tapered independent of bend
 rings=[]
 for i,q in enumerate(pts):
  p=Vector(q);t=Vector(pts[min(i+1,len(pts)-1)])-Vector(pts[max(i-1,0)]);t.normalize();n=t.cross(Vector((0,1,0)))
  if n.length<.03:n=t.cross(Vector((1,0,0)))
  n.normalize();f=n.cross(t)
  rings.append([tuple(p+n*(width[i]*cos(2*pi*k/8))+f*(deep[i]*sin(2*pi*k/8))) for k in range(8)])
 o=loopmesh(name,rings,m,bind);sub=o.modifiers.new('Sculpt continuity','SUBSURF');sub.levels=1;sub.render_levels=1
 return o
def bindtor(v):
 z=v[2];b=min(1,max(0,(z-1.10)/.21));return [(bone('Spine'),1-b),(bone('Chest'),b)]
def ring(z,rx,ry,offset=.007,n=56,mod=0):
 return [(rx*cos(a),offset+ry*sin(a),z+mod*cos(2*a)) for a in [2*pi*k/n for k in range(n)]]
# Remove original uniform, tie and generic scalp; keep CC0 topology for skin, trousers and boots.
B.shape_key_clear()
bm=bmesh.new();bm.from_mesh(B.data)
bad=[]
for p in bm.faces:
 xyz=B.matrix_world@p.calc_center_median()
 if p.material_index in (1,2,5) or p.material_index==0 and ((1.06<xyz.z<1.449 and abs(xyz.x)<.598) or xyz.z>1.729):
  bad.append(p)
bmesh.ops.delete(bm,geom=bad,context='FACES');empt=[v for v in bm.verts if not v.link_faces];bmesh.ops.delete(bm,geom=empt,context='VERTS');bm.to_mesh(B.data);bm.free()
B.data.materials[3]=pants;B.data.materials[4]=boot
# New face shape in all corresponding morph targets. Keep rig, distinct brow/eye rendering.
def sculpt(c):
 x,y,z=F.matrix_world@c
 x=x-.0005
 jaw=max(0,1-abs(z-1.538)/.048); brow=max(0,1-abs(z-1.623)/.038)
 nw=max(0,1-abs(x)/.045)*max(0,1-abs(z-1.571)/.060)
 return F.matrix_world.inverted()@Vector((.0005+x*(.96+.085*jaw),y+.0065*nw,z+(abs(x)*.055-.001)*brow))
for v in F.data.vertices:v.co=sculpt(v.co)
if F.data.shape_keys:
 for s in F.data.shape_keys.key_blocks:
  for v in s.data:v.co=sculpt(v.co)
# Replace only the iris image with a generated warm amber tint that retains native alpha/paint.
imslot=F.data.materials[2]
for n in imslot.node_tree.nodes:
 if n.type=='TEX_IMAGE' and n.image:
  img=n.image.copy();img.name='Courier · hand-remapped amber iris'; px=list(img.pixels)
  for i in range(0,len(px),4):
   r,g,b,a=px[i:i+4];Y=.26*r+.54*g+.20*b
   if a>0:px[i:i+3]=(min(1,.12+1.1*Y),.77*Y,.22*Y)
  img.pixels=px;img.pack();n.image=img;break
# Cap above preserved scalp: back and temples, low behind ears.
vs=[];rs=[]
for i in range(13):
 t=.028+(pi/2-.028)*i/12
 rs.append([(.109*cos(a)*sin(t),.003+(.108+.022*max(0,-sin(a)))*sin(a)*sin(t),1.666+.109*cos(t)-.073*max(0,-sin(a))*sin(t)**3+.008*max(0,sin(a))*sin(t)**2+.017*cos(a)*max(0,sin(a))*sin(t)**2) for a in [k*2*pi/48 for k in range(48)]])
loopmesh('Close-cropped fitted scalp',rs,ink,bone('Head'),False)
# Long swept sections: cover crown with large readable asymmetry plus back/temple tapered pieces.
for i in range(9):
 u=(i-4)/4
 pts=[(-.068+u*.023,-.050+u*.023,1.734),
 (-.059+u*.017,-.005+u*.019,1.782+(.010 if i<5 else 0)),
 (-.020+u*.014,.052+u*.010,1.790+u*.012),
 (.031+u*.019,.097+u*.006,1.755+u*.017),
 (.073+u*.008,.112-u*.005,1.676+u*.027),
 (.074+u*.010,.108-u*.006,1.613+u*.033)]
 m=silver if i==5 else lightink if i in (1,6) else ink
 if i==5:pts=[(x-.004,y+(.003 if j==0 else .013),z+(.007 if j<3 else 0)) for j,(x,y,z) in enumerate(pts)]
 gm(f'Swept fringe {i+1:02}',pts,[.009,.017,.018,.015,.010,.001] if i==5 else [.009,.022,.024,.020,.015,.001],[.007,.013,.016,.010,.006,.0008],m)
for d in [-1,1]:
 for i in range(5):
  gm('Comb-over temple return '+str((d,i)),[(d*(.023+i*.013),-.048,1.764-i*.007),(d*(.045+i*.014),-.064,1.758-i*.010),(d*(.059+i*.013),-.070,1.719-i*.012),(d*(.054+i*.010),-.076,1.648-i*.008),(d*(.032+i*.013),-.064,1.562-i*.004)],
   [.009,.024,.023,.013,.001],[.006,.012,.010,.006,.0006],lightink if i==2 else ink)
for i in range(6):
 x=(i-2.5)*.027
 gm('Nape chips '+str(i),[(x*.7,-.081,1.726),(x,-.108,1.687),(x*.95,-.089,1.619),(x*.78,-.068,1.547)],
 [.014,.024,.019,.001],[.006,.012,.008,.0006],ink)
# Shaped coat with suppressed waist and armored storm shoulder, not the uniform.
rings=[ring(*m) for m in [(1.085,.126,.093,.007,56,.011),(1.113,.136,.098,.006,56,.007),(1.180,.128,.094,.006,56,.005),(1.244,.151,.103,.009,56,.003),(1.318,.169,.106,.006,56,.001),(1.388,.175,.104,.001,56,.001),(1.438,.141,.079,-.001,56,0),(1.456,.071,.059,-.004,56,0)]]
loopmesh('01 Tailored cropped weather shell',rings,indigo,bindtor,False)
def strip(name,pts,width,m,bind=bindtor):return gm(name,pts,[width]*(len(pts)),[width*.55]*len(pts),m,bind)
strip('Continuous rolled coat hem',rings[0]+rings[0][:1],.005,rim)
for d in [-1,1]:
 S='R' if d>0 else 'L';uo='J_Bip_'+S+'_UpperArm';lo='J_Bip_'+S+'_LowerArm'
 def arm(v):
  x=abs(v[0]); k=min(1,max(0,(x-.31)/.12));a=min(1,max(0,(x-.106)/.139));return [(bone('Chest'),1-a),(uo,a*(1-k)),(lo,a*k)]
 def sleeve(x,rad,z,dep=1):return [(d*x,.01+rad*cos(2*pi*k/28)*dep,z+rad*sin(2*pi*k/28)) for k in range(28)]
 loopmesh('Fitted tapered sleeve '+S,[sleeve(x,r,z,d) for x,r,z,d in [(.112,.073,1.394,.96),(.151,.078,1.399,.95),(.192,.076,1.399,.95),(.24,.066,1.400,.98),(.31,.053,1.397,.97),(.39,.046,1.392,1.03),(.46,.041,1.392,1.08),(.52,.035,1.393,1.05),(.557,.033,1.393,1.04),(.586,.034,1.393,1.04)]], indigo,arm,False)
 loopmesh('Rolled leather cuff '+S,[sleeve(x,r,1.393,1.06) for x,r in [(.551,.038),(.561,.039),(.582,.038),(.59,.034)]],shadow,arm,False)
 loopmesh('Cuff stitch '+S,[sleeve(x,r,1.393,1.06) for x,r in [(.568,.04),(.573,.04)]],rim,arm,False)
 # Shoulder seam piping over real shoulders
 loopmesh('Inset upper-arm binding '+S,[sleeve(x,r,1.399,.965) for x,r in [(.204,.076),(.214,.074)]],shadow,arm,False)
def plate(name,vs,m,bi=bindtor,th=.003):
 f=[tuple(range(len(vs)))];o=mesh(name,vs,f,m,bi);mod=o.modifiers.new('Cloth thickness','SOLIDIFY');mod.thickness=th;return o
# Under-cravat and folded asymmetric lapels are separate cloth, not material marking.
loopmesh('Ivory high stand collar', [ring(*q) for q in [(1.428,.090,.061,-.006,48,0),(1.465,.073,.056,-.007,48,-.004),(1.501,.064,.052,-.007,48,-.005)]],ivory,bone('Neck'),False)
for d in [-1,1]:
 plate('Ivory split folded collar',[(d*.008,.067,1.475),(d*.052,.057,1.504),(d*.081,.072,1.441),(d*.028,.100,1.378)],ivory)
 plate('Storm lapel',[(d*.078,.070,1.451),(d*.126,.082,1.397),(d*.081,.106,1.308),(d*.047,.111,1.331),(d*.029,.101,1.372)],shadow)
 strip('Thin piped lapel',[(d*.078,.072,1.451),(d*.126,.084,1.397),(d*.081,.109,1.308)],.0028,rim)
strip('Asymmetric bound closure',[(-.018,.109,1.105),(-.018,.109,1.205),(.022,.115,1.296),(.037,.108,1.363)],.0058,shadow)
for i in range(3):
 h=1.268+i*.046;x=.005+i*.006
 plate('Forged brass bridge',[(x-.018,.108,h-.005),(x+.032,.108,h+.004),(x+.030,.115,h+.013),(x-.021,.116,h+.005)],brass,th=.007)
# Oxblood lower sash wraps completely, offset knot and weighted draped ends.
loopmesh('Bias-cut rust waist sash',[ring(*q) for q in [(1.045,.125,.094,.007,56,.009),(1.060,.135,.099,.007,56,.018),(1.096,.141,.104,.007,56,.013),(1.121,.141,.102,.007,56,.011)]],rust,bone('Hips'),False)
strip('Sash upper rib',ring(1.111,.142,.105,.007,56,.012)+[ring(1.111,.142,.105,.007,56,.012)[0]],.0025,rustlight,bone('Hips'))
for i in (0,1):
 plate('Wind dragged sash tail', [(.091,.078,1.083),(.129,.061,1.093),(.181+i*.027,.018,1.008-i*.021),(.192+i*.013,-.028,.928-i*.029),(.156+i*.01,-.018,.947-i*.029),(.143+i*.022,.032,1.009-i*.02)],rustlight if i==1 else rust,bone('Hips'))
plate('Courier raised belt plaque',[(-.018,.116,1.084),(.018,.117,1.093),(.036,.115,1.070),(.018,.118,1.050),(-.021,.119,1.050),(-.035,.117,1.065)],brass,bone('Hips'),.006)
# UV maps: for generated coat art one compact tiling image, procedural weave original, no external texture.
import random
random.seed(23)
weave=bpy.data.images.new('Storm courier twill atlas',128,128,alpha=True)
p=[]
for y in range(128):
 for x in range(128):
  v=.46+.065*sin((x+2*y)*pi/3)+.035*cos(y*pi/2)+random.random()*.035
  p += [v,v,v,1]
weave.pixels=p;weave.pack()
for o in bpy.data.objects:
 if o.type!='MESH' or o in [F,B]:continue
 uv=o.data.uv_layers.new(name='ClothUV')
 for f in o.data.polygons:
  for k in f.loop_indices:
   co=o.data.vertices[o.data.loops[k].vertex_index].co
   uv.data[k].uv=(co.x*2.0+co.y*1.13,co.z*2.7)
for m in (indigo,shadow,ivory,rust):
 n=m.node_tree.nodes; tex=n.new('ShaderNodeTexImage');tex.image=weave;bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.19;bump.inputs['Distance'].default_value=.0007
 m.node_tree.links.new(tex.outputs['Color'],bump.inputs['Height']);m.node_tree.links.new(bump.outputs['Normal'],n.get('Principled BSDF').inputs['Normal'])
# Export neutral first with all pose transforms identity; save actual dressed animation study separately.
for o in list(bpy.data.objects):
 if o.type!='MESH' or o in [F,B]:continue
 bpy.context.view_layer.objects.active=o
 for mod in list(o.modifiers):
  if mod.type in {'SUBSURF','SOLIDIFY'}:
   bpy.ops.object.modifier_apply(modifier=mod.name)
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('storm-courier-neutral.blend'))
bpy.ops.export_scene.gltf(filepath=os.path.abspath('storm-courier.glb'),export_format='GLB',export_extras=True,export_animations=False,export_yup=True)
# Pose upper/lower arms from actual mapped glTF bones.
for side,sign in [('L',-1),('R',1)]:
 pb=A.pose.bones['J_Bip_'+side+'_UpperArm']; axis=pb.bone.matrix_local.to_quaternion().inverted()@Vector((0,1,0));pb.rotation_mode='QUATERNION';pb.rotation_quaternion=Quaternion(axis,sign*math.radians(72 if side=='L' else 69))
 bpy.context.view_layer.update()
# Render same pose/anatomy three sides, mesh-based. 
sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=16;sc.cycles.use_denoising=False;sc.render.threads_mode='FIXED';sc.render.threads=2
sc.render.resolution_x=720;sc.render.resolution_y=1000;sc.render.resolution_percentage=100
sc.world=bpy.data.worlds.new('Slate studio');sc.world.use_nodes=True;sc.world.node_tree.nodes['Background'].inputs[0].default_value=(.09,.14,.18,1);sc.world.node_tree.nodes['Background'].inputs[1].default_value=.34
sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast'
floor=mat('Studio • desaturated storm',(.065,.105,.125))
bpy.ops.mesh.primitive_plane_add(size=200);o=bpy.context.object;o.data.materials.append(floor)
def look(o,t):o.rotation_euler=(Vector(t)-o.location).to_track_quat('-Z','Y').to_euler()
def area(n,loc,col,w,size):
 d=bpy.data.lights.new(n,'AREA');d.energy=w;d.shape='DISK';d.size=size;d.color=col;o=bpy.data.objects.new(n,d);sc.collection.objects.link(o);o.location=loc;look(o,(0,0,1.07))
area('Warm shaping key',(-2.6,3.2,4.1),(1,.83,.68),570,3)
area('Cool bounce',(2.5,1.5,3.1),(.58,.76,1),340,3.2)
area('Edge light',(0,-2.9,3.6),(.54,.83,1),490,2.4)
area('Rear soft cloth lift',(-2.1,-2,2.7),(1,.69,.54),260,2.2)
d=bpy.data.cameras.new('Measured camera');o=bpy.data.objects.new('Measured camera',d);sc.collection.objects.link(o);sc.camera=o;d.type='ORTHO';d.ortho_scale=2.02
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('storm-courier-studio.blend'))
