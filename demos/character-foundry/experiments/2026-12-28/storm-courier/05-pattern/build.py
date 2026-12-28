import bpy, math, json
from mathutils import Vector
from pathlib import Path
from math import sin,cos,pi
P=Path(__file__).resolve().parent
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
s=bpy.context.scene
def mat(name, rgb, rough=.62, metal=0):
 m=bpy.data.materials.new(name);m.diffuse_color=(*rgb,1);m.use_nodes=True;n=m.node_tree.nodes.get('Principled BSDF');n.inputs['Base Color'].default_value=(*rgb,1);n.inputs['Roughness'].default_value=rough;n.inputs['Metallic'].default_value=metal;return m
skin=mat('apricot warm clay',(.64,.34,.24),.48);warm=mat('ear and lip warmth',(.48,.19,.14))
hair=mat('charcoal indigo hair',(.026,.034,.057),.57); hairhi=mat('cool folded hair ridges',(.046,.054,.088),.56); white=mat('ivory forelock',(.67,.70,.72),.43)
eye=mat('eye warm porcelain',(.85,.792,.68),.34); iris=mat('amber',(.59,.195,.026),.28); chiar=mat('iris outer burnt umber',(.19,.065,.017),.35);ink=mat('charcoal line',(.009,.008,.014),.48)
linen=mat('unbleached ivory linen',(.74,.65,.45)); navy=mat('indigo twill',(.035,.077,.146)); cobalt=mat('indigo panel variant',(.049,.107,.194)); edge=mat('woven blue edging',(.101,.183,.256)); deep=mat('tailored deep shadow',(.019,.038,.070)); rust=mat('oxidised vermilion sash',(.43,.067,.031)); rustedge=mat('orange hem thread',(.65,.175,.055)); brass=mat('aged brass',(.55,.29,.055),.31,.7); pants=mat('charcoal trousers',(.039,.051,.068)); boot=mat('oiled leather',(.078,.052,.047)); sole=mat('boot sole',(.020,.022,.023))
def mesh(name, vv,ff, m, smooth=True, thick=0):
 d=bpy.data.meshes.new(name);d.from_pydata(vv,[],ff);d.update();o=bpy.data.objects.new(name,d);s.collection.objects.link(o);o.data.materials.append(m)
 if smooth:
  for p in d.polygons:p.use_smooth=True
 if thick:
  mod=o.modifiers.new('fabric thickness','SOLIDIFY');mod.thickness=thick
 return o
def uv(name, xyz,scale,m, rot=(0,0,0)):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,location=xyz)
 o=bpy.context.object;o.name=name;o.scale=scale;o.rotation_euler=rot;o.data.materials.append(m)
 for p in o.data.polygons:p.use_smooth=True
 return o
def curve(name, pts, radius,m):
 d=bpy.data.curves.new(name,'CURVE');d.dimensions='3D';d.resolution_u=16;d.bevel_depth=radius;d.bevel_resolution=3
 sp=d.splines.new('BEZIER');sp.bezier_points.add(len(pts)-1)
 for p,v in zip(sp.bezier_points,pts):p.co=v;p.handle_left_type='AUTO';p.handle_right_type='AUTO'
 o=bpy.data.objects.new(name,d);s.collection.objects.link(o);o.data.materials.append(m);return o
def lerp(table,z):
 if z<=table[0][0]:return table[0][1:]
 if z>=table[-1][0]:return table[-1][1:]
 for a,b in zip(table,table[1:]):
  if a[0]<=z<=b[0]:
   t=(z-a[0])/(b[0]-a[0]);return tuple(x+(y-x)*t for x,y in zip(a[1:],b[1:]))
def torso(t,z,profile, crumple=.0):
 w,d,cy=lerp(profile,z);q=1+crumple*(.55*sin(t*7+z*38)+.4*sin(t*13-z*55))
 return (q*w*sin(t),cy-q*d*cos(t),z)
