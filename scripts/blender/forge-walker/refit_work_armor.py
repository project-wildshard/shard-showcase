"""Walker work armor concept pass. Refit costume meshes without changing bones or clips."""
import bpy, math, sys, runpy
from pathlib import Path
from mathutils import Matrix, Vector

scene=bpy.context.scene
kit=bpy.data.collections['Walker | Yard Warden']
r=next(o for o in kit.objects if o.type=='ARMATURE')
r.data.pose_position='REST'
scene.frame_set(1)
bpy.context.view_layer.update()
def find(name,bone=None):
    result=[o for o in kit.objects if o.type=='MESH' and (o.name==name or o.name.startswith(name+'.')) and (bone is None or o.parent_bone==bone)]
    assert len(result)==1,(name,bone,[o.name for o in result])
    return result[0]

def material(name,c,m,rough):
    q=bpy.data.materials.new(name)
    q.use_nodes=True;q.diffuse_color=(*c,1.)
    p=q.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*c,1.)
    p.inputs['Metallic'].default_value=m
    p.inputs['Roughness'].default_value=rough
    return q

canvas=material('Warden | indigo duck canvas',(.036,.067,.118),.03,.78)
steel=material('Warden | blued formed steel',(.061,.094,.146),.58,.43)
edge=material('Warden | rubbed blue enamel',(.095,.134,.182),.48,.43)
brass=material('Warden | work-worn brass',(.270,.160,.078),.63,.48)
copper=material('Warden | dark copper return',(.160,.075,.037),.67,.49)
oxide=material('Warden | smoked stove iron',(.046,.049,.048),.66,.53)
earth=material('Warden | tobacco boot hide',(.112,.073,.042),.08,.76)
scarf=material('Warden | rust red scarf',(.194,.047,.033),.02,.83)
bone=material('Warden | faded heat enamel',(.330,.286,.216),.39,.52)
graphite=material('Warden | graphite woven backing',(.044,.048,.048),.07,.86)

def setmat(o,m):
    o.data.materials.clear()
    o.data.materials.append(m)

def hand_color(mesh,mat,shade,coordinates):
    layer=mesh.color_attributes.new(name='WardenPaint',type='FLOAT_COLOR',domain='POINT')
    mesh.color_attributes.active_color=layer
    for i,p in enumerate(coordinates):
        x,y,z=p
        mix=.91+.15*math.sin(x*15+z*6)+.07*math.cos(x*33-y*31+z*14)
        h=shade*mix
        layer.data[i].color=(*(c*h for c in mat.diffuse_color[:3]),1.)

def replace(o,vs,fs,m,color=1.,solid=0.,soft=0.,visual=True):
    mesh=bpy.data.meshes.new(o.name+' | fitted')
    mesh.from_pydata(vs,[],fs);mesh.materials.append(m)
    for p in mesh.polygons:p.use_smooth=visual
    mesh.update()
    if color:hand_color(mesh,m,color,vs)
    o.data=mesh
    for q in list(o.modifiers):o.modifiers.remove(q)
    if solid:
        mod=o.modifiers.new('Fitted wall thickness','SOLIDIFY');mod.thickness=solid
    if soft:
        mod=o.modifiers.new('Worn formed edge','BEVEL');mod.width=soft;mod.segments=1
    o.matrix_world=Matrix.Identity(4)
    return o

def profile(o,levels,mat,fold=0.,n=16,soft=.003):
    v=[];fs=[]
    for j,(x,y,z,w,d) in enumerate(levels):
        t=j/(len(levels)-1)
        for i in range(n):
            a=math.tau*i/n
            # Rounded but not spherical: mild narrow seam and fabric ease.
            u=math.cos(a);q=math.sin(a)
            u=math.copysign(abs(u)**.86,u);q=math.copysign(abs(q)**.90,q)
            pull=fold*math.sin(math.pi*t)*(.76*math.sin(3*a+.70*j)+.24*math.cos(6*a-.55*j))
            v.append((x+(w+pull)*u,y+(d+pull)*q,z))
    fs=[tuple(reversed(range(n))),tuple(range(len(v)-n,len(v)))]
    for j in range(len(levels)-1):
        for i in range(n):
            a=j*n+i;b=j*n+(i+1)%n
            fs.append((a,b,b+n,a+n))
    return replace(o,v,fs,mat,soft=soft)

