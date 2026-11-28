"""Rebuild the Executioner's ceramic face as a recessed open visor."""
import bpy, math, sys, json
from mathutils import Vector,noise
from pathlib import Path
s=bpy.context.scene;s.frame_set(1);bpy.context.view_layer.update()
c=bpy.data.collections['Executioner | Editable Form']
rig=c.objects['Executioner | pose skeleton']
assert rig.animation_data.action.name=='Executioner Planted Strike and Return'

def give_surface(o, rows, angular=23, factor=1, lip=0):
    world=o.matrix_world.copy(); inv=world.inverted();verts=[]; polys=[]
    mat=o.data.materials[0]
    for i,(zi,width,center,front,back,slope) in enumerate(rows):
        for j in range(angular):
            u=(2*j/(angular-1)-1)
            p=Vector((center+u*width*.89,front-.005+back*abs(u)**1.66,
                      zi+slope*u-.008*abs(u)**2))
            # The outer cheek pinches the gap near each end; keep the
            # aperture broadest where the eyes sit, not a straight roll-up door.
            edge=(max(0,abs(u)-.36)/.64)**1.7
            if lip>0:p.z-=.0062*edge*max(0,1-i/2)
            if lip<0:p.z+=.0068*edge*max(0,1-(len(rows)-1-i)/2)
            # Wear is broad and shallow instead of a sprayed stipple.
            p.y-=factor*.0038*math.sin((u*.8+zi*13)*math.pi)*(1-u*u)
            scar=.005+(1.91-p.z)*.20+.005*math.sin(p.z*65)
            p.y+=.0032*math.exp(-((p.x-scar)/.0049)**2)*max(0,1-abs(u)**4)
            verts.append(inv@p)
    for i in range(len(rows)-1):
        for j in range(angular-1):
            k=i*angular+j
            polys.append((k,k+1,k+1+angular,k+angular))
    mesh=bpy.data.meshes.new(o.name+' | editable shell')
    mesh.from_pydata(verts,[],polys);mesh.update();mesh.materials.append(mat)
    for q in mesh.polygons:q.use_smooth=True
    o.data=mesh
    for m in list(o.modifiers):o.modifiers.remove(m)
    sub=o.modifiers.new('Curved facets','SUBSURF');sub.levels=1
    solid=o.modifiers.new('Physical ceramic wall','SOLIDIFY');solid.thickness=.0055
    bevel=o.modifiers.new('Polished chipped edges','BEVEL');bevel.width=.0015;bevel.segments=2
    return len(verts)

upper=c.objects['Ceramic face | upper brow']
lower=c.objects['Ceramic face | lower jaw']
# X width and back sweep get smaller toward the crown and chin. The central
# opening is not cut into a texture; these two meshes never meet across it.
give_surface(upper,[
 (1.829,.075,.017,-.155,.043,.005),
 (1.834,.080,.014,-.157,.047,.006),
 (1.848,.084,.013,-.150,.050,.008),
 (1.873,.073,.009,-.140,.041,.009),
 (1.911,.057,.007,-.122,.042,.009),
 (1.936,.035,.004,-.095,.024,.007)],lip=1)
give_surface(lower,[
 (1.690,.028,.023,-.105,.032,-.008),
 (1.713,.040,.019,-.124,.044,-.006),
 (1.747,.055,.018,-.154,.054,-.003),
 (1.778,.067,.016,-.162,.055,.002),
 (1.802,.075,.013,-.149,.047,.004),
 (1.812,.077,.013,-.141,.044,.006)],lip=-1)

def alter_hood(p):
    height=max(0,min(1,(p.z-1.62)/.34))
    front=max(0,min(1,(-p.y+.035)/.17))
    tail=max(0,1-height*2.2)
    # The textile falls back below the ceramic and has a deliberate eyebrow ridge.
    wing=max(0,min(1,abs(p.x-.013)/.106))
    p.x+=math.copysign((.013+.006*math.sin(height*math.pi))*wing*front,p.x-.013)
    p.y+=.028*tail*front - .022*front*wing*math.exp(-((height-.71)/.23)**2)
    p.z+=.009*front*wing*height-.013*front*wing*tail
    return p

hood=c.objects['Hood | pointed seam and face opening']
xf=hood.matrix_world.copy();inv=xf.inverted()
for v in hood.data.vertices:v.co=inv@alter_hood(xf@v.co)
hood.data.update()

# Bake distinct ceramic colors to the two rigid plates without emissive paint.
for ob,color,suffix in [(upper,(.465,.379,.248),'crown'),(lower,(.295,.226,.142),'jaw')]:
    clay=ob.data.materials[0].copy()
    clay.name='06c · Kiln-worn ceramic '+suffix
    clay.diffuse_color=(*color,1)
    clay.node_tree.nodes.get('Principled BSDF').inputs['Roughness'].default_value=.68
    ob.data.materials[0]=clay
    dye=ob.data.color_attributes.new(name='VisorPatina',type='FLOAT_COLOR',domain='POINT')
    ob.data.color_attributes.active_color=dye
    for vert in ob.data.vertices:
        p=ob.matrix_world@vert.co
        x=(p.x-.012);z=p.z
        edge=min(1,(abs(x)/.068)**2)
        streak=.005+(1.91-z)*.20+.005*math.sin(z*65)
        scoring=math.exp(-((p.x-streak)/.0077)**2)
        heat=max(0,min(1,(1.82-z)/.135))
        debris=noise.noise(Vector((x*44,z*57,p.y*35)),noise_basis='PERLIN_ORIGINAL')
        factor=max(.35,min(1.14,1-.27*edge-.23*scoring-.27*heat+.11*debris))
        tint=(factor+.015*heat,factor-.026*heat,factor-.077*heat)
        dye.data[vert.index].color=(*(a*b for a,b in zip(color,tint)),1)
    node=clay.node_tree.nodes.new('ShaderNodeVertexColor');node.layer_name=dye.name
    clay.node_tree.links.new(node.outputs['Color'],clay.node_tree.nodes.get('Principled BSDF').inputs['Base Color'])

# Retain the dark existing visor as the back of the visible cavity.
liner=c.objects['Visor | recessed face socket']
mat=liner.data.materials[0].copy();mat.name='01c · Charred lining in the visor return'
mat.diffuse_color=(.017,.018,.019,1)
mat.node_tree.nodes.get('Principled BSDF').inputs['Roughness'].default_value=.94
liner.data.materials[0]=mat
obj=c.objects.get('Kiln enamel fissure')
if obj:bpy.data.objects.remove(obj,do_unlink=True)
s['executioner_visor']='recessed slit and pulled collar'
bpy.ops.wm.save_as_mainfile(filepath=str(Path(sys.argv[sys.argv.index('--')+1])),compress=True)
