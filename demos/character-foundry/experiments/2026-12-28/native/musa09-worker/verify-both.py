import bpy,struct,json,sys,math,numpy as np
from pathlib import Path
from mathutils import Matrix
from mathutils.bvhtree import BVHTree
f=Path(sys.argv[-1]).resolve();R=f.read_bytes();G=json.loads(R[20:20+struct.unpack_from('<I',R,12)[0]])
act=set()
def walk(i):
 act.add(i)
 for j in G['nodes'][i].get('children',[]):walk(j)
for i in G['scenes'][G.get('scene',0)]['nodes']:walk(i)
names=[G['nodes'][i]['name'] for i in act if 'mesh' in G['nodes'][i]]
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False);bpy.ops.import_scene.gltf(filepath=str(f))
S=bpy.context.scene;M=[o for o in S.objects if o.type=='MESH' and any(o.name==n or o.name.startswith(n+'.') for n in names)]
coat=next(o for o in M if o.name=='SunsiltWayfarer_coat')
def tr(o,p=lambda m:True):
 d=o.evaluated_get(bpy.context.evaluated_depsgraph_get());m=d.to_mesh();m.calc_loop_triangles()
 V=np.array([d.matrix_world@v.co for v in m.vertices]);F=np.array([tuple(q.vertices) for q in m.loop_triangles if p(m.materials[q.material_index].name)])
 B=BVHTree.FromPolygons(V.tolist(),F.tolist(),all_triangles=True) if len(F) else None;d.to_mesh_clear();return B,V,F
def check(pose):
 bs=[tr(coat,lambda m:(m.startswith('Musa closed armscye /') and side in m)) for side in ['left','right']]
 O=[(o.name,tr(o,lambda n:not n.startswith('Musa closed armscye /') if o==coat else True)) for o in M]
 out={}; seam={}
 for j,(B,V,F) in enumerate(bs):
  for name,(D,X,Q) in (O + [('other armscye',bs[1])]*int(j==0)):
   if not(B and D):continue
   A=B.overlap(D)
   if not A:continue
   h=np.array(A);key=['left','right'][j]+' x '+name
   vv=V[F[h[:,0]]];xx=X[Q[h[:,1]]]
   z=((vv[:,:,None,:]-xx[:,None,:,:])**2).sum(-1).min((1,2))<=3.6e-9
   if name!=coat.name and 'Musa woven sleeves / oxblood' not in name:z[:]=False
   if z.any():seam[key]=int(z.sum())
   if (~z).any():out[key]=int((~z).sum())
 sleeves=[(name,t) for name,t in O if name.startswith('Musa woven sleeves')]
 for name,(A,V,F) in sleeves:
  for nn,(B,_,_) in O:
   if nn==name or nn.startswith('Musa woven sleeves'):continue
   a=A.overlap(B) if A and B else []
   if a:out['new sleeve '+name+' x '+nn]=len(a)
 row=dict(sample=pose,contacts=out,exactSeamTouchPairs=seam);print(row,flush=True);return row
o=[]
for i in range(31 if len(sys.argv)<2 or 'probe' not in sys.argv else 1):
 sec=2.2*i/30;t=sec*S.render.fps/S.render.fps_base;S.frame_set(int(t),subframe=t-int(t));bpy.context.view_layer.update();o.append(check(sec))
R=max((x for x in S.objects if x.type=='ARMATURE'),key=lambda o:len(o.pose.bones)); wm=R.matrix_world;S.frame_set(0);bpy.context.view_layer.update()
bones=[R.pose.bones[k] for k in ['l_uparm','r_uparm']];rest=[p.matrix.copy() for p in bones];R.animation_data_clear()
for i,k in enumerate(bones):
 for a in [0,-15,-28,15,28]:
  M0=wm@rest[i];x=M0.translation
  k.matrix=wm.inverted()@Matrix.Translation(x)@Matrix.Rotation(math.radians(a),4,'X')@Matrix.Translation(-x)@M0
  bpy.context.view_layer.update();o.append(check(dict(arm=k.name,rotation=a)))
 k.matrix=rest[i];bpy.context.view_layer.update()
Path(f.stem+'-fit.json').write_text(json.dumps(o,indent=2))