profile(find('Moulded canvas jacket','chest'),[
 (0,.006,.995,.205,.130),(0,.006,1.078,.218,.142),(0,.010,1.177,.231,.150),
 (0,.014,1.300,.261,.164),(0,.015,1.393,.285,.156),(0,.013,1.460,.255,.132),
 (0,.009,1.512,.197,.101)],canvas,fold=.008,soft=0.)
profile(find('Petrol overlapping chest plates','chest'),[
 (0,-.105,1.076,.190,.051),(0,-.132,1.139,.199,.049),(0,-.139,1.237,.228,.061),
 (0,-.147,1.311,.255,.060),(0,-.133,1.413,.234,.059),(0,-.112,1.471,.201,.051)],steel,soft=.005)
profile(find('Waisted utility breeches','pelvis'),[
 (0,.025,.789,.224,.123),(0,.016,.861,.229,.135),(0,.006,.946,.223,.140),(0,0,.994,.203,.131)],canvas,fold=.008,soft=0.)
profile(find('Faceted hard-shell helmet','head'),[
 (0,-.034,1.572,.107,.099),(0,-.041,1.628,.136,.117),
 (0,-.038,1.699,.151,.124),(0,-.026,1.768,.147,.126),
 (0,-.008,1.817,.133,.115),(0,.006,1.852,.108,.097),
 (0,.013,1.880,.071,.070),(0,.012,1.891,.040,.040)],steel)
profile(find('Ceramic lower respirator','head'),[
 (0,-.132,1.592,.080,.050),(0,-.145,1.618,.099,.061),
 (0,-.151,1.663,.122,.056),(0,-.148,1.699,.115,.044)],bone,soft=.003)
profile(find('Sealed collar','chest'),[
 (0,-.004,1.491,.117,.109),(0,-.010,1.513,.132,.126),
 (0,-.013,1.534,.119,.120),(0,-.011,1.557,.131,.115),
 (0,-.015,1.581,.112,.108)],scarf,fold=.006,soft=0.)
profile(find('Waxed canvas coil pack','pack'),[
 (0,.174,1.111,.167,.086),(0,.200,1.174,.177,.114),
 (0,.217,1.235,.186,.121),(0,.214,1.393,.171,.128),
 (0,.204,1.473,.154,.112),(0,.180,1.501,.106,.079)],earth,fold=.006,soft=0.)
profile(find('Tapered rear radiator cowl','pack'),[
 (0,.295,1.122,.119,.066),(0,.306,1.171,.134,.073),(0,.306,1.270,.153,.086),
 (0,.305,1.372,.153,.085),(0,.282,1.452,.129,.070),(0,.260,1.481,.105,.041)],oxide,soft=.006)
for n,m in [('Left cooling flask',brass),('Right cooling flask',brass),('Armoured status bar',oxide),('Setback bronze buckle',brass),('Sloped brow guard',bone),('Wide leather duty belt',earth),('Respirator canister',brass)]:
    setmat(find(n),m)

for sign,side in ((-1,'L'),(1,'R')):
    u='upper_'+side;e='elbow_'+side;g='hip_'+side;k='knee_'+side;f='boot_'+side
    profile(find('Faceted shoulder heat shield',u),[
     (sign*.319,.021,1.357,.091,.097),(sign*.334,.019,1.389,.113,.111),
     (sign*.343,.023,1.439,.129,.117),(sign*.336,.027,1.488,.124,.124),
     (sign*.305,.026,1.537,.102,.109),(sign*.283,.024,1.574,.069,.078),
     (sign*.280,.021,1.584,.057,.057)],steel if side=='L' else edge,soft=.006)
    profile(find('Overlapping forearm bracer',e),[
     (sign*.397,-.017,1.028,.075,.067),(sign*.389,-.015,1.059,.082,.077),
     (sign*.381,-.013,1.113,.092,.081),(sign*.372,-.014,1.165,.096,.082)],steel)
    profile(find('Jointed upper trousers',g),[
     (sign*.168,.010,.526,.102,.095),(sign*.161,.017,.569,.103,.101),
     (sign*.154,.041,.658,.124,.118),(sign*.145,.051,.763,.128,.120),
     (sign*.139,.048,.864,.124,.113),(sign*.135,.043,.906,.112,.103)],canvas,fold=.009,soft=0.)
    profile(find('Armoured lower leg',k),[
     (sign*.174,-.015,.142,.072,.077),(sign*.174,-.014,.186,.082,.078),
     (sign*.172,-.006,.260,.096,.085),(sign*.170,.002,.373,.097,.095),
     (sign*.169,.006,.465,.107,.094),(sign*.168,.013,.530,.104,.090)],canvas,fold=.006,soft=0.)
    profile(find('Split petrol shin cover',k),[
     (sign*.174,-.075,.197,.057,.034),(sign*.173,-.070,.229,.073,.041),
     (sign*.172,-.063,.335,.079,.048),(sign*.171,-.062,.388,.077,.055)],steel)
    profile(find('Industrial grip boot',f),[
     (sign*.174,-.068,.037,.103,.153),(sign*.174,-.070,.053,.105,.159),
     (sign*.173,-.068,.094,.102,.162),(sign*.172,-.052,.128,.092,.136),
     (sign*.172,-.043,.173,.080,.112)],earth,soft=.004)
    profile(find('Safety bronze toe',f),[
     (sign*.174,-.191,.070,.077,.054),(sign*.174,-.198,.084,.083,.056),
     (sign*.174,-.199,.110,.080,.054),(sign*.174,-.187,.141,.068,.040)],oxide,soft=.003)
    setmat(find('Bronze knee cap',k),brass)
    setmat(find('Padded knuckle keeper','hand_'+side),bone)
    setmat(find('Leather glove','hand_'+side),earth)
    setmat(find('Padded shoulder sleeve',u),canvas)
    setmat(find('Canvas forearm',e),canvas)
    setmat(find('Floating shoulder band',u),copper)
    setmat(find('Small bronze strap',e),brass)
