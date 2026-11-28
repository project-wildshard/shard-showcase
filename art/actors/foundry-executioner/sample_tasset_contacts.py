import bpy,json
from mathutils.bvhtree import BVHTree
s=bpy.context.scene;c=bpy.data.collections['Executioner | Editable Form'].objects
r=c['Executioner | pose skeleton']
parts={'hipL':'Hanging curved tasset L','hipR':'Hanging curved tasset R',
    'pantsL':'Continuous trousers L','pantsR':'Continuous trousers R',
    'kneeL':'Rounded knee cop L','kneeR':'Rounded knee cop R',
    'apronL':'Front leather apron | overlapped left tail','apronR':'Front leather apron | longer right tail',
    'backL':'Rear split mantle | left','backR':'Rear split mantle | right',
    'vambraceL':'Hand-shaped vambrace L','vambraceR':'Hand-shaped vambrace R',
    'gloveL':'Sculpted glove | L','gloveR':'Sculpted glove | R',
    'belt':'Waist belt | hand cut heavy hide'}
pairs=[('hipL','hipR')]
for side in 'LR':
 a='hip'+side;opp='R' if side=='L' else 'L'
 for y in ('pants'+side,'pants'+opp,'knee'+side,'apron'+side,'apron'+opp,
           'back'+side,'vambrace'+side,'glove'+side,'belt'):
  if parts[y] in c:pairs.append((a,y))
def g(o,d):
 a=o.evaluated_get(d);m=a.to_mesh()
 b=BVHTree.FromPolygons([a.matrix_world@v.co for v in m.vertices],[tuple(q.vertices) for q in m.polygons])
 a.to_mesh_clear();return b
proof={}
for a in bpy.data.actions:
 if not a.name.startswith('Executioner '):continue
 r.animation_data.action=a
 start,end=map(int,a.frame_range);rr={x+'/'+y:[] for x,y in pairs};proof[a.name]=rr
 for f in range(start,end+1):
  s.frame_set(f);d=bpy.context.evaluated_depsgraph_get()
  gg={k:g(c[parts[k]],d) for k in {v for p in pairs for v in p}}
  for x,y in pairs:
   n=len(gg[x].overlap(gg[y]))
   if n:rr[x+'/'+y].append((f,n))
print(json.dumps(proof))
