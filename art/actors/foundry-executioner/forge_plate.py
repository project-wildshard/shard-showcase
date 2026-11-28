"""Prototype: stamped, asymmetrically folded forge plate over the fitted rig."""
import bpy, math, sys
from mathutils import Vector,noise
from pathlib import Path

out=Path(sys.argv[sys.argv.index('--')+1])
scene=bpy.context.scene;scene.frame_set(1)
bpy.context.view_layer.update()
collection=bpy.data.collections['Executioner | Editable Form'];c=collection.objects
assert scene.get('executioner_costume')=='split-ceramic-and-darted-leather'

def edit(obj,func):
    xf=obj.matrix_world.copy();inv=xf.inverted()
    if obj.type=='MESH':
        for v in obj.data.vertices:v.co=inv@func(xf@v.co)
        obj.data.update()
    else:
        for spline in obj.data.splines:
            for q in spline.bezier_points:q.co=inv@func(xf@q.co)

def clamp(t):return min(1,max(0,t))

def stamped_front(p):
    z=clamp((p.z-1.17)/.405);x=p.x
    column=.025+.075*(1-z)
    d=abs(x-column)
    # An oblique high fold on the broad chest, a secondary fold and a
    # scalloped lower radius are built into geometry, not a texture.
    ridge=max(0,1-d/.078)
    chamfer=max(0,1-abs(d-.102)/.040)
    front=clamp((-.008-p.y)/.077)
    p.y-=front*(.023*ridge*(.65+.35*z)-.011*chamfer)
    shore=(1-z)**5
    p.z+=shore*(.032*clamp(d/.16)-.025+ .010*math.cos(18*x))
    return p

def shaped_flange(p):
    tip=clamp((p.x-.18)/.24); height=clamp((p.z-1.47)/.24)
    leading=clamp((-.01-p.y)/.115)
    # Pull the leading corner away from its round section, with the
    # upper-arm root and back edge essentially unchanged.
    p.z+=tip*height*(.052*leading+.013)
    p.y-=tip*height*.022*leading
    # Forged shoulder cap hugs the right sleeve, not the moving hood.
    inner=math.exp(-((p.x-.10)/.109)**2)
    p.x+=.018+.105*inner+tip*height*.015
    return p

for name,fit in [
 ('Cuirass | compound curvature breastplate',stamped_front),
 ('Forged diagonal raised seam',stamped_front),
 ('Pauldron raised crest',shaped_flange),
 ('Right pauldron | drawn flange',shaped_flange)
]:
    edit(c[name],fit)

# The harness carries the large upper plate on the torso. The independent
# lower lame still follows the arm, so the two layers move relative to one another.
for name in ['Pauldron raised crest','Right pauldron | drawn flange']:
    ob=c[name];xf=ob.matrix_world.copy()
    ob.parent_bone='chest'
    bpy.context.view_layer.update()
    ob.matrix_world=xf

# Derive faint hammering from a dense surface, but leave profile-scale folds
# and contrast to do most of the work. The same edited source exports to GLB.
steel=None

for name in ['Cuirass | compound curvature breastplate','Right pauldron | drawn flange',
             'Pauldron raised crest','Right lower articulated lame','Hand-shaped vambrace L','Hand-shaped vambrace R',
             'Shin | tapered sabaton guard L','Shin | tapered sabaton guard R']:
    ob=c[name]
    if steel is None:
        steel=ob.data.materials[0].copy();steel.name='02b · Forged charcoal steel'
        steel.diffuse_color=(.059,.066,.068,1)
        p=steel.node_tree.nodes.get('Principled BSDF')
        p.inputs['Roughness'].default_value=.48
        for node in steel.node_tree.nodes:
            if node.type=='VALTORGB':
                for el,clr in zip(node.color_ramp.elements,[(.027,.029,.030,1),(.096,.107,.112,1)]):el.color=clr
    ob.data.materials[0]=steel
    bpy.ops.object.select_all(action='DESELECT');ob.select_set(True);bpy.context.view_layer.objects.active=ob
    sub=next((m for m in ob.modifiers if m.type=='SUBSURF'),None)
    if sub:
        sub.levels=2 if name.startswith(('Cuirass','Pauldron raised')) else 1;bpy.ops.object.modifier_apply(modifier=sub.name)
    # Unit normal in object space; shoulder and forearm fit are preserved by
    # keeping the surface relief under 4 mm absolute.
    ob.data.update()
    taps=[v.normal.copy() for v in ob.data.vertices]
    for v,n in zip(ob.data.vertices,taps):
        p=ob.matrix_world@v.co
        sample=noise.noise(p*32,noise_basis='PERLIN_ORIGINAL')
        local=noise.noise(p*74,noise_basis='PERLIN_ORIGINAL')
        v.co+=n*(.0030*sample+.0012*local)
    ob.data.update()

# A curved segment of riveted mail replaces the blank strip at the throat.
# This is closed-ring geometry in one mesh (no per-link objects or draw calls).
# Profile sampling is coarse so a small game-scale accessory stays inexpensive.
def make_mail():
    obj=c['Gorget underlayer'];rig=c['Executioner | pose skeleton']
    links=[];polys=[]
    for row in range(6):
        z=1.592+row*.014
        count=17-2*abs(2-row)
        for j in range(count):
            u=(j-(count-1)/2)/((count-1)/2)
            x=.012+u*(.115-row*.006)
            x+=(row%2)*.0045
            y=-.138+.044*u*u+.014*(row/5)
            pt=Vector((x,y,z))
            tilt=(.46 if (row+j)%2==0 else -.46)
            axis=Vector((math.cos(tilt),math.sin(tilt),0))
            up=Vector((0,0,1));face=axis.cross(up)
            n=len(links)
            for i in range(10):
                ph=2*math.pi*i/10
                radial=math.cos(ph)*axis+math.sin(ph)*up
                for k in range(5):
                    th=2*math.pi*k/5
                    links.append(pt+(radial*(.0078+.00165*math.cos(th)))+face*(.00165*math.sin(th)))
            for i in range(10):
                for k in range(5):
                    q=(i+1)%10;r=(k+1)%5
                    polys.append((n+i*5+k,n+q*5+k,n+q*5+r,n+i*5+r))
    mesh=bpy.data.meshes.new('Throat mail | interleaved riveted links')
    mesh.from_pydata(links,[],polys);mesh.update()
    for f in mesh.polygons:f.use_smooth=True
    o=bpy.data.objects.new(mesh.name,mesh);collection.objects.link(o)
    material=steel.copy();material.name='02c · Oiled throat mail steel';material.diffuse_color=(.162,.146,.118,1)
    material.node_tree.nodes.get('Principled BSDF').inputs['Roughness'].default_value=.39
    mesh.materials.append(material)
    # Parenting after authoring preserves the visible neck placement.
    xf=o.matrix_world.copy();o.parent=rig;o.parent_type='BONE';o.parent_bone=obj.parent_bone
    bpy.context.view_layer.update();o.matrix_world=xf

make_mail()

scene['executioner_finish']='stamped-charcoal'
bpy.ops.wm.save_as_mainfile(filepath=str(out),compress=True)
