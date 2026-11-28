"""Separation of fired enamel, exposed jaw steel, and deep unlit gills."""
import bpy, math, sys
from collections import Counter
s=bpy.context.scene;c=bpy.data.collections['Executioner | Editable Form'].objects
r=c['Executioner | pose skeleton'];r.data.pose_position='REST';s.frame_set(1);bpy.context.view_layer.update()
def clamp(x):return min(1,max(0,x))
def smooth(x):
 x=clamp(x);return x*x*(3.-2.*x)
for role in ('upper brow','lower jaw'):
 o=c['Ceramic face | '+role];m=o.data;C=m.color_attributes['VisorPatina']
 mid=.011;n=33;nrows=len(m.vertices)//n
 mtl=m.materials[0]
 shell=mtl.node_tree.nodes.get('Principled BSDF')
 adjacency=Counter(e for p in m.polygons for e in p.edge_keys)
 boundary={v for e,nuse in adjacency.items() if nuse==1 for v in e if 1<v%n<n-2 and 1<v//n<nrows-2}
 for v in m.vertices:
  p=o.matrix_world@v.co;x,y,z=p
  t=abs(x-mid)/.070
  src=C.data[v.index].color[:3]
  if role=='upper brow':
   # A broad enamel mass, darkest where it meets the soldered upper edge.
   light=smooth((-.036-y)/.127)*(.88+.12*smooth((z-1.835)/.060))
   heat=smooth((t-.55)/.47)*(.57+.43*smooth((z-1.847)/.053))
   fine=.019*math.sin(x*96+z*187)*math.sin(z*87)
   ceramic=(.317,.290,.248)
   scar=math.exp(-((x+.021-(z-1.835)*.48)/.0048)**2)*smooth((z-1.825)/.027)*(1-smooth((z-1.882)/.018))
   gain=.77+.33*light-.41*heat-.39*scar+fine
   vals=tuple(q*gain for q in ceramic)
  else:
   # Real front geometry carries six open vents. Put the small bare-metal
   # catch at the lower lip of each actual cut, not across the black backing.
   edge=1. if v.index in boundary else 0.
   lobe=.81+.20*smooth((z-1.72)/.068)-.14*smooth((t-.74)/.26)
   vals=tuple(src[k]*lobe*(1.-edge*.61)+(.153,.138,.114)[k]*edge*.61 for k in range(3))
  C.data[v.index].color=(*vals,1.)
 if role=='upper brow':
  shell.inputs['Roughness'].default_value=.50
  shell.inputs['Metallic'].default_value=.20
 else:
  shell.inputs['Roughness'].default_value=.51
# The helmet is not a second exposed face. Give this one shell an isolated
# blackened steel finish, keeping the enamel visually foremost and untouched
# steel on the rest of the body.
helmet=c['Helmet bowl | swept cranial profile']
base=helmet.data.materials[0].copy()
helmet.data.materials[0]=base
base.name='09 · Blackened helmet shell steel'
base.diffuse_color=(.031,.036,.037,1.)
node=base.node_tree.nodes.get('Principled BSDF')
for attr,value in [('Roughness',.66),('Metallic',.62)]:
 for link in list(node.inputs[attr].links):base.node_tree.links.remove(link)
 node.inputs[attr].default_value=value
r.data.pose_position='POSE';s.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=sys.argv[sys.argv.index('--')+1],compress=True)
