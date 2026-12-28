import os, sys, math, json
import bpy, bmesh
import numpy as np
from mathutils import Vector, Matrix

bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
root=os.path.join(os.path.dirname(os.path.realpath(__file__)),'v3-fixed'); os.makedirs(root,exist_ok=True)
scene=bpy.context.scene
pal={'skin':'d5a18a','flush':'b8796e','lip':'a56666','ink':'211b2b','hair':'222638','hairlit':'333b55','hairtip':'525a78','silver':'dbe4f2','ivory':'f0e9d0','eye':'eee1d4','amber':'e89939','irisrim':'804022','coat':'33456e','coatlight':'486292','dark':'212f4d','pants':'293247','boot':'303448','bootshine':'464d66','gold':'bd8d45','rust':'9d503d','rustlit':'b76b4f','floor':'222d3a'}
def mat(n):
 c=tuple(int(pal[n][i:i+2],16)/255 for i in (0,2,4))
 rgb=tuple(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in c)
 m=bpy.data.materials.new(n);m.diffuse_color=(*rgb,1)
 m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*rgb,1);p.inputs['Roughness'].default_value=.53 if n=='skin' else .39 if n in ('eye','amber','gold') else .74
 if n=='gold':p.inputs['Metallic'].default_value=.35
 return m

M={n:mat(n) for n in pal}; records=[]
def mesh(n,verts,faces,col,weld=False):
 me=bpy.data.meshes.new(n); me.from_pydata(verts,[],faces);me.update()
 if weld:
  bm=bmesh.new();bm.from_mesh(me);bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=.00004)
  bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));bm.to_mesh(me);bm.free()
 ob=bpy.data.objects.new(n,me);scene.collection.objects.link(ob);me.materials.append(M[col])
 for p in me.polygons:p.use_smooth=True
 return ob

def el(c,r):
 def dist(x,y,z):
  a=(x-c[0])/r[0];b=(y-c[1])/r[1];cc=(z-c[2])/r[2]
  q=np.sqrt(a*a+b*b+cc*cc);return (q-1)*min(r)
 return dist

def capsule(a,b,r):
 a=np.array(a);b=np.array(b);v=b-a;den=float(v@v)
 def dist(x,y,z):
  d=np.clip(((x-a[0])*v[0]+(y-a[1])*v[1]+(z-a[2])*v[2])/den,0,1)
  return np.sqrt((x-a[0]-d*v[0])**2+(y-a[1]-d*v[1])**2+(z-a[2]-d*v[2])**2)-r
 return dist

def join(*fields,k=.02):
 def out(x,y,z):
  d=fields[0](x,y,z)
  for f in fields[1:]:
   g=f(x,y,z);h=np.maximum(k-np.abs(g-d),0)/k;d=np.minimum(d,g)-h*h*k*.25
  return d
 return out

O=np.array([(0,0,0),(1,0,0),(1,1,0),(0,1,0),(0,0,1),(1,0,1),(1,1,1),(0,1,1)])
T=((0,5,1,6),(0,1,2,6),(0,2,3,6),(0,3,7,6),(0,7,4,6),(0,4,5,6))
def iso(n,f,lo,hi,step,col):
 ax=[np.arange(a,b+step,step,dtype=np.float32) for a,b in zip(lo,hi)]
 gr=np.meshgrid(*ax,indexing='ij',sparse=True);vol=f(*gr);sh=np.array(vol.shape)-1
 co=[vol[ix:ix+sh[0],iy:iy+sh[1],iz:iz+sh[2]] for ix,iy,iz in O]
 vals=np.stack(co); cells=np.argwhere((vals.min(axis=0)<0)&(vals.max(axis=0)>=0))
 vertices=[];faces=[];lo=np.array(lo);cache={}
 def vert(key):
  if key in cache:return cache[key]
  a,b=map(np.array,key);u,v=vol[tuple(a)],vol[tuple(b)]
  p=lo+(a+float(u/(u-v))*(b-a))*step
  idx=len(vertices);vertices.append(tuple(p));cache[key]=idx
  return idx
 for i,j,l in cells:
  nodes=[(int(i+dx),int(j+dy),int(l+dz)) for dx,dy,dz in O]
  signs=vals[:,i,j,l]<0
  def edge(a,b):
   return vert(tuple(sorted((nodes[a],nodes[b]))))
  for tet in T:
   ins=[a for a in tet if signs[a]];outs=[a for a in tet if not signs[a]]
   if len(ins)==1:faces.append(tuple(edge(ins[0],b) for b in outs))
   if len(outs)==1:faces.append(tuple(edge(outs[0],b) for b in ins))
   if len(ins)==2:
    a,b,c,d=(edge(ins[0],outs[0]),edge(ins[0],outs[1]),edge(ins[1],outs[1]),edge(ins[1],outs[0]))
    faces.extend(((a,b,c),(a,c,d)))
 ob=mesh(n,vertices,faces,col,True);records.append({'field':n,'step':step,'triangles':len(faces)});return ob

