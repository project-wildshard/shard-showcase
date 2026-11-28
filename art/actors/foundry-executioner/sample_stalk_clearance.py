"""Only new left-arm Stalk clearances. Feet and other keys are checked in GLB."""
import bpy,json
from mathutils.bvhtree import BVHTree
s=bpy.context.scene;c=bpy.data.collections['Executioner | Editable Form'].objects;r=c['Executioner | pose skeleton']
r.animation_data.action=bpy.data.actions['Executioner Stalk']
items={'cuff':'Hand-shaped vambrace L','hands':'Sculpted glove | L','sleeve':'Continuous sleeve L',
  'lap':'Shoulder mantle | asymmetric front lap','drape':'Shoulder mantle | asymmetric fireproof cloth',
  'shell':'Cuirass | compound curvature breastplate','hood':'Hood | pointed seam and face opening',
  'harness':'Chest suspension harness | chest fitted','visor':'Ceramic face | lower jaw',
  'tight_apron':'Front leather apron | overlapped left tail',
  'loose_apron':'Front leather apron | longer right tail'}
pairs=[(x,y) for x in ('cuff','hands') for y in set(items)-{'cuff','hands','sleeve'}]
pairs += [('sleeve',x) for x in ('shell','harness','visor','hood')]
def tree(o,d):
 a=o.evaluated_get(d);m=a.to_mesh()
 out=BVHTree.FromPolygons([a.matrix_world@v.co for v in m.vertices],[tuple(p.vertices) for p in m.polygons])
 a.to_mesh_clear();return out
hits={x+'/'+y:[] for x,y in pairs}
for f in range(1,38):
 s.frame_set(f);d=bpy.context.evaluated_depsgraph_get()
 g={k:tree(c[n],d) for k,n in items.items()}
 for x,y in pairs:
  n=len(g[x].overlap(g[y]))
  if n:hits[x+'/'+y].append((f,n))
print(json.dumps(hits,sort_keys=True))
