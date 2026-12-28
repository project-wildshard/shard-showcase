import bpy, math, random, os
from mathutils import Vector
from math import sin,cos,pi,exp,sqrt
b=bpy;b.ops.object.select_all(action='SELECT');b.ops.object.delete(use_global=False)
def mat(name,c,rough=.72):
 m=b.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=rough;return m
skin=mat('warm clay',(.57,.277,.177)); inner=mat('warm lip pigment',(.265,.075,.062)); shadow=mat('eye charcoal',(.022,.013,.024)); sclera=mat('warm ivory eye',(.81,.70,.62)); iris=mat('copper amber',(.65,.25,.025),.36); gloss=mat('catchlight',(.97,.92,.76),.35)
hairs=[mat('storm silk '+str(i),c,.54) for i,c in enumerate([(.025,.028,.065),(.039,.046,.096),(.06,.075,.135),(.12,.141,.204),(.56,.59,.62),(.79,.74,.62)])]
coat=mat('ink-dyed indigo',(.022,.047,.104)); seam=mat('blue binding',(.052,.123,.207)); lining=mat('cool silk lining',(.087,.126,.201)); ivory=mat('oat silk',(.76,.64,.46)); brass=mat('worn bronze',(.69,.33,.08),.41); brass.node_tree.nodes.get('Principled BSDF').inputs['Metallic'].default_value=.53
rust=mat('oxide sash',(.35,.077,.046)); pant=mat('charcoal twill',(.047,.061,.08)); boot=mat('blue-black leather',(.033,.041,.053),.42); sole=mat('rubber sole',(.028,.027,.031))
def mesh(n,v,f,m,sub=0):
 me=b.data.meshes.new(n);me.from_pydata(v,[],f);me.update();o=b.data.objects.new(n,me);b.context.collection.objects.link(o);o.data.materials.append(m)
 for p in me.polygons:p.use_smooth=True
 if sub:md=o.modifiers.new('Subdiv cage','SUBSURF');md.levels=sub;md.render_levels=sub
 return o
def grid(n,rings,m,sub=1,cap=True):
 k=len(rings[0]);L=len(rings);f=[(j*k+i,j*k+(i+1)%k,(j+1)*k+(i+1)%k,(j+1)*k+i) for j in range(L-1) for i in range(k)]; 
 if cap:f.extend([tuple(range(k-1,-1,-1)),tuple((L-1)*k+i for i in range(k))])
 return mesh(n,[p for row in rings for p in row],f,m,sub)
def loft(n,rows,m,N=32,sub=1):
 rings=[]
 for z,x,y,rx,ry in rows:
  rings.append([(x+rx*sin(t:=2*pi*i/N),y-ry*cos(t),z) for i in range(N)])
 return grid(n,rings,m,sub)
def tube(n,pts,rads,m,N=10,sub=1):
 rings=[]
 for j,xyz in enumerate(pts):
  t=(Vector(pts[min(j+1,len(pts)-1)])-Vector(pts[max(j-1,0)])).normalized();u=Vector((0,1,0)).cross(t)
  if u.length<.01:u=Vector((1,0,0)).cross(t)
  u.normalize();v=t.cross(u)
  a,bb=(rads[j],rads[j]) if isinstance(rads[j],(float,int)) else rads[j]
  rings.append([tuple(Vector(xyz)+u*(a*cos(2*pi*i/N))+v*(bb*sin(2*pi*i/N))) for i in range(N)])
 return grid(n,rings,m,sub)
def sphere(n,p,s,m):
 b.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=16,location=p);o=b.context.object;o.name=n;o.scale=s;o.data.materials.append(m)
 for f in o.data.polygons:f.use_smooth=True
 return o
def trim(n,pts,r,m):return tube(n,pts,[r]*len(pts),m,8,1)
# Head cross-section garment independent. 64 perimeter vertices, close support rings for plane breaks.
headrows=[(1.561,.021,.028,.013),(1.580,.045,.052,.009),(1.598,.065,.059,.009),(1.62,.073,.071,.005),(1.649,.086,.075,.008),(1.683,.088,.070,.012),(1.71,.089,.067,.015),(1.742,.086,.065,.020),(1.77,.073,.058,.022),(1.79,.049,.045,.025),(1.802,.018,.019,.027)]
def plane(z,t,ry,cy,rx):
 x=rx*sin(t); front=max(cos(t),0.)**4; xx=abs(x)
 # Modest nasal ridge and tip, sweeping rather than protruding flat ball.
 nose=.027*exp(-(xx/.014)**2)*exp(-((z-1.655)/.022)**2)+.009*exp(-(xx/.012)**2)*exp(-((z-1.679)/.026)**2)
 cheek=.007*exp(-((xx-.052)/.022)**2)*exp(-((z-1.647)/.020)**2)
 orbit=.0045*exp(-((xx-.042)/.020)**2)*exp(-((z-1.685)/.012)**2)
 lips=.004*exp(-(xx/.025)**4)*exp(-((z-1.617)/.010)**2)
 return (x,cy-ry*cos(t)-front*(nose+cheek-orbit+lips),z)
