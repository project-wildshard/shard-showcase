"""Tidemark Salvager: a shallow-water rescue kit for the unchanged Walker rig."""
import bpy
from math import cos, sin, tau, pi

duck=material('Salvager | bottle-green waxed duck',(.062,.114,.098),.025,.81)
hide=material('Salvager | dark marine hide',(.047,.044,.031),.03,.75)
shell=material('Salvager | sea-worn light steel',(.29,.34,.315),.57,.47)
trim=material('Salvager | brushed copper',(.40,.205,.088),.66,.37)
gasket=material('Salvager | black-gum seals',(.036,.040,.039),.04,.64)
glass=material('Salvager | smoky olive glass',(.028,.073,.052),.42,.19)
mark=material('Salvager | emergency vermilion',(.51,.099,.036),.08,.58)

def remove(labels):
    for o in kit.objects:
        if o.type=='MESH' and o.name.startswith(labels):
            o.hide_render=True;o.hide_set(True);o['exclude_work_armor_export']=True

def new(name,source,verts,faces,m,solid=0,soft=0,paint=0,visual=True):
    data=bpy.data.meshes.new(name)
    o=bpy.data.objects.new(name,data);kit.objects.link(o)
    o.parent=source.parent;o.parent_type=source.parent_type;o.parent_bone=source.parent_bone
    bpy.context.view_layer.update()
    return replace(o,verts,faces,m,color=paint,solid=solid,soft=soft,visual=visual)

def revolve(name,source,normal,center,levels,mat,n=32,cap=True,closed=False):
    """Ring-section turning; hollow collars bridge their first/last rings."""
    v=[];f=[]
    for k,a,b in levels:
        for i in range(n):
            t=tau*i/n
            if normal=='front':v.append((center[0]+a*cos(t),center[1]-k,center[2]+b*sin(t)))
            else:v.append((center[0]+a*cos(t),center[1]+b*sin(t),center[2]+k))
    for j in range(len(levels) if closed else len(levels)-1):
        r=(j+1)%len(levels)
        for i in range(n):
            k=(i+1)%n
            f.append((j*n+i,j*n+k,r*n+k,r*n+i))
    if cap and not closed:
        f.extend((tuple(reversed(range(n))),tuple(range(len(v)-n,len(v)))))
    return new(name,source,v,f,mat)

remove(('Sloped brow guard','Saturated narrow face strip','Obsidian visor cavity','Helmet side comms',
        'Side comms fastener','Ceramic breathing slot','Respirator canister','Ceramic lower respirator',
        'Armoured status bar','Back cell gauge','Deep rear heat vane','Radiator shoulder flange',
        'Recessed cooling face','Left cooling flask','Right cooling flask','Tapered rear radiator cowl',
        'Bronze undertorso nameplate','Torso latch','Rib reinforcement','Cross-body webbing'))
helmet=find('Faceted hard-shell helmet','head')
profile(helmet,[(0,-.020,1.592,.091,.084),(0,-.024,1.626,.108,.108),(0,-.026,1.675,.127,.126),
 (0,-.021,1.751,.132,.135),(0,-.011,1.810,.116,.119),(0,-.004,1.853,.080,.087),
 (0,.006,1.873,.023,.034)],shell,n=32)
c=(0,-.123,1.716)
revolve('Pressure seal under oval observation port',helmet,'front',c,[(0,.100,.083),(.025,.118,.091),(.042,.110,.083)],gasket)
revolve('Rolled copper porthole lip',helmet,'front',c,[(.033,.107,.081),(.047,.110,.084),
 (.063,.104,.078),(.064,.084,.062),(.054,.080,.059),(.040,.086,.064)],trim,closed=True)
revolve('Recessed smoked observation lens',helmet,'front',c,[(.045,.078,.058),(.052,.081,.061),
 (.058,.069,.048),(.062,.022,.018),(.063,.006,.005)],glass)
