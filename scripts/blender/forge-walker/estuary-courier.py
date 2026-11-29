"""Generate the Estuary Courier on the unchanged Walker rest pose and rig."""
import bpy
from math import sin,cos,pi,tau
from mathutils import Vector

cloth=material('Courier | indigo saltcloth',(.055,.091,.177),.04,.83)
leather=material('Courier | brown harness hide',(.104,.060,.041),.04,.68)
brass=material('Courier | aged champagne bronze',(.50,.32,.129),.65,.40)
enamel=material('Courier | warm ivory enamel',(.68,.61,.46),.25,.49)
glass=material('Courier | blue-black tinted lenses',(.018,.063,.075),.66,.22)
steel=material('Courier | blackened brushed steel',(.079,.093,.101),.72,.43)
signal=material('Courier | dyed saffron wool',(.61,.252,.045),.025,.76)

def omit(*prefixes):
    for o in kit.objects:
        if o.type=='MESH' and o.name.startswith(prefixes):
            o.hide_render=True
            o.hide_set(True)
            o['exclude_work_armor_export']=True

def mesh(name,base,v,f,m,**kwargs):
    o=bpy.data.objects.new(name,bpy.data.meshes.new(name))
    kit.objects.link(o)
    o.parent=base.parent
    o.parent_type=base.parent_type
    o.parent_bone=base.parent_bone
    bpy.context.view_layer.update()
    return replace(o,v,f,m,**kwargs)

def grid(fn,w,h):
    v=[fn(2*j/(w-1)-1,i/(h-1)) for i in range(h) for j in range(w)]
    f=[(a,a+1,a+w+1,a+w) for i in range(h-1) for j in range(w-1) for a in [i*w+j]]
    return v,f

def strap(name,base,points,width,m):
    v=[];f=[]
    for i,p in enumerate(points):
        p=Vector(p)
        d=(Vector(points[min(i+1,len(points)-1)])-Vector(points[max(0,i-1)])).normalized()
        side=Vector((d.z,0,-d.x)).normalized()*width*.5
        v.extend((tuple(p-side),tuple(p+side)))
        if i:f.append((2*i-2,2*i-1,2*i+1,2*i))
    mesh(name,base,v,f,m,solid=.007,soft=.0015,color=.22)

def eye(name,base,q,levels,m,closed=False):
    v=[];f=[];n=28
    for depth,w,h in levels:
        for i in range(n):
            a=i*tau/n;x=w*cos(a)
            v.append((q*.057+x,-.133-depth+q*.29*x,1.733+h*sin(a)+q*.16*x))
    for j in range(len(levels) if closed else len(levels)-1):
        nxt=(j+1)%len(levels)
        for i in range(n):
            k=(i+1)%n
            f.append((j*n+i,j*n+k,nxt*n+k,nxt*n+i))
    if not closed:f.append(tuple(range(len(v)-n,len(v))))
    mesh(name,base,v,f,m,color=.12)

omit('Sloped brow guard','Saturated narrow face strip','Obsidian visor cavity','Helmet side comms',
     'Side comms fastener','Ceramic breathing slot','Respirator canister','Ceramic lower respirator',
     'Armoured status bar','Back cell gauge','Deep rear heat vane','Radiator shoulder flange',
     'Recessed cooling face','Left cooling flask','Right cooling flask','Tapered rear radiator cowl',
     'Bronze undertorso nameplate','Torso latch','Rib reinforcement','Cross-body webbing')
head=find('Faceted hard-shell helmet','head')
profile(head,[(0,-.013,1.584,.070,.072),(0,-.022,1.616,.090,.083),(0,-.017,1.663,.111,.102),
 (0,-.012,1.719,.123,.114),(0,.001,1.766,.127,.131),(0,.010,1.811,.111,.117),
 (0,.014,1.844,.078,.091),(0,.014,1.862,.026,.039)],cloth,n=32,fold=.004,soft=0)
