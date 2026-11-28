"""Shape and fit the Executioner hood so the hem follows the shoulders."""
import bpy,sys,math
from pathlib import Path
from mathutils import Vector

s=bpy.context.scene;s.frame_set(1)
c=bpy.data.collections['Executioner | Editable Form']
rig=c.objects['Executioner | pose skeleton']
assert s.get('executioner_visor')=='recessed slit and pulled collar'
hood=c.objects['Hood | pointed seam and face opening']
bpy.context.view_layer.update()
world=hood.matrix_world.copy(); inv=world.inverted()
names=['head','neck','chest']
def curve(t):
    t=max(0,min(1,t));return t*t*(3-2*t)
for v in hood.data.vertices:
    p=world@v.co
    bottom=curve((1.752-p.z)/.202)
    side=-1 if p.x<.013 else 1
    outer=curve((abs(p.x-.013)-.038)/.118)
    front=curve((.064-p.y)/.217)
    back=1-front
    spill=bottom**1.35*outer*(.64+.36*front)
    # Long on the cloth shoulder, cropped short against the steel crest.
    p.x+=(-.057 if side<0 else .007)*spill
    p.z-=(.086 if side<0 else .023)*spill
    p.y-=(.040 if side<0 else .018)*spill
    # A few turning folds, broad enough to alter the surface instead of
    # sprinkling noise. The crown is unchanged and anchored around the visor.
    p.y+=(.010+.006*front)*bottom*math.sin(39*p.x+13*p.z+side*.64)
    p.z+=.005*bottom*back*math.sin(31*p.x)
    v.co=inv@p
hood.data.update()
# A skinned export does not evaluate the old rigid contour stack. Bake
# the smooth silhouette and rolled edge first, then bind its final surface.
bpy.ops.object.select_all(action='DESELECT');hood.select_set(True);bpy.context.view_layer.objects.active=hood
for mod in list(hood.modifiers):
    if mod.type=='SUBSURF':mod.levels=1
    if mod.type=='BEVEL':mod.segments=1
    bpy.ops.object.modifier_apply(modifier=mod.name)
groups=[hood.vertex_groups.new(name=n) for n in names]
for v in hood.data.vertices:
    p=world@v.co
    # The hood stays with the skull until it reaches the throat, then
    # hands off to the chest with a narrow neck-controlled transition.
    chest=curve((1.71-p.z)/.20)
    neck=curve((1.806-p.z)/.185)*(1-chest)
    head=max(0,1-neck-chest)
    for g,w in zip(groups,[head,neck,chest]):
        if w>0:g.add([v.index],w,'REPLACE')
hood.data.update()
hood.parent=rig;hood.parent_type='OBJECT';hood.parent_bone='';hood.matrix_world=world
m=hood.modifiers.new('Skull to collar to shoulder','ARMATURE')
m.object=rig;m.use_deform_preserve_volume=True
hood.modifiers.move(len(hood.modifiers)-1,0)
s['executioner_cowl']='chest-weighted split hood'
bpy.ops.wm.save_as_mainfile(filepath=str(Path(sys.argv[sys.argv.index('--')+1])),compress=True)