def uv(name,c,sc,m):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=17,location=c)
 o=bpy.context.object;o.name=name;o.scale=sc;o.data.materials.append(M[m])
 for p in o.data.polygons:p.use_smooth=True
 return o

def loft(name,items,col,sides=24):
 verts=[];faces=[]
 for (x,y,z,rx,ry) in items:
  verts.extend((x+rx*math.cos(i*math.tau/sides),y+ry*math.sin(i*math.tau/sides),z) for i in range(sides))
 for j in range(len(items)-1):
  for i in range(sides):
   k=(i+1)%sides;a=j*sides
   faces.append((a+i,a+k,a+sides+k,a+sides+i))
 faces.extend((tuple(reversed(range(sides))),tuple(range((len(items)-1)*sides,len(items)*sides))))
 return mesh(name,verts,faces,col)

def pipe(n,points,r,col):
 cu=bpy.data.curves.new(n,'CURVE');cu.dimensions='3D';cu.resolution_u=12;cu.bevel_resolution=3;cu.bevel_depth=r;cu.use_fill_caps=True
 sp=cu.splines.new('BEZIER');sp.bezier_points.add(len(points)-1)
 for b,co in zip(sp.bezier_points,points):b.co=co;b.handle_left_type='AUTO';b.handle_right_type='AUTO'
 ob=bpy.data.objects.new(n,cu);scene.collection.objects.link(ob);cu.materials.append(M[col]);return ob

# Anatomical unions, front is negative Y, scale in meters.
head=join(el((0,.008,1.746),(.100,.085,.124)),el((0,-.018,1.704),(.083,.068,.093)),el((0,-.011,1.652),(.045,.055,.039)),
 el((0,-.070,1.719),(.017,.020,.032)),el((0,-.084,1.699),(.021,.026,.017)),el((0,-.064,1.674),(.037,.023,.021)),k=.020)
iso('Cheekbone, jaw and nose — joined implicit field',head,(-.139,-.134,1.595),(.14,.123,1.89),.0034,'skin')
iso('Neck field',join(capsule((0,0,1.51),(0,0,1.655),.043),el((0,.005,1.551),(.058,.049,.072))),(-.081,-.076,1.438),(.081,.08,1.714),.006,'skin')
def skin_y(x,z):
 y0,y1=-.143,.013
 for _ in range(22):
  u=(y0+y1)*.5
  if head(x,u,z)<0:y1=u
  else:y0=u
 return (y0+y1)*.5
def onto(path,depth):
 return [(x,skin_y(x,z)-depth,z) for x,z in path]
for s in [-1,1]:
 ear=uv('Pinnea',(.095*s,-.003,1.726),(.017,.023,.031),'skin');ear.rotation_euler[1]=-.21*s
 uv('Ear concha',(.104*s,-.021,1.728),(.007,.006,.018),'flush')
 # Contour-project the lids and aperture onto the same signed-distance head.
 x=.045*s;zc=1.743;flat=lambda xx,zz:skin_y(xx,zz)-.0022
 verts=[(x,flat(x,zc)-.0028,zc)]; contour=[]
 for k in range(24):
  a=math.tau*k/24; dx=math.cos(a); z=zc+.0105*math.sin(a)*(1-.32*abs(dx))+.0038*s*dx
  px=x+.027*dx;verts.append((px,flat(px,z),z));contour.append((px,flat(px,z)-.001,z))
 mesh('Almond sclera • fitted projection',verts,[(0,k+1,(k+1)%24+1) for k in range(24)],'eye')
 iy=flat(x,zc)-.0038
 uv('Amber iris outline',(x,iy,zc),(.0092,.003,.009),'irisrim')
 uv('Honey iris',(x,iy-.0024,zc),(.0076,.0023,.0077),'amber')
 uv('Pupil',(x,iy-.0040,zc),(.00365,.00124,.0046),'ink')
 uv('Single clean catchlight',(x-.0035,iy-.005,zc+.0044),(.0022,.0009,.0019),'ivory')
 pipe('Upper almond edge',contour[:13],.0017,'ink')
 pipe('Restrained lower lash',contour[14:23],.0007,'lip')
 pipe('Tapered brow',onto([(.019*s,1.765),(.040*s,1.775),(.061*s,1.778),(.076*s,1.771)],.0019),.0025,'hair')