# Raked peak is a continuous saddle rather than a box pasted onto the head.
v,f=grid(lambda u,t:(.131*u,-.143+.059*u*u+.066*t,1.781+.024*t+.040*(1-u*u)),25,8)
mesh('Swept enamel courier brow',head,v,f,enamel,solid=.012,soft=.003,color=.45)
for q in (-1,1):
    eye('Turned bronze goggle rim',head,q,[(.001,.050,.034),(.020,.056,.037),(.033,.052,.032),
       (.032,.040,.023),(.025,.039,.022),(.009,.042,.029)],brass,True)
    eye('Recessed smoked optical glass',head,q,[(.025,.040,.023),(.028,.039,.022),
       (.032,.020,.012),(.033,.004,.003)],glass)
strap('Leather bridge',head,[(-.025,-.145,1.728),(0,-.160,1.738),(.025,-.145,1.728)],.016,leather)
profile(find('Sealed collar','chest'),[(0,-.004,1.450,.141,.119),(0,-.010,1.487,.148,.128),
 (0,-.008,1.528,.138,.128),(0,-.007,1.573,.111,.102),(0,-.012,1.610,.098,.100)],signal,n=32,fold=.010,soft=0)
torso=find('Moulded canvas jacket','chest')
profile(torso,[(0,.008,1.002,.176,.118),(0,.002,1.085,.184,.124),(0,.013,1.203,.215,.143),
 (0,.017,1.317,.228,.143),(0,.020,1.415,.208,.133),(0,.018,1.487,.173,.111)],cloth,n=36,fold=.008,soft=0)
bib=find('Petrol overlapping chest plates','chest')
v,f=grid(lambda u,t:(.167*u*(.75+.25*sin(pi*t)),-.166+.052*u*u-.033*sin(pi*t),1.135+.318*t+.02*u),21,11)
replace(bib,v,f,steel,solid=.011,soft=.003,color=.40)
strap('Diagonal courier sling',torso,[(.164-.340*t,-.212+.059*(2*t-1)**2,1.480-.407*t)
     for t in [i/20 for i in range(21)]],.035,leather)
strap('Sling brass keeper',torso,[(.020,-.214,1.300),(-.012,-.216,1.262)],.043,brass)
pack=find('Waxed canvas coil pack','pack')
profile(pack,[(.036,.152,1.076,.062,.054),(.025,.175,1.117,.117,.072),(.013,.184,1.180,.139,.087),
 (-.009,.189,1.338,.120,.094),(-.019,.186,1.415,.100,.078),(-.023,.151,1.468,.067,.050)],
 leather,n=32,fold=.008,soft=0)
v,f=grid(lambda u,t:(-.012+.114*u,.254+.066*sin(pi*t*.81)-.027*u*u,
   1.446-.226*t+.038*u*u),23,13)
mesh('Turned enamel dispatch case face',pack,v,f,enamel,solid=.013,soft=.003,color=.34)
for q in (-1,1):
    strap('Dispatch case retaining band',pack,[(q*.056-.014,.322-.034*(2*t-1)**2,1.397-.167*t)
          for t in [i/12 for i in range(13)]],.023,leather)
    strap('Small dispatch case brass slip',pack,[(q*.056-.014,.329,1.269),(q*.056-.014,.321,1.230)],.032,brass)
coats=sorted((o for o in kit.objects if o.type=='MESH' and o.name.startswith('Split lower coat')),key=lambda o:o.name)
for o,q in zip(coats,(-1,1),strict=True):
    v,f=grid(lambda u,t:(q*(.106+.030*t+.088*u),.105+.046*t-.046*u*u+.016*sin(5*u+2*t),
           .96-t*(.232 if q<0 else .176)+.027*u*t),21,16)
    replace(o,v,f if q>0 else [x[::-1] for x in f],cloth,color=.34,solid=.007)
