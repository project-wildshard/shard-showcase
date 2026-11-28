"""Panel cleanroom: standalone authored executioner mesh, portrait render, and rig-helper export.
Run from any directory: blender -b --python build.py -- --out <dir>
Only uses Blender built-ins and the shared rig.finish helper when present.
"""
import bpy, math, os, sys
from mathutils import Vector

HERE=os.path.dirname(os.path.abspath(__file__))
args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
out=HERE
if '--out' in args: out=os.path.abspath(args[args.index('--out')+1])
os.makedirs(out,exist_ok=True)
# clean slate
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
for datablocks in (bpy.data.meshes,bpy.data.curves,bpy.data.materials):
    pass

# deliberately restrained, physically legible palette
def mat(name,color,metal=0,rough=.5):
    m=bpy.data.materials.new(name); m.diffuse_color=(*color,1); m.use_nodes=True
    bs=m.node_tree.nodes.get('Principled BSDF'); bs.inputs['Base Color'].default_value=(*color,1); bs.inputs['Metallic'].default_value=metal; bs.inputs['Roughness'].default_value=rough
    return m
iron=mat('01 | blue-black forged steel',(0.075,.091,.10),.78,.29)
edge=mat('02 | worn gunmetal edges',(.15,.17,.18),.82,.28)
red=mat('03 | oxblood canvas',(.105,.012,.008),.03,.83)
redlit=mat('04 | faded red canvas',(.20,.031,.019),.02,.8)
leather=mat('05 | dark harness leather',(.105,.047,.022),.02,.62)
bronze=mat('06 | aged brass rivets',(.44,.25,.09),.74,.3)
black=mat('07 | visor shadow',(.012,.018,.02),.48,.32)
chain=mat('08 | chainmail steel',(.18,.20,.2),.8,.35)
cloth=mat('09 | charcoal hood wool',(.017,.020,.022),.01,.92)
bootmat=mat('10 | blackened leather',(.07,.048,.034),.1,.54)

# all meshes are authored from explicit cross-section rings; front points toward -Y
bindings=[]; anchors={}
def assign(obj,bone):
    bindings.append((obj,bone)); return obj

def ringmesh(name,rings,material,bone, sides=12, phase=0, caps=True):
    """rings: list (center xyz, radius_x, radius_y); explicit longitudinal cage topology"""
    verts=[]; faces=[]
    for (cx,cy,cz),rx,ry in rings:
        for j in range(sides):
            a=2*math.pi*j/sides+phase
            verts.append((cx+rx*math.cos(a),cy+ry*math.sin(a),cz))
    for i in range(len(rings)-1):
        for j in range(sides):
            a=i*sides+j; b=i*sides+(j+1)%sides
            faces.append((a,b,b+sides,a+sides))
    if caps:
        faces.extend([tuple(reversed(range(sides))),tuple((len(rings)-1)*sides+j for j in range(sides))])
    me=bpy.data.meshes.new(name+' | authored ring cage'); me.from_pydata(verts,[],faces); me.materials.append(material); me.update()
    ob=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(ob); assign(ob,bone)
    # crisp weighted silhouette with small edge catch
    bevel=ob.modifiers.new('Forged edge glints','BEVEL'); bevel.width=.012; bevel.segments=2
    ob.modifiers.new('Corner normals','WEIGHTED_NORMAL')
    return ob

def ellipsoid(name,loc,scale,material,bone,segments=20,rings=12):
    # sphere mesh still uses own explicit closed cage topology
    vs=[]; fs=[]
    for i in range(rings+1):
        phi=-math.pi/2+math.pi*i/rings
        for j in range(segments):
            th=2*math.pi*j/segments
            vs.append((loc[0]+scale[0]*math.cos(phi)*math.cos(th),loc[1]+scale[1]*math.cos(phi)*math.sin(th),loc[2]+scale[2]*math.sin(phi)))
    for i in range(rings):
        for j in range(segments):
            a=i*segments+j; b=i*segments+(j+1)%segments; fs.append((a,b,b+segments,a+segments))
    me=bpy.data.meshes.new(name+' | quad cage'); me.from_pydata(vs,[],fs); me.materials.append(material); me.update()
    ob=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(ob); assign(ob,bone)
    ob.modifiers.new('Soft highlights','WEIGHTED_NORMAL'); return ob

