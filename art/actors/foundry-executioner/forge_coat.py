"""Independent outfit A/B: broad woven coat panels with broad, readable folds."""
import bpy, math, sys
from math import exp, sin, pi
from pathlib import Path
from mathutils import Vector

def saturate(x): return min(1., max(0., x))

scene=bpy.context.scene
scene.frame_set(1)
bpy.context.view_layer.update()
objects=bpy.data.collections['Executioner | Editable Form'].objects
assert scene.get('executioner_fit')=='mantle'

def material(src,name,base,rough=0.68):
    m=src.copy()
    m.name=name
    m.diffuse_color=(*base,1)
    n=m.node_tree.nodes.get('Principled BSDF')
    n.inputs['Base Color'].default_value=(*base,1)
    n.inputs['Roughness'].default_value=rough
    for node in m.node_tree.nodes:
        if node.type=='VALTORGB':
            for e,t in zip(node.color_ramp.elements,(.33,1.1)):
                e.color=(*(min(1,c*t) for c in base),1)
    return m

def remesh_shape(obj,direction,back,dominant):
    matrix=obj.matrix_world.copy()
    inv=matrix.inverted()
    for v in obj.data.vertices:
        x,y,z=matrix@v.co
        drop=saturate((1.115-z)/.59)
        outside=saturate((abs(x)-.035)/.203)
        s=drop**1.36
        # Long, low-frequency ridges read at a metre away. Anchor the waistband.
        # Clear the knee toward the front/back rather than widening into it.
        x+=direction*(.052 if dominant else .021)*outside*s
        y+=(1 if back else -1)*(.041+.026*outside)*s
        y+=(1 if back else -1)*.021*sin(pi*outside*2.6+.8*drop)*sin(pi*drop*.91)
        z+=s*((-.066 if dominant else .023)+.047*outside)
        if back and dominant:
            z+=.079*s
            y+=.032*drop
        if not back and dominant:
            y-=.025*drop
        v.co=inv@Vector((x,y,z))
    obj.data.update()

for k,d,back,primary in [
 ('Front leather apron | overlapped left tail',-1,False,False),
 ('Front leather apron | longer right tail',1,False,True),
 ('Rear split mantle | left',-1,True,True),
 ('Rear split mantle | right',1,True,False),
]:
    o=objects[k]
    remesh_shape(o,d,back,primary)
    source=o.data.materials[0]
    o.data.materials[0]=material(source,
        ('Firecoat | furnace oxide leather' if not back else 'Firecoat | umber woven cloth')+(' R' if d>0 else ' L'),
        (.162,.046,.018) if not back else (.103,.031,.024),.67 if not back else .81)

for k in ('Shoulder mantle | asymmetric fireproof cloth','Shoulder mantle | asymmetric front lap'):
    o=objects[k]
    o.data.materials[0]=material(o.data.materials[0],'Firecoat | shoulder cloth',(.121,.044,.024),.81)
scene['executioner_coat']='oxide-broadfold-first-fit'
bpy.ops.wm.save_as_mainfile(filepath=sys.argv[sys.argv.index('--')+1],compress=True)
