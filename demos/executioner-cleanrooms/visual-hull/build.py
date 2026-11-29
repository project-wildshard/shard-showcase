"""Fresh cleanroom visual-hull Executioner. Run Blender --background --python build.py -- /abs/model.glb."""
import bpy, numpy as np, math, sys
from pathlib import Path
from mathutils import Matrix, Vector
from math import sin,cos,pi
bpy.ops.wm.read_factory_settings(use_empty=True)
C=bpy.data.collections.new("Forged Warden | measured orthogonal silhouettes");bpy.context.scene.collection.children.link(C)
B=[]
def mat(name,c,metal=0,rough=.48):
 m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True
 n=m.node_tree.nodes.get("Principled BSDF");n.inputs['Base Color'].default_value=(*c,1);n.inputs['Metallic'].default_value=metal;n.inputs['Roughness'].default_value=rough
 return m
steel=mat("Blue-black tempered steel",(.056,.061,.066),.73,.59); bright=mat("Burnished armor edges",(.133,.139,.144),.74,.46)
bone=mat("Forged ivory brow",(.56,.50,.407),.46,.49);black=mat("Ash and oil",(.042,.034,.028),.18,.64);hood=mat("Charcoal serge",(.034,.031,.027),0,.94)
rust=mat("Russet waxed canvas",(.245,.072,.039),0,.87); rustdark=mat("Russet shadow lining",(.104,.026,.016),0,.8)
leather=mat("Saddle leather",(.124,.061,.031),0,.58);skin=mat("Weathered glove hide",(.236,.126,.073),0,.62)
gold=mat("Aged bronze fixings",(.313,.188,.088),.64,.37)
oldhide=mat("Oiled brown boot leather",(.072,.040,.025),.06,.77)
bootsteel=mat("Worn shin steel",(.104,.108,.110),.76,.54)

def mesh(name,v,f,m,b,smooth=True):
 me=bpy.data.meshes.new(name);me.from_pydata(v,[],f);me.update();o=bpy.data.objects.new(name,me);C.objects.link(o);me.materials.append(m)
 for p in me.polygons:p.use_smooth=smooth
 B.append((o,b));return o
def signed(x,z,poly):
 d=np.full(np.broadcast_shapes(np.shape(x),np.shape(z)),np.inf);inside=np.zeros_like(d,dtype=bool)
 for (a,b),(c,e) in zip(poly,poly[1:]+poly[:1]):
  u=np.clip(((x-a)*(c-a)+(z-b)*(e-b))/((c-a)**2+(e-b)**2),0,1);d=np.minimum(d,(x-a-u*(c-a))**2+(z-b-u*(e-b))**2)
  if b!=e: inside^=((b>z)!=(e>z))&(x<(c-a)*(z-b)/(e-b)+a)
 return np.sqrt(d)*np.where(inside,-1,1)
def poly(rows,which):
 # each row: height, left, right, near, far; two distinct orthographic cuts
 i,j=(1,2) if which==0 else (3,4)
 return [(r[i],r[0]) for r in rows]+[(r[j],r[0]) for r in rows[::-1]]
