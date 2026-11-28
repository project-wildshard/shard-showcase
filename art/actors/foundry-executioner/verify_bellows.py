"""Run the existing targeted garment checks on Bellows Break."""
import bpy
from pathlib import Path
s=bpy.context.scene
r=bpy.data.collections['Executioner | Editable Form'].objects['Executioner | pose skeleton']
r.animation_data.action=bpy.data.actions['Executioner Bellows Break']
s.frame_end=58
p=Path(__file__).with_name('verify_forge_plate.py')
exec(compile(p.read_text(),str(p),'exec'),{})
