import bpy,json
from mathutils.bvhtree import BVHTree
s=bpy.context.scene;c=bpy.data.collections['Executioner | Editable Form'].objects
r=c['Executioner | pose skeleton']
names={'lap':'Shoulder mantle | asymmetric front lap','wrap':'Shoulder mantle | asymmetric fireproof cloth',
 'cuff':'Hand-shaped vambrace L','sleeve':'Continuous sleeve L','plate':'Cuirass | compound curvature breastplate',
 'pauldron':'Right pauldron | drawn flange',
 'back_L':'Rear split mantle | left','back_R':'Rear split mantle | right','trouser_L':'Continuous trousers L',
 'backplate':'Dorsal steel guard','hood':'Hood | pointed seam and face opening'}
pairs=[('lap','plate'),('lap','pauldron'),('lap','cuff'),('wrap','sleeve'),('wrap','pauldron'),('wrap','back_L'),('wrap','back_R'),('wrap','trouser_L'),('wrap','backplate'),('wrap','hood')]
def tree(o,d):
 a=o.evaluated_get(d);m=a.to_mesh()
 out=BVHTree.FromPolygons([a.matrix_world@v.co for v in m.vertices],[tuple(q.vertices) for q in m.polygons])
 a.to_mesh_clear();return out
results={}
for a in sorted(bpy.data.actions,key=lambda a:a.name):
 if not a.name.startswith('Executioner '):continue
 r.animation_data.action=a
 begin,end=map(int,a.frame_range);q={x+'/'+y:[] for x,y in pairs}
 for f in range(begin,end+1):
  s.frame_set(f);d=bpy.context.evaluated_depsgraph_get()
  g={k:tree(c[n],d) for k,n in names.items()}
  for x,y in pairs:
   n=len(g[x].overlap(g[y]))
   if n:q[x+'/'+y].append([f,n])
 results[a.name]={'frames':end-begin+1,'contacts':q}
print(json.dumps(results))