CUBE=np.array([(0,0,0),(1,0,0),(1,1,0),(0,1,0),(0,0,1),(1,0,1),(1,1,1),(0,1,1)])
TETS=((0,5,1,6),(0,1,2,6),(0,2,3,6),(0,3,7,6),(0,7,4,6),(0,4,5,6))
def hull(name,rows,m,b,origin=(0,0,0),q=None,step=.026,rounding=.021,power=2.55):
 p=poly(rows,0);r=poly(rows,1)
 axes=[np.linspace(lo,hi,max(6,math.ceil((hi-lo)/step)+1)) for lo,hi in [(min(x for x,z in p)-.035,max(x for x,z in p)+.035),(min(x for x,z in r)-.035,max(x for x,z in r)+.035),(rows[0][0]-.035,rows[-1][0]+.035)]]
 xx,yy,zz=np.ix_(*axes); sx=signed(xx,zz,p); sy=signed(yy,zz,r)
 # Smooth maximum erodes squared corners while preserving the calibrated central contours.
 sm=np.clip(rounding-np.abs(sx-sy),0,None);field=np.maximum(sx,sy)+sm*sm/(4*rounding)
 # Orthogonal intersection is the envelope; resolved cross sections carve its unobserved corners.
 h=np.asarray([r[0] for r in rows]); limits=[np.interp(zz,h,[r[i] for r in rows]) for i in range(1,5)]
 xl,xr,yn,yf=limits
 wx=(xr-xl)/2;wy=(yf-yn)/2
 e=(((np.abs(xx-(xl+xr)/2)/wx)**power+(np.abs(yy-(yn+yf)/2)/wy)**power)**(1/power)-1)*np.minimum(wx,wy)
 field=np.maximum(field,e)
 base=np.stack([field[i:i+field.shape[0]-1,j:j+field.shape[1]-1,k:k+field.shape[2]-1] for i,j,k in CUBE],-1)
 active=np.argwhere((base.max(-1)>0)&(base.min(-1)<0));vs=[];fs=[];edges={};o=Vector(origin)
 for ci in active:
  ids=[tuple(k) for k in (CUBE+ci)]; vals=base[tuple(ci)]
  coords=[Vector(tuple(axes[a][v[a]] for a in range(3))) for v in ids]
  def intersection(i,j):
   key=tuple(sorted((ids[i],ids[j])))
   if key in edges:return edges[key]
   v=coords[i].lerp(coords[j],float(vals[i]/(vals[i]-vals[j])));edges[key]=len(vs)
   vs.append(tuple(o+(q@v if q else v)));return edges[key]
  for tet in TETS:
   inn=[i for i in tet if vals[i]<0];out=[i for i in tet if vals[i]>=0]
   if not inn or not out:continue
   if len(inn)==2:
    a,b0=inn;c,d=out;e,f,g,h=intersection(a,c),intersection(a,d),intersection(b0,c),intersection(b0,d);ts=[(e,f,g),(f,h,g)]
   else:
    one,other=(inn,out) if len(inn)==1 else (out,inn)
    ts=[tuple(intersection(one[0],j) for j in other)]
   normal=coords[out[0]]-coords[inn[0]]
   if q:normal=q@normal
   for a,b0,c in ts:
    A,D,E=map(lambda j:Vector(vs[j]),(a,b0,c));fs.append((a,b0,c) if (D-A).cross(E-A).dot(normal)>0 else (a,c,b0))
 obj=mesh(name,vs,fs,m,b)
 if len(fs)>1000:
  bpy.context.view_layer.objects.active=obj
  mod=obj.modifiers.new("Contour-preserving triangle reduction","DECIMATE");mod.ratio=max(.40,850/len(fs))
  bpy.ops.object.modifier_apply(modifier=mod.name)
 return obj
def sym(rows):
 return [(z,-w,w,-d,d) for z,w,d in rows]
A={'root':(0,0,0),'pelvis':(0,0,.96),'chest':(0,0,1.29),'neck':(0,0,1.63),'head':(0,0,1.71),'upperL':(.27,0,1.51),'foreL':(.36,-.012,1.272),'handL':(.43,-.06,1.04),'upperR':(-.267,0,1.51),'foreR':(-.358,-.022,1.274),'handR':(-.435,-.08,1.052),'thighL':(.112,0,.99),'shinL':(.168,-.021,.555),'footL':(.205,.022,.124),'thighR':(-.112,0,.99),'shinR':(-.168,-.026,.555),'footR':(-.205,.022,.124),'apron':(0,-.143,1.025)}
def limb(name,b,start,end,profile,m,step=.026,rounding=.023):
 d=Vector(end)-Vector(start);q=d.to_track_quat('Z','Y')
 return hull(name,[(z*d.length,a,c,e,f) for z,a,c,e,f in profile],m,b,start,q,step,rounding)
