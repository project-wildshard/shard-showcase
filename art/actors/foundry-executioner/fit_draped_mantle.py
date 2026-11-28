"""Reshape the Executioner's existing weighted shoulder fabric to a pulled woven drape."""
import bpy,sys,math
from math import exp,cos,sin,pi
s=bpy.context.scene;s.frame_set(1);bpy.context.view_layer.update()
c=bpy.data.collections['Executioner | Editable Form'].objects
def bez(x):
 x=max(0,min(1,x));return x*x*(3-2*x)
for part,N,M in [('asymmetric front lap',18,7),('asymmetric fireproof cloth',25,11)]:
 o=c['Shoulder mantle | '+part];mx=o.matrix_world.copy(); inv=mx.inverted()
 assert len(o.data.vertices)==N*M
 src=o.data.materials[0]; mat=src.copy();o.data.materials[0]=mat
 mat.name='Cotton canvas | oxblood shoulder drape'
 mat.diffuse_color=(.106,.039,.020,1)
 bs=mat.node_tree.nodes.get('Principled BSDF')
 for k,value in [('Roughness',.88),('Metallic',0)]:
  for link in list(bs.inputs[k].links):mat.node_tree.links.remove(link)
  bs.inputs[k].default_value=value
 dye=o.data.color_attributes.new(name='ShoulderDye',type='FLOAT_COLOR',domain='POINT')
 o.data.color_attributes.active_color=dye
 for i,v in enumerate(o.data.vertices):
  u=(i%N)/(N-1);t=(i//N)/(M-1);q=mx@v.co
  if 'front' in part:
   # Outer attachment runs over the shoulder. The free bias-cut panel then
   # tapers diagonally to the chest, instead of a horizontal padded roll.
   tail=bez((u-.25)/.68)
   free=sin(pi*t)**1.4
   twist=sin(pi*u)*sin(pi*t*.86)
   trough=.010*sin(3.1*pi*u+.95*t)*free
   q.x-=.025*tail*t
   q.y+=.012*sin(pi*u)*free-.028*tail*t+trough
   q.z-=tail*(.009+.052*t)+.015*twist
   tint=.87+.20*max(0,-trough/.010)+.09*t
  else:
   mid=sin(pi*u)**1.15
   wave=sin(6*pi*u+2.6*t)
   rear=bez((u-.49)/.17)*(1-bez((u-.77)/.19))*bez((q.y-.096)/.10)
   tail=rear*t**1.67
   crown=.024*sin(7*pi*u+.6)*tail
   q.z-=tail*.279+crown
   q.y+=tail*(.112+.025*cos(8*pi*u+1.15*t))
   q.x-=tail*(.018+.020*sin(pi*u))
   # Keep the hanging end with the chest; the shoulder seed remains arm-weighted.
   if tail>.0001:
    groups={o.vertex_groups[g.group].name:g.weight for g in v.groups}
    arm=groups.get('upper_arm.L',0)*(1-.86*tail)
    o.vertex_groups['chest'].add([i],1-arm,'REPLACE')
    o.vertex_groups['upper_arm.L'].add([i],arm,'REPLACE')
   tint=.89+.11*wave*mid+.08*t
   tint+=.11*tail*cos(7*pi*u+1.4*t)
  v.co=inv@q
  # The fold and edge run with the sewn pattern and survive rigging.
  edge=.11*bez((t-.78)/.22)+.035*bez((.12-u)/.12)
  dye.data[i].color=(.106*(tint+edge),.039*(tint+edge*1.55),.020*(tint+edge*1.92),1)
 o.data.update()
 node=mat.node_tree.nodes.new('ShaderNodeVertexColor');node.layer_name=dye.name
 mat.node_tree.links.new(node.outputs['Color'],bs.inputs['Base Color'])
s['executioner_shoulder']='draped asymmetrical oxblood shoulder, structural folds, original weights'
bpy.ops.wm.save_as_mainfile(filepath=sys.argv[sys.argv.index('--')+1],compress=True)
