import bpy,bmesh,math,json,hashlib,struct,os
from pathlib import Path
from mathutils import Vector,Quaternion
from mathutils.bvhtree import BVHTree
P=Path(__file__).resolve().parent
source=P.parent/'03-vrm/storm-courier-neutral.blend'
bpy.ops.wm.open_mainfile(filepath=str(source))
sc=bpy.context.scene
A=bpy.data.objects['Armature']; B=bpy.data.objects['Body']; F=bpy.data.objects['Face']
def digest(ob):
 h=hashlib.sha256()
 for v in ob.data.vertices:h.update(struct.pack('<3f',*v.co))
 for k in ob.data.shape_keys.key_blocks if ob.data.shape_keys else []:
  h.update(k.name.encode()+b'\0')
  for v in k.data:h.update(struct.pack('<3f',*v.co))
 return h.hexdigest()
before={o.name:digest(o) for o in (B,F)}
old=['01 Tailored cropped weather shell','Asymmetric bound closure','Cuff stitch','Fitted tapered sleeve','Forged brass bridge','Inset upper-arm binding','Ivory high stand collar','Ivory split folded collar','Rolled leather cuff','Storm lapel','Thin piped lapel','Continuous rolled coat hem']
for o in list(bpy.data.objects):
 if any(o.name.startswith(p) for p in old): bpy.data.objects.remove(o,do_unlink=True)
def mat(n,c,r=.8,m=0):
 d=bpy.data.materials.new(n);d.use_nodes=True;d.diffuse_color=(*c,1);p=d.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=r;p.inputs['Metallic'].default_value=m;return d
mid=mat('D01 Weathered woven indigo',(.052,.100,.184));side=mat('D02 Reinforced side wool',(.028,.059,.109));outer=mat('D03 Dark back twill',(.038,.075,.142));collar=mat('D04 Natural linen interior',(.68,.61,.44));thread=mat('D05 Edge cord',(.126,.247,.38));metal=mat('D06 Warm metal closures',(.49,.265,.082),.36,.54);lining=mat('D07 Ink facings',(.021,.035,.070))
for m in [mid,side,outer,collar,lining]:
 n=m.node_tree.nodes;link=m.node_tree.links;uv=n.new('ShaderNodeTexCoord');mult=n.new('ShaderNodeVectorMath');mult.operation='MULTIPLY';mult.inputs[1].default_value=(.65,1.25,1);wave=n.new('ShaderNodeTexWave');wave.wave_type='BANDS';wave.bands_direction='DIAGONAL';wave.inputs['Scale'].default_value=102;wave.inputs['Distortion'].default_value=.20;wave.inputs['Detail Scale'].default_value=1.4
 bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.22;bump.inputs['Distance'].default_value=.00036
 link.new(uv.outputs['UV'],mult.inputs[0]);link.new(mult.outputs[0],wave.inputs['Vector']);link.new(wave.outputs['Fac'],bump.inputs['Height']);link.new(bump.outputs['Normal'],n.get('Principled BSDF').inputs['Normal'])
def clamp(x):return min(1,max(0,x))
def sm(x):x=clamp(x);return x*x*(3-2*x)
def C(n):return 'J_Bip_C_'+n
def weights(p):
 x,y,z=p
 S='R' if x>0 else 'L'
 a=sm((abs(x)-.113)/.13) * sm((z-1.25)/.088)
 # Sleeves are concentrated on the two native arm bones; the underarm blends into the upper chest.
 elbow=sm((abs(x)-.327)/.100)
 if abs(x)>.23: a=max(a,sm((abs(x)-.23)/.042))
 b=sm((z-1.128)/.16)
 w={C('Spine'):(1-a)*(1-b),C('UpperChest'):(1-a)*b,'J_Bip_'+S+'_UpperArm':a*(1-elbow),'J_Bip_'+S+'_LowerArm':a*elbow}
 return w