def panel(name,profile, ext, m, crumple=.015, thick=.0018, rows=23, cols=22):
 def v(ku,kv):
  u=ku/cols; q=kv/rows
  t0,t1,lo,hi=ext(q,u);return torso(t0+(t1-t0)*u,lo+(hi-lo)*q,profile,crumple)
 vv=[v(j,k) for k in range(rows+1) for j in range(cols+1)]
 ff=[(i,i+1,i+cols+2,i+cols+1) for k in range(rows) for j in range(cols) for i in [k*(cols+1)+j]]
 return mesh(name,vv,ff,m,True,thick),v
def ring(name, profile, material, x=0, rows=26, cols=36, phase=.02):
 lo,hi=profile[0][0],profile[-1][0]
 def ext(q,u): return (0,2*pi,lo,hi)
 o,v=panel(name,profile,ext,material,phase,0,rows,cols);o.location.x=x;return o
def spline(points,t):
 n=len(points)
 j=min(n-2,max(0,int(t*(n-1)))); q=min(1,max(0,t*(n-1)-j))
 p0,p1,p2,p3=[Vector(points[k][1:]) for k in (max(0,j-1),j,j+1,min(n-1,j+2))]
 return .5*((2*p1)+(-p0+p2)*q+(2*p0-5*p1+4*p2-p3)*q*q+(-p0+3*p1-3*p2+p3)*q*q*q)
def tube(name,points,dim,m,cols=24,rows=42,wr=.0):
 vv=[]
 for j in range(rows+1):
  t=j/rows; center=spline(points,t) if name.startswith('sculpted') else Vector(lerp(points,t)); u=(spline(points,min(1,t+.006))-spline(points,max(0,t-.006))) if name.startswith('sculpted') else Vector(lerp(points,min(1,t+.006)))-Vector(lerp(points,max(0,t-.006)));u.normalize()
  ex=Vector((0,1,0)).cross(u).normalized();ey=u.cross(ex)
  rx,ry=lerp(dim,t)
  for k in range(cols):
   su=2*pi*k/cols;q=1+wr*(.48*sin(su*7+j*.55)+.48*sin(su*11-j*.35));v=center+q*(rx*cos(su)*ex+ry*sin(su)*ey);vv.append(tuple(v))
 ff=[(j*cols+k,j*cols+(k+1)%cols,(j+1)*cols+(k+1)%cols,(j+1)*cols+k) for j in range(rows) for k in range(cols)]
 ff.extend([tuple(range(cols-1,-1,-1)),tuple(rows*cols+k for k in range(cols))])
 return mesh(name,vv,ff,m)
# 2D draft mapping: each rectangle has flat u across width and v along grain.
# Piecewise seam curves specify azimuth endpoints and hemlines before lofting onto stand geometry.
shirt=[(.87,.110,.078,0),(1,.132,.076,0),(1.13,.138,.079,0),(1.23,.156,.079,0),(1.30,.15,.069,.002),(1.345,.059,.050,0),(1.39,.045,.032,0)]
ring('ivory fitted base layer',shirt,linen,phase=.023)
coat=[(.971,.145,.090,0),(1.034,.139,.089,0),(1.09,.144,.089,0),(1.16,.154,.094,0),(1.245,.182,.093,0),(1.301,.178,.079,0),(1.342,.087,.058,0)]
# Seam endpoints meeting left/right front and back.
def coat_ext(start,end,lo,hi):
 return lambda q,u:(start(q),end(q),lo(u),hi(u))
const=lambda x:lambda _:x
open_at=lambda v:.16+.50*v**2
joints=[open_at,const(1.07),const(1.69),const(pi),const(4.60),const(5.24),lambda v:2*pi-open_at(v)]
draft=[]
for k, (a,b) in enumerate(zip(joints,joints[1:])):
 lo=lambda u,k=k:.968+.035*sin(pi*(k+u)/6)
 hi=lambda u,k=k:1.333-.034*sin(pi*(k+u)/6)**3
 o,v=panel(f'flat cut {k+1}: shaped indigo shell',coat,coat_ext(a,b,lo,hi),[cobalt,navy,navy,navy,navy,cobalt][k],.045,rows=30,cols=22)
 for c in ([0,22] if k in (0,5) else [0]):
  curve('topstitched vertical panel join',[Vector(v(c,j))+Vector((.001*sin(a(j/30)),.001*-cos(a(j/30)),0)) for j in range(0,31,3)],.00155,edge)
 curve('bound cropped hem',[v(j,0) for j in range(0,23,2)],.0024,edge)
 draft.append({'piece':k+1,'u':[0,1],'v':[0,1],'edge_azimuth_radians_11_samples':[[a(t/10),b(t/10)] for t in range(11)],'hem_m':[lo(0),lo(1)],'shoulder_m':[hi(0),hi(1)]})
