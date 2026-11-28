import bpy, json
from mathutils.bvhtree import BVHTree
s=bpy.context.scene
c=bpy.data.collections['Executioner | Editable Form'].objects
tests=[
 ('baseFlangeAgainstHood','Right pauldron | drawn flange','Hood | pointed seam and face opening'),
 ('raisedCrestAgainstHood','Pauldron raised crest','Hood | pointed seam and face opening'),
 ('rightVambraceAgainstChest','Hand-shaped vambrace R','Cuirass | compound curvature breastplate'),
 ('leftApronOnLeftTrouser','Front leather apron | overlapped left tail','Continuous trousers L'),
 ('rightApronOnRightTrouser','Front leather apron | longer right tail','Continuous trousers R'),
 ('apronTailAgainstOtherTail','Front leather apron | overlapped left tail','Front leather apron | longer right tail'),
 ('browAgainstJaw','Ceramic face | upper brow','Ceramic face | lower jaw'),
 ('leftSleeveAgainstMantle','Continuous sleeve L','Shoulder mantle | asymmetric fireproof cloth')
]
def tree(d,o):
    a=o.evaluated_get(d);m=a.to_mesh()
    b=BVHTree.FromPolygons([a.matrix_world@v.co for v in m.vertices],
         [tuple(q.vertices) for q in m.polygons])
    a.to_mesh_clear();return b
results={k:[] for k,_,_ in tests}
for f in range(s.frame_start,s.frame_end+1):
    s.frame_set(f);d=bpy.context.evaluated_depsgraph_get()
    geo={n:tree(d,c[n]) for n in {n for _,a,b in tests for n in (a,b)}}
    for k,a,b in tests:
        q=geo[a].overlap(geo[b])
        results[k].append(len(q))
print(json.dumps({k:dict(frames=len(a),affected=sum(bool(v) for v in a),peak=max(a),
 all=sum(a),atPeak=a.index(max(a))+s.frame_start) for k,a in results.items()}))
