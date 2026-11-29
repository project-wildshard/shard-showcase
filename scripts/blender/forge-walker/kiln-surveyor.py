"""Walker’s Kiln Surveyor kit: geometry and materials only; animation belongs to Walker."""
import bpy
from math import cos,sin,pi,tau
from mathutils import Matrix

ash=material('Surveyor | cream fire-clay glaze',(.57,.425,.264),.18,.37)
ivory=material('Surveyor | rolled ivory enamel',(.72,.579,.401),.26,.31)
sable=material('Surveyor | lampblack and braid',(.034,.025,.023),.14,.62)
wine=material('Surveyor | oxblood double cloth',(.200,.041,.037),0,.82)
salt=material('Surveyor | pitch worn brass',(.341,.184,.054),.76,.40)
glass=material('Surveyor | basalt smoked glass',(.029,.069,.063),.38,.18)
mark=material('Surveyor | pinhole amber sight',(.79,.231,.048),.15,.29)
p=mark.node_tree.nodes.get('Principled BSDF')
p.inputs['Emission Color'].default_value=(.79,.19,.025,1)
p.inputs['Emission Strength'].default_value=.64

def remove(labels):
    for o in kit.objects:
        if o.type=='MESH' and o.name.startswith(labels):
            o.hide_render=True;o.hide_set(True);o['exclude_work_armor_export']=True
def new(n,source,vs,fs,m,solid=0,soft=0):
    g=bpy.data.meshes.new(n)
    o=bpy.data.objects.new(n,g);kit.objects.link(o)
    o.parent=source.parent;o.parent_type=source.parent_type;o.parent_bone=source.parent_bone
    bpy.context.view_layer.update()
    return replace(o,vs,fs,m,color=0,solid=solid,soft=soft)
def arc(n,source,center,radius,width,depth,a0,a1,m,steps=45):
    x,y,z=center;rx,rz=radius;v=[];f=[]
    for i in range(steps):
        a=a0+(a1-a0)*i/(steps-1)
        for off,dy in [(-width/2,-depth/2),(width/2,-depth/2),(width/2,depth/2),(-width/2,depth/2)]:
            v.append((x+(rx+off)*cos(a),y+dy,z+(rz+off)*sin(a)))
    for i in range(steps-1):
        for j in range(4):
            a=i*4+j;b=i*4+(j+1)%4
            f.append((a,b,b+4,a+4))
    f.extend([(3,2,1,0),tuple(range(len(v)-4,len(v)))])
    return new(n,source,v,f,m,soft=.002)
remove(('Sloped brow guard','Saturated narrow face strip','Obsidian visor cavity','Helmet side comms','Side comms fastener','Ceramic breathing slot','Respirator canister',
        'Back cell gauge','Deep rear heat vane','Radiator shoulder flange','Recessed cooling face','Left cooling flask','Right cooling flask','Armoured status bar',
        'Bronze undertorso nameplate','Cross-body webbing','Rib reinforcement','Torso latch'))
helm=find('Faceted hard-shell helmet','head')
profile(helm,[(0,-.003,1.598,.096,.089),(0,-.013,1.659,.116,.11),(0,-.018,1.736,.124,.123),(0,-.021,1.782,.133,.120),
 (0,-.015,1.838,.120,.112),(0,.003,1.881,.070,.065),(0,.014,1.905,.019,.027)],ash,n=30)
brim=new('Surveyor sloping forged brim',helm,[],[],ivory)
profile(brim,[(0,-.030,1.770,.156,.145),(0,-.033,1.778,.176,.166),(0,-.029,1.792,.178,.163),
 (0,-.022,1.813,.136,.132),(0,-.016,1.832,.113,.110)],ivory,n=30)
profile(find('Ceramic lower respirator','head'),[(0,-.123,1.587,.063,.048),(0,-.137,1.612,.095,.058),(0,-.140,1.658,.115,.056),
 (0,-.129,1.705,.115,.051)],sable,n=24)
# Two narrow recessed instrument lenses curve to follow the head.
for q in [-1,1]:
    for layer,(z0,z1,dy,m) in enumerate([(1.710,1.757,.004,salt),(1.717,1.751,0,glass),(1.728,1.734,-.001,mark)]):
        vs=[]
        for i in range(13):
            t=i/12;x=q*(.018+t*(.099 if layer<2 else .068))
            y=-.178+1.1*x*x+dy
            vs.extend([(x,y,z0+.012*t),(x,y,z1-.008*t)])
        fs=[]
        for i in range(0,24,2):
            f=(i,i+2,i+3,i+1)
            fs.append(f if q>0 else f[::-1])
        new('Surveyor optical bridge',helm,vs,fs,m,solid=.008 if layer<2 else .002)

jacket=find('Moulded canvas jacket','chest')
profile(jacket,[(0,0,.987,.196,.127),(0,.005,1.084,.201,.132),(0,.014,1.220,.221,.146),
 (0,.017,1.351,.269,.153),(0,.012,1.447,.235,.130),(0,.011,1.513,.172,.106)],wine,fold=.008,n=26,soft=0)
profile(find('Petrol overlapping chest plates','chest'),[(0,-.113,1.107,.150,.043),(0,-.135,1.183,.180,.047),
 (0,-.143,1.270,.216,.058),(0,-.136,1.387,.223,.046),(0,-.117,1.470,.181,.054)],ash,n=29)
profile(find('Sealed collar','chest'),[(0,-.015,1.477,.132,.117),(0,-.018,1.514,.145,.124),(0,-.017,1.559,.132,.117),
 (0,-.019,1.593,.121,.104)],wine,fold=.014,n=24)
