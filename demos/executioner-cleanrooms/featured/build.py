"""Foundry Executioner, featured pass. Only the proven body and rest rig carry over."""
from pathlib import Path
import argparse, importlib.util, math, sys
import bpy
import numpy as np
from mathutils import Vector
from math import sin,cos,exp,pi,sqrt

HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE.parent))
sys.path.insert(0,str(HERE))
from rig import finish
from pack_tuck_normals import compact_tuck_normals

spec=importlib.util.spec_from_file_location('visual_hull_plate',HERE.parent/'visual-hull'/'build.py')
base=importlib.util.module_from_spec(spec);spec.loader.exec_module(base)
C,A,B=base.C,base.A,base.B
C.name="Foundry Executioner | split enamel, forge iron, weighted wool"
delete=('Glove palm','Folded glove finger','Dorsal stitch','Opposed thumb','Helmet shell','Ivory forged brow','Black visor inset','Forged breathing rib','Rounded shroud','Turned hood','Sewn center',
        'Forged overlapping shoulder','Washed steel cut edge','Peened shoulder','Lapped asymmetrical breast','Worn curled breast','Low round breast',
        'Open-back folded steel greave','Narrow bright greave fold','Angular kneecap cop','Overlapping toe saddle stitch','Russet shoulder mantle','Mantle rolled','Collar scarf','Long narrow bias-cut','Short staggered bias-cut','Offset skirt','Waxed tabard','Broad cut leather','Harness waxed','Brow anchor')
for obj,b in B[:]:
 if obj.name.startswith(delete):
  B.remove((obj,b));bpy.data.objects.remove(obj,do_unlink=True)
# Model-space bakes are deliberately not lit textures. Three.js and Blender
# both get the same albedo, oxide roughness and surface-normal response.
N=320
U,V=np.meshgrid(np.linspace(0,1,N,endpoint=False),np.linspace(0,1,N,endpoint=False))
rng=np.random.default_rng(76362)
def value(nx,ny):
 a=rng.random((ny,nx))
 x=U*nx;y=V*ny;ix=np.floor(x).astype(int);iy=np.floor(y).astype(int)
 u=x-ix;v=y-iy;u=u*u*(3-2*u);v=v*v*(3-2*v)
 return (1-v)*((1-u)*a[iy,ix]+u*a[iy,(ix+1)%nx])+v*((1-u)*a[(iy+1)%ny,ix]+u*a[(iy+1)%ny,(ix+1)%nx])
broad=value(9,12);medium=value(27,34);tiny=value(103,109);grain=rng.random((N,N))
def image(name,rgb,data=False):
 if rgb.ndim==2:rgb=np.repeat(rgb[:,:,None],3,axis=-1)
 h,w=rgb.shape[:2]
 img=bpy.data.images.new(name,width=w,height=h,alpha=False)
 if data:img.colorspace_settings.name='Non-Color'
 pixels=np.concatenate((rgb,np.ones((h,w,1))),axis=-1)
 img.pixels.foreach_set(np.clip(pixels,0,1).astype(np.float32).ravel())
 img.update();img.pack();return img