# insert interstitial cage rows for the nose/eye/mouth rather than smoothing them away
expanded=[]
for a,d in zip(headrows,headrows[1:]):
 for j in range(3):expanded.append(tuple(x+(y-x)*j/3 for x,y in zip(a,d)))
expanded.append(headrows[-1]);head=grid('01 hand cage · head',[[plane(z,2*pi*i/64,ry,cy,rx) for i in range(64)] for z,rx,ry,cy in expanded],skin,1)
# Paint a soft cheek-to-jaw shadow family in linear vertex colors; preserved for engine testing.
# These colors describe planes in neutral 3D, not a fake light direction or toon shader claim.
c=head.data.color_attributes.new(name='Face Plane Tint',type='FLOAT_COLOR',domain='POINT')
head.data.color_attributes.active_color=c
under=mat('skin · hand-authored plane tint',(.55,.27,.172))
nd=under.node_tree.nodes.new('ShaderNodeVertexColor');nd.layer_name=c.name
under.node_tree.links.new(nd.outputs['Color'],under.node_tree.nodes.get('Principled BSDF').inputs['Base Color'])
head.data.materials[0]=under
for v in head.data.vertices:
 x,y,z=v.co; x=abs(x); front=max(0,min(1,(-y+.011)/.06))
 cheek=exp(-((x-.048)/.031)**2)*exp(-((z-1.654)/.029)**2)*front
 jaw=exp(-((x-.052)/.027)**2)*exp(-((z-1.608)/.022)**2)*front
 under_eye=exp(-((x-.050)/.023)**2)*exp(-((z-1.665)/.010)**2)*front
 k=1+.13*cheek-.28*jaw-.07*under_eye
 warmth=.016*cheek+.009*jaw
 c.data[v.index].color=(.56*k+warmth,.276*k,.178*k+.006*jaw,1)
def surf(x,z):
 for a,d in zip(headrows,headrows[1:]):
  if a[0]<=z<=d[0]:
   t=(z-a[0])/(d[0]-a[0]); _,rx,ry,cy=[u+(v-u)*t for u,v in zip(a,d)]
   return plane(z,math.asin(max(-.99,min(.99,x/rx))),ry,cy,rx)[1]
 return -.045
# Eye geometry: independent lids and almond silhouettes curved exactly onto head.
for side in [-1,1]:
 xc=.045;zc=1.680
 def outline(u,t):
  x=side*(xc+.026*u);z=zc+.0057*u+t*(1-u*u)**.72
  return x,z
 def eye_surf(s,z,off):return surf(s,z)-off
 for name,hi,lo,off,material,ew,inset in [('outer liner',.0111,-.0088,.0028,shadow,1,0),('warm sclera',.0073,-.0062,.0041,sclera,.929,0)]:
  vv=[];ff=[];X=33;Y=8
  for j in range(Y):
   t=j/(Y-1)
   for i in range(X):
    u=(i/(X-1)*1.98-.99)*ew;x,z=outline(u,lo+(hi-lo)*t)
    vv.append((x,eye_surf(x,z,off+.0035*(1-u*u)*sin(pi*t)),z))
  for j in range(Y-1):
   for i in range(X-1):
    a=j*X+i; ff.append((a,a+1,a+X+1,a+X) if side==1 else (a+X,a+X+1,a+1,a))
  mesh(name+str(side),vv,ff,material,1)
 pts=[]
 for k in range(16):
  u=(k/15)*1.96-.98;x,z=outline(u,.0087);pts.append((x,surf(x,z)-.0090,z))
 tube('hooded upper eye rim '+str(side),pts,[.00055+.0015*sin(pi*k/15)**.66 for k in range(16)],shadow,8,1)
 def irispatch(name,r,ratio,m,off):
  vv=[];ff=[];x0=side*(xc-.003);z0=zc+.0004
  for j in range(6):
   rr=.0001+(r-.0001)*j/5
   for i in range(32):
    a=i*2*pi/32;x=x0+rr*cos(a)*ratio;z=z0+rr*sin(a);u=(abs(x)-xc)/.026
    u=max(-.98,min(.98,u));mid=zc+.0057*u;z=max(mid-.0056*(1-u*u)**.72,min(mid+.0070*(1-u*u)**.72,z))
    vv.append((x,surf(x,z)-off-.0034*(1-u*u),z))
  for j in range(5):
   for i in range(32):ff.append((j*32+i,j*32+(i+1)%32,(j+1)*32+(i+1)%32,(j+1)*32+i))
  mesh(name+str(side),vv,ff,m,1)
 irispatch('dark limbal ring',.0105,.78,shadow,.0081);irispatch('amber iris',.0089,.77,iris,.0089);irispatch('eye pupil',.0058,.54,shadow,.0096)
 for delta,zz,r in [(-.0029,.0046,.0015),(.0028,-.0036,.00065)]:
  x=side*(xc-.003)+delta; z=zc+zz; sphere('painted catchlight', (x,surf(x,z)-.014,z),(r,r*.53,r),gloss)
 pts=[]
 for j in range(8):
  u=j/7;x=side*(.020+.057*u);z=1.701+.006*sin(u*pi*.91)+.008*u
  pts.append((x,surf(x,z)-.0049,z))
 tube('swept expressive brow '+str(side),pts,[.002,.0037,.0040,.0038,.0033,.0026,.0017,.0004],hairs[0],8,1)
 sphere('ear '+str(side),(side*.086,.012,1.655),(.015,.016,.028),skin)
 sphere('ear concha '+str(side),(side*.097,.003,1.655),(.005,.008,.017),inner)
