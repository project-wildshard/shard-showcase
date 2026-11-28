"""Check clearance between the new harness and the existing moving costume."""
import bpy
import json
from mathutils.bvhtree import BVHTree

scene = bpy.context.scene
c = bpy.data.collections['Executioner | Editable Form'].objects
rig = c['Executioner | pose skeleton']
parts = {
    'front_drape':'Shoulder mantle | asymmetric front lap',
    'back_drape':'Shoulder mantle | asymmetric fireproof cloth',
    'hood':'Hood | pointed seam and face opening',
    'pauldron':'Right pauldron | drawn flange',
    'sleeve_L':'Continuous sleeve L',
    'sleeve_R':'Continuous sleeve R',
    'cuff_L':'Hand-shaped vambrace L',
    'cuff_R':'Hand-shaped vambrace R',
}
harness = c['Chest suspension harness | chest fitted']
assert len(rig.data.bones) == 34
assert harness.parent == rig and harness.parent_bone == 'chest'
assert len(harness.data.materials) == 4
assert sum(o.type == 'MESH' and any(m.type == 'ARMATURE' for m in o.modifiers) for o in c) == 12
def read_mesh(o,d):
    a=o.evaluated_get(d)
    m=a.to_mesh()
    geom=BVHTree.FromPolygons([a.matrix_world@v.co for v in m.vertices],
                             [tuple(p.vertices) for p in m.polygons])
    a.to_mesh_clear()
    return geom

result={}
for action in sorted((a for a in bpy.data.actions if a.name.startswith('Executioner ')),key=lambda a:a.name):
    rig.animation_data.action=action
    begin,end=map(int,action.frame_range)
    hits={k:[] for k in parts}
    for frame in range(begin,end+1):
        scene.frame_set(frame)
        deps=bpy.context.evaluated_depsgraph_get()
        h=read_mesh(harness,deps)
        for key,name in parts.items():
            if h.overlap(read_mesh(c[name],deps)):
                hits[key].append(frame)
    # The harness can tuck under the front cloth at its top attachment.
    # Its rest chest fit is purposely embedded by 1 mm, not an overlap pair.
    assert not any(hits[k] for k in parts if k!='front_drape'), (action.name,hits)
    result[action.name]={'integerPoses':end-begin+1,'frontDrapeAttachmentFrames':hits['front_drape']}
assert sum(a['integerPoses'] for a in result.values()) == 285
print(json.dumps({'rigBones':34,'weightedMeshes':12,'namedClearancePairs':7,'actions':result}))
