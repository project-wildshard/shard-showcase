"""Author a low-profile furnace mask with a recessed optical slot and pierced cheek gills."""
import bpy,sys,math
from mathutils import Vector
s=bpy.context.scene;s.frame_set(1);bpy.context.view_layer.update()
c=bpy.data.collections['Executioner | Editable Form'].objects
brow=c['Ceramic face | upper brow'];jaw=c['Ceramic face | lower jaw']
def material(src,name,clr,rough,metal):
 m=src.copy();m.name=name;m.diffuse_color=(*clr,1)
 bs=m.node_tree.nodes.get('Principled BSDF')
 for k,val in [('Roughness',rough),('Metallic',metal)]:
  for l in list(bs.inputs[k].links):m.node_tree.links.remove(l)
  bs.inputs[k].default_value=val
 return m
# Charge the silhouette at 8–10 metres with a dark grille under a deliberate bright brow.
m1=material(brow.data.materials[0],'06d · Calcined ceramic enamel brow',(.238,.221,.180),.57,.30)
m2=material(jaw.data.materials[0],'06e · Annealed slate steel',(.090,.080,.066),.45,.69)
m3=material(c['Visor | recessed face socket'].data.materials[0],'06f · Charcoal filter backing',(.018,.014,.012),.84,0)
brows=[(1.826,.067,-.173),(1.836,.075,-.177),(1.853,.075,-.172),(1.883,.070,-.153),(1.904,.065,-.133),(1.919,.053,-.113),(1.923,.032,-.102)]
jaws=[(1.709,.036,-.142),(1.716,.040,-.152),(1.730,.050,-.162),(1.746,.059,-.165),(1.754,.065,-.172),(1.763,.069,-.172),(1.770,.071,-.171),(1.779,.073,-.169),(1.787,.074,-.171),(1.796,.075,-.168),(1.803,.075,-.167),(1.808,.072,-.161),(1.811,.069,-.157)]
N=33
def form(ob,rows,m,name,kind):
 xf=ob.matrix_world.copy();inv=xf.inverted();vs=[];fs=[]
 for i,(z,width,y) in enumerate(rows):
  for j in range(N):
   u=2*j/(N-1)-1;t=abs(u)
   # Broad planar center, folded outer facet, softened arris.
   retreat=.012*t+.052*max(0,t-.40)**1.12
   if kind!='brow':retreat+=.007*max(0,t-.43)
   p=Vector((.011+width*u,y+retreat,z-.009*t**1.62+.003*u))
   if kind=='liner':
    p.y+=.011;p.x=.011+(p.x-.011)*.95
   vs.append(inv@p)
 for i in range(len(rows)-1):
  for j in range(N-1):
   if kind=='jaw' and i in (4,7,9) and (5<=j<11 or 21<=j<27):continue
   a=i*N+j;fs.append((a,a+1,a+1+N,a+N))
 me=bpy.data.meshes.new(name);me.from_pydata(vs,[],fs);me.update();me.materials.append(m)
 for f in me.polygons:f.use_smooth=True
 ob.data=me
 for mod in list(ob.modifiers):ob.modifiers.remove(mod)
 if kind!='liner':
  solid=ob.modifiers.new('Actual shell and slot rims','SOLIDIFY');solid.thickness=.004
 bevel=ob.modifiers.new('Tumbled die edges','BEVEL');bevel.width=.0009;bevel.segments=2;bevel.limit_method='ANGLE'
 if kind!='liner':
  coat=me.color_attributes.new(name='VisorPatina',type='FLOAT_COLOR',domain='POINT')
  me.color_attributes.active_color=coat
  for v in me.vertices:
   p=xf@v.co;t=min(1,abs(p.x-.011)/.075)
   ox=.90+.13*math.sin(p.z*73+p.x*32)*math.sin(p.x*122)
   ox*=.91+.09*(1-t)
   if kind=='jaw':
    ox*=.78+.22*min(1,(p.z-1.69)/.11)
   coat.data[v.index].color=(*(j*ox for j in m.diffuse_color[:3]),1)
  node=m.node_tree.nodes.new('ShaderNodeVertexColor');node.layer_name=coat.name
  m.node_tree.links.new(node.outputs['Color'],m.node_tree.nodes.get('Principled BSDF').inputs['Base Color'])
liner=jaw.copy();liner.data=jaw.data.copy();liner.name='Cheek gill | recessed soot backing';bpy.data.collections['Executioner | Editable Form'].objects.link(liner)
bpy.context.view_layer.update()
form(brow,brows,m1,'Furnace visor | formed eyebrow section','brow')
form(jaw,jaws,m2,'Furnace visor | cut cheek slots','jaw')
form(liner,jaws,m3,'Furnace visor | enclosed backing','liner')
o=c['Hood | pointed seam and face opening'];xf=o.matrix_world.copy();inv=xf.inverted()
for v in o.data.vertices:
 p=xf@v.co
 # Reduce the cap peak without opening the skinning seam at the shoulders.
 f=max(0,min(1,(p.z-1.872)/.132))
 p.z-=.036*f**1.55;p.y+=.018*f*max(0,min(1,(p.y+.03)/.153))
 v.co=inv@p
o.data.update()
s['executioner_visor']='slate-enamel with physical vent gills'
bpy.ops.wm.save_as_mainfile(filepath=sys.argv[sys.argv.index('--')+1],compress=True)