# Recess the shell-facing half of the silhouette; the upper leather
# backing remains behind the metal and never paints over the breast shells.
base_torso=[(1.01,-.14,.14,-.098,.102),(1.09,-.191,.191,-.139,.111),
 (1.20,-.181,.175,-.143,.133),(1.37,-.224,.232,-.171,.147),
 (1.49,-.25,.26,-.139,.129),(1.55,-.206,.207,-.112,.112),(1.62,-.096,.101,-.077,.083)]
hull("Recessed leather cuirass underbody",[(z,.84*x,.84*y,.60*a,b) for z,x,y,a,b in base_torso],black,'chest',step=.025,rounding=.05)
hull("Waist and saddle pelvis",sym([(.876,.158,.103),(.927,.19,.121),(1.024,.179,.122),(1.124,.161,.11)]),black,'pelvis',rounding=.045)
hull("Ringmail throat",sym([(1.49,.10,.09),(1.56,.108,.091),(1.66,.088,.078),(1.77,.083,.074)]),bright,'neck',step=.020)
hull("Helmet shell",[(1.69,-.070,.070,-.110,.078),(1.74,-.103,.101,-.139,.102),(1.82,-.103,.101,-.139,.113),(1.915,-.089,.085,-.111,.096),(1.968,-.045,.047,-.054,.061)],steel,'head',step=.017,rounding=.035)
hull("Ivory forged brow",[(1.798,-.071,.075,-.152,-.110),(1.826,-.085,.089,-.160,-.093),(1.896,-.068,.079,-.137,-.051),(1.941,-.031,.046,-.090,-.027)],bone,'head',step=.013,rounding=.028)
hull("Black visor inset",[(1.771,-.079,.079,-.147,-.107),(1.783,-.097,.097,-.161,-.109),(1.804,-.093,.093,-.16,-.11)],black,'head',step=.010,rounding=.016)
def tube(n,pts,r,m,b):
 d=bpy.data.curves.new(n,'CURVE');d.dimensions='3D';d.bevel_depth=r;d.bevel_resolution=1
 sp=d.splines.new('POLY');sp.points.add(len(pts)-1)
 for a,p in zip(sp.points,pts):a.co=(*p,1)
 o=bpy.data.objects.new(n,d);C.objects.link(o);d.materials.append(m);bpy.context.view_layer.objects.active=o
 bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.ops.object.convert(target='MESH');B.append((o,b))
for i in range(3):
 z=1.756-i*.017
 tube("Forged breathing rib",[(x,-.152+.041*(abs(x)/.083)**2,z+.011*(abs(x)/.083)) for x in np.linspace(-.083,.083,13)],.0065,bright,'head')
def cloth(n,nx,ny,fn,m,b,alt=None):
 v=[fn(i/nx,j/ny) for j in range(ny+1) for i in range(nx+1)];f=[]
 for j in range(ny):
  for i in range(nx):
   a=j*(nx+1)+i; f.append((a,a+1,a+nx+2,a+nx+1))
 o=mesh(n,v,f,m,b);mod=o.modifiers.new("Canvas thickness","SOLIDIFY");mod.thickness=.009
 bpy.context.view_layer.objects.active=o;bpy.ops.object.modifier_apply(modifier=mod.name)
 return o
# The hood is a continuous wrap around the face, with a turned-back
# opening and a softer crown gathered towards its seam. The silhouette
# cut of the underlying helmet remains independent of the garment.
hood_profiles=[
 (1.608,.142,.138,.029,1.14),
 (1.649,.142,.149,.020,1.04),
 (1.714,.128,.163,.015,.92),
 (1.781,.128,.167,.015,.86),
 (1.848,.124,.168,.014,.78),
 (1.910,.110,.150,.017,.70),
 (1.959,.078,.105,.027,.62),
 (1.985,.025,.040,.036,.55),
 (1.989,.004,.008,.037,.55),
]
def hoodfn(u,t):
 q=t*(len(hood_profiles)-1)
 i=min(len(hood_profiles)-2,int(q))
 z,rx,ry,cy,opening=[a+(b-a)*(q-i) for a,b in zip(hood_profiles[i],hood_profiles[i+1])]
 theta=opening+u*(2*pi-2*opening)
 fold=(.010*sin(8.5*theta+2*t)+.005*sin(15*theta-4*t))*(1-t)**1.7
 return (rx+fold)*sin(theta),cy-(ry+fold)*cos(theta),z+.017*(1-t)**2*cos(theta*2-.20)