mouth=[]
for j in range(13):
 u=(j-6)/6;x=.027*u;z=1.618-.0016*(1-u*u)+.0011*exp(-((u-.38)/.28)**2);mouth.append((x,surf(x,z)-.0028,z))
tube('drawn restrained mouth',mouth,[.00045+.0011*(1-((i-6)/6)**2) for i in range(13)],inner,8,1)
loft('neck',[(1.42,0,.025,.064,.053),(1.46,0,.022,.05,.047),(1.54,0,.022,.043,.041),(1.59,0,.020,.046,.039)],skin)
# Hidden dark under layer and posed cropped tailored jacket.
loft('ivory high roll collar',[(1.394,0,.019,.075,.064),(1.445,0,.02,.066,.057),(1.475,0,.021,.057,.050),(1.533,0,.022,.050,.046),(1.548,0,.023,.05,.047)],ivory,40)
loft('01 shaped indigo torso',[(1.04,0,.030,.124,.083),(1.07,0,.029,.128,.085),(1.135,0,.029,.138,.087),(1.22,0,.027,.145,.093),(1.31,0,.030,.168,.105),(1.385,0,.033,.190,.100),(1.426,0,.034,.187,.083),(1.472,0,.030,.092,.062)],coat)
loft('shaped waist sash',[(.994,0,.026,.137,.085),(1.018,0,.025,.135,.087),(1.054,0,.027,.129,.088),(1.091,0,.029,.129,.090)],rust,40)
trim('coat hem binding',[((.125)*sin(t),.028-.088*cos(t),1.075) for t in [i*2*pi/32 for i in range(33)]],.005,seam)
trim('stitched diagonal crossing',[(-.086,-.042,1.466),(-.075,-.070,1.405),(-.048,-.081,1.35),(-.024,-.076,1.29),(.013,-.070,1.23),(.048,-.064,1.19),(.067,-.059,1.12)],.006,seam)
# Hand-shaped left split lapel polygon; broad triangular weave distinct from plain shirt.
v=[]
for j in range(13):
 t=j/12; z=1.168+(1.455-1.168)*t; cx=.042-.123*t
 ry=.093+.010*sin(pi*t); rx=.140+.042*t
 for j2 in range(9):
  u=j2/8; x=cx+.052*(.62+.38*t)*(u-.5)
  y=.027-ry*sqrt(max(.05,1-(x/rx)**2))-.004-.004*sin(pi*u)
  v.append((x,y,z))
f=[(i*9+j,i*9+j+1,(i+1)*9+j+1,(i+1)*9+j) for i in range(12) for j in range(8)]
mesh('continuous folded lapel band',v,f,lining,1)
for j in [0,8]:
 trim('handsewn lapel binding',[v[i*9+j] for i in range(13)],.0028,seam)
# Same restrained dark detailing at the high collar, with seam height cues.
for ly in (1.520,1.538):
 trim('ivory rolled collar hem',[(.049*sin(t),.022-.046*cos(t),ly) for t in [i*2*pi/26 for i in range(27)]],.0018,ivory)