for side,q in (('L',-1),('R',1)):
    shoulder=find('Faceted shoulder heat shield','upper_'+side)
    # Bent envelope part, broad on courier's exposed side and shorter on the other.
    a=.103 if q>0 else .077
    v,f=grid(lambda u,t:(q*(.268+.093*t+.073*u),-.007+.111*u,
      1.409+.117*sin(pi*t*.79)-a*u*u+.026*u),25,14)
    replace(shoulder,v,f,enamel if q>0 else brass,solid=.010,soft=.003,color=.45)
    profile(find('Padded shoulder sleeve','upper_'+side),[(q*.363,.012,1.208,.058,.061),
      (q*.349,.010,1.295,.072,.074),(q*.326,.006,1.394,.085,.085),
      (q*.306,.010,1.462,.088,.079)],cloth,n=24,fold=.006,soft=0)
    for name,bone,m in [('Floating shoulder band','upper_',signal),('Canvas forearm','elbow_',cloth),
       ('Overlapping forearm bracer','elbow_',leather),('Split petrol shin cover','knee_',steel),
       ('Bronze knee cap','knee_',brass),('Padded knuckle keeper','hand_',leather)]:
        o=find(name,bone+side);setmat(o,m)
    profile(find('Jointed upper trousers','hip_'+side),[(q*.170,.023,.528,.082,.085),
      (q*.157,.029,.661,.094,.101),(q*.148,.036,.798,.101,.106),(q*.139,.026,.903,.102,.103)],
      cloth,n=26,fold=.008,soft=0)
    profile(find('Armoured lower leg','knee_'+side),[(q*.174,-.005,.158,.064,.074),
      (q*.174,-.004,.251,.072,.081),(q*.174,.001,.382,.084,.085),(q*.172,.008,.533,.079,.083)],
      leather,n=24,fold=.006)
    # Suppress the pre-existing round knee pucks, ball hands, and clipped toy toes.
    k=find('Bronze knee cap','knee_'+side)
    v,f=grid(lambda u,t:(q*.172+.063*u*(.65+.35*sin(pi*t)),
        -.085-.035*sin(pi*t)+.032*u*u,.45+.134*t+.021*u*u),19,12)
    replace(k,v,f,brass,color=.5,solid=.009,soft=.002)
    glove=find('Leather glove','hand_'+side)
    profile(glove,[(q*.414,-.059,.918,.033,.033),(q*.416,-.061,.939,.047,.044),
       (q*.414,-.061,.967,.052,.054),(q*.405,-.043,1.006,.051,.052),
       (q*.393,-.030,1.040,.044,.046)],leather,n=28,fold=.006,soft=0)
    v,f=grid(lambda u,t:(q*.411+.047*u*(.70+.30*sin(pi*t)),
        -.107-.013*sin(pi*t)+.021*u*u,.940+.065*t-.010*u*q),17,10)
    replace(find('Padded knuckle keeper','hand_'+side),v,f,steel,color=.3,solid=.005,soft=.002)
    # Four molded seams communicate a closed glove at gameplay distance.
    for finger in range(4):
        x=q*.414+(finger-1.5)*.021
        strap('Sewn finger fold',glove,[(x,-.101,.927),(x,-.112,.937),(x,-.110,.946)],.004,brass)
    profile(find('Safety bronze toe','boot_'+side),[(q*.175,-.180,.066,.052,.044),
       (q*.175,-.190,.083,.065,.057),(q*.175,-.185,.104,.065,.055),
       (q*.175,-.162,.139,.048,.037)],steel,n=26,soft=.002)
    # Shape the short shin shell to follow the boot taper.
    v,f=grid(lambda u,t:(q*.174+.061*u*(.82+.18*t),-.079-.023*sin(pi*t)+.038*u*u,
          .159+.233*t+.016*u*q),21,14)
    replace(find('Split petrol shin cover','knee_'+side),v,f,steel,color=.62,solid=.009,soft=.002)
profile(find('Waisted utility breeches','pelvis'),[(0,.023,.822,.172,.104),(0,.021,.869,.205,.116),
 (0,.014,.935,.212,.128),(0,.008,.990,.182,.118)],cloth,n=32,fold=.009,soft=0)
# Neck treatment reads as folded cloth, not a single inflated collar.
collar=find('Sealed collar','chest')
profile(collar,[(0,-.002,1.467,.125,.109),(0,-.014,1.482,.138,.122),
 (0,-.014,1.503,.139,.136),(0,-.011,1.521,.127,.136),(0,-.009,1.536,.134,.120),
 (0,-.007,1.553,.118,.117),(0,-.013,1.574,.113,.107),(0,-.016,1.597,.104,.095)],
 signal,n=36,fold=.011,soft=0)
for k in range(2):
    v,f=grid(lambda u,t:(.10*u,-.134+.061*u*u-.009*sin(pi*t),
         1.495+.043*k+.022*t+.023*u-.018*u*u),21,7)
    mesh('Turned scarf fold',collar,v,f,signal,solid=.005,color=.58)
