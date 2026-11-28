import bpy,json
from mathutils.bvhtree import BVHTree
s=bpy.context.scene
c=bpy.data.collections['Executioner | Editable Form'].objects
r=c['Executioner | pose skeleton']
L='Front leather apron | overlapped left tail'; R='Front leather apron | longer right tail'
L2='Rear split mantle | left';R2='Rear split mantle | right'
l='Continuous trousers L';rr='Continuous trousers R'
names={'coat_left':L,'coat_right':R,'rear_left':L2,'rear_right':R2,'trousers_left':l,'trousers_right':rr}
pairs=[(a,b) for a in tuple(names)[:4] for b in tuple(names)[4:]]+[('coat_left','coat_right'),('rear_left','rear_right')]
def tree(d,o):
 a=o.evaluated_get(d);m=a.to_mesh()
 b=BVHTree.FromPolygons([a.matrix_world@v.co for v in m.vertices],[tuple(p.vertices) for p in m.polygons])
 a.to_mesh_clear();return b
out={}
for action in sorted(bpy.data.actions,key=lambda a:a.name):
 if not action.name.startswith('Executioner '):continue
 r.animation_data.action=action
 start,end=map(int,action.frame_range)
 q={a+'/'+b:[] for a,b in pairs}
 for f in range(start,end+1):
  s.frame_set(f);d=bpy.context.evaluated_depsgraph_get()
  trees={key:tree(d,c[n]) for key,n in names.items()}
  for a,b in pairs:
   hits=trees[a].overlap(trees[b])
   if hits:q[a+'/'+b].append([f,len(hits)])
 out[action.name]={'frames':end-start+1,'contacts':q}
print(json.dumps(out))