for k in range(6):
    a=tau*k/6
    revolve('Arced port retaining fastener',helmet,'front',(.095*cos(a),-.176,1.716+.072*sin(a)),
            [(0,.010,.009),(.005,.010,.009),(.008,.007,.006)],shell,n=8)
for q in (-1,1):
    revolve('Pressure balance gill',helmet,'front',(q*.077,-.113,1.614),[(0,.029,.021),(.018,.034,.023),
            (.033,.025,.016),(.035,.021,.013)],gasket,n=18)
    revolve('Gilled copper valve cap',helmet,'front',(q*.077,-.142,1.614),[(0,.021,.014),(.007,.022,.014),
            (.011,.014,.009)],trim,n=16)
profile(find('Sealed collar','chest'),[(0,-.008,1.465,.128,.119),(0,-.015,1.500,.143,.132),
 (0,-.019,1.540,.138,.129),(0,-.018,1.575,.116,.104)],mark,n=26,fold=.007)
chest=find('Petrol overlapping chest plates','chest')
# A bowed bib with scalloped corners, formed from continuous chest-spanning sections.
v=[];f=[];W=19;H=12
for i in range(H):
    t=i/(H-1)
    for j in range(W):
        u=2*j/(W-1)-1;x=(.156+.057*sin(t*pi*.94))*u
        v.append((x,-.222-.016*sin(pi*t)+.089*u*u,1.10+.35*t+.039*u*u+.017*u*t))
for i in range(H-1):
    for j in range(W-1):
        a=i*W+j;f.append((a,a+1,a+W+1,a+W))
replace(chest,v,f,shell,solid=.013,soft=.003)
profile(find('Moulded canvas jacket','chest'),[(0,.008,.995,.195,.130),(0,.011,1.093,.198,.134),
 (0,.018,1.211,.217,.144),(0,.02,1.342,.242,.154),(0,.015,1.46,.225,.130),
 (0,.013,1.506,.179,.108)],duck,n=30,fold=.012,soft=0)
for q in (-1,1):
    rail=[(q*(.163+.038*sin(pi*t)),-.197+.014*sin(pi*t),1.135+.332*t) for t in [i/16 for i in range(17)]]
    band=[(x+q*d,y,z) for x,y,z in rail for d in (-.010,.010)]
    fs=[(i,i+1,i+3,i+2)[::q] for i in range(0,len(band)-2,2)]
    new('Bowed copper edge of salvage bib',chest,band,fs,trim,solid=.005,soft=.0015)
    revolve('Emergency chest catch',chest,'front',(q*.121,-.211,1.325),[(0,.017,.028),(.012,.018,.029),
            (.019,.016,.025)],mark,n=18)
pack=find('Waxed canvas coil pack','pack')
profile(pack,[(0,.171,1.107,.095,.053),(0,.187,1.153,.112,.076),(0,.203,1.235,.126,.077),
 (0,.218,1.386,.120,.080),(0,.204,1.465,.095,.068),(0,.178,1.499,.072,.042)],hide,n=24,fold=.005)
for q in (-1,1):
    c=(q*.093,.275,1.14 if q<0 else 1.176)
    revolve('Rescue cylinder',pack,'up',c,[(0,.047,.056),(.026,.057,.067),(.065,.062,.069),
          (.253,.062,.069),(.296,.052,.059),(.327,.027,.032)],shell)
    for z,m in [(.048,mark),(.231,gasket)]:
        revolve('Tank retention band',pack,'up',c,[(z,.064,.071),(z+.026,.065,.072)],m,cap=False)
    revolve('Tank neck and copper pressure valve',pack,'up',c,[(.320,.026,.029),(.358,.027,.028),
         (.365,.037,.039),(.379,.033,.033),(.386,.017,.017)],trim,n=24)
