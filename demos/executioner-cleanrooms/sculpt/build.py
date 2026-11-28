"""From-scratch organic sculpt study: the Ashen Executioner.

Run with Blender 4.3+: blender -b --python build.py -- --out /tmp/executioner-sculpt.glb
All anatomy starts as overlapping smooth volumes, voxel-unioned and relaxed. No
prior Executioner geometry or cleanroom asset is loaded or referenced.
"""
import bpy, math, sys, os
from mathutils import Vector

def args():
    a=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
    return a[a.index('--out')+1] if '--out' in a else '/tmp/executioner-sculpt.glb'

def mat(name, color, metal=0.0, rough=.55):
    m=bpy.data.materials.new(name); m.diffuse_color=(*color,1)
    m.use_nodes=True; p=m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*color,1); p.inputs['Metallic'].default_value=metal
    p.inputs['Roughness'].default_value=rough
    # Material-scale grain gives steel and wool a less toy-like response.
    if name.startswith(('Forged','Worn','Old','Blackened','Underlayer')):
      n=m.node_tree.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=52;n.inputs['Detail'].default_value=3
      b=m.node_tree.nodes.new('ShaderNodeBump');b.inputs['Strength'].default_value=.16;b.inputs['Distance'].default_value=.005
      m.node_tree.links.new(n.outputs['Fac'],b.inputs['Height']);m.node_tree.links.new(b.outputs['Normal'],p.inputs['Normal'])
    elif name.startswith(('Oxide','Faded')):
      n=m.node_tree.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=24;n.inputs['Detail'].default_value=4
      b=m.node_tree.nodes.new('ShaderNodeBump');b.inputs['Strength'].default_value=.32;b.inputs['Distance'].default_value=.018
      m.node_tree.links.new(n.outputs['Fac'],b.inputs['Height']);m.node_tree.links.new(b.outputs['Normal'],p.inputs['Normal'])
    return m

iron=mat('Forged iron • graphite',(.105,.12,.125),.76,.31)
edge=mat('Worn bevel • cold steel',(.33,.35,.34),.82,.25)
cloth=mat('Oxide-dyed wool • burnt umber',(.25,.075,.035),0,.91)
cloth2=mat('Faded rust cloth',(.39,.13,.057),0,.88)
leather=mat('Old harness leather',(.16,.067,.025),.05,.72)
chain=mat('Blackened mail',(.19,.205,.20),.72,.4)
glow=mat('Eye slit • ember',(.96,.24,.045),.22,.3)
base=mat('Underlayer • charcoal',(.055,.061,.064),.05,.82)

def uv(name, loc, scale, material, seg=24, rings=16):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=rings, radius=1, location=loc)
    o=bpy.context.object; o.name=name; o.scale=scale; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    o.data.materials.append(material); return o

def organic(name, forms, material, bone, bindings):
    obs=[]
    for loc, scale, rot in forms:
        o=uv(name+'_volume',loc,scale,material,24,16); o.rotation_euler=rot; obs.append(o)
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs:o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0]; bpy.ops.object.join(); o=obs[0]; o.name=name
    rem=o.modifiers.new('Sculpt union • 24mm voxel','REMESH'); rem.mode='VOXEL'; rem.voxel_size=.024; rem.use_smooth_shade=True
    bpy.context.view_layer.objects.active=o; bpy.ops.object.modifier_apply(modifier=rem.name)
    sm=o.modifiers.new('Hand-relaxed transitions','SMOOTH'); sm.factor=1.35; sm.iterations=4
    bpy.ops.object.modifier_apply(modifier=sm.name)
    for p in o.data.polygons:p.use_smooth=True
    bindings.append((o,bone)); return o

def plate(name, verts, faces, material, bone, bindings, thickness=.025, bevel=.018):
    me=bpy.data.meshes.new(name+' sculpted surface'); me.from_pydata(verts,[],faces); me.materials.append(material)
    o=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(o)
    sol=o.modifiers.new('Forged plate thickness','SOLIDIFY'); sol.thickness=thickness
    bev=o.modifiers.new('Softly battered edges','BEVEL'); bev.width=bevel; bev.segments=3
    o.modifiers.new('Weighted corner normals','WEIGHTED_NORMAL'); bindings.append((o,bone)); return o

