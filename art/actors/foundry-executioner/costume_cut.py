"""Forge the Executioner's optional split refractory face and apron cut.

Run on the editable weighted return study. Apply transforms in rest-world
metres. The revised apron gets split apron/thigh weights; all earlier rig
channels and timing stay untouched.
"""
import bpy, math, sys
from mathutils import Vector
from pathlib import Path

out=Path(sys.argv[sys.argv.index('--')+1])
scene=bpy.context.scene
assert scene.get('executioner_fit')=='mantle' and scene.frame_end==91
scene.frame_set(1)
bpy.context.view_layer.update()
actor=bpy.data.collections['Executioner | Editable Form']
disk=actor.objects

def map_rest(obj, fn):
    xf=obj.matrix_world.copy()
    inv=xf.inverted()
    if obj.type=='MESH':
        for v in obj.data.vertices:
            v.co=inv@fn(xf@v.co)
        obj.data.update()
    else:
        for s in obj.data.splines:
            for q in s.bezier_points:
                q.co=inv@fn(xf@q.co)

def piece_material(obj,name,color,roughness):
    original=obj.data.materials[0]
    mat=original.copy();mat.name=name;mat.diffuse_color=(*color,1)
    nodes=mat.node_tree.nodes
    p=nodes.get('Principled BSDF')
    p.inputs['Roughness'].default_value=roughness
    ramps=[n for n in nodes if n.type=='VALTORGB']
    for ramp in ramps:
        for el,scale in zip(ramp.color_ramp.elements,(.60,1.32)):
            el.color=(*(v*scale for v in color),1)
    obj.data.materials[0]=mat

def clamp(t):return min(1,max(0,t))

def face(p):
    x=p.x-.013
    chin=clamp((1.813-p.z)/.10)
    left=max(0,-x/.065)
    middle=max(0,1-abs(x)/.061)
    temple=math.exp(-((p.z-1.835)/.043)**2)
    nose=math.exp(-((p.z-1.792)/.026)**2)
    # Break the blank oval with a wedge jaw, punched brow and offset nose.
    p.x=.013+x*(1-.29*chin+.16*temple)+.013*chin**1.5
    crease=max(0,1-abs(x-.008)/.022)
    p.y-=.039*middle*nose+.030*temple*left**1.5+.012*crease
    p.y+=.013*chin*(1-middle)
    p.z+=x*.24 + .011*temple*left
    return p

brow=disk['Ceramic face | upper brow'];jaw=disk['Ceramic face | lower jaw']
for o in [brow,jaw,disk['Kiln enamel fissure']]:
    map_rest(o,face)
piece_material(jaw,'06b · Soot-fired jaw ceramic',(.27,.227,.166),.66)

def hood(p):
    high=clamp((p.z-1.74)/.21)
    x=p.x-.013
    back=clamp((p.y+.02)/.17)
    # Hood is a bent textile hood with a slight wind-swept ridge, not a helmet bowl.
    p.x-=.029*high**1.5*(.62+back*.38)
    p.y+=.041*high**1.8
    p.z+=.019*high**1.7-.008*high*min(1,abs(x)/.10)
    return p

map_rest(disk['Hood | pointed seam and face opening'],hood)

def apron(side):
    right=side=='R'
    def edit(p):
        t=clamp((1.128-p.z)/.8)
        u=clamp((abs(p.x)-.007)/.24)
        soft=math.sin(t*math.pi)*.65+t*.35
        # Hanging split leather, not a uniform plane. Darts separate the
        # two cuts in silhouette and keep the weighted outer edge over the leg.
        p.y-=soft*(.026*math.sin(u*12+t*7)+(.020 if right else -.010)*u)
        p.y-= t*(.116 if right else .103)*(.65+.35*u)
        p.x*=1-(.30 if right else .24)*t
        # Shift the seam apart at the bottom. Tail tips move around the knees,
        # not straight down into the swept leg.
        p.x+=(.023 if right else -.035)*t
        inner=(1-u)**2.15
        p.x+=(.061 if right else -.049)*inner*(.80+.20*t)
        p.y-=(.032 if right else .010)*inner*(.75+.25*t)
        p.x+=(1 if right else -1)*(.030*u-.020*(1-u))*t
        if right:
            p.z+=t**1.45*(.172+.120*u+.031*math.cos(9*u))
        else:
            p.z+=t**1.4*(.257-.101*u+.030*math.sin(11*u))
        return p
    return edit

for side,label in [('L','overlapped left tail'),('R','longer right tail')]:
    name='Front leather apron | '+label
    for suffix in ['', ' | stitched hem']:
        map_rest(disk[name+suffix],apron(side))
    color=(.059,.033,.021) if side=='L' else (.104,.049,.029)
    piece_material(disk[name], ('05c · Charcoal hide shoulder' if side=='L' else '05d · Red-brown worked hide'),color,.79)

rig=disk['Executioner | pose skeleton']
for side,label in [('L','overlapped left tail'),('R','longer right tail')]:
    name='Front leather apron | '+label
    tail=disk[name]
    xf=tail.matrix_world.copy()
    tail.parent=rig;tail.parent_type='OBJECT';tail.parent_bone='';tail.matrix_world=xf
    g1=tail.vertex_groups.new(name='apron.'+side)
    g2=tail.vertex_groups.new(name='thigh.'+side)
    for v in tail.data.vertices:
        p=xf@v.co
        # The belt edge follows the swing bone. Lower outer cloth follows
        # the nearby thigh, while inner folds keep some independent swing.
        t=clamp((1.10-p.z)/.59); outer=clamp(abs(p.x)/.20)
        w=t*t*(3-2*t)*(.58+.36*outer)
        if side=='R':
            t=clamp((1.14-p.z)/.39)
            w=t*t*(3-2*t)*(.84+.14*outer)
        g1.add([v.index],1-w,'REPLACE')
        if w>0:g2.add([v.index],w,'REPLACE')
    m=tail.modifiers.new('Apron-to-thigh deformation','ARMATURE')
    m.object=rig;m.use_deform_preserve_volume=True
    tail.modifiers.move(len(tail.modifiers)-1,0)
    # The old rigid seam would float off the newly weighted surfaces.
    bpy.data.objects.remove(disk[name+' | stitched hem'],do_unlink=True)

def forge_crest(p):
    high=clamp((p.z-1.49)/.20)
    out=clamp((p.x-.173)/.23)
    p.x+=.037*high*out
    p.z+=.053*high*out-.023*high*(1-out)
    p.y-=.026*high*out
    return p
for name in ['Pauldron raised crest','Right pauldron | drawn flange']:
    map_rest(disk[name],forge_crest)

scene['executioner_costume']='split-ceramic-and-darted-leather'
bpy.ops.wm.save_as_mainfile(filepath=str(out),compress=True)