for o in sorted((q for q in kit.objects if q.type=='MESH' and q.name.startswith('Split lower coat')),key=lambda o:o.name):
    sign=-1 if o.name=='Split lower coat' else 1
    # Two hanging scarf tails, shaped rather than solid red blocks. Keep the
    # original coat attachment, tapered at the belt and loose at the hem.
    v=[];fs=[];nu=9;nt=9
    for row in range(nt):
        t=row/(nt-1)
        for col in range(nu):
            u=2*col/(nu-1)-1
            x=sign*(.081-.022*t+(.048+.020*math.sin(math.pi*t))*u+.006*t*t)
            y=.104+.085*t+.016*math.sin(u*4.2+t*1.5)*math.sin(math.pi*t*.9)
            z=.953-(.302 if sign<0 else .264)*t+.019*t*t*u
            v.append((x,y,z))
    for row in range(nt-1):
        for col in range(nu-1):
            k=row*nu+col
            q=(k,k+1,k+1+nu,k+nu)
            fs.append(q if sign<0 else q[::-1])
    replace(o,v,fs,scarf,solid=.004)
for o in kit.objects:
    if o.type!='MESH':continue
    if o.name.startswith('Coat binding'):
        # The new scarf tails have their own turned edge, not a solid tab.
        o.hide_render=True
        o.hide_set(True)
        o['exclude_work_armor_export']=True
    if o.name.startswith('Radiator shoulder flange'):setmat(o,brass)
    if o.name.startswith('Deep rear heat vane'):setmat(o,oxide)
    if o.name.startswith('Helmet side comms'):setmat(o,oxide)
    if o.name.startswith('Torso latch'):setmat(o,brass)

options=sys.argv[sys.argv.index('--')+2:]
if options:
    assert len(options)==1 and options[0] in ('floodline','kiln-surveyor','tidemark-salvager','estuary-courier'),options
    runpy.run_path(str(Path(__file__).with_name(options[0]+'.py')),init_globals={
        'material':material,'find':find,'profile':profile,'setmat':setmat,'replace':replace,'kit':kit
    })

# Feed authored color to both Blender and glTF only on objects with paint.
# Old meshes assigned to the same materials fall back to diffuse Base Color.
paint_materials={}
for o in kit.objects:
    if o.type!='MESH' or not o.data.color_attributes.get('WardenPaint'):continue
    m=o.data.materials[0]
    if m.name not in paint_materials:
        colored=m.copy();colored.name=m.name+' | broad painted wear'
        p=colored.node_tree.nodes.get('Principled BSDF')
        a=colored.node_tree.nodes.new('ShaderNodeVertexColor');a.layer_name='WardenPaint'
        colored.node_tree.links.new(a.outputs['Color'],p.inputs['Base Color'])
        paint_materials[m.name]=colored
    o.data.materials[0]=paint_materials[m.name]

r.data.pose_position='POSE'
scene.frame_set(1)
bpy.context.view_layer.update()
dest=sys.argv[sys.argv.index('--')+1]
bpy.ops.wm.save_as_mainfile(filepath=dest,compress=True)