for x,y,z in [(-.069,-.078,1.388),(-.044,-.087,1.340),(-.023,-.081,1.288),(.006,-.075,1.24)]:sphere('gold metal frog',(x,y,z),(.017,.005,.0053),brass)
for a in [-1,1]:
 # tailored sleeves drop asymmetrical wrist positions, hip arms bent lightly
 p=[(a*.145,.030,1.410),(a*.187,.023,1.380),(a*.218,.015,1.327),(a*.240,-.001,1.211),(a*.241,-.023,1.166),(a*.259,-.047,1.065),(a*.275,-.061,1.018)]
 tube('tailored sleeve '+str(a),p,[(.059,.070),(.070,.074),(.070,.063),(.052,.055),(.047,.049),(.038,.039),(.034,.035)],coat,20)
 tube('slate cuffs '+str(a),p[-2:]+[(a*.278,-.064,1.012)],[(.038,.039),(.036,.037),(.034,.036)],seam,20)
 sphere('cuff pin',(a*.275,-.092,1.052),(.010,.006,.007),brass)
 hp=[(a*.276,-.062,1.019),(a*.28,-.066,.997),(a*.289,-.075,.970),(a*.292,-.076,.948)]
 tube('gloved palm '+str(a),hp,[(.025,.021),(.028,.021),(.029,.020),(.022,.016)],boot,12)
 for j in range(4):
  x=a*(.274+.010*j);tube('finger seam',[(x,-.078,.970),(x+a*.003,-.088,.948),(x+a*.002,-.091,.932+abs(j-1)*.004)],[.009,.008,.0047],boot,8)
 tube('thumb',[(a*.272,-.080,.986),(a*.256,-.096,.973),(a*.254,-.105,.957)],[.012,.011,.007],boot,8)
 # Pants in separate overlapping volumes with defined boots and sole.
 loft('leather boot '+str(a),[(.025,a*.087,-.037,.061,.108),(.044,a*.087,-.037,.057,.103),(.072,a*.087,-.033,.057,.096),(.120,a*.086,.000,.051,.071),(.195,a*.085,.025,.053,.057),(.245,a*.086,.025,.056,.061),(.26,a*.086,.026,.056,.061)],boot,26)
 loft('dark sculpted outsole '+str(a),[(.012,a*.087,-.037,.060,.108),(.017,a*.087,-.037,.064,.113),(.034,a*.087,-.037,.064,.113),(.041,a*.087,-.037,.059,.107)],sole,24)
 trim('boot piping',[(a*.118,-.045,.225),(a*.118,-.048,.16),(a*.117,-.056,.098),(a*.111,-.116,.069)],.0035,brass)
# Continuous pants cage: paired leg loops share exactly the same center crotch chain,
# and one hip band continues above both loops. No isolated pelvis capsule.
N=32; pv=[]; pf=[]; top_by_side={}
for sign in (1,-1):
 rows=[(.18,.084,.024,.050,.054),(.30,.09,.025,.050,.055),(.433,.095,.042,.054,.063),(.54,.088,.035,.060,.064),(.70,.078,.025,.069,.072),(.805,.073,.021,.074,.080),(.858,.071,.022,.075,.084)]
 base=len(pv)
 for z,x,y,rx,ry in rows:
  pv.extend((sign*x+rx*sin(t:=i*2*pi/N),y-ry*cos(t),z) for i in range(N))
 for i in range(N):
  t=2*pi*i/N; outside=sign*sin(t)>=-1e-6
  pv.append((.135*sin(t) if outside else 0.,.026-.083*cos(t),.975 if outside else .975-.102*sin(t)**2))
 for r in range(len(rows)):
  for i in range(N):
   k=base+r*N+i;k2=base+r*N+(i+1)%N;pf.append((k,k2,k2+N,k+N))
 top_by_side[sign]=base+len(rows)*N
