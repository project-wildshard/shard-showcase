"""Floodline field kit, sharing Walker's proven rig but not the Warden costume."""
# Blender mesh/material helpers and the character collection arrive from
# refit_work_armor.py. Coordinates are the original Walker rest pose.
from math import cos, sin, pi, tau
from mathutils import Matrix
import bpy

ochre=material('Floodline | ochre oilskin',(.328,.158,.050),.04,.62)
stitch=material('Floodline | bleached seam tape',(.443,.305,.138),.03,.76)
deep=material('Floodline | moss woven lining',(.042,.080,.062),.02,.87)
shell=material('Floodline | painted graphite seal',(.059,.088,.086),.31,.48)
bronze=material('Floodline | salt-darkened copper',(.29,.142,.068),.62,.51)
glass=material('Floodline | teal collar enamel',(.037,.198,.170),.26,.42)

profile(find('Moulded canvas jacket','chest'),[
 (0,.010,.991,.214,.146),(0,.008,1.088,.226,.151),(0,.014,1.211,.244,.165),
 (0,.017,1.358,.280,.171),(0,.014,1.454,.251,.145),(0,.014,1.509,.193,.108)],
 ochre,fold=.015,n=22,soft=0)
profile(find('Petrol overlapping chest plates','chest'),[
 (-.044,-.136,1.183,.114,.034),(-.043,-.157,1.271,.145,.042),(-.039,-.153,1.356,.155,.040),
 (-.052,-.131,1.418,.128,.041),(-.065,-.107,1.466,.079,.044)],shell,fold=.002,n=18)
profile(find('Faceted hard-shell helmet','head'),[
 (0,-.030,1.576,.109,.101),(0,-.027,1.633,.131,.116),(0,-.023,1.722,.147,.128),
 (0,-.013,1.790,.137,.123),(-.007,.006,1.834,.119,.104),(-.013,.024,1.871,.078,.069),
 (-.016,.029,1.887,.032,.035)],ochre,fold=.012,n=22,soft=.002)
profile(find('Sealed collar','chest'),[
 (0,.007,1.491,.139,.126),(0,.006,1.524,.132,.124),(-.012,.009,1.564,.148,.134),
 (-.012,.009,1.590,.134,.116)],deep,fold=.012,n=18,soft=0)
profile(find('Waxed canvas coil pack','pack'),[
 (.004,.17,1.146,.121,.071),(.023,.192,1.183,.143,.091),(.035,.198,1.295,.151,.093),
 (.028,.184,1.395,.131,.081),(0,.172,1.455,.087,.071)],deep,fold=.009,n=18)
profile(find('Tapered rear radiator cowl','pack'),[
 (.043,.276,1.174,.092,.040),(.051,.280,1.199,.113,.043),(.046,.290,1.254,.128,.055),
 (.047,.283,1.337,.121,.047),(.036,.244,1.379,.082,.048)],shell,n=14)
for label,mat in [('Ceramic lower respirator',shell),('Sloped brow guard',stitch),('Respirator canister',bronze),
                  ('Left cooling flask',glass),('Right cooling flask',bronze),('Waisted utility breeches',deep),
                  ('Wide leather duty belt',shell)]:
    setmat(find(label),mat)
    o=find(label)
    if o.data.color_attributes.get('WardenPaint'):
        hand_color_layer=o.data.color_attributes['WardenPaint']
        for i,c in enumerate(hand_color_layer.data):
            c.color=(*(x*(.88+.11*sin(i*.21)) for x in mat.diffuse_color[:3]),1)
for sign,side in [(-1,'L'),(1,'R')]:
    upper='upper_'+side
    profile(find('Faceted shoulder heat shield',upper),[
     (sign*.332,.018,1.402,.082,.094),(sign*.334,.015,1.454,.106,.115),
     (sign*.327,.023,1.499,.106,.115),(sign*.298,.022,1.548,.084,.090),
     (sign*.282,.016,1.576,.045,.060)],shell if side=='L' else ochre,fold=.007,n=18)
    for label,bone,mat in [('Padded shoulder sleeve',upper,ochre),('Canvas forearm','elbow_'+side,ochre),
                            ('Floating shoulder band',upper,stitch),('Split petrol shin cover','knee_'+side,shell)]:
        o=find(label,bone);setmat(o,mat)
        if o.data.color_attributes.get('WardenPaint'):
            for j,c in enumerate(o.data.color_attributes['WardenPaint'].data):
                c.color=(*(v*(.91+.06*sin(j*.12)) for v in mat.diffuse_color[:3]),1)

coat=sorted((o for o in kit.objects if o.type=='MESH' and o.name.startswith('Split lower coat')),key=lambda o:o.name)
assert len(coat)==2
for index,obj in enumerate(coat):
    sign=(-1,1)[index]
    cols,rows=14,15
    def cut(u,t):
        bend=sin(8*u+t*2.4)*sin(pi*t*.65)
        return (sign*(.141+(.08+.023*t)*u+.051*t*t),
                .104+.101*t-.034*u*u+.023*bend,
                .984-(.457 if index==0 else .386)*t+.049*u*t+.019*t*t*sin(u*6))
    v=[cut(2*j/(cols-1)-1,i/(rows-1)) for i in range(rows) for j in range(cols)]
    fs=[]
    for i in range(rows-1):
        for j in range(cols-1):
            k=i*cols+j;q=(k,k+1,k+cols+1,k+cols)
            fs.append(q if sign>0 else q[::-1])
    replace(obj,v,fs,ochre,solid=.006)
    # Thin binding follows the actual cut instead of floating off the coat.
    source=obj
    hemV=[]
    for k in range(22):
        u=2*k/21-1
        for t in (.956,1.0):
            x,y,z=cut(u,t);hemV.append((x,y+.0043,z))
    hemF=[(k,k+1,k+3,k+2) for k in range(0,len(hemV)-2,2)]
    g=bpy.data.meshes.new('Floodline bound oilskin hem');g.from_pydata(hemV,[],hemF);g.materials.append(stitch)
    o=bpy.data.objects.new('Floodline bound hem '+str(index),g);kit.objects.link(o)
    o.parent=source.parent;o.parent_type=source.parent_type;o.parent_bone=source.parent_bone
    bpy.context.view_layer.update();o.matrix_world=Matrix.Identity(4)

# Remove the former hardware silhouette; expose the soft roll top and one
# side flask. Geometry stays on Walker; no grip/root nodes are removed.
for o in kit.objects:
    if o.type=='MESH' and o.name.startswith(('Deep rear heat vane','Radiator shoulder flange','Armoured status bar')):
        o.hide_render=True
        o.hide_set(True)
        o['exclude_work_armor_export']=True