cloth("Rounded shroud with a turned face opening",40,32,hoodfn,hood,'head')
for u in (0,1):
 tube("Turned hood binding",[hoodfn(u,t) for t in np.linspace(0,1,39)],.0038,black,'head')
tube("Sewn center crown",[hoodfn(.5,t) for t in np.linspace(.12,.99,26)],.0026,black,'head')
for s in ('L','R'):
 k=1 if s=='L' else -1
 up,el,ha=(A[x+s] for x in ('upper','fore','hand'))
 limb("Fitted sleeve", "upper"+s,up,el,sym([(-.17,.063,.066),(0,.096,.093),(.39,.103,.098),(.89,.079,.072),(1.16,.065,.063)]),black)
 limb("Tapered vambrace","fore"+s,el,ha,sym([(-.13,.062,.063),(.12,.087,.081),(.31,.092,.091),(.65,.074,.079),(.94,.059,.059),(1.03,.053,.051)]),steel)
 limb("Leather inner cuff","fore"+s,el,ha,sym([(.80,.06,.06),(.88,.076,.071),(1.06,.063,.059)]),leather,step=.015)
 # A thick base at the thumb tapers to a flatter, oblique knuckle row.
 # Offset the widest part towards the thumb rather than treating the
 # entire hand as a ball. Geometry stays on the existing hand bone.
 palm=Vector(ha)+Vector((.014*k,-.018,-.076))
 limb("Glove palm | angled knuckle silhouette","hand"+s,ha,palm,
      [(-.15,-.026,.028,-.027,.031),(.11,-.035,.035,-.036,.035),
       (.49,-.046,.040,-.041,.036),(.78,-.038,.039,-.034,.028),
       (1.03,-.034,.035,-.028,.024)],skin,step=.012,rounding=.017)
 for i,(shift,length,radius) in enumerate(zip((-.031,-.010,.011,.030),(.049,.058,.053,.041),(.010,.010,.0095,.0085))):
  x=shift*k
  start=(palm.x+x*.91,palm.y-.014,palm.z+.019+shift*.28)
  hinge=(palm.x+x,palm.y-.037,palm.z-.013+shift*.28)
  end=(palm.x+x*1.06,palm.y-.041-length*.31,palm.z-.017-length*.43+shift*.3)
  tube("Folded glove finger %d"%i,[start,hinge,end],radius,skin,'hand'+s)
  tube("Dorsal stitch %d"%i,[(x0,y+.009,z) for x0,y,z in (start,hinge)],.0018,leather,'hand'+s)
 tube("Opposed thumb",[(palm.x-.030*k,palm.y-.006,palm.z+.055),
      (palm.x-.055*k,palm.y-.033,palm.z+.030),
      (palm.x-.053*k,palm.y-.059,palm.z+.008)],.0114,skin,'hand'+s)
 th,kn,fo=(A[x+s] for x in ('thigh','shin','foot'))
 limb("Fitted upper leg","thigh"+s,th,kn,sym([(-.17,.078,.083),(.11,.095,.105),(.45,.101,.112),(.87,.077,.086),(1.14,.069,.071)]),black)
 # Keep the shin bone and the ankle envelope. The calf is cloth;
 # a contoured steel shell wraps just the front and sides.
 limb("Fitted padded gaiter","shin"+s,kn,fo,sym([(-.11,.059,.065),(.13,.069,.075),(.50,.062,.073),(.78,.048,.057),(1.01,.045,.046)]),black)
 direction=Vector(fo)-Vector(kn)
 q=direction.to_track_quat('Z','Y')
 def greave(u,t):
  a=(u-.5)*3.22
  w=.071+.008*sin(pi*t)-.027*t
  depth=.092-.024*t+.009*sin(pi*t)
  ridge=.008*(1-abs(2*u-1))**5
  z=direction.length*(.12+.79*t)-.018*cos(a)**2*sin(pi*t)
  v=Vector((w*sin(a),-(depth+ridge)*cos(a),z))
  return tuple(Vector(kn)+q@v)
 cloth("Open-back folded steel greave",25,12,greave,bootsteel,'shin'+s)
 for u in (0,1):
  tube("Narrow bright greave fold",[greave(u,t) for t in np.linspace(0,1,24)],.0028,bright,'shin'+s)
 x,y,z=kn
 hull("Angular kneecap cop",[(z-.068,-.037,.036,-.075,-.038),(z-.043,-.062,.062,-.109,-.045),(z+.019,-.066,.064,-.126,-.052),(z+.070,-.038,.038,-.101,-.048),(z+.084,-.010,.01,-.075,-.066)],steel,'shin'+s,(x,y,0),step=.016,rounding=.015,power=2.9)
 x,y,z=fo
 hull("Lasted oiled leather boot",[(.006,-.054,.050,-.170,.061),(.038,-.064,.062,-.182,.069),(.063,-.062,.058,-.179,.070),(.086,-.054,.053,-.148,.066),(.127,-.046,.046,-.087,.065),(.177,-.044,.044,-.060,.052),(.209,-.044,.046,-.055,.050)],oldhide,'foot'+s,(x,y,0),step=.016,rounding=.016,power=3.4)
 hull("Layered welt and low heel",[(.000,-.051,.048,-.145,.061),(.012,-.065,.063,-.185,.072),(.028,-.066,.064,-.186,.072),(.035,-.063,.061,-.180,.069)],black,'foot'+s,(x,y,0),step=.014,rounding=.006,power=3.7)
 def stitch(u):
  a=u*2*pi
  return x+.062*cos(a),y-.057+.122*sin(a),.034+.006*max(0,-sin(a))
 tube("Boot welt stitch",[stitch(u) for u in np.linspace(0,1,35)],.0029,leather,'foot'+s)
 for i in range(2):
  z=.089+.022*i
  tube("Overlapping toe saddle stitch",[(x+w,y-.123+.023*i+.026*(abs(w)/.052)**2,z-.008*(abs(w)/.052)**2) for w in np.linspace(-.052,.052,15)],.0034,leather,'foot'+s)
