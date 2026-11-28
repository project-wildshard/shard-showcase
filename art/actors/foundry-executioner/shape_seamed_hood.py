"""Cut a readable two-panel silhouette into the original weighted hood."""
import bpy, sys, math
from mathutils import Vector
s=bpy.context.scene
r=bpy.data.objects['Executioner | pose skeleton']
r.data.pose_position='REST';s.frame_set(1);bpy.context.view_layer.update()
o=bpy.data.objects['Hood | pointed seam and face opening']
xf=o.matrix_world.copy()
inv=xf.inverted()
def ease(v):
 v=min(max(v,0.),1.);return v*v*(3-2*v)
def bump(x,width):return math.exp(-(x/width)**2)
m=bpy.data.materials.new('Canvas | three-panel ashcloth hood');m.use_nodes=True
m.diffuse_color=(.056,.047,.039,1)
bs=m.node_tree.nodes['Principled BSDF'];bs.inputs['Roughness'].default_value=.95
o.data.materials[0]=m
c=o.data.color_attributes.new(name='HoodDye',type='FLOAT_COLOR',domain='POINT')
o.data.color_attributes.active_color=c
a=m.node_tree.nodes.new('ShaderNodeVertexColor');a.layer_name=c.name
m.node_tree.links.new(a.outputs['Color'],bs.inputs['Base Color'])
for v in o.data.vertices:
 p=xf@v.co;x,y,z=p
 back=ease((y+.037)/.135)
 neck=ease((z-1.60)/.25)
 crown=ease((z-1.81)/.156)
 q=x-.012+.026*crown
 # Curved crown seam pulls the upper cloth back and breaks the bullet dome.
 ridge=q+(y-.04)*.23-.006*math.sin((z-1.68)*20)
 seam=bump(ridge,.019)*back*neck
 # Three wide fold valleys fan from the neck into the outer head shape.
 angle=math.atan2(q,(y-.027)*.91)
 t=ease((z-1.55)/.145)*(1-ease((z-1.83)/.133))
 fold=math.sin(6.2*angle+4.7*(z-1.58))*t
 side=ease((y+.078)/.091)
 normal=Vector((q,y-.023,0.0)).normalized()
 p+=normal*(.0105*fold*side*(1-.80*crown) + .010*seam)
 p.y+=.033*crown*back
 p.z+=.015*seam+.004*crown*side
 v.co=inv@p
 binding=ease((-.053-y)/.061)*ease((z-1.60)/.25)
 shadow=(1-fold)*.08
 washed= .76+ .40*neck+ .14*seam -shadow + .10*math.sin(9*angle+18*z)
 # Edge binding is the same neutral canvas, rubbed to a muted warm trim.
 val=(.049*washed+.048*binding+.037*seam,
      .057*washed+.018*binding+.015*seam,
      .052*washed+.002*binding+.002*seam,1.)
 c.data[v.index].color=val
o.data.update()
r.data.pose_position='POSE';s.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=sys.argv[sys.argv.index('--')+1],compress=True)