P.joinpath('draft-panels.json').write_text(json.dumps(draft,indent=2))
# Standing split collar; fine rounded trim on the two petal-like fronts.
collar=[(1.337,.056,.048,0),(1.36,.055,.047,0),(1.412,.057,.047,0)]
for sign in (1,-1):
 o,v=panel('standing ivory split collar',collar,lambda q,u:(sign*(.07+.14*q),sign*pi,1.337,1.404+.005*cos(pi*u)),linen,.01,.002,14,16)
 curve('collar gold piped lip',[v(j,14) for j in range(17)],.00135,brass)
 curve('collar cap edge',[v(0,j) for j in range(15)],.0013,edge)
# Relaxed sleeves, arms and fingers.
for sign in (1,-1):
 pts=[(0,.140*sign,0,1.263),(.15,.172*sign,.002,1.238),(.30,.202*sign,.001,1.17),(.54,.228*sign,-.012,1.065),(.78,.235*sign,-.030,.974),(1,.242*sign,-.048,.929)]
 tube('shaped sleeve sewn front and back',pts,[(0,.042,.051),(.15,.064,.057),(.30,.056,.054),(.48,.046,.045),(.71,.042,.041),(1,.038,.035)],navy,wr=.065)
 tube('deep accordion cuff',[(0,.240*sign,-.043,.962),(1,.243*sign,-.048,.916)],[(0,.043,.039),(.7,.041,.036),(1,.039,.035)],deep,wr=.033)
 curve('shoulder top stitching',[(.142*sign,-.051,1.303),(.196*sign,-.043,1.244),(.224*sign,-.042,1.165),(.246*sign,-.05,1.076),(.258*sign,-.071,.966)],.0015,edge)
 uv('shaped palm',(.244*sign,-.048,.879),(.030,.019,.054),skin,(.15,sign*.14,0))
 for i in range(4):
  off=(i-1.5)*.012*sign
  uv('tapered finger',(.245*sign+off,-.049+(i%2)*.003,.839+abs(i-1.5)*.004),(.0074,.009,.027-abs(i-1.5)*.003),skin)
 uv('angled thumb',(.218*sign,-.067,.870),(.009,.012,.025),skin,(.4,-sign*.38,0))
# Asymmetric waist wrap, hanging tails and pressed pleats.
waist=[(.9,.139,.094,0),(1.008,.139,.094,0)]
def sash_ext(q,u):
 t=-pi+2*pi*u
 off=.017*sin(t+.4)+.011*cos(t*2-.4)
 return (-pi,pi,.911+off,.997+off)
o,v=panel('gathered rust sash wrap',waist,sash_ext,rust,.04,.0028,16,42)
for j in (0,16):
 curve('contrast saddle stitch on sash',[v(k,j) for k in range(43)],.00125,rustedge)
for i in (0,1):
 pts=[(0,-.083,-.09,.96),(.24,-.105-.016*i,-.106,.88),(.53,-.116-.038*i,-.087,.79),(.80,-.120-.048*i,-.073,.69),(1,-.107-.063*i,-.058,.621+.041*i)]
 tube('sash draped tail '+str(i+1),pts,[(0,.023,.005),(.35,.025,.005),(.8,.022,.005),(1,.014,.003)],rust if i==0 else rustedge,cols=20)
uv('sash twisted knot',(-.094,-.095,.943),(.036,.025,.034),rust,(.2,.6,.2))
for z in (1.23,1.184,1.138):
 for x in (-.051,.051):
  uv('aged brass rivet',(x,-.094,z),(.008,.0038,.0068),brass)
 curve('braided brass frog closure',[(-.049,-.098,z),(-.021,-.102,z+.005),(.020,-.102,z+.004),(.05,-.098,z)],.0031,brass)