# Open forged lames follow the shoulder, rather than solid rounded
# volumes. Their cut edges step down and out while the cuff can still turn.
for i in range(3):
 def shoulder(u,t):
  a=(2*u-1)*1.34
  width=(.074-.010*i)+.037*t
  x=.265+.028*i+width*(.35+.65*t)*cos(a)-.037*(1-t)
  y=(.099-.008*i+.025*t)*sin(a)-.013
  z=1.644-.051*i-.078*t-.039*sin(a)**2+.011*t*sin(2*a)
  return x,y,z
 cloth("Forged overlapping shoulder lame %d"%i,29,8,shoulder,steel,'upperL')
 tube("Washed steel cut edge %d"%i,[shoulder(u,1) for u in np.linspace(0,1,33)],.0035,bright,'upperL')
 for u in (.17,.80):
  x,y,z=shoulder(u,.40)
  tube("Peened shoulder rivet",[(x,y,z),(x+.005,y,z)],.0049,bright,'upperL')
# Two shaped breast shells over the orthogonal torso. The central gap
# exposes the black underbody; each compressed flange returns into the
# silhouette rather than ending at a flat color boundary.
for side in (-1,1):
 def chest_shell(u,t):
  z=1.194+.326*t
  a=.10+1.20*u
  w=.180+.039*t+.008*sin(pi*t)
  x=side*(.004+w*sin(a))+.008*sin(pi*t)
  depth=.145+.038*sin(pi*t*.90)
  ridge=.009*sin(pi*t)*(1-sin(a))
  y=-.001-(depth+ridge)*cos(a)+.006*sin(pi*u)*sin(4*pi*t+u)
  z+=.042*u*u*(1-t)**2-.033*u**4*t*t
  return x,y,z
 shell=cloth("Lapped asymmetrical breast shell",18,12,chest_shell,steel,'chest')
 # Per-vertex planishing, visible in the export rather than studio-only noise.
 polished=bpy.data.materials.get("Planished and smoke-stained breast steel")
 if not polished:
  polished=mat("Planished and smoke-stained breast steel",(.08,.079,.076),.75,.51)
  nodes=polished.node_tree.nodes
  colors=nodes.new('ShaderNodeVertexColor');colors.layer_name='PlanishTint'
  polished.node_tree.links.new(colors.outputs['Color'],nodes.get('Principled BSDF').inputs['Base Color'])
 shell.data.materials[0]=polished
 field=shell.data.color_attributes.new(name='PlanishTint',type='FLOAT_COLOR',domain='POINT')
 shell.data.color_attributes.active_color=field
 for vert,c in zip(shell.data.vertices,field.data):
  x,y,z=vert.co
  drift=.015*sin(39*x+15*z)*sin(17*z-31*x)+.006*sin(108*z+14*x)
  shallow=max(0,1-abs((z-1.43)/.11))
  key=.067+drift+.041*shallow*(.46+.54*sin(12*x+11*z)**2)
  c.color=(key*1.075,key*.96,key*.85,1)
 for t in (0,1):
  tube("Worn curled breast flange",[chest_shell(u,t) for u in np.linspace(0,1,19)],.0034,bright,'chest')
 for u in (.13,.77):
  x,y,z=chest_shell(u,.9)
  tube("Low round breast rivet",[(x,y,z),(x,y-.004,z)],.005,gold,'chest')