def plate(name,points,depth,material,bone):
    # face polygon extruded along Y, front face at negative Y
    n=len(points); vs=[(x,y-depth/2,z) for x,y,z in points]+[(x,y+depth/2,z) for x,y,z in points]
    fs=[tuple(range(n)),tuple(reversed(range(n,2*n)))]
    fs += [(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    me=bpy.data.meshes.new(name+' | shaped plate'); me.from_pydata(vs,[],fs); me.materials.append(material); me.update()
    ob=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(ob); assign(ob,bone)
    b=ob.modifiers.new('Rolled plate edges','BEVEL'); b.width=.018; b.segments=2; ob.modifiers.new('Weighted normals','WEIGHTED_NORMAL'); return ob

def curve(name,pts,r,material,bone,cyclic=False):
    cu=bpy.data.curves.new(name,'CURVE'); cu.dimensions='3D'; cu.resolution_u=2; cu.bevel_depth=r; cu.bevel_resolution=3
    s=cu.splines.new('POLY'); s.points.add(len(pts)-1)
    for p,co in zip(s.points,pts): p.co=(*co,1)
    s.use_cyclic_u=cyclic
    ob=bpy.data.objects.new(name,cu); bpy.context.collection.objects.link(ob); ob.data.materials.append(material); return assign(ob,bone)

# human anchors for the independent helper; fixed authored meter scale, grounded at z=0
anchors.update({
'root':(0,0,0),'pelvis':(0,0,1.02),'chest':(0,0,1.42),'neck':(0,0,1.72),'head':(0,0,1.82),
'upperL':(-.27,0,1.48),'foreL':(-.38,0,1.19),'handL':(-.40,-.01,1.03),
'upperR':(.29,0,1.48),'foreR':(.45,0,1.20),'handR':(.49,-.02,1.03),
'thighL':(-.16,0,.91),'shinL':(-.18,0,.48),'footL':(-.18,-.06,.12),
'thighR':(.16,0,.91),'shinR':(.18,0,.48),'footR':(.18,-.06,.12),'apron':(0,-.07,.78)})
# Core body: narrow waist, broad chest, square shoulder ridge
ringmesh('Torso | fitted gambeson and breast cage',[
((0,0,1.00),.205,.14),((0,0,1.12),.245,.16),((0,0,1.32),.275,.17),((0,0,1.50),.30,.16),((0,0,1.62),.23,.135)],iron,'chest',16,math.pi/16)
# separate overlapping breast cuirass with pronounced center ridge
plate('Breastplate | sculpted central keel',[(-.255,-.17,1.56),(-.21,-.205,1.39),(0,-.23,1.34),(.21,-.205,1.39),(.255,-.17,1.56),(.17,-.18,1.63),(0,-.205,1.66),(-.17,-.18,1.63)],.055,edge,'chest')
plate('Breastplate | dark inset',[(-.205,-.205,1.53),(-.15,-.235,1.405),(0,-.248,1.375),(.15,-.235,1.405),(.205,-.205,1.53),(.13,-.215,1.59),(0,-.23,1.61),(-.13,-.215,1.59)],.025,iron,'chest')
# six small independent brass fasteners along plates
for z in (1.43,1.52,1.59):
 for x in (-.203,.203): ellipsoid('Rivet | breastplate', (x,-.236,z),(.018,.012,.018),bronze,'chest',12,8)
# segmented collar and mail at neck
ringmesh('Collar | raised gorget', [((0,0,1.60),.20,.15),((0,0,1.70),.17,.135)],edge,'neck',16,math.pi/16)
ringmesh('Chainmail | throat mantle', [((0,-.005,1.62),.16,.15),((0,-.008,1.74),.145,.13)],chain,'neck',16,math.pi/16)
# Helmet: dark domed shell from controlled rings, warm brow cap, slit face grille
ringmesh('Helmet | crown shell', [((0,.012,1.72),.13,.12),((0,.015,1.80),.17,.145),((0,.018,1.91),.16,.14),((0,.022,1.99),.115,.10),((0,.022,2.015),.045,.045)],iron,'head',20,math.pi/20)
# hood silhouette, broad side lobes and back drape crafted as ring/cage pieces
ringmesh('Hood | crown and shoulder drape', [((0,.035,1.70),.175,.16),((0,.055,1.82),.205,.18),((0,.075,1.94),.19,.17),((0,.08,2.04),.135,.12)],cloth,'head',20,math.pi/20)
# hood frontal opening re-exposed by visor insert, brass brow
plate('Visor | brass brow band',[(-.13,-.154,1.91),(-.12,-.177,1.97),(0,-.183,1.99),(.12,-.177,1.97),(.13,-.154,1.91),(0,-.18,1.895)],.022,bronze,'head')
plate('Visor | deep black face aperture',[(-.125,-.16,1.885),(-.115,-.18,1.80),(0,-.19,1.775),(.115,-.18,1.80),(.125,-.16,1.885),(0,-.186,1.90)],.025,black,'head')
for z in (1.84,1.865,1.89):
 curve('Visor | horizontal breathing louvre',[(-.105,-.205,z),(.0,-.219,z-.007),(.105,-.205,z)],.009,edge,'head')
# chain mesh suggestion: repeated small ring links along throat bib; not texture reuse
for row in range(4):
 z=1.70+row*.024
 for col in range(9):
  x=(col-4)*.026
  ellipsoid('Mail | hand-set link', (x,-.154,z),(.008,.006,.011),chain,'neck',8,6)
# asymmetric left pauldron at right side (character right +X), triple overlapping forged lames
plate('Pauldron | crown plate',[ (.12,-.14,1.60),(.20,-.20,1.70),(.35,-.16,1.74),(.49,-.09,1.67),(.48,-.08,1.57),(.36,-.16,1.52),(.20,-.18,1.53)],.085,edge,'upperR')
for i in range(2):
 z=1.60-i*.055
 plate('Pauldron | cascading lame '+str(i+1),[(.19,-.19,z+.06),(.32,-.21,z+.085),(.47,-.13,z+.04),(.49,-.10,z-.015),(.38,-.18,z-.055),(.23,-.20,z-.035)],.07,iron if i else edge,'upperR')
for x,z in ((.24,1.65),(.40,1.64),(.31,1.56),(.44,1.57)):
 ellipsoid('Pauldron | brass pin',(x,-.245,z),(.014,.012,.014),bronze,'upperR',10,6)
# left shoulder lighter, padded under leather wrap
ellipsoid('Shoulder | left gambeson',(-.28,.0,1.53),(.14,.16,.13),leather,'upperL')
# arm shapes tapered ring cages, elbows, vambraces, articulated hands
for side,boneU,boneF,boneH,xs in [('L','upperL','foreL','handL',-.30),('R','upperR','foreR','handR',.34)]:
 sign=-1 if side=='L' else 1
 # upper arm padded segmented beneath armor
 ringmesh('Arm '+side+' | upper gambeson', [((xs,0,1.52),.115,.13),((xs+sign*.025,0,1.40),.105,.12),((xs+sign*.07,0,1.29),.085,.095)],leather,boneU,12,math.pi/12)
 ellipsoid('Arm '+side+' | elbow articulation',(xs+sign*.08,0,1.27),(.095,.105,.085),iron,boneF)
 # forearm guards taper from broad elbow to cuff
 ringmesh('Arm '+side+' | vambrace', [((xs+sign*.08,-.01,1.28),.105,.115),((xs+sign*.11,-.025,1.20),.11,.10),((xs+sign*.14,-.03,1.10),.075,.08),((xs+sign*.15,-.035,1.04),.08,.085)],edge,boneF,12,math.pi/12)
 # front inset ridge and cuff bands
 plate('Arm '+side+' | vambrace ridge',[(xs+sign*.00,-.115,1.25),(xs+sign*.07,-.14,1.22),(xs+sign*.20,-.11,1.08),(xs+sign*.13,-.13,1.065)],.02,iron,boneF)
 ringmesh('Arm '+side+' | wrist cuff', [((xs+sign*.15,-.03,1.035),.085,.09),((xs+sign*.15,-.03,1.00),.082,.088)],bronze,boneF,12,math.pi/12)
 ellipsoid('Hand '+side+' | articulated gauntlet',(xs+sign*.16,-.04,.97),(.075,.085,.075),bootmat,boneH)
 for k in range(4):
  ellipsoid('Hand '+side+' | finger plate '+str(k+1),(xs+sign*(.12+.024*k),-.10,.93),(.014,.033,.045),edge,boneH,10,6)
# harness: diagonal crossed foreman sash, broad leather and rivet studs
curve('Harness | diagonal shoulder strap',[(-.22,-.23,1.60),(-.12,-.255,1.52),(0,-.255,1.45),(.13,-.235,1.37),(.23,-.20,1.30)],.026,leather,'chest')
for i in range(5):
 t=i/4; x=-.20+.42*t; z=1.585-.28*t
 ellipsoid('Harness | brass rivet',(x,-.28,z),(.012,.008,.012),bronze,'chest',8,6)
# pelvis belt + waist cage
ringmesh('Waist | belted hips', [((0,0,.91),.22,.135),((0,0,1.08),.24,.145)],leather,'pelvis',16,math.pi/16)
ringmesh('Waist | metal belt edging', [((0,0,.99),.249,.151),((0,0,1.035),.248,.15)],bronze,'pelvis',16,math.pi/16)
plate('Belt | iron buckle',[(-.05,-.166,1.035),(-.045,-.17,.985),(.045,-.17,.985),(.05,-.166,1.035)],.024,edge,'pelvis')
# hips & thigh plates, asymmetric tool pouch at left hip
for side,bone,x in [('L','thighL',-.16),('R','thighR',.16)]:
 ringmesh('Leg '+side+' | padded thigh', [((x,0,.96),.13,.135),((x,0,.82),.115,.12),((x,0,.70),.085,.10)],leather,bone,12,math.pi/12)
 # side silhouette thigh cuisse plate
 plate('Leg '+side+' | cuisse plate',[(x-.10,-.13,.91),(x+.04,-.16,.94),(x+.11,-.12,.84),(x+.08,-.13,.73),(x-.02,-.15,.70),(x-.11,-.12,.79)],.045,edge,bone)
 # 2 thin band straps
 for z in (.78,.86): curve('Leg '+side+' | leather keeper',[(x-.09,-.14,z),(x,-.157,z-.015),(x+.09,-.13,z)],.012,leather,bone)
 # joint & shin guard
 ellipsoid('Leg '+side+' | knee joint',(x,0,.66),(.092,.11,.095),iron,'shin'+side)
 plate('Leg '+side+' | knee cop',[ (x-.095,-.12,.69),(x-.06,-.17,.75),(x+.055,-.17,.75),(x+.10,-.12,.69),(x+.065,-.16,.62),(x,-.18,.60),(x-.07,-.15,.63)],.05,edge,'shin'+side)
 ringmesh('Leg '+side+' | greave', [((x,0,.62),.10,.105),((x,0,.48),.105,.11),((x,-.005,.28),.085,.105),((x,-.035,.17),.088,.12)],iron,'shin'+side,12,math.pi/12)
 plate('Leg '+side+' | greave raised spine',[(x-.055,-.115,.56),(x,-.145,.60),(x+.055,-.115,.56),(x+.045,-.14,.29),(x,-.157,.23),(x-.045,-.14,.29)],.02,edge,'shin'+side)
 # boots, broad forefoot points toward -Y
 ellipsoid('Boot '+side+' | ankle',(x,-.015,.16),(.10,.13,.13),bootmat,'foot'+side)
 ringmesh('Boot '+side+' | toe cap', [((x,-.09,.06),.115,.16),((x,-.10,.11),.115,.15),((x,-.02,.16),.09,.105)],edge,'foot'+side,12,math.pi/12)
# two-layer split foreman apron: custom shaped cloth panels with sculpted folds, not flat block
# outer silhouette panel faces define visible front; panels contain alternating folds along hem
leftpts=[(-.19,-.178,.99),(-.01,-.198,1.00),(-.015,-.22,.82),(-.07,-.23,.56),(-.17,-.20,.40),(-.25,-.18,.47),(-.22,-.19,.73)]
rightpts=[(.015,-.20,1.00),(.19,-.17,.99),(.22,-.18,.74),(.27,-.16,.51),(.18,-.20,.39),(.09,-.22,.50),(.02,-.23,.72)]
plate('Apron | left split oxblood panel',leftpts,.035,redlit,'apron')
plate('Apron | right split shadow panel',rightpts,.035,red,'apron')
# inner stitched seam and vertical dart folds as sculpted tubular lines
for xoff in (-.15,-.09,-.035,.065,.13,.20):
 curve('Apron | tailored fold',[(xoff,-.223,.95),(xoff*.9,-.237,.77),(xoff*1.06,-.241,.58),(xoff*1.12,-.21,.44)],.009,red if xoff>0 else redlit,'apron')
curve('Apron | hem stitch', [(-.22,-.21,.48),(-.16,-.23,.42),(-.08,-.24,.48),(-.01,-.25,.54),(.07,-.24,.51),(.15,-.22,.43),(.22,-.20,.48)],.006,leather,'apron')
# rear short split tails and waist-mounted square tool pouch
plate('Apron | rear coat tail', [(-.20,.15,.96),(.20,.15,.96),(.24,.16,.69),(.16,.17,.50),(0,.18,.58),(-.18,.17,.50),(-.25,.16,.72)],.03,red,'apron')
plate('Foreman | left hip tool pouch',[(-.30,-.14,.96),(-.20,-.19,.97),(-.18,-.20,.80),(-.31,-.16,.78)],.07,leather,'pelvis')
plate('Foreman | pouch flap',[(-.31,-.19,.94),(-.20,-.215,.94),(-.19,-.22,.88),(-.31,-.20,.87)],.025,bronze,'pelvis')
# weathered edge nicks as subtle dark pinstripes on armor, readable in render
def slash(name, a,b,bone): curve(name,[a,b],.003,black,bone)
for i in range(4):
 slash('Chest | forged scuff',(-.12+i*.06,-.254,1.47-i*.012),(-.09+i*.06,-.257,1.455-i*.012),'chest')
# Lighting & studio render
bpy.ops.object.camera_add(location=(3.0,-6.7,2.25)); cam=bpy.context.object; cam.name='Portrait hero camera'; target=Vector((0,0,1.02)); cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler(); cam.data.type='ORTHO'; cam.data.ortho_scale=2.55; bpy.context.scene.camera=cam
for name,loc,power,size,color in [('Key',( -3,-4,4.3),650,4.0,(1.0,.82,.68)),('Rim',(2.5,1.2,3.4),800,3.0,(.54,.70,1.0)),('Fill',(3,-4,1.7),300,2.5,(.75,.82,1.0))]:
 bpy.ops.object.light_add(type='AREA',location=loc); l=bpy.context.object; l.name=name; l.data.energy=power; l.data.shape='DISK'; l.data.size=size; l.data.color=color; l.rotation_euler=(Vector((0,0,1.0))-l.location).to_track_quat('-Z','Y').to_euler()
# floor
floor_mat=mat('Studio | charcoal',(.027,.034,.04),.08,.75)
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.025)); floor=bpy.context.object; floor.name='Render floor'; floor.data.materials.append(floor_mat)
scene=bpy.context.scene; scene.render.engine='BLENDER_EEVEE_NEXT'; scene.eevee.taa_render_samples=64
scene.render.resolution_x=980; scene.render.resolution_y=1120; scene.render.resolution_percentage=100
scene.world.color=(.055,.06,.07)
scene.view_settings.view_transform='AgX'
scene.render.image_settings.file_format='PNG'; scene.render.filepath=os.path.join(out,'panel-still.png')
# Save editable authoring scene and render still
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out,'panel-source.blend'))
bpy.ops.render.render(write_still=True)
# The helper owns rig/skeleton/clip/export behavior. No substitute assets or borrowed rig.
helper=os.path.join(os.path.dirname(HERE),'rig.py')
if os.path.exists(helper):
    import importlib.util
    spec=importlib.util.spec_from_file_location('cleanroom_rig',helper); mod=importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
    style={'name':'Panel Executioner','height':1.98,'front':'-Y','cleanroom':'panel','guard':.82,'force':1.04,'stride':.88}
    mod.finish(bpy.context.collection,bindings,anchors,style,os.path.join(out,'attempt.glb'))
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out,'panel-source.blend'))
    print('GLB exported with shared helper')
else: print('Rig helper not present yet; mesh and render created, export will run when ../rig.py is available')
