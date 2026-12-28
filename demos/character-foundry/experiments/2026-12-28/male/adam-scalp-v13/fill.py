import bpy, numpy as np, json, math
from pathlib import Path
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
B=Path('.') if Path('Adam-Broken-Forelock-V12.f32').exists() else Path('.')
GLB=B/'Adam-Shoulder-Textile-Badges-V1.glb'
BASE=B/'Adam-Broken-Forelock-V12.f32'
A=np.fromfile(BASE,'<f4').reshape(-1,24,3)
assert len(A)==40597
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False);bpy.ops.import_scene.gltf(filepath=str(GLB))
s=bpy.context.scene;rig=next(o for o in s.objects if o.type=='ARMATURE');h=rig.pose.bones['c_head'];W=rig.matrix_world.copy();s.frame_set(0);bpy.context.view_layer.update()
o=max((o for o in s.objects if o.type=='MESH'),key=lambda a:len(a.data.vertices))
def tree(o):
 d=bpy.context.evaluated_depsgraph_get();e=o.evaluated_get(d);m=e.to_mesh();m.calc_loop_triangles()
 vs=[e.matrix_world@v.co for v in m.vertices];f=[tuple(t.vertices) for t in m.loop_triangles];v=BVHTree.FromPolygons(vs,f,all_triangles=True);e.to_mesh_clear();return v
def bw(q):return Vector((q[0],-q[2],q[1]))
def gw(q):return [q.x,q.z,-q.y]
T=tree(o);rng=np.random.default_rng(8441);new=[]
# Part is not a shader effect: the matched portrait's bare pixels ray-project
# to a continuous left-parietal strip. Fill with same-direction short strands
# over actual surface normals, not across the entire cap.
for i in range(2200):
 z0=rng.uniform(.017,.079);x0=-.054+rng.normal(0,.0047);ln=rng.uniform(.011,.030)
 # Longer locks already present flow mostly backwards; this underlayer runs
 # with them and follows the actual surface, flattening toward tapered tips.
 sgn=rng.uniform(.001,.010)
 u0=rng.uniform(-.004,.004); out=[]
 for j,u in enumerate(np.linspace(0,1,24)):
  z=z0-u*ln; x=x0-sgn*u+.0015*math.sin(u*math.pi)
  b=(x,1.835+(.005-(z-.039)**2*4)+u0,z)
  p,n,_,_=T.find_nearest(bw(b),.04)
  if p is None or p.x>-.032 or p.z<1.798:break
  lift=.00085 + .00205*math.sin(math.pi*(.12+.78*u)) + rng.uniform(.00002,.00048)
  out.append(p+n*lift)
 if len(out)==24 and max((b-a).length for a,b in zip(out,out[1:]))<.022:
  if not any(T.ray_cast(a,b-a,(b-a).length)[0] for a,b in zip(out,out[1:])):
   new.append([gw(q) for q in out])
assert len(new)>=1200,len(new)
V=np.array(new,'<f4'); assert len(V)>0
np.concatenate([A,V]).tofile('Adam-Scalp-Follow-Part-V13-probe.f32')
print('PROBE_UNDERLAYER',len(V),flush=True)
R=[]
ids=np.arange(len(V));D0=(W@h.matrix).inverted()
for f,y,p in [(0,0,0),(0,-18,-7),(0,18,-7),(0,-18,7),(0,18,7),(13,0,0),(37,0,0)]:
 s.frame_set(f);bpy.context.view_layer.update(); old=h.matrix.copy()
 if y or p:
  H=W@h.matrix; c=H.to_translation()
  h.matrix=W.inverted()@Matrix.Translation(c)@Matrix.Rotation(math.radians(y),4,'Z')@Matrix.Rotation(math.radians(p),4,'X')@Matrix.Translation(-c)@H;bpy.context.view_layer.update()
 D=W@h.matrix@D0;trees=[tree(q) for q in s.objects if q.type=='MESH' and max((q.matrix_world@Vector(v)).z for v in q.bound_box)>1.60]
 kept=[]
 for k in ids:
  path=[D@bw(q) for q in V[k]]
  if not any(t.ray_cast(a,b-a,(b-a).length)[0] is not None for t in trees for a,b in zip(path,path[1:])):kept.append(k)
 row=dict(frame=f,yaw=y,pitch=p,probes=len(ids)*23,removed=int(len(ids)-len(kept)),targetMeshes=len(trees));print(row,flush=True);R.append(row)
 ids=np.array(kept,dtype=int)
 if y or p:h.matrix=old;bpy.context.view_layer.update()
F=np.concatenate([A,V[ids]])
assert np.array_equal(F[:len(A)],A);F.tofile('Adam-Scalp-Follow-Part-V13.f32')
Path('fit.json').write_text(json.dumps(dict(originalPaths=len(A),newPaths=len(ids),originalPathDataByteExact=True,scalpRadiusMm=[.85,3.38],states=R,zeroNewCheckedIntersections=True),indent=2))
