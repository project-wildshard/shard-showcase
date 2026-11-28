"""Like-for-like neck piece overlap checks at the authored integer key poses."""
import bpy,json
from mathutils.bvhtree import BVHTree
c=bpy.data.collections['Executioner | Editable Form'].objects
r=c['Executioner | pose skeleton'];s=bpy.context.scene
names={'guard':'Throat mail | interleaved riveted links',
 'hood':'Hood | pointed seam and face opening','mask':'Ceramic face | lower jaw',
 'lap':'Shoulder mantle | asymmetric front lap','drape':'Shoulder mantle | asymmetric fireproof cloth',
 'gloveR':'Sculpted glove | R','gloveL':'Sculpted glove | L',
 'cuffR':'Hand-shaped vambrace R','cuffL':'Hand-shaped vambrace L','body':'Cuirass | compound curvature breastplate'}
def tree(o,d):
 a=o.evaluated_get(d);m=a.to_mesh()
 v=BVHTree.FromPolygons([a.matrix_world@v.co for v in m.vertices],[tuple(p.vertices) for p in m.polygons])
 a.to_mesh_clear();return v
out={}
for a in bpy.data.actions:
 if not a.name.startswith('Executioner '):continue
 r.animation_data.action=a
 first,last=map(int,a.frame_range);m={}
 for f in range(first,last+1):
  s.frame_set(f);d=bpy.context.evaluated_depsgraph_get()
  base=tree(c[names['guard']],d)
  for key,name in names.items():
   if key=='guard':continue
   n=len(base.overlap(tree(c[name],d)))
   if n:m.setdefault(key,[]).append([f,n])
 out[a.name]={'frames':last-first+1,'contacts':m}
print(json.dumps(out))