pipe('Separate upper lip',onto([(-.023,1.667),(-.008,1.672),(.005,1.669),(.023,1.667)],.0019),.0019,'lip')
pipe('Quiet neutral mouth',onto([(-.021,1.666),(-.001,1.666),(.020,1.666)],.0024),.0012,'ink')
pipe('Lower lip plane',onto([(-.015,1.663),(0,1.661),(.014,1.663)],.0010),.0019,'flush')

# The cropped structured fabric is the union of torso and shoulder volumes, cut at hem.
jack_raw=join(el((0,.015,1.397),(.153,.093,.179)),el((0,.007,1.276),(.134,.084,.121)),
 el((-.131,.015,1.471),(.081,.070,.069)),el((.131,.015,1.471),(.081,.070,.069)),k=.035)
iso('Boxy indigo jacket — implicit field',lambda x,y,z:np.maximum(jack_raw(x,y,z),1.214-z),(-.25,-.122,1.18),(.25,.126,1.602),.007,'coat')
loft('High standing ivory collar',[(0,-.003,1.490,.070,.068),(0,-.001,1.531,.061,.061),(0,-.001,1.581,.054,.052)],'ivory')
pipe('Front overlap',[(.029,-.079,1.497),(.029,-.084,1.420),(.023,-.081,1.335),(.030,-.077,1.228)],.004,'dark')
pipe('Saffron collar clasp',[(-.019,-.073,1.499),(.011,-.078,1.502),(.047,-.067,1.498)],.0039,'gold')
for z in (1.455,1.390,1.323):
 o=uv('Sewn brass button',(.034,-.087,z),(.0065,.0031,.0065),'gold')
for s in (-1,1):
 before=set(scene.objects)
 arm=join(capsule((.161*s,.012,1.470),(.211*s,.022,1.310),.052),capsule((.207*s,.024,1.335),(.232*s,-.011,1.145),.039),k=.032)
 iso('Sleeve seam field '+str(s),arm,(-.31 if s<0 else .08,-.10,1.08),(-.08 if s<0 else .31,.10,1.55),.007,'coat')
 loft('Indigo turned cuff',[(.234*s,-.015,1.109,.033,.030),(.230*s,-.010,1.141,.042,.039),(.226*s,-.006,1.162,.044,.039)],'dark')
 pipe('Brass handbound cuff seam',[(.252*s,-.043,1.141),(.230*s,-.050,1.139),(.210*s,-.043,1.139)],.0024,'gold')
 uv('Palm',(.235*s,-.014,1.088),(.028,.019,.045),'skin')
 for j in range(4):
  uv('Relaxed finger',((.216+j*.012)*s,-.016+(j%2)*.003,1.050+abs(j-1.5)*.004),(.008,.010,.024),'skin').rotation_euler[1]=(j-1.5)*.15*s
 uv('Thumb',(.208*s,-.030,1.086),(.010,.013,.023),'skin').rotation_euler[1]=-.35*s
 pipe('Shoulder topstitch',[(.069*s,-.050,1.525),(.141*s,-.045,1.521),(.186*s,-.029,1.504)],.002,'coatlight')
 bpy.context.view_layer.update()
 for ob in set(scene.objects)-before:
  pivot=Vector((.155*s,.015,1.475))
  b=Matrix.Translation(pivot)@Matrix.Rotation(s*.133,4,'Y')@Matrix.Rotation(s*.045 if s<0 else .103,4,'X')@Matrix.Translation(-pivot)
  ob.matrix_world=b@ob.matrix_world
 pipe('Welt pocket edge',[(.057*s,-.077,1.344),(.107*s,-.070,1.358),(.132*s,-.047,1.364)],.004,'coatlight')

loft('Rust sash crossing the natural waist',[(0,0,1.145,.136,.084),(0,-.001,1.177,.144,.093),(0,0,1.223,.142,.090)],'rust')
for z in (1.157,1.174,1.199):
 pipe('Woven sash crease',[(-.130,-.041,z-.003),(-.069,-.084,z+.003),(.015,-.093,z),(.082,-.077,z+.011),(.133,-.037,z+.009)],.0027,'rustlit')
