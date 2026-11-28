import bpy,json,math
from mathutils import Vector
from mathutils.bvhtree import BVHTree
s=bpy.context.scene;c=bpy.data.collections['Executioner | Editable Form'].objects
r=c['Executioner | pose skeleton']
names={'brow':'Ceramic face | upper brow','jaw':'Ceramic face | lower jaw','hood':'Hood | pointed seam and face opening','liner':'Visor | recessed face socket','backing':'Cheek gill | recessed soot backing'}
def tree(o,d):
 a=o.evaluated_get(d);m=a.to_mesh()
 out=BVHTree.FromPolygons([a.matrix_world@v.co for v in m.vertices],[tuple(q.vertices) for q in m.polygons])
 a.to_mesh_clear();return out
s.frame_set(1);d=bpy.context.evaluated_depsgraph_get()
g={k:tree(c[n],d) for k,n in names.items()}
def near(x,z):
 hits=[]
 for k,ob in g.items():
  loc,_n,_i,t=ob.ray_cast(Vector((x,-.44,z)),Vector((0,1,0)),1.)
  if loc is not None:hits.append((t,k))
 return min(hits)[1] if hits else None
slots=[]
for x in [-.022,.046]:
 run=[(round(i*.0005+1.747,4),near(x,i*.0005+1.747)) for i in range(112)]
 stretches=[]
 for z,k in run:
  if k=='backing':
   if stretches and abs(z-stretches[-1][-1]-.0005)<.00001:stretches[-1].append(z)
   else:stretches.append([z])
 slots.append({'x':x,'slots':[[a[0],a[-1],len(a)] for a in stretches if len(a)>=3]})
pairs=[('brow','jaw'),('brow','hood'),('jaw','hood')]
results={}
for a in sorted(bpy.data.actions,key=lambda a:a.name):
 if not a.name.startswith('Executioner '): continue
 r.animation_data.action=a
 start,end=map(int,a.frame_range);q={x+'/'+y:[] for x,y in pairs}
 for f in range(start,end+1):
  s.frame_set(f);d=bpy.context.evaluated_depsgraph_get()
  g={k:tree(c[names[k]],d) for k in ('brow','jaw','hood')}
  for x,y in pairs:
   hit=len(g[x].overlap(g[y]))
   if hit:q[x+'/'+y].append([f,hit])
 results[a.name]={'frames':end-start+1,'contacts':{k:{'affected':len(v),'maxTrianglePairs':max((h[1] for h in v),default=0)} for k,v in q.items()}}
print(json.dumps({'restSlotRays':slots,'actions':results},indent=2))
