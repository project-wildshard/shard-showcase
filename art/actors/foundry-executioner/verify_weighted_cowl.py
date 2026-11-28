"""Verify the upper anchors and shoulder-controlled hood geometry."""
import bpy,json,statistics
from pathlib import Path
s=bpy.context.scene
c=bpy.data.collections['Executioner | Editable Form']
r=c.objects['Executioner | pose skeleton'];o=c.objects['Hood | pointed seam and face opening']
assert s.get('executioner_cowl')
s.frame_set(1)
d=bpy.context.evaluated_depsgraph_get()
def mesh_positions():
    a=o.evaluated_get(d);m=a.to_mesh()
    result=[a.matrix_world@v.co for v in m.vertices];a.to_mesh_clear()
    return result
def bones():
    return {n:r.matrix_world@r.pose.bones[n].matrix.copy() for n in ['head','chest']}
base=mesh_positions();rest=bones()
g={x.name:x.index for x in o.vertex_groups}
assert set(g)=={'head','neck','chest'}
for v in o.data.vertices:assert abs(sum(x.weight for x in v.groups)-1)<.0001
zones={n:[v.index for v in o.data.vertices if any(x.group==g[n] and x.weight>minimum for x in v.groups)]
       for n,minimum in [('head',.985),('chest',.82)]}
assert min(map(len,zones.values()))>20
out=[]
for i in [1,17,35,41,61,80,91]:
    s.frame_set(i); d=bpy.context.evaluated_depsgraph_get()
    pos=mesh_positions();tf=bones()
    def error(zone,bone):
        op=tf[bone]@rest[bone].inverted()
        return statistics.mean((pos[k]-op@base[k]).length for k in zones[zone])
    out.append({'frame':i,'headZoneFromHeadM':error('head','head'),
                'hemFromChestM':error('chest','chest'),'hemIfHeadDrivenMismatchM':error('chest','head')})
assert any(x['hemIfHeadDrivenMismatchM']>x['hemFromChestM']+.018 for x in out)
print(json.dumps({'normalizedWeights':True,'zoneSamples':{k:len(v) for k,v in zones.items()},'samples':out}))
