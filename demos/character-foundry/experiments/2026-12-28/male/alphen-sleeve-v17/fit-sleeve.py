import json,bpy,sys,struct,math
from mathutils import Matrix
from pathlib import Path
from mathutils.bvhtree import BVHTree
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
bpy.ops.import_scene.gltf(filepath=str(Path(sys.argv[-1]).resolve()))
scene=bpy.context.scene
r=Path(sys.argv[-1]).read_bytes(); G=json.loads(r[20:20+struct.unpack_from('<I',r,12)[0]]); act=set()
def walk(i):
 act.add(i)
 for j in G['nodes'][i].get('children',[]):walk(j)
for n in G['scenes'][G.get('scene',0)]['nodes']:walk(n)
names=[G['nodes'][i]['name'] for i in act if 'mesh' in G['nodes'][i]]
M=[o for o in scene.objects if o.type=='MESH' and any(o.name==n or o.name.startswith(n+'.') for n in names)]
def find(s):
 a=[o for o in M if s in o.name]; assert a,(s,[o.name for o in M]);return a
def tree(ob):
 e=ob.evaluated_get(bpy.context.evaluated_depsgraph_get());m=e.to_mesh();m.calc_loop_triangles()
 t=BVHTree.FromPolygons([e.matrix_world@v.co for v in m.vertices],[tuple(q.vertices) for q in m.loop_triangles],all_triangles=True);e.to_mesh_clear();return t
X=find('Alphen opposite sleeve')[0]; others=[o for o in M if o is not X]
def chk(tag):
 a=tree(X); ov={o.name:a.overlap(tree(o)) for o in others}
 return dict(pose=tag,contacts={n:len(p) for n,p in ov.items() if p})
rows=[]
for i in range(31):
 sec=2.2*i/30;f=sec*scene.render.fps/scene.render.fps_base
 scene.frame_set(int(f),subframe=f-int(f));bpy.context.view_layer.update()
 q=chk(sec); rows.append(q);print(q,flush=True)
rig=max((o for o in scene.objects if o.type=='ARMATURE'),key=lambda o:len(o.pose.bones)); scene.frame_set(0);bpy.context.view_layer.update()
C=rig.matrix_world
pb=min((rig.pose.bones[n] for n in ['l_uparm','r_uparm']), key=lambda o:(C@o.head).x)
rest=pb.matrix.copy();rig.animation_data_clear()
for angle in [0,-15,-28,15,28]:
 A=C@rest;v=A.translation
 pb.matrix=C.inverted()@Matrix.Translation(v)@Matrix.Rotation(math.radians(angle),4,'X')@Matrix.Translation(-v)@A
 bpy.context.view_layer.update()
 q=chk(dict(negativeXArmRotation=angle));rows.append(q);print(q,flush=True)
Path(Path(sys.argv[-1]).stem+'-fit.json').write_text(json.dumps(rows,indent=2))