loft('Sash end folded panel',[(.116,-.058,.953,.020,.008),(.106,-.061,1.036,.031,.010),(.103,-.068,1.133,.037,.012),(.111,-.071,1.185,.026,.015)],'rust')
pipe('Doubled hem',[(-.134,-.024,1.217),(-.078,-.068,1.215),(0,-.087,1.219),(.083,-.064,1.214),(.135,-.016,1.214)],.0038,'dark')
for s in (-1,1):
 x=.084*s
 loft('Straight field trousers',[(x,-.002,.188,.037,.038),(x,.005,.305,.042,.049),(x,.011,.455,.048,.052),
 (x,-.012,.566,.049,.057),(x,.008,.658,.051,.063),(x,.010,.824,.061,.068),(x,.005,.997,.068,.078),(x,0,1.174,.075,.087)],'pants')
 pipe('Twill side seam',[(.135*s,-.025,1.142),(.128*s,-.035,.873),(.129*s,-.038,.662),(.119*s,-.026,.365)],.0021,'dark')
 loft('Field boot and fitted shin shaft',[(x,-.048,.052,.051,.100),(x,-.054,.077,.050,.100),(x,-.040,.119,.049,.080),(x,-.012,.152,.041,.052),(x,.007,.270,.045,.048),(x,.008,.316,.046,.046)],'boot')
 loft('Low rubber sole',[(x,-.047,.035,.053,.103),(x,-.047,.058,.055,.106),(x,-.049,.067,.052,.105)],'ink')
 pipe('Boot shaft facing',[(x-.037,-.019,.299),(x,-.036,.302),(x+.037,-.019,.299)],.0046,'bootshine')
 pipe('Boot toe seams',[(x-.037,-.114,.095),(x,-.139,.100),(x+.037,-.114,.095)],.0033,'bootshine')

# Swept crown plus independent curved, tapered lock meshes with cross-section orientation.
cap=el((0,.017,1.797),(.108,.092,.105))
iso('Inswept hair crown field',lambda x,y,z:np.maximum(cap(x,y,z),1.713-z + .041*np.clip(-y/.077,0,1) + .013*np.sin((x+.006)*37)*np.clip(-y/.087,0,1)),(-.13,-.087,1.696),(.13,.123,1.925),.0038,'hair')
def bez(points,t):
 return (1-t)**3*points[0]+3*(1-t)**2*t*points[1]+3*(1-t)*t*t*points[2]+t**3*points[3]
def lock(n,P,rw,th,col):
 V=[];F=[];P=np.array(P);sides=10;N=24
 for i in range(N):
  t=i/(N-1);a=bez(P,t);a[2]-=.24*max(a[2]-1.810,0); v=Vector(bez(P,min(1,t+.001))-bez(P,max(0,t-.001))).normalized()
  v2=v.cross(Vector((0,-1,.17))).normalized();v3=v.cross(v2).normalized()
  factor=max(.010,(1-t)**.63)*(.72+.45*math.sin(t*math.pi))
  for j in range(sides):
   b=j*math.tau/sides;p=Vector(a)+v2*(math.cos(b)*rw*factor)+v3*(math.sin(b)*th*factor);V.append(tuple(p))
 for i in range(N-1):
  for j in range(sides):F.append((i*sides+j,i*sides+(j+1)%sides,(i+1)*sides+(j+1)%sides,(i+1)*sides+j))
 F.extend([tuple(reversed(range(sides))),tuple(range((N-1)*sides,N*sides))]);return mesh(n,V,F,col,True)
paths=[
 ((-.071,-.019,1.846),(-.077,-.070,1.917),(.057,-.096,1.884),(.095,-.091,1.732)),
 ((-.074,-.037,1.830),(-.044,-.103,1.918),(.057,-.109,1.866),(.071,-.106,1.765)),
 ((-.056,-.034,1.861),(-.011,-.091,1.935),(.064,-.093,1.885),(.112,-.051,1.797)),
 ((-.052,-.018,1.871),(.004,-.056,1.940),(.083,-.059,1.906),(.116,-.009,1.824)),
 ((-.048,-.052,1.865),(-.078,-.081,1.854),(-.101,-.064,1.806),(-.101,-.053,1.730)),
 ((-.037,-.018,1.867),(-.114,-.045,1.865),(-.117,-.019,1.797),(-.090,-.007,1.714)),
 ((-.047,.018,1.877),(.028,.036,1.931),(.09,.066,1.873),(.107,.048,1.786)),
 ((-.052,.028,1.875),(-.086,.076,1.85),(-.085,.082,1.784),(-.071,.065,1.716)),
 ((.006,.040,1.877),(.053,.104,1.901),(.018,.118,1.810),(.004,.085,1.719)),
]
for i,p in enumerate(paths):
 lock('Directionally sculpted lock %02d'%i,p,.035 if i<4 else .027,.018 if i<3 else .014,('hairlit','hair','hairtip','hairlit')[i%4] if i<4 else 'hair')
 q=np.array(p).copy();q[:,1]-=.006;q[:,2]+=.002
 lock('Narrow highlight filament %02d'%i,q,.007,.003,'hairtip' if i in (1,2) else 'hairlit')