coats=sorted((o for o in kit.objects if o.type=='MESH' and o.name.startswith('Split lower coat')),key=lambda x:x.name)
for o,q in zip(coats,(-1,1),strict=True):
    W,H=13,15;v=[];f=[]
    for i in range(H):
        t=i/(H-1)
        for j in range(W):
            u=j/(W-1)*2-1
            v.append((q*(.095+.037*t+u*(.070-.014*t)),.125+t*.034+.018*cos(5*u+t),.967-t*(.222 if q<0 else .186)+.019*u*t))
    for i in range(H-1):
        for j in range(W-1):
            a=i*W+j;f.append((a,a+1,a+W+1,a+W)[::q])
    replace(o,v,f,duck,solid=.008)
for side,q in [('L',-1),('R',1)]:
    for name,bone,mat in [('Floating shoulder band','upper_',mark),('Padded shoulder sleeve','upper_',duck),
      ('Canvas forearm','elbow_',duck),('Overlapping forearm bracer','elbow_',shell),('Split petrol shin cover','knee_',shell),
      ('Bronze knee cap','knee_',trim),('Padded knuckle keeper','hand_',hide)]:
        o=find(name,bone+side)
        old=o.data.color_attributes.get('WardenPaint')
        if old:o.data.color_attributes.remove(old)
        setmat(o,mat)
    a=.111 if q<0 else .084
    profile(find('Faceted shoulder heat shield','upper_'+side),[(q*.315,.012,1.381,.045,.077),
        (q*.336,.021,1.419,a,.114),(q*.33,.022,1.482,a,.116),(q*.301,.028,1.529,a*.83,.091),
        (q*.277,.025,1.556,.056,.059)],shell,n=28)
    pants=find('Jointed upper trousers','hip_'+side)
    profile(pants,[(q*.167,.020,.527,.086,.088),(q*.161,.020,.629,.095,.101),(q*.151,.039,.730,.107,.112),
       (q*.144,.046,.803,.108,.108),(q*.139,.039,.900,.105,.101)],duck,n=24,fold=.011,soft=0)
# Carry the fitted look below the belt; the original round knee caps and
# proxy mitten faceting were particularly conspicuous in the first studio.
profile(find('Waisted utility breeches','pelvis'),[(0,.020,.817,.200,.112),
 (0,.015,.870,.214,.123),(0,.010,.933,.216,.134),(0,.005,.987,.194,.123)],duck,n=28,fold=.009,soft=0)
for side,q in [('L',-1),('R',1)]:
    lower=find('Armoured lower leg','knee_'+side)
    profile(lower,[(q*.176,.005,.142,.068,.071),(q*.174,-.007,.195,.070,.078),
        (q*.174,-.005,.269,.076,.083),(q*.172,.004,.366,.088,.087),
        (q*.171,.013,.487,.091,.089),(q*.169,.011,.532,.086,.084)],duck,n=28,fold=.006,soft=0)
    knee=find('Bronze knee cap','knee_'+side)
    profile(knee,[(q*.172,-.089,.458,.037,.013),(q*.174,-.107,.481,.060,.019),
      (q*.174,-.116,.508,.073,.028),(q*.171,-.101,.548,.066,.024),
      (q*.168,-.083,.566,.037,.013)],trim,n=26)
    glove=find('Leather glove','hand_'+side)
    profile(glove,[(q*.416,-.060,.915,.033,.035),(q*.415,-.061,.939,.046,.046),
        (q*.411,-.060,.973,.058,.063),(q*.403,-.041,1.008,.055,.059),
        (q*.392,-.026,1.042,.046,.050)],hide,n=26,fold=.007,soft=0)
    pad=find('Padded knuckle keeper','hand_'+side)
    profile(pad,[(q*.418,-.109,.935,.028,.016),(q*.417,-.120,.956,.045,.016),
        (q*.409,-.118,.979,.046,.016),(q*.401,-.103,1.001,.034,.014)],gasket,n=22)
    profile(find('Safety bronze toe','boot_'+side),[(q*.175,-.183,.068,.055,.041),
        (q*.175,-.196,.087,.069,.052),(q*.175,-.187,.109,.064,.047),
        (q*.175,-.158,.141,.050,.037)],gasket,n=24)
