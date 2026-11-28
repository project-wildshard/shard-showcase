"""Sample evaluated contact pairs for a weighted hood before and after a cut."""
import bpy,json
from mathutils.bvhtree import BVHTree
s=bpy.context.scene
c=bpy.data.collections['Executioner | Editable Form'].objects
r=c['Executioner | pose skeleton']
names=['Ceramic face | upper brow','Ceramic face | lower jaw','Hood | pointed seam and face opening','Dorsal steel guard','Right pauldron | drawn flange','Pauldron raised crest','Shoulder mantle | asymmetric front lap','Shoulder mantle | asymmetric fireproof cloth','Helmet bowl | swept cranial profile']
def g(o,d):
 a=o.evaluated_get(d);m=a.to_mesh()
 b=BVHTree.FromPolygons([a.matrix_world@v.co for v in m.vertices],[tuple(q.vertices) for q in m.polygons])
 a.to_mesh_clear();return b
proof={}
for a in bpy.data.actions:
 if not a.name.startswith('Executioner '):continue
 r.animation_data.action=a
 start,end=map(int,a.frame_range);proof[a.name]={n:[] for n in names if not n.startswith('Hood')}
 for f in range(start,end+1):
  s.frame_set(f);d=bpy.context.evaluated_depsgraph_get()
  hood=g(c[names[2]],d)
  for k in proof[a.name]:
   x=len(hood.overlap(g(c[k],d)))
   if x:proof[a.name][k].append((f,x))
print(json.dumps(proof))