uv('central brass sash clasp',(.04,-.099,.958),(.032,.010,.021),brass,(0,.14,0))
uv('dark leather inset',(.04,-.107,.958),(.020,.004,.013),boot)
uv('tapered trouser rise',(0,0,.862),(.127,.082,.071),pants)
for sign in (1,-1):
 pts=[(0,.067*sign,0,.857),(.28,.078*sign,.004,.727),(.61,.084*sign,-.016,.485),(.79,.091*sign,.009,.343),(1,.094*sign,.009,.214)]
 tube('pressed wool trouser leg',pts,[(0,.071,.086),(.28,.067,.070),(.61,.051,.053),(.79,.040,.045),(1,.033,.039)],pants,wr=.072)
 curve('pressed trouser center fold',[(.067*sign,-.076,.826),(.076*sign,-.065,.727),(.086*sign,-.069,.487),(.092*sign,-.035,.35)],.0014,deep)
 for z,r in ((.29,.034),(.265,.033)):
  uv('bound boot strap',(.094*sign,.007,z),(.043,.045,.010),sole)
 tube('leather high boot shaft',[(0,.095*sign,.006,.13),(1,.094*sign,.008,.278)],[(0,.043,.048),(.4,.038,.044),(1,.042,.044)],boot,wr=.044)
 uv('leather shaped boot',(.093*sign,-.043,.122),(.049,.104,.048),boot)
 uv('stacked boot outsole',(.093*sign,-.046,.086),(.049,.105,.012),sole)
 uv('fitted boot toe counter',(.093*sign,-.111,.119),(.045,.035,.024),deep)
 for z in (.205,.235):
  uv('small ankle brass buckle',(.131*sign,-.017,z),(.008,.013,.011),brass)
# Original anime head: single elliptical loft with carved cheek/jaw sections and an integrated nose bridge.
head=[(1.398,.029,.029,-.004),(1.418,.036,.038,-.01),(1.436,.051,.053,-.002),(1.462,.069,.062,.005),(1.500,.078,.068,.010),(1.543,.080,.068,.016),(1.590,.078,.065,.023),(1.628,.062,.059,.022),(1.659,.029,.033,.024),(1.667,.002,.006,.024)]
def fxy(x,z):
 w,d,y=lerp(head,z)
 q=(max(0,1-(x/max(w,.001))**2))**.38
 nose=.018*math.exp(-((x/.011)**2+((z-1.493)/.011)**2))+.008*math.exp(-((x/.009)**2+((z-1.512)/.023)**2))
 cheeks=.003*math.exp(-(((abs(x)-.039)/.018)**2+((z-1.483)/.012)**2))
 return y-d*q-nose-cheeks
for desc,profile in [('neck',[(1.315,.037,.029,.006),(1.399,.039,.033,.006),(1.455,.040,.036,.010)])]:ring(desc,profile,skin)
verts=[]; n=108;r=94
for j in range(r+1):
 z=1.398+.269*j/r;w,d,y=lerp(head,z)
 for k in range(n):
  a=2*pi*k/n;x=w*sin(a); yy=fxy(x,z) if cos(a)>=0 else y-d*cos(a)
  verts.append((x,yy,z))
