"""Fit short articulated armor lames to the actual cloth cross section."""
import bpy, math, sys
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
s=bpy.context.scene
collection=bpy.data.collections['Executioner | Editable Form']
c=collection.objects
r=c['Executioner | pose skeleton']
r.data.pose_position='REST';s.frame_set(1);bpy.context.view_layer.update()
d=bpy.context.evaluated_depsgraph_get()
def metal(name, color, metallic, rough):
 m=bpy.data.materials.new(name);m.use_nodes=True;m.diffuse_color=(*color,1.)
 p=m.node_tree.nodes['Principled BSDF'];p.inputs['Metallic'].default_value=metallic;p.inputs['Roughness'].default_value=rough
 return m
blue=metal('Hammered steel | temper-blue hip shell',(.062,.077,.077),.70,.44)
edge=metal('Hammered steel | worn folded hip bead',(.125,.130,.117),.68,.52)
oxide=metal('Steel | umber guard backing',(.061,.035,.023),.49,.56)
for sd,sign in [('L',-1),('R',1)]:
 o=c['Hanging curved tasset '+sd]
 pants=c['Continuous trousers '+sd].evaluated_get(d);m=pants.to_mesh()
 cloth=BVHTree.FromPolygons([pants.matrix_world@v.co for v in m.vertices],[tuple(p.vertices) for p in m.polygons])
 pants.to_mesh_clear()
 b=r.data.bones['thigh.'+sd]
 a=r.matrix_world@b.head_local;knee=r.matrix_world@b.tail_local
 positions=[];faces=[];slots=[]
 def surface(t,u,lower):
  if lower: z0,z1=(.715,.873) if sign<0 else (.750,.888)
  else: z0,z1=(.829,.947) if sign<0 else (.864,.982)
  z=z0+(z1-z0)*t
  z+=.018*(abs(u)**1.55)*(1-t)-.017*u*t
  axis=a.lerp(knee,(a.z-z)/(a.z-knee.z));axis.z=z
  theta=(.84+.07*t+(.055 if lower else 0)) + u*(.60+.10*t-.16*(1-t)**2)
  if sign<0:
   theta=.45+(theta-.20)*.69
  direction=Vector((sign*math.sin(theta),-math.cos(theta),0))
  hit,n,_,_=cloth.ray_cast(axis+direction*.30,-direction,.299)
  if hit is None:raise ValueError((sd,t,u,z))
  # Keel rounds into a shallow flat arris. The tucked lower lame sits
  # slightly under the overlapping upper plate in the final 1.5 cm.
  ridge=.010*max(0.,1.-abs(u-.22)/.58)
  curled=.004*abs(u)**6 + .006*(1-t)**4 - (.006*t**5 if lower else 0.)
  relief=(.010 if lower else .017)+ridge+curled
  if sign<0:relief=.0055+relief*.47
  return hit+direction*relief
 for lower in (True,False):
  nr,nc=10,18
  start=len(positions)
  for i in range(nr):
   for j in range(nc):
    positions.append(tuple(surface(i/(nr-1),2*j/(nc-1)-1,lower)))
  for i in range(nr-1):
   for j in range(nc-1):
    k=start+i*nc+j
    q=(k,k+1,k+nc+1,k+nc)
    faces.append(q if sign>0 else q[::-1])
    slots.append(1 if j in (0,nc-2) or i==0 else 0)
 mesh=bpy.data.meshes.new('Forged curved thigh lames '+sd);mesh.from_pydata(positions,[],faces)
 mesh.materials.append(blue);mesh.materials.append(edge);mesh.materials.append(oxide)
 for p,slot in zip(mesh.polygons,slots):
  p.material_index=slot;p.use_smooth=True
 o.data=mesh
 for mod in list(o.modifiers):o.modifiers.remove(mod)
 m=o.modifiers.new('Fitted sheet thickness','SOLIDIFY');m.thickness=.0045;m.material_offset=2;m.material_offset_rim=1
 m=o.modifiers.new('Rolled tool edges','BEVEL');m.width=.0011;m.segments=1
 o.matrix_world=Matrix.Identity(4)
r.data.pose_position='POSE';s.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=sys.argv[sys.argv.index('--')+1],compress=True)