for i in range(3):
 def belly_lame(u,t):
  a=(2*u-1)*1.42
  x=(.162+.006*i+.014*t)*sin(a)
  y=-(.158+.004*i+.014*t)*cos(a)
  z=1.079+i*.048+.062*t+.022*sin(a)**2+.006*i*sin(a)
  return x,y,z
 cloth("Overlapping forged belly lame %d"%i,18,4,belly_lame,steel,'chest')
 tube("Planished lower lame edge %d"%i,[belly_lame(u,0) for u in np.linspace(0,1,21)],.0034,bright,'chest')
# Separate bias-cut panels leave the leading knee visible.
def mantle(u,t):
 # The front drop extends beyond the chest contour before turning back
 # around the shoulder. Anchor width is narrow at the collar.
 x=-.058-.252*u-.020*t*sin(pi*u)-.031*t*u
 y=-.103-.126*sin(pi*u*.92)*t-.067*sin(pi*u)+.077*u**6+.017*sin(pi*u)*sin(13*u+3*t)*(.45+.55*t)+.005*t*sin(27*u)
 z=1.658-.082*u-t*(.112+.090*sin(pi*u))+.010*t*t*sin(20*u)
 return x,y,z
cloth("Russet shoulder mantle",24,12,mantle,rust,'chest')
tube("Mantle rolled seam",[mantle(u,.98) for u in np.linspace(0,1,26)],.0032,rustdark,'chest')
# A folded wrap over the small mail collar. Three eccentric bands
# carry different ridges; their forked ends stay on the chest/shoulder
# rather than following the head when it turns.
def scarf_band(i,u,t):
 a=(u*2-1)*pi
 r=.094+.009*(1-i*.34)+.004*sin(7*a+i+t*pi)
 v=.095+.013*(1-i*.34)+.006*sin(a*6+2*t+i)+.006*sin(pi*t)
 z=1.532+i*.027+.052*t+.013*sin(a+.68*i)+.012*(1-cos(a))+.005*cos(a*3+t)
 return r*sin(a)-.010*i,-v*cos(a)-.019,z
for i in range(3):
 def layer(u,t):return scarf_band(i,u,t)
 cloth("Collar scarf | turned bias fold %d"%i,38,6,layer,rust,'neck')
 tube("Collar scarf | bound lower ridge %d"%i,[layer(u,.12) for u in np.linspace(0,1,25)],.0018,rustdark,'neck')
def scarf_knot(u,t):
 a=2*pi*u
 r=(.033+.022*sin(pi*t))
 return -.107+.038*t+r*.72*cos(a),-.103-r*.50*sin(a),1.556+.087*t+.019*cos(a)