split=[(top_by_side[1] if i<=N//2 else top_by_side[-1])+i for i in range(N)]
for z,rx,ry in [(.994,.133,.084),(1.026,.129,.081)]:
 base=len(pv);pv.extend((rx*sin(t:=i*2*pi/N),.026-ry*cos(t),z) for i in range(N))
 for i in range(N):pf.append((split[i],split[(i+1)%N],base+(i+1)%N,base+i))
 split=[base+i for i in range(N)]
pants=mesh('continuous joined trouser cage',pv,pf,pant,0)
import bmesh
bm=bmesh.new(); bm.from_mesh(pants.data);bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=.000001);bm.to_mesh(pants.data);bm.free()
md=pants.modifiers.new('Subdiv cage','SUBSURF');md.levels=1;md.render_levels=1
tube('rust sash hanging split tails',[(.115,-.025,1.055),(.159,-.023,.995),(.151,-.047,.917),(.181,-.031,.842)],[(.036,.006),(.042,.005),(.035,.005),(.024,.003)],rust,10)
tube('rust sash narrow fall',[(.110,-.024,1.050),(.124,-.061,.989),(.128,-.067,.930),(.106,-.078,.875)],[(.031,.006),(.034,.005),(.030,.005),(.018,.003)],rust,10)
# Layered sculpted asymmetric hair. Crown cap with independent variable hairline, never cut across face like helmet.
rings=[]
for j in range(14):
 t=.065+.935*j/13
 row=[]
 for i in range(64):
  q=2*pi*i/64
  # high swept forehead and lower back/side outline
  a=(1.36+.56*(1-cos(q))/2+.075*sin(q+.8))*t
  row.append((.099*sin(a)*sin(q),.027-.087*sin(a)*cos(q),1.741+.082*cos(a)))
 rings.append(row)
grid('base cap · broad part',rings,hairs[0],1,False)
# volumes deliberately overlap; sharp controlled tips, strand ribbon accent on a few outside lock borders.
def lock(name,pts,widths,index):
 ps=[]
 for i,(x,y,z) in enumerate(pts):ps.append((x,y,z))
 tube(name,ps,widths,hairs[index],12,1)
locks=[
('silver stream',[(-.035,.025,1.811),(-.060,-.012,1.817),(-.036,-.051,1.803),(.006,-.066,1.771),(.031,-.066,1.719)],[(.009,.012),(.027,.019),(.029,.018),(.020,.012),(.001,.001)],4),
('swept crown',[(.020,.057,1.801),(.008,-.005,1.831),(.052,-.045,1.801),(.081,-.042,1.769),(.095,-.030,1.703)],[(.021,.017),(.029,.019),(.030,.022),(.024,.014),(.002,.002)],1),
('shadow under pale',[(-.039,.022,1.799),(-.026,-.043,1.787),(-.002,-.068,1.750),(.022,-.062,1.727)],[(.015,.012),(.022,.016),(.020,.010),(.002,.002)],0),
('temple split',[(.059,.025,1.783),(.079,-.010,1.783),(.101,-.023,1.731),(.097,-.030,1.668)],[(.012,.016),(.026,.020),(.022,.012),(.001,.001)],0),
('opposite short quiff',[(-.027,.025,1.803),(-.055,-.027,1.802),(-.079,-.045,1.767),(-.084,-.041,1.706)],[(.013,.015),(.024,.018),(.019,.009),(.0015,.002)],2),
('left overlap',[(-.061,.045,1.798),(-.091,.013,1.765),(-.100,-.009,1.711),(-.099,-.010,1.666)],[(.019,.019),(.024,.018),(.019,.012),(.001,.001)],1),
('sideburn small',[(.079,.015,1.762),(.100,.003,1.716),(.100,.000,1.682),(.101,-.005,1.652)],[(.026,.012),(.019,.012),(.010,.007),(.002,.001)],1),
('broken sweep tip',[(.007,.056,1.797),(.032,.055,1.833),(.076,.041,1.816),(.122,.037,1.759)],[(.019,.017),(.021,.015),(.025,.013),(.002,.001)],2)]
for spec in locks:lock(*spec)
for i in range(8):
 q=2*pi*(i+.5)/8
 if abs(q-pi)>2.1:continue
 s=sin(q); co=cos(q)
 lock('rear nape layer '+str(i),[(.045*s,.03-.046*co,1.804),(.084*s,.027-.083*co,1.772),(.094*s,.023-.091*co,1.724),(.089*s,.038-.093*co,1.668+.007*sin(i*2))],[(.029,.023),(.030,.022),(.022,.012),(.002,.002)],1+i%2)
trim('pale brushline',[(-.066,-.020,1.828),(-.055,-.037,1.818),(-.033,-.058,1.803),(-.012,-.076,1.779),(.016,-.076,1.739)],.0018,hairs[5])
# Crop export independent of stage, source geometry retained in blend.
for o in list(b.context.scene.objects):
 if o.type=='MESH':
  b.context.view_layer.objects.active=o;o.select_set(True)
  b.ops.object.transform_apply(location=False,rotation=False,scale=True)
  o.select_set(False)
b.ops.wm.save_as_mainfile(filepath=os.path.abspath('storm-courier-cage.blend'))
b.ops.export_scene.gltf(filepath=os.path.abspath('storm-courier-clay.glb'),export_apply=True,export_materials='EXPORT')