lock('Ivory lightning lock',((-.052,-.058,1.875),(-.024,-.113,1.918),(.037,-.124,1.882),(.051,-.117,1.787)),.016,.007,'silver')

# Hairline feathers bridge the cap to the asymmetric sweep.
for i in range(7):
 x=-.064+i*.017
 lock('Cap-to-fringe feather %02d'%i,((x-.015,-.049,1.867-i*.003),(x-.029,-.073,1.868-i*.002),(x-.018,-.091,1.817-i*.002),(x+.009,-.085,1.771-i*.001)),.012,.008,'hairlit' if i in (1,4) else 'hair')
pipe('Ivory collar upper rolled edge',[(-.043,-.027,1.575),(-.027,-.045,1.58),(0,-.052,1.58),(.027,-.045,1.58),(.043,-.027,1.575)],.0027,'ivory')
# Reduce repeated lattice triangles without changing the SDF generation. Keep the authored source.
for ob in list(scene.objects):
 if ob.type=='MESH' and len(ob.data.polygons)>14000:
  bpy.context.view_layer.objects.active=ob;ob.select_set(True)
  mod=ob.modifiers.new('Localized implicit surface reduction','DECIMATE');mod.ratio=.25
  bpy.ops.object.modifier_apply(modifier=mod.name);ob.select_set(False)

# Studio capture only; all photos are orthographic views of the same model.
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(root,'storm-courier-04-v3.blend'))
bpy.ops.export_scene.gltf(filepath=os.path.join(root,'storm-courier-04-v3.glb'),export_format='GLB')
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,.028));bpy.context.object.data.materials.append(M['floor'])
scene.render.engine='CYCLES';scene.cycles.samples=18;scene.cycles.use_denoising=False;scene.render.threads_mode='FIXED';scene.render.threads=2
scene.render.image_settings.file_format='PNG'
scene.world.use_nodes=True;scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.16,.20,.29,1);scene.world.node_tree.nodes['Background'].inputs[1].default_value=.40
scene.view_settings.view_transform='AgX';scene.view_settings.look='AgX - Medium High Contrast';scene.view_settings.exposure=-.74
def light(n,c,energy,size):
 d=bpy.data.lights.new(n,'AREA');d.energy=energy;d.color=c;d.shape='DISK';d.size=size
 ob=bpy.data.objects.new(n,d);scene.collection.objects.link(ob);return ob
lights=[light('Warm key',(1,.88,.82),380,1.6),light('Cold fill',(.60,.73,1),125,1.7),light('Steel rim',(.64,.82,1),250,1.05)]
cam=bpy.data.objects.new('Capture',bpy.data.cameras.new('Capture'));scene.collection.objects.link(cam);scene.camera=cam;cam.data.type='ORTHO'
for label,angle,por in [('front',0,False),('three-quarter',42,False),('face',24,True),('profile',90,False)]:
 target=Vector((0,0,1.695 if por else .974));a=math.radians(angle)
 fw=Vector((math.sin(a),-math.cos(a),0));side=Vector((math.cos(a),math.sin(a),0))
 cam.location=target+fw*5+Vector((0,0,.055 if por else .15));cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.ortho_scale=.39 if por else 2.10
 for ob,v in zip(lights,(fw*1.9-side*1.25+Vector((0,0,1.6)),fw*1.35+side*1.5+Vector((0,0,.44)),-fw*1.8+side*.87+Vector((0,0,1.25)))):
  ob.location=target+v;ob.rotation_euler=(target-ob.location).to_track_quat('-Z','Y').to_euler()
 scene.render.resolution_x=430 if por else 465;scene.render.resolution_y=520 if por else 635
 scene.render.filepath=os.path.join(root,label+'.png');bpy.ops.render.render(write_still=True)
open(os.path.join(root,'proof.json'),'w').write(json.dumps({'original':True,'technique':'Marching tetrahedra on original signed-distance unions plus feature lofts','implicit':records,'source':'storm-v3.py','rigged':False,'views':['front','three-quarter','face','profile']},indent=2))