def maker(n,v,f,materials,mi=None,thickness=0):
 m=bpy.data.meshes.new(n);m.from_pydata(v,[],f);m.update()
 # Standardize surface direction across the welded upper-body shell.
 bm=bmesh.new();bm.from_mesh(m);bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));bm.to_mesh(m);bm.free()
 o=bpy.data.objects.new(n,m);sc.collection.objects.link(o)
 for mt in materials:m.materials.append(mt)
 for p in m.polygons:
  p.use_smooth=True
  if mi is not None:p.material_index=mi[p.index]
 d={}
 for i,co in enumerate(v):
  for k,w in weights(co).items():
   if w<.00001:continue
   if k not in d:d[k]=o.vertex_groups.new(name=k)
   d[k].add([i],w,'REPLACE')
 u=m.uv_layers.new(name='Editorial woven coordinates')
 for f in m.polygons:
  for i in f.loop_indices:
   x,y,z=m.vertices[m.loops[i].vertex_index].co
   u.data[i].uv=(2.3*x+.94*y,3.2*z+.73*y)
 a=o.modifiers.new('Exact 03 armature', 'ARMATURE');a.object=A;a.use_deform_preserve_volume=True
 if thickness:
  s=o.modifiers.new('Turned seam allowance','SOLIDIFY');s.thickness=thickness;s.offset=-.65
 return o
def line(n,pts,r,material):
 v=[];f=[];pts=[Vector(x) for x in pts]
 for i,p in enumerate(pts):
  a=(pts[min(len(pts)-1,i+1)]-pts[max(0,i-1)]).normalized()
  b=a.cross(Vector((0,1,0)))
  if b.length<.05:b=a.cross(Vector((1,0,0)))
  b.normalize();c=a.cross(b)
  v.extend([tuple(p+b*r*math.cos(j*math.tau/6)+c*r*math.sin(j*math.tau/6)) for j in range(6)])
 for i in range(len(pts)-1):
  for j in range(6):f.append((6*i+j,6*i+(j+1)%6,6*(i+1)+(j+1)%6,6*(i+1)+j))
 return maker(n,v,f,[material])
def interp(prof,z):
 for (za,*a),(zb,*b) in zip(prof,prof[1:]):
  if za<=z<=zb:
   q=(z-za)/(zb-za);return [x+(y-x)*q for x,y in zip(a,b)]
 return prof[0][1:] if z<prof[0][0] else prof[-1][1:]
profile=[(1.096,.130,.084,.003),(1.133,.132,.090,.003),(1.218,.154,.103,.004),(1.281,.171,.104,.005),(1.350,.183,.106,.006),(1.400,.180,.094,.005),(1.442,.145,.074,.002),(1.472,.074,.057,-.006)]
NR=30; NC=72
js=(0,12,24,36,48,60,72)
z0,z1=profile[0][0],profile[-1][0]
def pos(j,i):
 v=j/NR;z=z0+(z1-z0)*v
 entry=.025+.155*v**4
 a=entry+(math.tau-2*entry)*(i/NC)
 rx,ry,y0=interp(profile,z)
 # Underarm side relief and lower hand-set darts, smooth near the sleeve openings.
 f=1+.012*(math.cos(a*6-.2)+math.sin(a*11+v*12))*(1-sm((v-.68)/.23))
 return (rx*math.sin(a)*f,y0+ry*math.cos(a)*f+.008*math.cos(a)*math.sin(math.pi*v),z-.005*math.cos(a)*(1-v)**2)