def physical(name,family):
 mat=bpy.data.materials.new(name);mat.use_nodes=True;n=mat.node_tree.nodes;l=mat.node_tree.links
 surf=n.get("Principled BSDF")
 if family=='iron':
  # Wide rubbed faces, ash-dark recesses and a short warm scale transition.
  # Leave the blue to the foundry light rather than tinting the steel itself.
  mid=value(17,41)
  pin=value(104,18)
  hammer=.51*broad+.29*mid+.20*tiny
  rolled=.5+.5*np.sin(2*pi*(5.1*U+1.8*V)+1.4*medium)
  oxide=np.clip((.57*broad+.20*medium+.16*rolled+.07*tiny-.45)*3.2,0,.86)
  runoff=np.exp(-11*np.abs(V-(.154+.084*broad)))*(.4+.6*mid)
  oxide=np.clip(.80*oxide+.20*runoff,0,.92)
  lip=np.exp(-np.minimum.reduce([U,1-U,V,1-V])*29.)*(.46+.54*mid)
  score=.5+.5*np.sin(2*pi*(U*63+V*.81)+mid*2.04)
  scratch=(pin>.77)*score**12
  polish=np.clip(.58*lip+.29*scratch+.20*(1-oxide)*rolled,0,.78)
  steel=np.array([.370,.380,.385])[None,None,:]
  scale=np.array([.230,.199,.172])[None,None,:]
  exposed=np.array([.585,.598,.603])[None,None,:]
  albedo=steel*(.82+.31*hammer)[:,:,None]*(1-.70*oxide[:,:,None])+scale*(.70*oxide[:,:,None])
  albedo=albedo*(1-polish[:,:,None])+exposed*polish[:,:,None]
  h=.24*mid+.14*medium+.16*tiny+.06*rolled-.21*oxide-.37*scratch
  rough=np.clip(.46+.27*oxide+.064*(1-hammer)+.023*grain-.29*polish,.29,.77)
  metal=np.clip(.90-.47*oxide+.16*polish,.48,.94);k=.66
 elif family=='enamel':
  chips=np.clip((.53*broad+.30*tiny+.17*medium-.68)*5.2,0,.90)
  ivory=.62+.14*broad+.093*medium-.04*tiny
  albedo=ivory[:,:,None]*np.array([1.0,.87,.68])[None,None,:]
  albedo=albedo*(1-chips[:,:,None])+chips[:,:,None]*np.array([.11,.12,.105])
  h=.28*medium+.19*tiny-.71*chips
  rough=.36+.29*chips+.19*medium;metal=.17+.72*chips;k=.56
 elif family=='jack':
  # Quilted forge-worker's jack: pressure-polished, thread-bound cells.
  # Bend the cloth channels off vertical so this never looks like chainmail.
  splay=(U-.5)*(.83+.27*V)
  threads=(.5+.5*np.sin(2*pi*(119*U+88*V)))
  warp=6.3*splay+2.8*V+.026*np.sin(19*V)
  weft=6.3*splay-2.8*V+.037*np.sin(12*U+1.9)
  d=np.minimum(np.abs(warp-np.round(warp)),np.abs(weft-np.round(weft)))
  needle=np.exp(-((d-.055)/.026)**2)*(.18+.82*threads**5)
  ditch=np.exp(-(d/.071)**2)
  cell=(1-ditch)*(.33+.67*np.clip(5.8*d,0,1))
  fold=(.55+.45*np.sin(62*V+4.0*np.sin(6*U)))*np.exp(-((V-.23-.09*U)/.19)**2)
  a=.66+.36*medium+.17*tiny+.25*cell-.24*ditch+.20*needle+.13*fold
  albedo=a[:,:,None]*np.array([.137,.102,.074])[None,None,:]
  h=.53*cell-.27*ditch+.15*needle+.09*threads+.22*fold
  rough=np.clip(.88-.13*cell+.08*tiny,.73,.97);metal=np.zeros_like(rough);k=.52
 else:
  red=family=='wool'
  if red:
   # A warm, broad grazing response from the spun wool, not a wet
   # highlight. Exported as glTF sheen on the actual encounter material.
   surf.inputs['Sheen Weight'].default_value=1.0
   surf.inputs['Sheen Roughness'].default_value=.81
   surf.inputs['Sheen Tint'].default_value=(.140,.052,.031,1)
  twill=.5+.5*np.sin((U*111+V*124)*2*pi)
  yarn=.5+.5*np.sin((V*101-U*18)*2*pi)
  fleck=(grain>.983)*.075
  mass=.70+.32*broad+.15*medium-.14*tiny+fleck
  albedo=mass[:,:,None]*np.array([.37,.069,.040] if red else [.082,.090,.090])[None,None,:]
  h=.22*medium+.20*tiny+.17*twill+.10*yarn
  rough=.83+.084*tiny+.049*grain;metal=np.zeros_like(rough);k=.29
 hu=(np.roll(h,-1,axis=1)-np.roll(h,1,axis=1))*k
 hv=(np.roll(h,-1,axis=0)-np.roll(h,1,axis=0))*k
 normal=np.stack((-hu,-hv,np.ones_like(h)),axis=-1)
 normal=normal/np.linalg.norm(normal,axis=-1,keepdims=True)*.5+.5
 def tex(label,pix,data=False):
  if family=='jack':pix=pix.reshape(N//2,2,N//2,2,3).mean(axis=(1,3))
  s=n.new('ShaderNodeTexImage');s.label=label;s.image=image(name+' '+label,pix,data);return s
 base_color=tex('Base color',albedo)
 orm=tex('Packed roughness and metallic',np.stack((np.ones_like(rough),rough,metal),axis=-1),True)
 normals=tex('Tangent normals',normal,True)
 split=n.new('ShaderNodeSeparateColor');l.new(orm.outputs['Color'],split.inputs['Color'])
 bump=n.new('ShaderNodeNormalMap');bump.inputs['Strength'].default_value=.9;l.new(normals.outputs['Color'],bump.inputs['Color'])
 for socket,source in [('Base Color',base_color.outputs['Color']),('Roughness',split.outputs['Green']),('Metallic',split.outputs['Blue']),('Normal',bump.outputs['Normal'])]:
  l.new(source,surf.inputs[socket])
 mat.diffuse_color=(*np.mean(albedo,axis=(0,1)),1)
 return mat
iron=physical('Hardened furnace iron','iron')
enamel=physical('Split kiln enamel','enamel')
wool=physical('Iron-red twilled mantle','wool')
black_wool=physical('Cinder-washed charcoal twill','charcoal')
inside=base.mat('Soot in the eye cavity',(.010,.013,.013),.16,.78)
steel_edge=base.mat('Exposed forged edges',(.28,.295,.30),.82,.37)
dull_edge=base.mat('Dark seam weld',(.077,.076,.069),.67,.55)
copper=base.mat('Oxidized copper fastening',(.272,.118,.051),.72,.47)

def patch(name,bone,material,nx,ny,fn,thickness=.007,turn=False):
 nx=max(12,round(nx*.87));ny=max(7,round(ny*.86))
 verts=[fn(i/nx,j/ny) for j in range(ny+1) for i in range(nx+1)]
 fs=[]
 for j in range(ny):
  for i in range(nx):
   a=j*(nx+1)+i
   f=(a,a+1,a+nx+2,a+nx+1)
   fs.append(tuple(reversed(f)) if turn else f)
 o=base.mesh(name,verts,fs,material,bone)
 uv=o.data.uv_layers.new(name='Cut Pattern')
 for l in o.data.loops:
  u=l.vertex_index%(nx+1)/nx;v=l.vertex_index//(nx+1)/ny
  uv.data[l.index].uv=(u,v)
 if thickness:
  m=o.modifiers.new('True material thickness','SOLIDIFY');m.thickness=thickness
  bpy.context.view_layer.objects.active=o;bpy.ops.object.modifier_apply(modifier=m.name)
 return o

def edge(name,bone,fn,seq,mat=dull_edge,r=.0026):
 base.tube(name,[fn(u,t) for u,t in seq],r,mat,bone)

# Deep, visibly dark eye recess rather than a dark stripe printed on iron.
def socket(u,t):
 q=2*u-1
 return q*(.115+.006*sin(t*pi)),-.133+.069*q*q,1.770+.059*t-.028*abs(q)**1.8
patch('Recessed interior eye well','head',inside,32,8,socket,.008)
def helmet_back(u,t):
 a=(u*2-1)*2.25+pi
 z=1.658+t*.322
 r=sin(pi*(.19+.79*t))**.66
 return .126*r*sin(a),.018-.142*r*cos(a),z+.006*sin(a)*t
patch('Enclosed forged iron headpiece','head',iron,50,28,helmet_back,.009)
def crown(u,t):
 q=2*u-1
 side=abs(q)
 # Pressed center roll and an inclined antiglare shelf: the bottom of the
 # brow cuts down over the nose and falls away above each swept temple.
 x=q*(.124-.041*t**1.45)
 brow=1.829-.022*exp(-(q/.285)**2)+.013*exp(-((side-.66)/.31)**2)-.021*side**4
 y=-.175+(.103-.024*t)*side**1.76+.082*t*t-.014*exp(-(q/.23)**2)*sin(pi*t*.88)
 z=brow+.119*t-.018*side**3*t+.003*cos(10*q+4*t)*sin(pi*t)
 return x,y,z
patch('Pale split enamel brow with overhanging ridge','head',enamel,52,32,crown,.011)
edge('Scuffed lower visor lip','head',crown,[(i/43,.005) for i in range(44)],steel_edge,.0028)
for k in (-1,1):
 def cheek(u,t,k=k):
  # The armored side ends in a clipped cheek; the cloth side is longer and
  # curved into the chin. Both retain an open black eye slot under the shelf.
  inner=.040-.019*t+.008*sin(pi*t)
  outer=.153-.061*t+.012*sin(pi*t)*sin(pi*t)
  x=k*(inner+(outer-inner)*u)+.006*sin(pi*t)*u
  plane=.020*exp(-((u-.35+.17*t)/.21)**2)*sin(pi*t*.85)
  y=-.153+(.115-.019*t)*u**1.78+.027*t-plane
  sweep=(.021 if k==1 else -.010)*u*t**1.7
  z=1.793-.137*t+.030*u*(1-.41*t)+.030*u*u*t**2+sweep+.002*sin(13*u+2*t)*t
  return x,y,z
 patch('Enamel cheek plate | rolled diagonal return','head',enamel,38,33,cheek,.012,k<0)
 edge('Cheek folded edge','head',cheek,[(0,i/23) for i in range(24)],dull_edge,.0025)
 for u,t in [(.83,.20),(.85,.66)]:
  x,y,z=cheek(u,t)
  base.tube('Recessed flange fastening',[(x,y,z),(x,y-.0033,z)],.0041,copper,'head')
 def sight(u,t,k=k):
  q=.020+.073*u
  return k*q,-.161+.056*(q/.124)**2,1.792+.020*u+.018*t-.008*u*u
 patch('Smoke-tinted lens deep behind each eye opening','head',base.mat('Smoked visor glass',(.044,.023,.014),.38,.47),24,9,sight,.004,k<0)
def nose(u,t):
 q=2*u-1
 # Cast into the brow at the top and narrowing into a forward keel.
 return q*(.021-.004*t+.013*t**3),-.188+.036*q*q+.039*t-.006*sin(pi*t),1.834-.146*t+.015*q*q*t
patch('Pale forged nose bridge and vent keel','head',enamel,28,31,nose,.010)
def jaw(u,t):
 q=2*u-1
 return q*(.098-.046*t**1.4),-.163+.050*abs(q)**2+.028*t,1.756-.105*t+.025*abs(q)**2
patch('Ventral iron jaw | receded below eye line','head',iron,35,22,jaw,.011)
for j in range(-2,3):
 x=j*.015
 base.tube('Short recessed vent',[(x,-.147,1.721),(x+.009,-.144,1.697)],.0019,inside,'head')
# Cut-away hood: its seam carries strain at the temple, and the crown collapses
# at the back with three long unequal folds.
def hood(u,t):
 a=.80+u*(2*pi-1.60);r=(1-.79*t**3)
 ribs=.012*sin(6*a+2*t)+.009*sin(11*a-5*t)+.003*sin(21*a+7*t)
 taper=(.146+ribs)*r
 return taper*sin(a)-.018*(t**2),.039-(.174+ribs*.62)*r*cos(a)+.039*t*t,1.594+.390*t+.039*r*sin(2*a-.29)
patch('Cut and sewn charcoal hood','head',black_wool,58,38,hood,.007)
for u in (0,1):
 edge('Twisted seam at the hood opening','head',hood,[(u,i/34) for i in range(35)],dull_edge,.0030)
# One broad, wrapped weighted mantle: it goes over a counterweight shoulder
# and then hangs diagonally across the back. Large folds carry at fight range.
def mantle(u,t):
 # A cut, biased wool pattern: short on the forward chest/strike side, broad
 # across the load-bearing shoulder and hanging into two long folds off the back.
 a=-.27+u*4.65
 # Shorten the wool cut directly above the arm rather than carrying a large
 # unsupported canopy over the forearm. Maintain the posterior tail pattern.
 shoulder=exp(-((a-1.40)/.82)**4)
 rise=.083*exp(-((a-1.72)/.37)**4)*sin(pi*t*.89)**1.4*exp(-((t-.36)/.32)**2)
 ease=exp(-((a-.89)/.64)**4)*sin(pi*t*.88)**1.25
 # A narrow raised tuck behind the collar leaves the crossing forearm
 # room during the ordinary strike without inflating the shoulder width.
 root_cut=min(1.,t/.16);root_cut*=root_cut*(3-2*root_cut)
 tuck=.071*exp(-((a-.89)/.49)**4)*exp(-((t-.24)/.23)**4)*root_cut
 t=t*(1-.47*shoulder)
 waist=sin(pi*u)**.77
 back=max(0.,-cos(a))
 depth=sin(pi*t*.61)
 fold=(.030*sin(5.2*a+.8*t)+.017*sin(9.1*a-1.8*t)+.006*sin(17*a+3*t))*(.21+.79*t)
 # Cut a curved opening around the free arm, and pull the upper drape
 # away from the shoulder/forearm sweep. Keep the long fold at the back.
 armhole=exp(-((a-1.35)/1.05)**4)
 r=.111+(.205+.051*back)*depth+.068*t*t*waist+fold+(.168-.090*shoulder)*armhole*sin(pi*t*.82)
 fall=(.249+.268*waist+.248*back-.280*armhole)*t**1.31
 hem=(.024*sin(6*a-.3)+.013*sin(14*a)+.008*sin(34*a))*(1.-.62*armhole)*t**3
 # Behind the arm opening, gather the hanging panel into a diagonal
 # tail: one long weight-bearing fold and a shorter edge by the steel.
 rear=max(0.,min(1.,(a-2.22)/.71))
 rear=rear*rear*(3.-2.*rear)
 drape=(.083*exp(-((a-2.85)/.42)**2)-.162*exp(-((a-3.98)/.54)**2))*rear*t**1.27
 fluting=(.028*exp(-((a-2.90-.21*t)/.19)**2)
   -.026*exp(-((a-3.28+.15*t)/.17)**2)
   +.015*exp(-((a-3.70-.10*t)/.25)**2))*rear*t**1.55
 return (-.060-r*sin(a)*(1-.25*rear*t*t)-.024*rear*t*t,
         .006-(r*.86+fold)*cos(a)-.048*(1-t)+fluting+.179*shoulder*t**1.34+.055*ease,
         1.655-.047*sin(a)-fall-drape+hem+rise+.041*ease+tuck)
patch('Russet mantle | wrapped weighted diagonal cape','chest',wool,94,64,mantle,.009)
edge('Tucked rolled wool hem','chest',mantle,[(i/57,.994) for i in range(58)],dull_edge,.0031)
for j in range(37):
 u=(j+.25)/39
 edge('Broken run of blanket stitches','chest',mantle,[(u,.971),(u+.011,.979)],copper,.0011)
def collar(u,t):
 a=(2*u-1)*pi
 r=.107+.014*sin(a*2+.4)+.014*sin(pi*t)
 return -.012+(r+.008*sin(11*a+5*t))*sin(a),-.045-(r+.008*cos(8*a-4*t))*cos(a),1.518+.102*t+.034*sin(a-.3)
patch('Gaiter fold pressed under mantle','neck',wool,52,18,collar,.009)
# The bare/right shoulder is unequal, with shell thickness, compressed cuts
# and swept profile. Avoid a stack of identical shoulder pads.
def pauldron(u,t,k):
 a=-1.27+u*2.58
 if not k:
  # Form the outer cap around the deltoid. The inner edge folds back over
  # the upper arm instead of projecting as a separate floating steel block.
  broad=.073+.055*sin(t*pi*.69)+.014*t
  crest=(.021+.007*t)*exp(-((a+.30-.58*t)/.21)**2)*sin(pi*t)
  corner=(.021+.015*sin(pi*t))*abs(sin(a))**2
  tuck=.042*(1-t)**1.35+.018*exp(-((a+.56)/.54)**2)
  return (
   .247+(.035+.033*cos(a))*sin(pi*t*.83)+(broad*.78+crest)*cos(a)-tuck,
   -.017+broad*(1.09+.09*t)*sin(a)+.007*sin(a)*t,
   1.681-.116*t-.080*abs(sin(a))**1.28+.033*sin(pi*t)*cos(a)-corner*(.23+.62*t),
  )
 a*=1-.075*k
 width=.109-.013*k+.027*sin(pi*t*.84)
 return (
  .285+.034*k+(width*.78+.023*sin(pi*t))*cos(a)-.031*(1-t),
  -.016+width*1.24*sin(a)+.024*k*t,
  1.599-.062*k-.079*t-.063*abs(sin(a))**1.45-.022*sin(a)*t,
 )
for k in range(3):
 fn=lambda u,t,k=k:pauldron(u,t,k)
 patch('Asymmetrical forged shoulder, tier %d'%k,'upperL',iron,59,22,fn,.013 if k else .017)
 edge('Bright edge only where lames wear','upperL',fn,[(i/43,1) for i in range(44)],steel_edge,.0021 if k else .0032)
# Cuirass remains mobile at the belly; broad iron gets contrast from curved
# planes and forged edges, not rows of identical studs.
for side in (-1,1):
 def chest(u,t,side=side):
  a=.065+u*1.31
  w=.182+.097*t+.010*sin(t*pi)
  # The breast takes an offset closed re-entrant seam, rather than two
  # parallel bowls with an open black strip all the way to the waist.
  seam=exp(-(u/.19)**2)
  slant=-.020+.040*t-.020*t*t
  clasp=.032+.008*sin(pi*t)
  x=side*(.008+w*sin(a)-clasp*seam)+slant
  bow=.150+.061*sin(pi*t*.76)+.018*sin(pi*u)*sin(pi*t)
  stamp=.017*exp(-((u-(.28-.10*t))/.15)**2)*sin(pi*t)**1.3
  turned=(.008+.018*t)*seam if side<0 else -.008*seam
  y=-.022-bow*cos(a)-stamp-turned
  z=1.171+.348*t+.035*u-.063*u*u*t*t+.012*sin(6*u+3*t)+.012*side*seam*sin(pi*t)
  return x,y,z
 patch('Cupped forge-iron breast | compressed edge','chest',iron,55,39,chest,.013,side<0)
 if side<0:
  edge('Hand cut cuirass edge','chest',chest,[(0,i/31) for i in range(32)],steel_edge,.0026)
 else:
  edge('Hand cut cuirass edge','chest',chest,[(0,i/31) for i in range(32)],dull_edge,.0019)
 edge('Spalled bottom seam','chest',chest,[(i/34,0) for i in range(35)],dull_edge,.0017)
for side,length,offset in [(-1,.581,.031),(1,.221,.021)]:
 def fall(u,t,side=side,length=length,offset=offset):
  # Seat the fold under the real belt line and let it open down the
  # leg. A broad biased pleat and a weak rolled break carry at fighting
  # distance better than the earlier wide, flat ribbon.
  q=2*u-1
  w=(.066+.043*sin(pi*t)-.004*t**3) if side<0 else (.042+.014*sin(pi*t)-.006*t*t)
  tuck=sin(pi*t*.5)**.72
  broad=.032*exp(-((u-.33-.178*t)/.155)**2)-.014*exp(-((u-.69+.09*t)/.119)**2)
  ripple=(.006*sin(12*q-9*t)+.003*sin(26*q+9*t))*sin(pi*t*.78)
  x=(side*(.059+.072*t)+q*w+.026*side*sin(pi*t*.70)) if side<0 else (.018+.017*t+q*w)
  y=-.148-.196*tuck+(.015+.021*t)*q*q+(broad+ripple)*sin(pi*t*.86)
  z=1.034-(length+.017*q)*t+offset*sin(2.1*q+1.3)*t*t+.026*q*q*t**2
  return x,y,z
 patch('Weighted split-front cloth, one long cut','apron',wool if side<0 else black_wool,47,53,fall,.006)
 edge('Folded skirt hem','apron',fall,[(i/31,1) for i in range(32)],dull_edge,.0022)
# Readable equipment at 3–5 m: full-length ribbed greaves, toecaps, and
# one fortified striking arm rather than two beige open hands. The cuffs
# and armor are cut around the unchanged motion joints.
glove=base.mat('Tanned charcoal glove hide',(.039,.030,.027),.06,.77)
bootmat=base.mat('Pitch-treated roughout boot',(.026,.024,.021),.10,.87)
jack=physical('Soot-dark quilted saddlers linen','jack')
belt_hide=base.mat('Auburn oiled strap leather',(.102,.047,.025),.03,.71)
for o,b in B:
 if o.name.startswith('Recessed leather cuirass underbody'):
  o.data.materials[0]=jack
  pattern=o.data.uv_layers.new(name='Tailored panel cut')
  for loop in o.data.loops:
   q=o.data.vertices[loop.vertex_index].co
   pattern.data[loop.index].uv=((q.x+.23)/.46,(q.z-1.01)/.615)
 if o.name.startswith('Waist leather belt'):
  o.data.materials[0]=belt_hide
 if o.name.startswith('Waist and saddle pelvis'):
  # Pull the back into a tailored trouser gusset below the belt rather
  # than leaving the oversized solid hip roll from the mannequin.
  for v in o.data.vertices:
   x,y,z=v.co
   aft=max(0,min(1,y/.108))
   smooth=aft*aft*(3-2*aft)
   seat=exp(-((z-.935)/.052)**2)
   v.co=(x*(1-.052*seat*smooth),y-.031*seat*smooth,z+.007*seat*smooth)
  o.data.materials[0]=black_wool
  pattern=o.data.uv_layers.new(name='Saddle gusset cut')
  for loop in o.data.loops:
   x,y,z=o.data.vertices[loop.vertex_index].co
   pattern.data[loop.index].uv=((math.atan2(y,x)%math.tau)/math.tau,(z-.88)*2.74)
neckmat=base.mat('Oiled black mail backing',(.043,.041,.034),.47,.71)
stud=base.mat('Smoked brass clamps',(.148,.080,.032),.75,.49)
for o,b in B:
 if b in ('handR','handL') and o.data.materials:
  o.data.materials[0]=glove
 if o.name.startswith(('Ringmail throat','Throat mail ring')):
  o.data.materials[0]=neckmat
 if o.name.startswith(('Leather inner cuff','Lasted oiled leather boot','Layered welt','Boot welt stitch')):
  o.data.materials[0]=bootmat
for k,side in ((1,'L'),(-1,'R')):
 knee,ankle=(Vector(A[x+side]) for x in ('shin','foot'))
 axis=ankle-knee; rot=axis.to_track_quat('Z','Y')
 def greave(u,t):
  a=(u*2-1)*(1.48+.49*sin(pi*t*.92))
  calf=sin(pi*t*.90)**.76
  r=.076+.026*calf-.028*t*t
  x=r*sin(a)+.005*k*sin(pi*t)*cos(a)
  crest=.022*exp(-((u-.52-.057*k*sin(pi*t))/.094)**2)*(.36+.64*calf)
  lip=.008*exp(-((abs(a)-1.49)/.19)**2)*sin(pi*t)
  y=-(.083+.019*calf-.023*t*t+crest-lip)*cos(a)
  z=axis.length*(.11+.87*t)+.016*sin(a)**2-.025*abs(sin(a))**3*(1-t)
  return tuple(knee+rot@Vector((x,y,z)))
 patch('Tall rolled forge greave with a center crease','shin'+side,iron,42,36,greave,.011)
 for u in (.07,.93):
  edge('Oxblood darkened greave fold','shin'+side,greave,[(u,j/26) for j in range(27)],dull_edge,.0031)
 # Bind the open rear of the cold steel to the warmer fitted gaiter.
 # The tapered ties sit inside the shell rim rather than adding cuffs.
 for tie,along in enumerate((.29,.66)):
  def calf_tie(u,t,along=along):
   a=1.44+u*(2*pi-2.88)
   rise=(.027 if along<.4 else .022)*(t-.5)+.013*sin(a-.16)
   r=(.082-.032*along+.005*cos(a)*cos(a)+.007*sin(pi*u))
   return tuple(knee+rot@Vector((r*sin(a),-(r+.006)*cos(a)-.004*sin(2*a),
       axis.length*along+rise)))
  patch('Lapped leather greave tie','shin'+side,belt_hide,17,7,calf_tie,.004,True)
 def knee_cop(u,t):
  q=u*2-1
  crown=.030*sin(pi*t)*exp(-((q-.089*k)/.63)**2)
  cut=.017*q*q*(.67+.33*sin(pi*t))
  return knee.x+q*(.066+.021*sin(t*pi)),knee.y-.102-crown+.044*q*q,knee.z-.083+.170*t+cut
 patch('Beveled center-ridge kneecap','shin'+side,iron,29,19,knee_cop,.014)
 edge('Ground kneecap rim','shin'+side,knee_cop,[(j/26,.034) for j in range(27)],steel_edge,.0026)
 def boot_tip(u,t):
  q=u*2-1
  x=ankle.x+q*(.068-.018*t)
  y=ankle.y-.197+.101*t+.023*q*q
  z=.033+.070*sin(pi*t*.87)*(.49+.51*(1-q*q))
  return x,y,z
 patch('Scoured low-toe steel armor','foot'+side,iron,39,21,boot_tip,.006)
 edge('Toe armor joining leather','foot'+side,boot_tip,[(j/30,.93) for j in range(31)],dull_edge,.0019)
for k,side in ((1,'L'),(-1,'R')):
 elbow,wrist=(Vector(A[x+side]) for x in ('fore','hand'))
 axis=wrist-elbow;rot=axis.to_track_quat('Z','Y')
 for step in range(3 if side=='L' else 2):
  def cuff(u,t,step=step,side=side):
   a=(u*2-1)*(1.52 if side=='L' else 1.46)
   if side=='L':
    # A forged shield-like sweep protecting the broad forearm, followed by
    # two short staggered wrist lames. Taper to the hand instead of flaring it.
    root,end=((.115,.574),(.510,.755),(.705,.937))[step]
    w=root+(end-root)*t
    taper=.091-.023*w+.012*sin(pi*t)*(1-.23*step)
    r=taper+.007*cos(a*2+.35)
    ridge=(.024 if step==0 else .010)*exp(-((a+.33-.37*t)/.24)**2)*sin(pi*t)**.80
    crimp=.006*sin(2.3*a+.45)*sin(pi*t)
    p=Vector((r*sin(a)+crimp,
      -(taper+.010+ridge)*cos(a),
      axis.length*w+.026*abs(sin(a))**1.6-(.014 if step==0 else .005)*sin(pi*u)*t))
   else:
    r=.065+.012*step+.019*sin(pi*t)
    p=Vector((r*sin(a),-(r+.015*cos(a))*cos(a),axis.length*(.17+.233*step+.23*t)+.014*sin(a)**2))
   return tuple(elbow+rot@p)
  patch('Segmented forge gauntlet cuff','fore'+side,iron,39,18,cuff,.009)
  edge('Gauntlet contact wear','fore'+side,cuff,[(j/28,.95) for j in range(29)],steel_edge,.0023)
 # Small, deep knuckle defense: recognizably a glove, not a human-colored hand.
 p=Vector(A['hand'+side])
 center=p+Vector((.017*k,.028,.065))
 base.limb('Clenched leather palm','hand'+side,p,center,base.sym([(-.10,.021,.025),(.23,.035,.031),(.66,.047,.035),(1.25,.040,.028)]),glove,step=.010,rounding=.014)
 for i,(offset,rise) in enumerate(zip((-.029,-.010,.012,.033),(.021,.030,.026,.016))):
  x=center.x+k*offset
  pts=[(x,center.y-.021,center.z+.005),(x+.006*k,center.y-.029,center.z+rise),
       (x+.008*k,center.y-.006,center.z+rise+.007),(x+.005*k,center.y+.019,center.z+rise-.010),
       (x,center.y+.023,center.z+.003)]
  base.tube('Folded articulated glove digit',pts,.0106-.00048*i,glove,'hand'+side)
 thumb=[(center.x-.033*k,center.y-.005,center.z-.027),(center.x-.050*k,center.y+.020,center.z+.010),
        (center.x-.026*k,center.y+.036,center.z+.029),(center.x-.007*k,center.y+.025,center.z+.032)]
 base.tube('Folded thumb across glove',thumb,.0152,glove,'hand'+side)
 def hand_plate(u,t):
  q=2*u-1
  return p.x+.020*k+q*(.043+.010*sin(pi*t)),p.y+.053+.018*sin(pi*t)-.013*q*q,p.z+.012+.092*t-.011*q*q
 patch('Rounded iron knuckle shell','hand'+side,iron,35,25,hand_plate,.008)
# A half hip skirt of lapped iron, moving with pelvis not the strike arm.
for k in (1,-1):
 for j in range(3):
  def hip(u,t,k=k,j=j):
   a=(.71+.85*u)*k
   r=.176+.023*t+.008*j
   return r*sin(a),-.023-r*.94*cos(a),1.011-.050*j-.087*t+.015*sin(a*3)
  patch('Shingled hip plates over the belt','pelvis',iron,28,13,hip,.009,k<0)
  edge('Rolled lower rim on hip armor','pelvis',hip,[(i/25,1) for i in range(26)],dull_edge,.0027)
# One formed thigh plate on the uncovered side. Keep the red side open so
# the cloth passes in front of the leg instead of through another rigid shell.
upper,knee=(Vector(A[key+'L']) for key in ('thigh','shin'))
thigh_line=knee-upper
thigh_along=thigh_line.normalized()
thigh_forward=Vector((0,-1,0))
thigh_forward=(thigh_forward-thigh_forward.dot(thigh_along)*thigh_along).normalized()
thigh_out=thigh_forward.cross(thigh_along).normalized()
def cuisse(u,t):
 a=(u-.5)*2.25+.42
 allowance=.134+.013*sin(pi*t)-.024*t
 crown=(.018+.016*sin(pi*t))*exp(-((u-.57+.11*t)/.21)**2)
 forge=(.004*sin(17*u+4*t)+.003*sin(38*u-7*t))*sin(pi*t)
 cut=(.054*abs(2*u-1)**2-.017*sin(pi*u)+.014*(u-.5))*t
 return tuple(upper+thigh_out*(.016*sin(pi*t)+allowance*sin(a))+
   thigh_forward*((allowance+.015+crown+forge)*(1-.51*sin(a)**2))+
   thigh_along*(thigh_line.length*(.14+.75*t)-cut))
patch('Long folded steel cuisse','thighL',iron,45,37,cuisse,.010)
edge('Turned lower edge of thigh guard','thighL',cuisse,[(i/33,.98) for i in range(34)],steel_edge,.0025)
# Put the same physically authored cloth and alloy on inherited limbs, with
# cylindrical UVs instead of stretching all of them to a single pixel.
for o,b in B:
 if not o.data.materials or o.data.uv_layers:continue
 key=o.data.materials[0].name
 if o.name.startswith(('Fitted sleeve','Fitted upper leg','Recessed leather')):m=black_wool
 elif key.startswith(('Blue-black tempered','Worn shin','Burnished armor')) and (o.name.startswith(('Tapered vambrace','Greave','Fitted shin','Overlapping'))):m=iron
 else:continue
 uv=o.data.uv_layers.new(name='Baked surface')
 for l in o.data.loops:
  v=o.data.vertices[l.vertex_index].co
  uv.data[l.index].uv=((math.atan2(v.y,v.x)%math.tau)/math.tau, v.z*1.21)
 o.data.materials[0]=m
# All blanket stitches share copper, the same chest joint and the same drag
# shape. Submit them as one mesh rather than 37 separate draw calls.
def join_blanket_stitches():
 entries=[(obj,bone) for obj,bone in B if obj.name.startswith('Broken run of blanket stitches')]
 if len(entries)!=37 or any(bone!='chest' for _,bone in entries):
  raise ValueError('The blanket stitches must share their chest binding.')
 batch=[obj for obj,_ in entries]
 keep=batch[0]
 bpy.ops.object.select_all(action='DESELECT')
 for obj in batch:obj.select_set(True)
 bpy.context.view_layer.objects.active=keep
 for entry in entries:B.remove(entry)
 bpy.ops.object.join()
 keep.name='Broken run of blanket stitches | batched'
 keep.data.name=keep.name
 B.append((keep,'chest'))

join_blanket_stitches()
def rig_mantle_drag():
 # The yoke stays pinned. Carry one coherent silhouette morph through the
 # wool, turned hem, and its blanket stitches so they cannot part company.
 for obj,_ in B:
  if not obj.name.startswith(('Russet mantle |','Tucked rolled wool hem','Broken run of blanket stitches')):
   continue
  obj.shape_key_add(name='Basis')
  key=obj.shape_key_add(name='MantleDrag')
  for i,v in enumerate(obj.data.vertices):
   x,y,z=v.co
   hem=max(0.,min(1.,(1.554-z)/.485))**1.64
   aft=max(0.,min(1.,(y+.165)/.39))
   outward=-.044 if x<-.07 else .021
   knot=hem*(.29+.71*aft)
   key.data[i].co=(x+outward*knot,
       y+knot*(.053+.053*aft),
       z+knot*(.038+.023*aft))
rig_mantle_drag()
def fit_moving_collar():
 # Concentrate the second shape on the folded collar only. The loose rear
 # hem and copper stitches continue sharing the original drag.
 obj=next(o for o,_ in B if o.name.startswith('Russet mantle |'))
 key=obj.shape_key_add(name='ForearmTuck')
 pattern=obj.data.uv_layers.active
 uv=[None]*len(obj.data.vertices)
 for loop in obj.data.loops:uv[loop.vertex_index]=pattern.data[loop.index].uv
 for i,v in enumerate(obj.data.vertices):
  if uv[i] is None:continue
  u,t=uv[i]
  a=-.27+u*4.65
  if not (.36<a<1.54 and .028<t<.55):continue
  width=max(0,1-((a-.90)/.54)**4)**2
  lenwin=max(0,1-((t-.21)/(.182 if t<.21 else .34))**4)**2
  d=width*lenwin
  x,y,z=v.co
  key.data[i].co=(x+.012*d,y+.010*d,z+.066*d)
fit_moving_collar()

if __name__=='__main__':
 p=argparse.ArgumentParser()
 p.add_argument('output');p.add_argument('--preview',action='store_true')
 arg=p.parse_args(sys.argv[sys.argv.index('--')+1:])
 rig=finish(C,B,A,{'guard':.9,'force':1.12,'stride':.93,'weighted_stance':True,'staged_impact':True,'staged_reaction':True,'heavy_settle':True,'lead_step_turn':True,'sided_bellows':True,'bellows_settle_return':True,'settled_front_drape':True,'grounded_stalk_roll':True,'carried_furnace_guard':True,'tall_furnace_walk':True,'open_hand_advance':True,'display_leading_palm':True,'unloaded_furnace_arm':True},str(Path(arg.output).resolve()))
 compact_tuck_normals(arg.output)
 if arg.preview:
  rig.animation_data_clear()
  for bone in rig.pose.bones:bone.matrix_basis.identity()
  bpy.context.view_layer.update();base.export_preview(str(Path(arg.output).resolve()))