arc('Chest seal with open crescent',jacket,(0,-.202,1.309),(.074,.074),.010,.008,.08*pi,1.91*pi,salt,22)
for side,q in [('L',-1),('R',1)]:
    u='upper_'+side
    piece=find('Faceted shoulder heat shield',u)
    # One broad fitted shield, one narrow shoulder strap. The weapon arm
    # keeps the original envelope and every grip transform.
    a=1 if q<0 else .65
    profile(piece,[(q*.331,.014,1.373,.060,.084),(q*.337,.008,1.431,.116*a,.131*a),
      (q*.330,.021,1.499,.114*a,.134*a),(q*.299,.024,1.556,.087*a,.095*a),
      (q*.282,.015,1.589,.043*a,.063*a)],ivory,n=25)
    for label,bone,m in [('Padded shoulder sleeve',u,wine),('Canvas forearm','elbow_'+side,wine),
      ('Floating shoulder band',u,salt),('Overlapping forearm bracer','elbow_'+side,ash),
      ('Split petrol shin cover','knee_'+side,ash),('Bronze knee cap','knee_'+side,salt),
      ('Waisted utility breeches','pelvis',sable),('Padded knuckle keeper','hand_'+side,salt)]:
        o=find(label,bone);setmat(o,m)
        c=o.data.color_attributes.get('WardenPaint')
        if c:
            for i,p in enumerate(c.data):p.color=(*(x*(.89+.085*sin(i*.37)) for x in m.diffuse_color[:3]),1)

case=find('Waxed canvas coil pack','pack')
profile(case,[(0,.163,1.106,.080,.047),(0,.214,1.150,.126,.065),(0,.235,1.218,.146,.090),
 (0,.244,1.365,.146,.090),(0,.216,1.456,.113,.075),(0,.199,1.486,.072,.063)],sable,n=28)
profile(find('Tapered rear radiator cowl','pack'),[(0,.287,1.154,.069,.053),(0,.306,1.206,.117,.063),
 (0,.320,1.280,.139,.063),(0,.310,1.364,.119,.059),(0,.285,1.418,.074,.053)],ash,n=27)
arc('Back dial cast open yoke',case,(0,.358,1.296),(.178,.174),.041,.032,.0*pi,1.94*pi,salt)
arc('Back dial incised orbit',case,(0,.400,1.296),(.100,.096),.010,.008,.13*pi,1.867*pi,ivory,34)
for i in range(12):
    a=tau*i/12
    arc('Incised dial index',case,(0,.400,1.296),(.127,.122),.016,.009,a-.025,a+.025,sable,3)
# Pleated wine cloth from the original coat rig; narrower pair avoids crossing
# the swaying pack or extending into the knee envelope.
for o in sorted((o for o in kit.objects if o.type=='MESH' and o.name.startswith('Split lower coat')),key=lambda o:o.name):
    q=-1 if o.name=='Split lower coat' else 1
    W,H=13,16;v=[];fs=[]
    for i in range(H):
        t=i/(H-1)
        for j in range(W):
            u=2*j/(W-1)-1
            v.append((q*(.088+.055*t+(.061+.012*t)*u),
                      .126+.072*t+(.010+.021*t)*cos(u*7+t*2)-.026*u*u,
                      .971-(.385 if q<0 else .335)*t+.045*t*u+.020*t*t*cos(5*u)))
    for i in range(H-1):
        for j in range(W-1):
            a=i*W+j;f=(a,a+1,a+W+1,a+W)
            fs.append(f if q<0 else f[::-1])
    replace(o,v,fs,wine,solid=.005)

# Where the lightweight Warden proxy used faceted fists and knee spheres,
# the Surveyor uses shaped leather and wrapped knee plates.
for side,q in [('L',-1),('R',1)]:
    h,g,k,b='hand_'+side,'hip_'+side,'knee_'+side,'boot_'+side
    profile(find('Jointed upper trousers',g),[(q*.168,.011,.529,.089,.088),(q*.163,.029,.601,.100,.089),
      (q*.151,.047,.693,.113,.104),(q*.142,.049,.794,.115,.108),(q*.141,.047,.900,.100,.100)],sable,fold=.010,n=24,soft=0)
    profile(find('Armoured lower leg',k),[(q*.174,-.013,.142,.070,.078),(q*.174,-.014,.198,.072,.083),
      (q*.173,-.009,.282,.081,.086),(q*.171,.001,.382,.091,.086),(q*.169,.010,.528,.097,.085)],sable,fold=.007,n=24,soft=0)
    profile(find('Bronze knee cap',k),[(q*.172,-.100,.449,.027,.018),(q*.172,-.109,.480,.058,.023),
      (q*.171,-.107,.516,.075,.025),(q*.169,-.097,.552,.070,.019),(q*.167,-.086,.575,.034,.015)],salt,n=23)
    glove=find('Leather glove',h)
    profile(glove,[(q*.405,-.057,.919,.037,.039),(q*.406,-.058,.948,.059,.061),(q*.402,-.048,.990,.066,.070),
      (q*.394,-.027,1.024,.053,.055),(q*.387,-.019,1.053,.041,.047)],sable,fold=.003,n=24)
    profile(find('Padded knuckle keeper',h),[(q*.414,-.110,.941,.036,.013),(q*.414,-.116,.957,.053,.018),
      (q*.409,-.115,.985,.052,.018),(q*.406,-.105,1.009,.038,.013)],salt,n=22)
    profile(find('Safety bronze toe',b),[(q*.174,-.183,.068,.061,.045),(q*.174,-.197,.082,.073,.051),
      (q*.173,-.190,.106,.068,.043),(q*.174,-.172,.131,.052,.034)],ash,n=24)