f=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(r) for i in range(n)]
mesh('hand lofted head jaw and nose',verts,f,skin)
for sign in (-1,1):
 uv('folded outer ear',(sign*.076,.023,1.500),(.014,.013,.026),skin,(.20,sign*.13,0))
 uv('small inner ear',(sign*.083,.015,1.501),(.008,.007,.015),warm)
 uv('ear cuff brass stud',(sign*.085,.016,1.486),(.004,.004,.004),brass)
 # constructed almond eye (surfaces laid against the original head)
 def edgez(u,v):
  t=sin(pi*u);return 1.525+(u-.5)*.008+t*(.0125*v if v>=0 else .0075*v)
 def eyepos(u,v):
  x=sign*(.012+u*.050);z=edgez(u,v);return(x,fxy(x,z)-.0015-.0068*sin(pi*u)*(1-v*v),z)
 def patch_eye():
  N,M=24,6
  vv=[eyepos(j/N,2*i/M-1) for i in range(M+1) for j in range(N+1)]
  ff=[(k,k+1,k+N+2,k+N+1) for i in range(M) for j in range(N) for k in [i*(N+1)+j]]
  mesh('angular anime eye white',vv,ff,eye,False)
 patch_eye()
 for v,rd in [(1,.00185),(-1,.00075)]:
  curve('tapered upper lash' if v>0 else 'under lid',[Vector(eyepos(u,v))+Vector((0,-.0008,0)) for u in (0,.13,.32,.58,.79,.94,1)],rd,ink)
 def eye_overlay(name,cx,cz,rx,rz,m,delta):
  n=36;vv=[]
  scale=lambda z0: .0125 if z0>=0 else .0075
  for rad in (0,.56,1):
   for i in range(n):
    a=2*pi*i/n
    u=max(.01,min(.99,cx+rad*rx*cos(a)))
    off=cz+rad*rz*sin(a);vvv=max(-.97,min(.97,off/(sin(pi*u)*scale(off))))
    x,y,z=eyepos(u,vvv)
    vv.append((x,y-delta,z))
  ff=[(r*n+i,r*n+(i+1)%n,(r+1)*n+(i+1)%n,(r+1)*n+i) for r in (0,1) for i in range(n)]
  mesh(name,vv,ff,m)
 eye_overlay('iris limbal boundary',.51,.0015,.206,.0088,chiar,.00026)
 eye_overlay('dimensional amber iris',.51,.0015,.178,.0076,iris,.00043)
 eye_overlay('deep pupil',.51,.0015,.082,.0064,ink,.00059)
 eye_overlay('painted iris glint',.466,.0055,.042,.0023,eye,.00081)
 eye_overlay('small iris glint',.572,-.0032,.022,.0011,eye,.00079)
 curve('bold brow with lifting tail',[(sign*x,fxy(sign*x,z)-.002,z) for x,z in ((.013,1.550),(.026,1.555),(.043,1.556),(.060,1.551))],.0019,ink)
 for x in (.006,):
  uv('soft nostril',(sign*x,fxy(sign*x,1.486)-.00035,1.486),(.0025,.0013,.00135),warm)
curve('confident neutral mouth',[(x,fxy(x,z)-.0014,z) for x,z in ((-.024,1.461),(-.012,1.458),(0,1.458),(.013,1.459),(.023,1.463))],.0013,warm)
curve('lower lip highlight',[(x,fxy(x,z)-.0008,z) for x,z in ((-.011,1.452),(0,1.451),(.010,1.453))],.0013,skin)
# Fitted base cap plus separate wedge ribbons, each sculpted with a central ridge and knife edges.
cap=[(1.493,.071,.058,.037),(1.548,.083,.073,.022),(1.59,.086,.075,.02),(1.635,.077,.067,.021),(1.665,.057,.051,.023),(1.679,.034,.041,.023),(1.686,.001,.001,.026)]
panel('scalp cap tucked past ears',cap,lambda q,u:(.96*(1-q)**2,2*pi-.96*(1-q)**2,1.493+.046*cos((u-.5)*pi)**7,1.686),hair,.014,.003,27,54)
def lock(name, pts, m, w=.026, height=.013):
 control=[(i/(len(pts)-1),*p) for i,p in enumerate(pts)]
 return tube(name,control,[(0,w*.67,height*.75),(.24,w,height),(.56,w*.82,height*.87),(.77,w*.50,height*.64),(1,.00032,.00029)],m,cols=18,rows=28)
