"""Sample the posed boot soles against the stage reference."""
import bpy,json
s=bpy.context.scene
c=bpy.data.collections['Executioner | Editable Form'].objects
r=c['Executioner | pose skeleton']
wanted=['Executioner Planted Strike and Return','Executioner Stalk','Executioner Step Turn L',
        'Executioner Step Turn R','Executioner Defeat','Executioner Bellows Break']
out={}
for name in wanted:
    a=bpy.data.actions[name];r.animation_data.action=a
    x,y=map(int,a.frame_range)
    steps=[]
    for f in range(x,y+1):
        s.frame_set(f);d=bpy.context.evaluated_depsgraph_get();row={}
        for side in 'LR':
            floors=[]
            for n in ['Boot '+side+' | toe and instep','Boot '+side+' | leather welt']:
                o=c[n].evaluated_get(d);m=o.to_mesh()
                floors.append(min((o.matrix_world@v.co).z for v in m.vertices));o.to_mesh_clear()
            row[side]=min(floors)
        steps.append(row)
    out[name]={'frames':len(steps),'floorM':{side:min(row[side] for row in steps) for side in 'LR'},
               'startM':steps[0],'endM':steps[-1]}
print(json.dumps(out))
