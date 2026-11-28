import bpy,json
from mathutils import Vector
from mathutils.bvhtree import BVHTree
s=bpy.context.scene;s.frame_set(1)
c=bpy.data.collections['Executioner | Editable Form']
d=bpy.context.evaluated_depsgraph_get()
names=['Ceramic face | upper brow','Ceramic face | lower jaw','Visor | recessed face socket','Hood | pointed seam and face opening']
def tree(n):
    o=c.objects[n].evaluated_get(d);m=o.to_mesh()
    t=BVHTree.FromPolygons([o.matrix_world@v.co for v in m.vertices],[tuple(f.vertices) for f in m.polygons])
    o.to_mesh_clear();return t
mesh=[tree(n) for n in names]
traces=[]
for x in [-.025,0,.025,.050]:
    visible=[];steps=[]
    for i in range(81):
        z=1.788+i*.001
        hits=[(r[-1],j) for j,m in enumerate(mesh) if (r:=m.ray_cast(Vector((x,-.46,z)),Vector((0,1,0)),1))[0] is not None]
        which=-1 if not hits else min(hits)[1]
        if which==2:visible.append(z)
        steps.append(which)
    runs=[];run=[]
    for i,key in enumerate(steps):
        if key==2:run.append(i)
        elif run:runs.append(run);run=[]
    if run:runs.append(run)
    bracketed=[r for r in runs if 1 in steps[:r[0]] and 0 in steps[r[-1]+1:]]
    best=max(bracketed,key=len,default=[])
    traces.append(dict(x=x,linerSamples=len(visible),continuousLinerBetweenCeramicSamplesMm=len(best)))
print(json.dumps(dict(upperLowerIntersections=len(mesh[0].overlap(mesh[1])),rays=traces,verticalSpacingMm=1)))