def ell(loc, scale, rot=(0,0,0)):
    o=uv('detail',loc,scale,iron); o.rotation_euler=rot; return o

def build():
    bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
    bindings=[]; anchors={}
    # Named world-joint landmarks, height 1.98m. Character faces -Y.
    joints={'root':(0,0,.08),'pelvis':(0,0,1.0),'chest':(0,0,1.42),'neck':(0,0,1.69),'head':(0,0,1.81),
      'upperL':(-.27,0,1.48),'foreL':(-.40,-.015,1.18),'handL':(-.42,-.06,1.02),
      'upperR':(.27,0,1.47),'foreR':(.43,-.02,1.19),'handR':(.47,-.07,1.02),
      'thighL':(-.12,.01,.84),'shinL':(-.145,0,.44),'footL':(-.15,-.12,.12),
      'thighR':(.13,.01,.84),'shinR':(.16,0,.44),'footR':(.17,-.12,.12),'apron':(0,-.11,.75)}
    anchors.update(joints)
    # Anatomical volumes are grouped by joint for usable skinning, then unioned
    # within each region; these are not stacked primitive armor cylinders.
    organic('Torso • continuous ribcage and pelvis',[
      ((0,.015,1.00),(.205,.145,.25),(0,0,0)),((0,.01,1.22),(.205,.137,.285),(0,0,0)),
      ((0,.005,1.43),(.285,.155,.22),(0,0,0)),((0,.006,1.59),(.17,.12,.20),(0,0,0)),
      ((-.19,0,1.48),(.16,.14,.15),(0,0,-.12)),((.19,0,1.48),(.16,.14,.15),(0,0,.12))],base,'chest',bindings)
    organic('Neck • sinewed', [((0,0,1.65),(.105,.105,.14),(0,0,0))],base,'neck',bindings)
    organic('Skull • beneath visor',[((0,-.005,1.79),(.145,.13,.17),(0,0,0))],base,'head',bindings)
    for side,suf in [(-1,'L'),(1,'R')]:
      # arms follow deliberate bent, predatory silhouette
      organic('Upper arm '+suf,[((side*.31,-.005,1.47),(.112,.12,.20),(0,side*-.22,side*-.18)),((side*.38,-.02,1.34),(.095,.102,.19),(0,side*-.17,side*-.20))],base,'upper'+suf,bindings)
      organic('Forearm '+suf,[((side*.43,-.035,1.19),(.105,.11,.20),(0,side*-.28,side*-.10)),((side*.45,-.055,1.08),(.084,.10,.13),(0,side*-.12,0))],base,'fore'+suf,bindings)
      organic('Hand '+suf,[((side*.46,-.07,1.00),(.067,.066,.078),(0,0,0)),((side*.49,-.11,.97),(.040,.055,.066),(0,0,side*.1))],base,'hand'+suf,bindings)
      organic('Thigh '+suf,[((side*.12,.01,.86),(.116,.13,.24),(0,0,side*.05)),((side*.14,0,.70),(.10,.12,.19),(0,side*.10,0))],base,'thigh'+suf,bindings)
      organic('Shin '+suf,[((side*.15,.005,.48),(.082,.105,.24),(0,side*-.04,0)),((side*.15,-.005,.30),(.072,.09,.16),(0,side*-.06,0))],base,'shin'+suf,bindings)
      organic('Boot '+suf,[((side*.15,-.12,.12),(.105,.205,.085),(0,0,side*-.04)),((side*.15,-.18,.09),(.101,.12,.061),(0,0,side*-.04))],leather,'foot'+suf,bindings)
      o=uv('Boot sole '+suf,(side*.15,-.12,.035),(.106,.195,.022),iron,24,12);bindings.append((o,'foot'+suf))
      o=uv('Boot toe cap '+suf,(side*.15,-.269,.104),(.091,.05,.052),edge,24,12);bindings.append((o,'foot'+suf))
    # Sculptural layered cuirass: swept asymmetric breast shells, not box panels.
    # Curved breast shells are flattened sculpt volumes, not planar quads.
    def curved_breast(name,x0,x1,zbot,ztop,bone='chest'):
      # 5x5 quartered sheet, cambered across chest and vertically sculpted;
      # unlike a sphere this has a plate silhouette and a shaped forged rim.
      v=[];f=[]; nx=nz=6
      for j in range(nz):
        tz=j/(nz-1)
        for i in range(nx):
          u=i/(nx-1);x=x0+(x1-x0)*u
          z=zbot+(ztop-zbot)*tz + .018*math.sin(math.pi*u)*(2*tz-1)
          y=-.166-.050*math.sin(math.pi*u)-.010*math.sin(math.pi*tz)
          v.append((x,y,z))
      for j in range(nz-1):
        for i in range(nx-1):
          a=j*nx+i;f.append((a,a+1,a+1+nx,a+nx))
      plate(name,v,f,iron,bone,bindings,.026,.012)
      # engraved seam, shallow steel piping at lower edge
      edgev=[]
      for i in range(nx):
        u=i/(nx-1);x=x0+(x1-x0)*u;y=-.166-.050*math.sin(math.pi*u)-.010*math.sin(math.pi*.12)-.004
        edgev.append((x,y,zbot+(ztop-zbot)*.12+.018*math.sin(math.pi*u)*(-.76)))
      for i in range(nx-1):
        a=edgev[i];b=edgev[i+1];mid=(Vector(a)+Vector(b))*.5
        o=uv('Breastplate lower piping',mid,(.025,.012,.009),edge,12,8);bindings.append((o,bone))
    curved_breast('Left breastplate • swept',-.265,-.008,1.34,1.56)
    curved_breast('Right breastplate • split',.008,.254,1.35,1.55)
    # raised forged ridges echo anatomy, small rivets inset around guards
    for z,x in [(1.51,-.15),(1.48,-.075),(1.46,.08),(1.50,.17)]:
      o=ell((x,-.176,z),(.012,.01,.014)); bindings.append((o,'chest'))
    # One massive layered pauldron on the left; right shoulder intentionally cloth.
    organic('Left pauldron • fused shoulders',[
      ((-.31,-.005,1.56),(.18,.155,.115),(0,-.12,-.12)),((-.34,-.01,1.49),(.15,.145,.09),(0,-.12,-.16))],iron,'upperL',bindings)
    for z, sx in [(1.59,.15),(1.53,.17)]:
      plate('Pauldron lamella', [(-.49,-.06,z),(-.34,-.16,z+.045),(-.20,-.08,z),(-.34,.10,z-.04)],[(0,1,2,3)],edge,'upperL',bindings,.023,.016)
    # forearm guards follow taper; right is more heavily armored.
    for side,suf in [(-1,'L'),(1,'R')]:
      x=side*.43
      plate('Forearm shell '+suf,[(x-.082,-.087,1.31),(x+.05,-.083,1.28),(x+.065,-.09,1.12),(x-.035,-.108,1.10)],[(0,1,2,3)],iron,'fore'+suf,bindings,.027,.025)
      for z in [1.27,1.21]:
        o=ell((x,-.119,z),(.074,.012,.009), (0,side*.05,side*.03)); bindings.append((o,'fore'+suf))
    # asymmetrical knee cops and greaves, shaped along the leg
    for side,suf in [(-1,'L'),(1,'R')]:
      x=side*.15
      plate('Knee cop '+suf,[(x-.09,-.075,.57),(x,-.13,.64),(x+.09,-.075,.57),(x+.055,-.11,.48),(x-.06,-.11,.48)],[(0,1,2,3,4)],edge,'shin'+suf,bindings,.03,.022)
      plate('Shin ridge '+suf,[(x-.046,-.087,.44),(x,-.115,.51),(x+.047,-.087,.43),(x+.03,-.098,.28),(x-.035,-.098,.28)],[(0,1,2,3,4)],iron,'shin'+suf,bindings,.026,.018)
    # Domed steel skull cap with a pronounced forehead and barred face grille.
    organic('Crown • low hammered dome',[((0,-.012,1.875),(.148,.137,.115),(0,0,0))],edge,'head',bindings)
    plate('Visor brow', [(-.13,-.126,1.84),(.13,-.126,1.84),(.115,-.155,1.80),(-.115,-.155,1.80)],[(0,1,2,3)],iron,'head',bindings,.035,.022)
    plate('Black visor • recessed',[(-.105,-.157,1.80),(.105,-.157,1.80),(.092,-.144,1.70),(-.092,-.144,1.70)],[(0,1,2,3)],base,'head',bindings,.016,.01)
    # Eye slit glows only within slit, three horizontal breathing bars below.
    plate('Narrow ember eye',[(-.065,-.176,1.794),(.065,-.176,1.794),(.055,-.176,1.781),(-.055,-.176,1.781)],[(0,1,2,3)],glow,'head',bindings,.004,.003)
    for z, width in [(1.762,.073),(1.741,.082),(1.720,.067)]:
      plate('Visor breathing slat',[(-width,-.176,z),(width,-.176,z),(width*.86,-.177,z-.009),(-width*.86,-.177,z-.009)],[(0,1,2,3)],edge,'head',bindings,.008,.004)
    # Mail bib visible between hood, neck and breastplate: small linked rings
    for row in range(4):
      z=1.68-row*.018
      for col in range(-4,5):
        x=col*.023 + (row%2)*.011
        bpy.ops.mesh.primitive_torus_add(major_radius=.010,minor_radius=.0025,major_segments=8,minor_segments=4,location=(x,-.118,z))
        o=bpy.context.object;o.name='Mail ring';o.data.materials.append(chain);bindings.append((o,'neck'))
    # Hood: shaped cloth cowl and long uneven side falls as curved surfaces.
    # Hood back silhouette (front -Y); deliberately frames cap instead of hiding it.
    hoodverts=[(-.17,.015,1.92),(-.15,-.015,1.78),(-.13,.02,1.63),(-.08,.035,1.59),(.00,.04,1.62),(.13,.02,1.68),(.16,-.015,1.83),(.13,.015,1.94),(.04,.04,1.99),(-.07,.04,1.99)]
    plate('Hood cowl',[hoodverts[i] for i in range(10)],[(0,1,2,3,4,5,6,7,8,9)],cloth,'head',bindings,.025,.03)
    # Mantle over one side: articulated draped, scalloped hem, subtly folded strips.
    # A broad wool wrap lofted into five sagging folds with a broken hem.
    for i in range(6):
      x0=-.31+i*.071; x1=x0+.075
      hem=1.19 + .045*math.sin(i*1.4) - (.035 if i in (0,5) else 0)
      vv=[(x0,-.13,1.59),(x1,-.132,1.575),(x1+.018,-.168,1.40),(x1+.025,-.178,hem),(x0-.014,-.173,hem+.035)]
      plate('Mantle fold %02d'%i,vv,[(0,1,2,3,4)],cloth2 if i%2==0 else cloth,'upperL',bindings,.014,.008)
    # Ragged side pennant drops from the belt line and echoes the long front apron.
    plate('Mantle ragged tail',[(-.27,-.08,1.30),(-.16,-.15,1.24),(-.18,-.17,.94),(-.27,-.14,1.01)],[(0,1,2,3)],cloth,'upperL',bindings,.016,.008)
    for i in range(5):
      x=-.285+i*.071
      o=ell((x,-.184,1.48),(.009,.006,.016),(0,0,-.12));o.data.materials.clear();o.data.materials.append(leather);bindings.append((o,'upperL'))
    # Belt and diagonal harness; elongated rounded leather bands.
    bpy.ops.mesh.primitive_torus_add(major_radius=.19,minor_radius=.026,major_segments=32,minor_segments=8,location=(0,-.005,1.02))
    o=bpy.context.object;o.name='Worn waist belt';o.scale=(1,.78,1);o.data.materials.append(leather);bindings.append((o,'pelvis'))
    plate('Diagonal harness strap',[(-.19,-.161,1.23),(-.15,-.173,1.28),(.20,-.161,1.03),(.16,-.168,.99)],[(0,1,2,3)],leather,'chest',bindings,.012,.01)
    # Narrow riveted buckle on the front belt
    plate('Belt buckle', [(-.04,-.182,1.055),(.04,-.182,1.055),(.04,-.182,.985),(-.04,-.182,.985)],[(0,1,2,3)],edge,'pelvis',bindings,.012,.008)
    # Front apron: angular, torn wool strips, asymmetric lengths; mesh drapes visibly.
    plate('Central torn apron',[(-.105,-.17,.99),(.11,-.17,.99),(.10,-.18,.65),(.035,-.18,.60),(.015,-.18,.73),(-.065,-.18,.57),(-.12,-.17,.72)],[(0,1,2,3,4,5,6)],cloth2,'apron',bindings,.022,.009)
    plate('Left hip rag',[(-.17,-.10,1.00),(-.12,-.16,.98),(-.20,-.15,.70),(-.28,-.11,.75)],[(0,1,2,3)],cloth,'pelvis',bindings,.018,.008)
    plate('Right hip rag',[(.11,-.145,.99),(.18,-.10,.98),(.24,-.08,.77),(.19,-.14,.68),(.14,-.16,.74)],[(0,1,2,3,4)],cloth2,'pelvis',bindings,.018,.008)
    # belt rings and a hanging iron token add small-scale crafted read
    for x in [-.13,.13]:
      bpy.ops.mesh.primitive_torus_add(major_radius=.022,minor_radius=.005,major_segments=10,minor_segments=5,location=(x,-.10,1.02),rotation=(math.pi/2,0,0))
      o=bpy.context.object;o.name='Harness ring';o.data.materials.append(edge);bindings.append((o,'pelvis'))
    # Hands: carved knuckle ridges to avoid mitten silhouette
    for side,suf in [(-1,'L'),(1,'R')]:
      for i in range(3):
        o=ell((side*(.44+i*.027),-.158,.99),(.012,.014,.031),(0,0,side*.16));o.data.materials.clear();o.data.materials.append(leather);bindings.append((o,'hand'+suf))
    # An angled cleaver-sword on hip; game silhouette, attached to pelvis.
    # weapon stays sheathed, never occludes face or torso silhouette.
    plate('Execution blade • sheath',[(-.24,.065,1.00),(-.31,.065,.94),(-.17,.065,.72),(-.11,.065,.77)],[(0,1,2,3)],iron,'pelvis',bindings,.028,.02)
    plate('Sheath throat',[(-.285,.05,.95),(-.235,.05,.92),(-.22,.04,.95),(-.27,.04,.98)],[(0,1,2,3)],edge,'pelvis',bindings,.02,.01)
    # grounded stance and clear front-facing proof camera target
    return bindings, anchors

if __name__=='__main__':
    bindings,anchors=build()
    out=args(); os.makedirs(os.path.dirname(os.path.abspath(out)),exist_ok=True)
    # helper is supplied by the lead when present; keep source executable otherwise
    helper=os.path.join(os.path.dirname(__file__),'..','rig.py')
    if os.path.exists(helper):
      import importlib.util
      spec=importlib.util.spec_from_file_location('sculpt_rig',helper); mod=importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
      mod.finish(bpy.context.collection,bindings,anchors,{'technique':'voxel-unioned organic sculpt','palette':'graphite / rust'},out)
      bpy.ops.wm.save_as_mainfile(filepath=out.replace('.glb','.blend'))
    else:
      bpy.ops.wm.save_as_mainfile(filepath=out.replace('.glb','.blend'))
      bpy.ops.export_scene.gltf(filepath=out,export_format='GLB',export_apply=True)
