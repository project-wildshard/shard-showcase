"""Evaluate the connected gloves, weights and edge distortion over the animation."""
import bpy, bmesh, json, math
s=bpy.context.scene
c=bpy.data.collections['Executioner | Editable Form']
hands=[c.objects['Sculpted glove | '+side] for side in 'LR']
rest={}
results={}
for o in hands:
    m=o.data
    bm=bmesh.new();bm.from_mesh(m)
    edges=[e for e in bm.edges if not e.is_manifold]
    assert not edges
    remaining=set(bm.verts);parts=0
    while remaining:
        parts+=1;q=[remaining.pop()]
        while q:
            for e in q.pop().link_edges:
                for v in e.verts:
                    if v in remaining:remaining.remove(v);q.append(v)
    bm.free();assert parts==1
    assert all(abs(sum(g.weight for g in v.groups)-1)<.0001 for v in m.vertices)
    signatures={g.name:sum(any(p.group==g.index and p.weight>.8 for p in v.groups) for v in m.vertices) for g in o.vertex_groups}
    assert min(signatures.values())>8
    rest[o.name]=[(e.vertices[:],(m.vertices[e.vertices[0]].co-m.vertices[e.vertices[1]].co).length)
                  for e in m.edges]
    results[o.name]={'components':parts,'manifold':True,'dominantWeightVertices':signatures,
                    'maxSampledP99EdgeStretch':0,'maxObservedStretch':0,'frames':0}
for i in range(s.frame_start,s.frame_end+1):
    s.frame_set(i);deps=bpy.context.evaluated_depsgraph_get()
    for o in hands:
        obj=o.evaluated_get(deps);mesh=obj.to_mesh()
        ratios=[]
        for (a,b),l in rest[o.name]:
            if l<.00025:continue
            r=(mesh.vertices[a].co-mesh.vertices[b].co).length/l
            assert math.isfinite(r)
            ratios.append(r)
        obj.to_mesh_clear()
        ratios.sort();k=results[o.name]
        k['frames']+=1
        k['maxSampledP99EdgeStretch']=max(k['maxSampledP99EdgeStretch'],ratios[int(.99*(len(ratios)-1))])
        k['maxObservedStretch']=max(k['maxObservedStretch'],ratios[-1])
print(json.dumps(results,indent=2))