locks=[
 ((-.026,.058,1.661),(-.057,.025,1.671),(-.078,-.025,1.637),(-.076,-.046,1.552)),
 ((-.024,.061,1.666),(-.039,-.011,1.682),(-.047,-.059,1.641),(-.061,-.067,1.570)),
 ((-.014,.059,1.669),(-.019,-.018,1.689),(-.025,-.069,1.643),(-.038,-.074,1.581)),
 ((.002,.054,1.671),(.002,-.016,1.691),(-.011,-.070,1.649),(-.022,-.078,1.568)),
 ((.016,.052,1.668),(.024,-.020,1.683),(.017,-.062,1.648),(.009,-.081,1.566)),
 ((.036,.045,1.664),(.046,-.021,1.669),(.046,-.063,1.624),(.033,-.074,1.542)),
 ((.051,.043,1.650),(.068,-.011,1.649),(.070,-.049,1.606),(.059,-.066,1.542)),
 ((.061,.041,1.625),(.079,.011,1.630),(.080,-.033,1.567),(.075,-.024,1.503)),
 ((-.063,.047,1.628),(-.083,.008,1.615),(-.087,-.029,1.572),(-.077,-.022,1.502)),
 ((-.071,.057,1.596),(-.082,.067,1.578),(-.084,.070,1.538),(-.077,.061,1.485)),
 ((.061,.077,1.607),(.075,.078,1.581),(.076,.085,1.541),(.068,.081,1.483)),
 ((.016,.081,1.656),(.037,.091,1.623),(.041,.103,1.559),(.038,.084,1.482)),
 ((-.018,.079,1.660),(-.033,.091,1.622),(-.025,.104,1.558),(-.011,.087,1.474)),
 ((-.004,.065,1.672),(-.016,.073,1.684),(-.020,.084,1.697),(-.038,.103,1.693))]
for i,pts in enumerate(locks):
 lock('sculpted hair lock %02d'%i,pts,white if i==5 else hairhi if i in (1,3,6,9,12) else hair,w=.022 if i<9 else .025)
# soft studio and orthographic views
floor=mat('warm neutral backdrop',(.09,.105,.126),.86)
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,.072));bpy.context.object.name='studio cyclorama';bpy.context.object.data.materials.append(floor)
s.world.color=(.15,.15,.15)
# Frame the full-length image with a neutral backdrop, not the world/floor horizon.
wall=mat('neutral backdrop',(.075,.093,.117))
bpy.ops.mesh.primitive_plane_add(size=30,location=(0,3,5),rotation=(pi/2,0,0));bpy.context.object.name='vertical backdrop';bpy.context.object.data.materials.append(wall)
def light(name,loc,aim,power,size,color):
 bpy.ops.object.light_add(type='AREA',location=loc);o=bpy.context.object;o.name=name;o.rotation_euler=(Vector(aim)-o.location).to_track_quat('-Z','Y').to_euler();o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.data.color=color
light('warm key',(-2,-3.2,3.5),(0,0,1.06),330,2.6,(1,.81,.65))
light('ice fill',(2.3,-2.7,1.9),(0,0,1.15),140,2.2,(.7,.83,1))
light('thin gold rim',(1.1,1.65,2.9),(0,0,1.25),350,1.5,(1,.75,.52))
bpy.ops.object.camera_add();cam=bpy.context.object;cam.data.type='ORTHO';s.camera=cam
s.render.engine='CYCLES';s.cycles.samples=44;s.cycles.use_denoising=False;s.render.threads_mode='FIXED';s.render.threads=2
s.render.resolution_x=560;s.render.resolution_y=800;s.render.resolution_percentage=100
s.view_settings.view_transform='AgX'
views=[('front',(0,-4),1.51,.453),('quarter',(2.8,-3.4),1.46,.59),('profile',(4,0),1.51,.45),('full',(1.55,-4),.888,1.80)]
for name,(x,y),z,scale in views:
 bpy.ops.object.camera_add(location=(x,y,z+.05 if name=='full' else z))
 cam=bpy.context.object;cam.name='Review '+name;cam.data.type='ORTHO';cam.data.ortho_scale=scale;cam.rotation_euler=(Vector((0,0,z))-cam.location).to_track_quat('-Z','Y').to_euler()
 if name=='full':s.camera=cam
s.render.image_settings.file_format='PNG'
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(P/'storm-courier-pattern.blend'))
import os
for name,*_ in views:
 if os.environ.get('SHOT') and name not in os.environ['SHOT'].split(','):continue
 s.camera=bpy.data.objects['Review '+name];s.render.filepath=str(P/(name+'.png'));bpy.ops.render.render(write_still=True)