V=[pos(j,i) for j in range(NR+1) for i in range(NC+1)]
vid=lambda j,i:j*(NC+1)+i
armholes=[(13,23,19,27,'R'),(49,59,19,27,'L')]
faces=[];mats=[]
for j in range(NR):
 for i in range(NC):
  if any(ia<=i<ib and ja<=j<jb for ia,ib,ja,jb,s in armholes):continue
  faces.append((vid(j,i),vid(j,i+1),vid(j+1,i+1),vid(j+1,i)))
  mats.append((0,1,2,2,1,0)[min(5,i//12)])
weld=[]
for i0,i1,j0,j1,S in armholes:
 # The perimeter is shared topology, not a visual seam over intersecting surfaces.
 base=[vid(j0,i) for i in range(i0,i1)]+[vid(j,i1) for j in range(j0,j1)]+[vid(j1,i) for i in range(i1,i0,-1)]+[vid(j,i0) for j in range(j1,j0,-1)]
 s=1 if S=='R' else -1
 y0=sum(V[k][1] for k in base)/len(base)
 z0s=sum(V[k][2] for k in base)/len(base)
 # preserve circumference ordering while regularizing the rectangular draft edge.
 directions=[]
 for idx in base:
  x,y,z=V[idx]
  directions.append(math.atan2((z-z0s)/.07,(y-y0)/.066))
 rings=[base]
 for t in range(1,19):
  q=t/18
  xx=.177+(0.590-.177)*q; rx=(.075*(1-q)+.034*q)+.005*math.sin(6*math.pi*q)*q
  cuff=sm((q-.73)/.27)
  yc=.004+.018*q*q+.003*cuff;zc=1.402-.008*q
  i0s=len(V)
  for a,ix in zip(directions,base):
   bx,by,bz=V[ix]
   k=sm(q/.27)
   xn=s*xx
   yn=(1-k)*(by+(yc-y0)*q)+k*(yc+rx*(.99-.065*cuff)*math.cos(a))
   zn=(1-k)*(bz+(zc-z0s)*q)+k*(zc+rx*(1.07-.360*cuff)*math.sin(a))
   V.append((bx*(1-k)+xn*k,yn,zn))
  rings.append(list(range(i0s,len(V))))
 nn=len(base)
 for k in range(len(rings)-1):
  for i in range(nn):
   n=(i+1)%nn;faces.append((rings[k][i],rings[k][n],rings[k+1][n],rings[k+1][i]))
   mats.append(6 if k>=16 else 0 if (i<nn//2) else 2)
 weld.extend([tuple(sorted((base[i],base[(i+1)%nn]))) for i in range(nn)])
 line(f'{S} · rolled cuff', [Vector(V[ix])+Vector((.0018*s,0,0)) for ix in rings[-2]+rings[-2][:1]],.0023,thread)
 line(f'{S} · set-in armhole topstitch', [V[ix] for ix in rings[2]+rings[2][:1]],.00155,thread)
# Main shell and cloth panel trims. Keep active vertices only, stitching topology preserved.
used=sorted(set(i for f in faces for i in f));remap={k:i for i,k in enumerate(used)}
shell=maker('08 • Six-panel coat with welded inset sleeves',[V[i] for i in used],[tuple(remap[i] for i in f) for f in faces],[mid,side,outer,collar,thread,metal,lining],mats,.0025)
wearpoints=[(pos(0,i)[0]*1.006,pos(0,i)[1]*1.010,pos(0,i)[2]+.001) for i in range(NC+1)]
line('Cropped binding follows all six patterns',wearpoints,.00245,thread)
for i in (0,12,24,36,48,60,72):
 pts=[Vector(pos(j,i)) for j in range(0,NR+1,2)]
 pts=[(p.x*1.014,p.y*1.017,p.z) for p in pts]
 line(f'Stitched panel edge {i:02}',pts,.0016 if i not in (0,72) else .0025,thread if i!=36 else lining)
for d in [1,-1]:
 # Folded visible lapels and ivory inset intentionally overlap by design.
 pts=[(d*.033,.057,1.483),(d*.075,.062,1.476),(d*.101,.075,1.430),(d*.068,.102,1.362),(d*.024,.111,1.341)]
 maker('Folded storm-facing lapel',pts,[(0,1,2,3,4)],[lining],thickness=.0025)
 line('Piped rolled lapel edge',pts,.0024,thread)
 pts=[(d*.094,.096,1.264),(d*.126,.080,1.271),(d*.150,.060,1.284)]
 line('Chest pocket bound welt',pts,.003,lining)
# One regular quad strip for the turned collar lining; no overlapping
# triangulated petals. The center front remains intentionally open.
N=56
Vcoll=[]; Fcoll=[]
for j in range(5):
 v=j/4
 for u in range(N+1):
  ang=.24+(math.tau-.48)*(u/N)
  x=(.067-.010*v)*math.sin(ang)
  y=-.006+(.062-.006*v)*math.cos(ang)
  z=1.469+.027*v+.007*v*(1-math.cos(ang))*.5
  Vcoll.append((x,y,z))
for j in range(4):
 for i in range(N):
  b=j*(N+1)+i
  Fcoll.append((b,b+1,b+N+2,b+N+1))
maker('Single turned linen collar strip',Vcoll,Fcoll,[collar],thickness=.0023)
line('Continuous folded collar lip',Vcoll[-N-1:],.0014,collar)
# Inner center modesty placket follows front line; not a change to wearer.
vp=[]; fp=[]
for z,w,y in [(1.395,.033,.108),(1.419,.030,.102),(1.439,.026,.093),(1.458,.019,.084),(1.477,.012,.072)]:
 vp.extend([(-w,y-.006,z),(0,y,z),(w,y-.006,z)])
for j in range(4):
 for i in range(2):
  b=3*j+i;fp.append((b,b+1,b+4,b+3))
maker('Inner linen chest facing',vp,fp,[lining],thickness=.002)
for i in range(3):
 z=1.302+.043*i
 line(f'Double-ended brass clasp {i+1}',[(-.022,.113,z-.004),(0,.117,z-.002),(.021,.115,z+.007)],.0048,metal)
for o in (B,F):assert digest(o)==before[o.name]
edgecount={}
for p in shell.data.polygons:
 for e in p.edge_keys:edgecount[e]=edgecount.get(e,0)+1
welded=sum(edgecount.get(tuple(sorted((remap[a],remap[b]))),0)==2 for a,b in weld)
assert welded==len(weld),(welded,len(weld))
def pose(state):
 for b in A.pose.bones:
  b.rotation_mode='QUATERNION';b.rotation_quaternion=Quaternion((1,0,0),0); b.location=(0,0,0)
 if state!='bind':
  for S,sign in [('L',-1),('R',1)]:
   pb=A.pose.bones['J_Bip_'+S+'_UpperArm']
   orig=pb.bone.matrix_local.to_quaternion().inverted()
   a=math.radians(69 if S=='L' else 72)
   if state=='one-arm-reach' and S=='R':
    pb.rotation_quaternion=Quaternion(orig@Vector((0,0,1)),math.radians(62))@Quaternion(orig@Vector((0,1,0)),sign*math.radians(26))
   else:pb.rotation_quaternion=Quaternion(orig@Vector((0,1,0)),sign*a)
  if state=='one-arm-reach':
   pb=A.pose.bones['J_Bip_R_LowerArm']
   pb.rotation_quaternion=Quaternion(pb.bone.matrix_local.to_quaternion().inverted()@Vector((0,0,1)),math.radians(18))
 bpy.context.view_layer.update()
def report(state):
 pose(state); dg=bpy.context.evaluated_depsgraph_get()
 def take(ob):
  ev=ob.evaluated_get(dg);me=ev.to_mesh();me.calc_loop_triangles()
  pts=[ev.matrix_world@v.co for v in me.vertices]
  return ev,me,pts
 src,me,pts=take(B); tested=[tuple(t.vertices) for t in me.loop_triangles if me.polygons[t.polygon_index].material_index==0]
 sk=BVHTree.FromPolygons(pts,tested,all_triangles=True)
 dst,ct,cv=take(shell); ff=[tuple(t.vertices) for t in ct.loop_triangles];cb=BVHTree.FromPolygons(cv,ff,all_triangles=True)
 pairs=sk.overlap(cb)
 sash=[]
 for so in bpy.data.objects:
  if not so.name.startswith(('Bias-cut rust waist sash','Sash upper rib','Wind dragged sash tail')): continue
  sox,sm,sv=take(so); sb=BVHTree.FromPolygons(sv,[tuple(x.vertices) for x in sm.loop_triangles],all_triangles=True)
  sash.append({'part':so.name,'shell_contact_pairs':len(sb.overlap(cb))});sox.to_mesh_clear()
 src.to_mesh_clear();dst.to_mesh_clear()
 return {'pose':state,'visible_skin_triangles':len(tested),'coat_shell_triangles':len(ff),'skin_shell_triangle_pairs':len(pairs),'original_sash_shell_tests':sash,'coat_vertex_count':len(cv),'posed_coat_checksum':hashlib.sha256(b''.join(struct.pack('<3f',*p) for p in cv)).hexdigest()}
metrics={'source':str(source.name),'source_face_body_shape_sha256':before,'sewn_panel_count':6,'shared_armhole_edges':welded,'non_manifold_welds':len(weld)-welded,'source_skeleton':A.name,'source_bone_count':len(A.data.bones),'weight_layers':len(shell.vertex_groups),'fit':[report(s) for s in ['bind','relaxed','one-arm-reach']],'limits':'Torso and upper arm skin were partly removed in 03; this tests only preserved visible skin vs main shell, not full body or cloth-on-cloth. A fitted shell, not a simulated sewing solve.'}
P.joinpath('fit-proof.json').write_text(json.dumps(metrics,indent=2))
pose('bind')
bpy.ops.wm.save_as_mainfile(filepath=str(P/'storm-courier-sewn-neutral.blend'))
bpy.ops.export_scene.gltf(filepath=str(P/'storm-courier-sewn.glb'),export_format='GLB',export_extras=True,export_animations=False,export_yup=True)
# Neutral and real applied reach studio views, color/material/PBR weave.
sc.render.engine='CYCLES';sc.cycles.samples=24;sc.cycles.use_denoising=False;sc.render.threads_mode='FIXED';sc.render.threads=3
sc.render.resolution_x=540;sc.render.resolution_y=670;sc.render.resolution_percentage=100
sc.world=bpy.data.worlds.new('Cinder studio');sc.world.use_nodes=True;sc.world.node_tree.nodes['Background'].inputs[0].default_value=(.107,.137,.182,1);sc.world.node_tree.nodes['Background'].inputs[1].default_value=.36
sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=-.44
bpy.ops.mesh.primitive_plane_add(size=200);bpy.context.object.data.materials.append(mat('Slate ground',(.042,.061,.079)))
def look(o,t):o.rotation_euler=(Vector(t)-o.location).to_track_quat('-Z','Y').to_euler()
def area(name,pos,c,p,w):
 l=bpy.data.lights.new(name,'AREA');l.energy=p;l.shape='DISK';l.size=w;l.color=c;o=bpy.data.objects.new(name,l);sc.collection.objects.link(o);o.location=pos;look(o,(0,0,1.2))
area('Key',(-2,3.2,3.7),(1,.87,.78),495,2.4);area('Bounce',(2.4,1.5,3.1),(.66,.78,1),295,2.4);area('Rim',(0,-2.7,3.3),(.57,.78,1),380,2.0)
cam=bpy.data.objects.new('Measured jacket view',bpy.data.cameras.new('Measured jacket view'));sc.collection.objects.link(cam);sc.camera=cam;cam.data.type='ORTHO'
for state,label,angle,target,scale in [('relaxed','relaxed-quarter',30,1.27,1.24),('one-arm-reach','reach-quarter',30,1.27,1.24),('relaxed','relaxed-full',30,.88,1.96)]:
 pose(state);t=(0,0,target);u=math.radians(angle);cam.location=(math.sin(u)*4, math.cos(u)*4,target+.15);look(cam,t);cam.data.ortho_scale=scale
 sc.render.filepath=str(P/(label+'.png'));bpy.ops.render.render(write_still=True)
