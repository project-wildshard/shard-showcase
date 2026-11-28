"""Settle the existing weighted leather apron closer to the leg line."""
import bpy, math, sys
from mathutils import Vector
s=bpy.context.scene
r=bpy.data.objects['Executioner | pose skeleton']
r.data.pose_position='REST';s.frame_set(1);bpy.context.view_layer.update()
def ease(t):
 t=max(0.,min(1.,t));return t*t*(3.-2.*t)
for side,name in [('R','longer right tail'),('L','overlapped left tail')]:
 o=bpy.data.objects['Front leather apron | '+name];m=o.data
 xf=o.matrix_world.copy();inv=xf.inverted()
 material=bpy.data.materials.new('Cured leather | soot-rubbed fire apron '+side)
 material.use_nodes=True;material.diffuse_color=(.138,.055,.032,1)
 bs=material.node_tree.nodes['Principled BSDF'];bs.inputs['Roughness'].default_value=.81
 m.materials[0]=material
 dye=m.color_attributes.new(name='ApronDye',type='FLOAT_COLOR',domain='POINT')
 m.color_attributes.active_color=dye
 node=material.node_tree.nodes.new('ShaderNodeVertexColor');node.layer_name=dye.name
 material.node_tree.links.new(node.outputs['Color'],bs.inputs['Base Color'])
 for v in m.vertices:
  p=xf@v.co;x,y,z=p
  t=ease((1.084-z)/(.58 if side=='R' else .45))
  geometry=t if side=='R' else ease((.845-z)/.23)
  if side=='R':
   geometry*=1.-ease((x-.112)/.066)*ease((z-.543)/.126)
  edge=ease((abs(x)-.11)/.119)
  fold=math.sin(62*x+8*(z-.78))
  p.y+=geometry*(.104 if side=='R' else .050)*(.80+.20*edge)
  p.y+=.009*fold*math.sin(math.pi*geometry)
  p.z+=geometry**1.5*(.017+.009*edge) if side=='R' else .006*geometry
  p.x*=1.-(.06 if side=='R' else .08)*geometry
  v.co=inv@p
  shaded=.81+.14*fold+.11*(1-t)+.12*edge
  dry=.039*ease((.72-z)/.24)*(.63+.37*math.sin(16*x+8*z))
  dye.data[v.index].color=(.138*shaded+dry,.055*shaded+.42*dry,.032*shaded+.26*dry,1.)
 m.update()
r.data.pose_position='POSE';s.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=sys.argv[sys.argv.index('--')+1],compress=True)
