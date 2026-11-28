"""Run the existing targeted clothing checks on each planted turn."""
import bpy,json
from pathlib import Path
s=bpy.context.scene
r=bpy.data.collections['Executioner | Editable Form'].objects['Executioner | pose skeleton']
p=Path(__file__).with_name('verify_forge_plate.py')
for side in 'LR':
    r.animation_data.action=bpy.data.actions['Executioner Step Turn '+side]
    s.frame_end=25
    print('CHECK',side)
    exec(compile(p.read_text(),str(p),'exec'),{})
