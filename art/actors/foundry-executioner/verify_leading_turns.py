import bpy,math,json
from mathutils import Vector
from mathutils.bvhtree import BVHTree
c=bpy.data.collections['Executioner | Editable Form'].objects
s=bpy.context.scene;r=c['Executioner | pose skeleton']
def tree(o,d):
 a=o.evaluated_get(d);m=a.to_mesh()
 out=BVHTree.FromPolygons([a.matrix_world@v.co for v in m.vertices],[tuple(q.vertices) for q in m.polygons])
 a.to_mesh_clear();return out
names={'hood':'Hood | pointed seam and face opening','brow':'Ceramic face | upper brow','jaw':'Ceramic face | lower jaw','drape':'Shoulder mantle | asymmetric fireproof cloth','sleeve':'Continuous sleeve L','leftApron':'Front leather apron | overlapped left tail','leftPants':'Continuous trousers L','backApron':'Rear split mantle | left','lame':'Pauldron raised crest'}
pairs=[('hood','brow'),('hood','jaw'),('hood','lame'),('drape','sleeve'),('drape','backApron'),('leftApron','leftPants')]
out={}
for sd in 'LR':
 act=bpy.data.actions['Executioner Step Turn '+sd];r.animation_data.action=act
 each=[]
 for f in range(1,26):
  s.frame_set(f);d=bpy.context.evaluated_depsgraph_get()
  g={k:tree(c[n],d) for k,n in names.items()}
  forward=r.pose.bones['head'].matrix.to_quaternion()@r.data.bones['head'].matrix_local.to_quaternion().inverted()@Vector((0,-1,0))
  headYaw=math.degrees(math.atan2(forward.x,-forward.y))
  each.append({'f':f,'headYaw':headYaw,'feet':{x:list(r.pose.bones['foot.'+x].head) for x in 'LR'},'contacts':{x+'/'+y:len(g[x].overlap(g[y])) for x,y in pairs}})
 out[sd]=each
print(json.dumps(out))