cloth("Collar scarf | compressed side knot",27,9,scarf_knot,rust,'chest')
for i in range(2):
 def scarf_tail(u,t):
  q=2*u-1
  w=(.029+.013*t)*(1-.39*t*t)
  x=-.110-.038*i-.120*t+q*w
  y=-.130-.031*i-.048*sin(pi*t*.84)+.014*q*q+.011*sin(5*q+2*t)
  z=1.606-.037*i-t*(.146+.036*i)+.012*q*t*t
  return x,y,z
 cloth("Collar scarf | bias cut tail %d"%i,17,15,scarf_tail,rust if i==0 else rustdark,'chest')
 for u in (0,1):
  tube("Collar scarf | stitched tail edge",[scarf_tail(u,t) for t in np.linspace(0,1,16)],.0017,rustdark,'chest')
def front_fall(side,u,t):
 # Narrow at the belt, flared where the panel breaks away. The hems
 # sweep opposite ways, with an open V rather than a solid apron.
 q=2*u-1
 center=side*(.045+.052*t)+.015*t*t
 w=(.055+.024*sin(pi*t))*(1-.25*t)
 x=center+q*w+.017*sin(1.35*pi*t)*side
 angle=pi*(u*1.8+.32*t)
 fold=(.011*sin(angle)+.006*sin(2.3*angle))*(.46+.54*t)
 y=-.158-.053*t-.019*sin(pi*t)+.026*q*q+fold
 low=.590 if side<0 else .392
 z=1.031-t*(low-.087*q*side)+.018*sin(10*u+.7*t)*t**4
 return x,y,z
def side_fall(u,t):
 a=.90+u*1.64
 x=-.032-(.165+.045*t+.014*sin(15*u+2*t)*t)*sin(a)
 y=-(.148+.055*t)*cos(a)
 z=1.021-t*(.313+.134*u)+.021*t**3*sin(10*u)
 return x,y,z
for name,shape,material,bone in [
 ("Long narrow bias-cut tabard",lambda u,t:front_fall(-1,u,t),rust,"apron"),
 ("Short staggered bias-cut tabard",lambda u,t:front_fall(1,u,t),rustdark,"apron"),
 ("Offset skirt fall",side_fall,rustdark,"pelvis")]:
 cloth(name,18,24,shape,material,bone)
 for u in (0,1):
  tube(name+" | folded selvedge",[shape(u,t) for t in np.linspace(0,1,24)],.0024,rustdark,bone)
 tube(name+" | turned lower hem",[shape(u,.988) for u in np.linspace(0,1,19)],.0036,rustdark,bone)
# Staggered cross-stitches sit on the left long fall, not on the cloth edge.
for j in range(11):
 t=.30+.053*j
 a=front_fall(-1,.083,t)
 b=front_fall(-1,.055,t+.016)
 tube("Waxed tabard seam stitch",[tuple(a[i]-(.009 if i==1 else 0) for i in range(3)),
      tuple(b[i]-(.009 if i==1 else 0) for i in range(3))],.0009,rustdark,"apron")
def belt(u,t):
 a=u*2*pi;return .183*cos(a),.135*sin(a),1.023+(t-.5)*.056
cloth("Waist leather belt",52,2,belt,leather,'pelvis')
def harness(u,t):
 x=-.175+.328*t+.040*(u-.5)
 return x,-.164-.023*sin(pi*t)+.050*(abs(x)/.22)**2-.004*sin(pi*u),1.505-.355*t+.018*(u-.5)
cloth("Broad cut leather harness",9,32,harness,leather,'chest')
for side in (0,1):
 tube("Harness waxed stitched edge",[harness(side,t) for t in np.linspace(0,1,37)],.0019,rustdark,'chest')
for x,y,z,r,b in [(-.01,-.144,1.023,.038,'pelvis'),(.075,-.17,1.225,.018,'chest')]:
 tube("Aged brass keeper",[(x+r*cos(i*pi/16),y,z+r*sin(i*pi/16)) for i in range(33)],.006,gold,b)
