import bpy
from pathlib import Path
s=bpy.context.scene
c=bpy.data.collections['Executioner | Editable Form']
r=c.objects['Executioner | pose skeleton']
for name, frames in [('Executioner Hit',9),('Executioner Defeat',40)]:
    r.animation_data.action=bpy.data.actions[name];s.frame_end=frames
    print('CHECK',name)
    p=Path(__file__).with_name('verify_forge_plate.py')
    exec(compile(p.read_text(),str(p),'exec'),{})
    s.frame_set(frames)
    d=bpy.context.evaluated_depsgraph_get()
    rows={}
    for obj in c.objects:
        if obj.type!='MESH' or not any(t in obj.name for t in ['Rounded knee','Boot','Continuous trousers','Gorget','Hood','Sculpted glove']):
            continue
        v=obj.evaluated_get(d);m=v.to_mesh()
        rows[obj.name]=min((v.matrix_world@p.co).z for p in m.vertices)
        v.to_mesh_clear()
    print('FINAL_MESH_MINIMA',name,rows)
