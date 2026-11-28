import bpy,sys,json
from mathutils import Vector
from mathutils.bvhtree import BVHTree
s=bpy.context.scene;s.frame_set(1);bpy.context.view_layer.update()
c=bpy.data.collections['Executioner | Editable Form'].objects
o=c['Ceramic face | upper brow'];h=c['Hood | pointed seam and face opening']
xf=o.matrix_world.copy();inv=xf.inverted()
base=[xf@v.co for v in o.data.vertices]
def tree(o,d):
 a=o.evaluated_get(d);m=a.to_mesh()
 a=m.vertices;v=[o.matrix_world@i.co for i in a];faces=[tuple(q.vertices) for q in m.polygons]
 b=BVHTree.FromPolygons(v,faces);center=[sum((v[i] for i in q),Vector())/len(q) for q in faces]
 o.evaluated_get(d).to_mesh_clear()
 return b,center
for k,back,drop in [(.92,.008,.010),(.86,.009,.012),(.80,.008,.014),(.75,.007,.017),(.70,.006,.018),(.63,.006,.019)]:
 for v,p in zip(o.data.vertices,base):
  x,y,z=p;big=max(0.,min(1.,(z-1.856)/.065))
  width=k-(1-k)*.18*big
  v.co=inv@Vector((.011+(x-.011)*width,y+back*big,z-drop*big))
 o.data.update();bpy.context.view_layer.update();d=bpy.context.evaluated_depsgraph_get()
 a,v=tree(o,d);b,w=tree(h,d);hits=a.overlap(b)
 print(k,'examples',[(tuple(round(x,3) for x in v[i]),tuple(round(x,3) for x in w[j])) for i,j in hits[:2]],'count',len(hits))
 if not hits:
  s['executioner_brow_fit']=f'upper_coverage_{k}'
  bpy.ops.wm.save_as_mainfile(filepath=sys.argv[sys.argv.index('--')+1],compress=True)
  break
else:raise RuntimeError('No measured trim cleared the hood')