# Visible seams, splines and rivets distinguish the materials without baking light.
for s in ('L','R'):
 k=1 if s=='L' else -1
 tube('Vambrace rail',[(k*.393,-.094,1.22),(k*.417,-.127,1.14),(k*.434,-.117,1.093)],.006,bright,'fore'+s)
for i in range(5):
 x=-.126+i*.058
 tube("Brow anchor stud",[(x*.69,-.161,1.828),(x*.69,-.153,1.828)],.0037,gold,'head')
# Small geometry details are export-visible; no studio-only procedural shader disguise.
for k in (-1,1):
 for i in range(4):
  x=k*(.022+i*.020);z=1.622-.013*i
  tube('Throat mail ring',[(x+.009*cos(t),-.089+.001*i,z+.009*sin(t)) for t in np.linspace(0,2*pi,10)],.0027,steel,'neck')
 for i in range(3):
  z=.057+.022*i; y=-.172+i*.031
  tube('Curved instep seam',[(k*.205+x,y,z+.022*(1-(x/.065)**2)) for x in np.linspace(-.062,.062,10)],.0038,black,'foot'+('L' if k==1 else 'R'))
# The shared motion drives the terminal bone along its positive axis.
# Rotate only the glove geometry around the wrist pivot so the fingers
# extend away from the cuff with that motion. The rest rig is unchanged.
for obj,bone in B:
 if bone in ('handL','handR'):
  wrist=Vector(A[bone])
  obj.matrix_world=Matrix.Translation(wrist) @ Matrix.Rotation(pi,4,'X') @ Matrix.Translation(-wrist) @ obj.matrix_world

def export_preview(output):
 sc=bpy.context.scene
 world=bpy.data.worlds.new('Cool workroom');sc.world=world;world.use_nodes=True
 node=world.node_tree.nodes.get('Background');node.inputs[0].default_value=(.095,.117,.156,1);node.inputs[1].default_value=.38
 def point(o,p):o.rotation_euler=(Vector(p)-o.location).to_track_quat('-Z','Y').to_euler()
 spec=[('Large north window',(-3,-4,5),650,(.81,.9,1),3),('Warm near bounce',(3,-3,2.6),390,(1,.68,.48),2),('Cold reflected work lamp',(2.2,2.5,4),850,(.56,.74,1),2.1)]
 for n,p,power,col,size in spec:
  d=bpy.data.lights.new(n,'AREA');d.energy=power;d.color=col;d.shape='DISK';d.size=size;o=bpy.data.objects.new(n,d);sc.collection.objects.link(o);o.location=p;point(o,(0,0,1.18))
 d=bpy.data.cameras.new('35mm review');o=bpy.data.objects.new(d.name,d);sc.collection.objects.link(o);o.location=(2.02,-5.05,2.0);point(o,(0,0,1.02));d.lens=67;sc.camera=o
 bpy.ops.mesh.primitive_plane_add(size=2000,location=(0,0,-.009));bpy.context.object.data.materials.append(mat('Blue smoke floor',(.053,.058,.067),.02,.83))
 sc.render.engine='CYCLES';sc.cycles.samples=28;sc.cycles.use_denoising=False;sc.render.threads_mode='FIXED';sc.render.threads=6
 sc.render.resolution_x=760;sc.render.resolution_y=1040;sc.render.resolution_percentage=100;sc.render.image_settings.file_format='JPEG';sc.render.image_settings.quality=93
 sc.render.filepath=str(Path(output).with_suffix('.jpg'));bpy.ops.render.render(write_still=True)
if __name__=='__main__':
 args=sys.argv[sys.argv.index('--')+1:];out=str(Path(args[0]).resolve());sys.path.insert(0,str(Path(__file__).resolve().parent.parent))
 from rig import finish
 rig=finish(C,B,A,{'guard':.9,'force':1.12,'stride':.93},out)
 if '--preview' in args:
  rig.animation_data_clear()
  for pose in rig.pose.bones:pose.matrix_basis.identity()
  bpy.context.view_layer.update()
  export_preview(out)
