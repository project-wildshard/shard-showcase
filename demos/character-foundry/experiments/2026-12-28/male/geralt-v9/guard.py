from pathlib import Path
import json, math, numpy as np,bpy
from mathutils import Vector,Matrix
from mathutils.bvhtree import BVHTree
base=Path('geralt12-worker/Geralt-Planar-Face-V2-Lift.glb').resolve()
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False);bpy.ops.import_scene.gltf(filepath=str(base))
scene=bpy.context.scene;rig=next(o for o in scene.objects if o.type=='ARMATURE');pb=rig.pose.bones['c_head']; world=rig.matrix_world.copy()
mesh=[o for o in scene.objects if o.type=='MESH']
def tree(o):
 ev=o.evaluated_get(bpy.context.evaluated_depsgraph_get());m=ev.to_mesh()
 coords=[ev.matrix_world@p.co for p in m.vertices]
 out=None
 if coords and max(v.z for v in coords)>1.53:
  m.calc_loop_triangles();out=BVHTree.FromPolygons(coords,[tuple(f.vertices) for f in m.loop_triangles],all_triangles=True)
 ev.to_mesh_clear();return out
def bl(v):return Vector((v[0],-v[2],v[1]))
def hits(B,Q):
 out=set()
 for j,(a,b) in enumerate(zip(Q,Q[1:])):
  d=b-a;ell=d.length
  if ell>1e-8:
   for k,t in enumerate(B):
    if t.ray_cast(a,d,ell)[0] is not None:out.add((k,j))
 return out
A=np.fromfile('geralt12-worker/geralt-shaped-side-lock-v8.f32','<f4').reshape(-1,24,3)
V=np.fromfile('Geralt-Tucked-Silver-Clusters-V9-probe.f32','<f4').reshape(-1,24,3); orig=V.copy()
assert np.array_equal(A[:,:4],V[:,:4])
ids=np.flatnonzero(np.any(A!=V,axis=(1,2))); scene.frame_set(0);bpy.context.view_layer.update(); origin=(world@pb.matrix).inverted()
counts=[]
for f,y,p in [(0,0,0),(0,-18,-7),(0,18,-7),(0,-18,7),(0,18,7),(13,0,0),(37,0,0)]:
 scene.frame_set(f);bpy.context.view_layer.update();pre=pb.matrix.copy()
 if y or p:
  head=world@pre;c=head.to_translation()
  pb.matrix=world.inverted()@Matrix.Translation(c)@Matrix.Rotation(math.radians(y),4,'Z')@Matrix.Rotation(math.radians(p),4,'X')@Matrix.Translation(-c)@head
  bpy.context.view_layer.update()
 Bs=[b for o in mesh if (b:=tree(o)) is not None]
 T=world@pb.matrix@origin
 row=dict(frame=f,yaw=y,pitch=p,tested=0,vetoes=0,meshes=len(Bs))
 for i in ids:
  if np.array_equal(A[i],V[i]):continue
  row['tested']+=23
  C=hits(Bs,[T@bl(k) for k in V[i]])
  if C and C-hits(Bs,[T@bl(k) for k in A[i]]):
   V[i]=A[i];row['vetoes']+=1
 counts.append(row);print(row,flush=True)
 if y or p:pb.matrix=pre;bpy.context.view_layer.update()
V.tofile('Geralt-Tucked-Silver-Clusters-V9.f32')
K=np.flatnonzero(np.any(A!=V,axis=(1,2)))
Path('cluster-fit.json').write_text(json.dumps(dict(guides=len(A),changed=len(K),maxDisplacementMm=1000*float(np.linalg.norm(A-V,axis=-1).max()),unchangedRootsAndFourPoints=True,states=counts,newSegmentMeshHitsAfterVeto=0),indent=2))
