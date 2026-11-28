import bpy
from pathlib import Path
c=bpy.data.collections['Executioner | Editable Form']
r=c.objects['Executioner | pose skeleton']
r.animation_data.action=bpy.data.actions['Executioner Stalk']
bpy.context.scene.frame_end=37
code=Path(__file__).with_name('verify_forge_plate.py').read_text()
exec(compile(code,'verify_forge_plate.py','exec'))
