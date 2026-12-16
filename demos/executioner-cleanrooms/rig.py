"""Shared Forge Yard action format. Each cleanroom supplies its own mesh and rest joints."""
import math
from pathlib import Path
import bpy
from mathutils import Vector, Matrix, Quaternion

PARENTS={'root':None,'pelvis':'root','chest':'pelvis','neck':'chest','head':'neck',
 'upperL':'chest','foreL':'upperL','handL':'foreL','upperR':'chest','foreR':'upperR','handR':'foreR',
 'thighL':'pelvis','shinL':'thighL','footL':'shinL','thighR':'pelvis','shinR':'thighR','footR':'shinR',
 'apron':'pelvis'}
SUCCESSOR={'upperL':'foreL','foreL':'handL','upperR':'foreR','foreR':'handR',
 'thighL':'shinL','shinL':'footL','thighR':'shinR','shinR':'footR'}
DEFAULT={
 'root':(0,0,0),'pelvis':(0,0,.98),'chest':(0,0,1.33),
 'neck':(0,0,1.57),'head':(0,-.02,1.71),
 'upperL':(-.22,.01,1.54),'foreL':(-.34,-.02,1.26),'handL':(-.40,-.07,1.02),
 'upperR':(.22,.01,1.54),'foreR':(.34,-.02,1.26),'handR':(.40,-.07,1.02),
 'thighL':(-.11,0,.97),'shinL':(-.15,-.04,.53),'footL':(-.18,.01,.10),
 'thighR':(.11,0,.97),'shinR':(.15,-.04,.53),'footR':(.18,.01,.10),'apron':(0,-.12,1.04)}
CLIPS={
 'Executioner Closed Guard':73,'Executioner Stalk':37,
 'Executioner Planted Strike and Return':91,'Executioner Bellows Break':58,
 'Executioner Hit':10,'Executioner Defeat':40,
 'Executioner Step Turn L':25,'Executioner Step Turn R':25,
}
def smooth(t):
    t=max(0.,min(1.,t))
    return t*t*(3.-2.*t)
def seq(t,keys):
    for (a,x),(b,y) in zip(keys,keys[1:]):
        if t<=b:return x+(y-x)*smooth((t-a)/(b-a))
    return keys[-1][1]

def finish(collection,bindings,anchors,style,output):
    anchors={k:Vector(anchors.get(k,v)) for k,v in DEFAULT.items()}
    style=style or {}
    s=bpy.context.scene
    s.render.fps=30
    if hasattr(collection,'objects') and not collection.users:
        s.collection.children.link(collection)
    bpy.ops.object.select_all(action='DESELECT')
    m=bpy.data.armatures.new('Independent clean-room skeleton')
    r=bpy.data.objects.new('Clean-room actor',m)
    collection.objects.link(r)
    r.select_set(True)
    bpy.context.view_layer.objects.active=r
    bpy.ops.object.mode_set(mode='EDIT')
    for name,parent in PARENTS.items():
        b=m.edit_bones.new(name);b.head=anchors[name]
        b.tail=anchors[SUCCESSOR[name]] if name in SUCCESSOR else anchors[name]+Vector((0,0,.13))
        if parent:b.parent=m.edit_bones[parent]
    bpy.ops.object.mode_set(mode='OBJECT')
    for obj,name in bindings:
        if isinstance(obj,str):obj=collection.objects[obj]
        matrix=obj.matrix_world.copy();obj.parent=r;obj.parent_type='BONE';obj.parent_bone=name
        bpy.context.view_layer.update();obj.matrix_world=matrix
    ground_geometry=[]
    if style.get('staged_reaction',False):
        import numpy as np
        for obj,_ in bindings:
            if isinstance(obj,str):obj=collection.objects[obj]
            if obj.type!='MESH' or not obj.data.vertices:continue
            xyz=np.empty(len(obj.data.vertices)*3,dtype=np.float32)
            obj.data.vertices.foreach_get('co',xyz)
            ground_geometry.append((obj,xyz.reshape(-1,3)))
    feet_sole={}
    if style.get('grounded_stalk_roll',False):
        for sd in 'LR':
            name='foot'+sd
            points=[]
            for obj,binding in bindings:
                if binding!=name:continue
                if isinstance(obj,str):obj=collection.objects[obj]
                if obj.type=='MESH':
                    points.extend(obj.matrix_world@v.co for v in obj.data.vertices)
            floor=min(v.z for v in points)
            sole=[v for v in points if v.z<=floor+.008]
            heel=max(sole,key=lambda v:v.y)
            toe=min(sole,key=lambda v:v.y)
            feet_sole[sd]=(heel-anchors[name],toe-anchors[name])
    r.animation_data_create()
    pose=r.pose.bones
    matrices={b.name:b.matrix_local.copy() for b in m.bones}
    rests={n:q.to_quaternion() for n,q in matrices.items()}
    native={n:q.inverted() for n,q in rests.items()}
    def update():bpy.context.view_layer.update()
    def rotate(n,axis,ang):
        pose[n].rotation_quaternion=Quaternion(native[n]@Vector(axis),math.radians(ang))
    def translate(n,p):
        pose[n].location=matrices[n].to_3x3().inverted()@Vector(p)
    def aim(n,base,tip):
        q=rests[n]
        dq=(q@Vector((0,1,0))).rotation_difference((tip-base).normalized())
        pose[n].matrix=Matrix.Translation(base)@(dq@q).to_matrix().to_4x4()
    def limb(up,lo,end,target,pole,plant=False,foot_pitch=0.):
        a=pose[up].head.copy();v=target-a
        if v.length<.01:return
        normal=v.normalized()
        la=(anchors[lo]-anchors[up]).length
        lb=(anchors[end]-anchors[lo]).length
        d=max(abs(la-lb)+.002,min(v.length,la+lb-.0002))
        perpendicular=Vector(pole)-normal*Vector(pole).dot(normal)
        j=(la*la-lb*lb+d*d)/(2*d)
        bend=a+normal*j+perpendicular.normalized()*math.sqrt(max(0.,la*la-j*j))
        tip=a+normal*d
        aim(up,a,bend);update()
        aim(lo,bend,tip);update()
        if plant:
            tilt=Quaternion(Vector((1,0,0)),math.radians(foot_pitch)) if foot_pitch else None
            q=tilt@rests[end] if tilt is not None else rests[end]
            pose[end].matrix=Matrix.Translation(tip)@q.to_matrix().to_4x4()
        else:
            aim(end,tip,tip+(tip-bend).normalized())
        update()

    all_actions=[]
    for name,frames in CLIPS.items():
        act=bpy.data.actions.new(name);act.use_fake_user=True
        r.animation_data.action=act
        for f in range(1,frames+1):
            s.frame_set(f)
            for bone in pose:
                bone.rotation_mode='QUATERNION'
                bone.location=(0,0,0)
                bone.rotation_quaternion=(1,0,0,0)
                bone.scale=(1,1,1)
            t=(f-1)/(frames-1)
            phase=t*math.tau
            lowered=.028
            sway=0.
            advance=0.
            tilt=0.
            head=0.
            head_yaw=0.
            torsion=0.
            apron_clearance=0.
            left,right=anchors['handL'].copy(),anchors['handR'].copy()
            left+=Vector((.066,-.157,.192*float(style.get('guard',1))))
            right+=Vector((-.035,-.074,.104))
            feet={k:anchors['foot'+k].copy() for k in 'LR'}
            foot_pitch={k:0. for k in 'LR'}
            weighted=bool(style.get('weighted_stance',False))
            if name=='Executioner Stalk':
                lowered=.071+.012*math.cos(phase*2)
                sway=.020*math.sin(phase)
                torsion=8.*math.cos(phase)*float(style.get('stride',1))
                left.y-=.045+.045*math.sin(phase)
                right.y+=.08*math.sin(phase)
                for sd,offset in [('L',.5),('R',0.)]:
                    q=(t+offset)%1
                    grounded=bool(style.get('grounded_stalk_roll',False))
                    # Move the planted shoe backward by the same distance
                    # the actual Forge Yard locomotion clock advances.
                    span=(.58*1.152*.5) if grounded else .316
                    if q<=.58:feet[sd].y+=span*(2*q/.58-1)
                    else:
                        k=(q-.58)/.42
                        feet[sd].y+=span*(1-2*smooth(k));feet[sd].z+=.106*math.sin(math.pi*k)**2
                    if grounded:
                        heel,toe=feet_sole[sd]
                        if q<=.58:
                            u=q/.58
                            pitch=seq(u,[(0,-7),(.18,0),(.63,0),(.82,2.2),(1,8.5)])
                            pivot=heel if pitch<=0 else toe
                        else:
                            u=(q-.58)/.42
                            pitch=seq(u,[(0,8.5),(.28,2.5),(.68,-3.5),(1,-7)])
                            pivot=toe.lerp(heel,smooth(u))
                        foot_pitch[sd]=pitch
                        roll=Quaternion(Vector((1,0,0)),math.radians(pitch))
                        feet[sd]+=pivot-roll@pivot
            elif name=='Executioner Planted Strike and Return':
                load=seq(f,[(1,0),(15,.45),(29,1),(39,.18),(61,0),(91,0)])
                swing=seq(f,[(1,0),(28,0),(35,.18),(41,1),(51,.76),(73,.10),(91,0)])
                force=float(style.get('force',1))
                lowered=.049+.084*swing
                advance=.19*swing
                tilt=17*swing-7*load
                torsion=-17*load+25*swing
                right=right.lerp(Vector((anchors['handR'].x+.15,.046,1.51)),load)
                right=right.lerp(Vector((.27,-.79*force,1.22)),swing)
                feet['R'].y-=.28*seq(f,[(1,0),(34,0),(41,1),(65,1),(91,0)])
            elif name=='Executioner Bellows Break':
                raise_=seq(f,[(1,0),(15,.42),(32,1),(36,.76),(39,0),(58,0)])
                press=seq(f,[(1,0),(33,0),(37,1),(43,.80),(58,0)])
                lowered=.037+.08*raise_+.275*press
                advance=.08*press
                tilt=25*press-8*raise_
                head=-10*press
                left=left.lerp(Vector((-.32,-.26,1.56)),raise_).lerp(Vector((-.35,-.45,.66)),press)
                right=right.lerp(Vector((.43,-.15,1.72)),raise_).lerp(Vector((.30,-.61,.60)),press)
            elif name=='Executioner Defeat':
                p=seq(t,[(0,0),(.23,.13),(.56,.64),(1,1)])
                rotate('root',(1,0,0),-76*p)
                translate('root',(0,.16*p,.13*p))
                rotate('chest',(1,0,0),-9*p)
                rotate('upperL',(0,0,1),-27*p)
                rotate('upperR',(0,0,1),24*p)
                rotate('shinL',(1,0,0),-24*p)
            elif name=='Executioner Hit':
                p=math.sin(math.pi*t)
                advance=-.064*p;tilt=-14*p;head=-9*p;torsion=-11*p
            elif name.startswith('Executioner Step Turn'):
                sign=1 if name.endswith('R') else -1
                rotate('root',(0,0,1),90*sign*smooth(t))
                rturn=Quaternion(Vector((0,0,1)),math.radians(90*sign*smooth(t)))
                feet['L']=rturn@feet['L'];feet['R']=rturn@feet['R']
                feet['L'].z+=max(0,math.sin(2*math.pi*t))*.075
                feet['R'].z+=max(0,-math.sin(2*math.pi*t))*.075
                left=rturn@left;right=rturn@right
                if style.get('lead_step_turn',False):
                    # Spot the flanking player with the visor, then let the
                    # heavy steel shoulder lag the planted, unmodified step.
                    look=seq(t,[(0,0),(.13,.49),(.31,1),(.53,.80),(.83,.23),(1,0)])
                    lag=seq(t,[(0,0),(.14,.22),(.35,.89),(.57,1),(.84,.27),(1,0)])
                    torsion=-12*sign*lag
                    head_yaw=sign*(25*look+10*lag)
                    head=-5*look
                    tilt=4*lag
            else:
                lowered=.04+.008*math.sin(phase)
                sway=.009*math.sin(phase)
                head=2.7*math.sin(phase)
            if weighted and name=='Executioner Closed Guard':
                # The joint anchors themselves do not change. Set opposing planted
                # feet, put the hips behind the lead heel, and bring the iron fists
                # back inside the silhouette rather than flaring both elbows.
                inhale=math.sin(phase)
                lowered=.112+.009*inhale
                sway=.018+.008*inhale
                advance=.040+.006*inhale
                tilt=10.8+1.9*inhale
                head=-8.6+1.8*math.sin(phase+.55)
                torsion=8.1+1.1*inhale
                feet['L']+=Vector((.018,-.149,0))
                feet['R']+=Vector((-.026,.101,0))
                left=Vector((.295,-.272-.012*inhale,1.346+.012*inhale))
                right=Vector((-.225,-.197+.010*inhale,1.282+.008*inhale))
            elif weighted and name=='Executioner Stalk':
                # Match the new resting guard while retaining the gait's native
                # stride, loop period and feet. The head stays on the player.
                tilt+=7.4;head-=5.7;lowered+=.022
                left=Vector((.311,-.237-.046*math.sin(phase),1.272+.025*math.cos(phase)))
                right=Vector((-.256,-.175+.051*math.sin(phase),1.231-.022*math.cos(phase)))
                if style.get('carried_furnace_guard',False):
                    # Open the elbows only on pursuit. The existing idle,
                    # ordinary guard and strike targets are independent.
                    stride=math.sin(phase);rock=math.cos(phase)
                    left=Vector((.345+.014*rock,-.207-.060*stride,1.221+.031*rock))
                    right=Vector((-.285-.011*rock,-.153+.081*stride,1.179-.024*rock))
                    if style.get('tall_furnace_walk',False):
                        # Stand taller for an unhurried approach, but keep the
                        # live floor targets, planted foot clock and combat clips.
                        lowered-=.042
                        tilt-=5.5
                        head+=2.4
                        left.x+=.012;right.x-=.008
                        left.y+=.027;right.y+=.016
                    if style.get('open_hand_advance',False):
                        # Distinct resting silhouettes: the covered hand leads
                        # high and comes off line with the foot plant; the iron
                        # hand hangs under the shoulder. Keep the stride, root
                        # path and foot targets of the existing planted loop.
                        torsion-=14.8
                        head_yaw=10.1-2.1*rock
                        sway-=.013
                        left=Vector((.353+.011*rock,-.104-.055*stride,1.133+.028*rock))
                        right=Vector((-.357-.012*rock,-.265+.048*stride,1.389-.036*rock))
                        if style.get('display_leading_palm',False):
                            # Carry the hand visibly beyond the drape and turn
                            # the wrist up, rather than presenting end-on fingers.
                            right.x-=.057+.009*rock
                            right.y-=.025
                            right.z+=.057+.014*stride
                        if style.get('unloaded_furnace_arm',False):
                            # Let the inactive arm hang clear of the hip. Its
                            # brief counter-swing follows the existing feet;
                            # the guard and strike keys are not touched.
                            left=Vector((.367+.017*rock,-.018-.066*stride,1.062+.018*rock))
            if weighted and style.get('staged_impact',False):
                lead=Vector((.295,-.272,1.346))
                rear=Vector((-.225,-.197,1.282))
                if name=='Executioner Planted Strike and Return':
                    # The rear shoulder loads before release; the lead glove masks
                    # the chest. The rear boot only moves once the strike is active.
                    brace=seq(f,[(1,0),(14,.58),(29,1),(40,.08),(49,0),(91,0)])
                    hit=seq(f,[(1,0),(31,0),(37,.25),(41,1),(47,.82),(61,.25),(80,0),(91,0)])
                    step=seq(f,[(1,0),(34,0),(40,.66),(43,1),(61,1),(83,0),(91,0)])
                    foot_lift=seq(f,[(1,0),(34,0),(38,1),(43,0),(61,0),(72,.64),(83,0),(91,0)])
                    lowered=.112+.041*brace+.073*hit
                    sway=.018-.091*brace+.057*hit
                    advance=.040-.055*brace+.190*hit
                    tilt=10.8-18*brace+23*hit
                    torsion=8.1-33*brace+29*hit
                    head=-8.6+14*brace-14*hit
                    left=lead.lerp(Vector((.27,-.292,1.43)),brace).lerp(Vector((.320,-.245,1.27)),hit)
                    right=rear.lerp(Vector((-.372,.064,1.52)),brace).lerp(Vector((.21,-.751,1.205)),hit)
                    feet['L']+=Vector((.018,-.149,0))
                    feet['R']+=Vector((-.026,.101-.252*step,.088*foot_lift))
                    # Swing the lower cloth forward around its sewn belt edge;
                    # translation here would make the waistband appear to float.
                    apron_clearance=8.0*brace+20.0*hit+9.0*step
                elif name=='Executioner Bellows Break':
                    # Make the telegraph an expansion, then drop into a signed,
                    # readable impact pose. End back in the same low guard pose.
                    opens=seq(f,[(1,0),(13,.36),(25,.84),(32,1),(35,.87),(39,0),(58,0)])
                    drop=seq(f,[(1,0),(33,0),(36,.78),(38,1),(44,.74),(53,.15),(58,0)])
                    stance=seq(f,[(1,0),(15,.62),(28,1),(45,1),(58,0)])
                    lowered=.112+.077*opens+.200*drop
                    sway=.018+.040*opens-.018*drop
                    advance=.040-.041*opens+.126*drop
                    tilt=10.8-17*opens+26*drop
                    torsion=8.1-15*opens+4*drop
                    head=-8.6+15*opens-16*drop
                    left=lead.lerp(Vector((.492,-.078,1.67)),opens).lerp(Vector((.302,-.482,.75)),drop)
                    right=rear.lerp(Vector((-.454,-.108,1.73)),opens).lerp(Vector((-.244,-.539,.72)),drop)
                    feet['L']+=Vector((.018+.036*stance,-.149-.056*stance,.029*math.sin(math.pi*stance)))
                    feet['R']+=Vector((-.026-.035*stance,.101+.023*stance,0))
                    if style.get('sided_bellows',False):
                        # A high iron bracer and a low red-side counterweight
                        # make the wider attack read differently from a punch.
                        wind=seq(f,[(1,0),(9,.13),(21,.75),(32,1),(36,.82),(41,0),(58,0)])
                        cast=seq(f,[(1,0),(34,0),(38,1),(44,.73),(52,.14),(58,0)])
                        left=lead.lerp(Vector((.472,-.095,1.778)),wind).lerp(Vector((.396,-.486,.798)),drop)
                        right=rear.lerp(Vector((-.418,-.106,1.145)),wind).lerp(Vector((-.514,-.402,.806)),cast)
                        if style.get('bellows_settle_return',False):
                            # After release the heavy bracer sinks behind the
                            # chest line. Keep the soft glove on its original return, with
                            # the mask dipping once before it meets the guard.
                            # The opening, release, planted feet and root stay
                            # exactly in the previous authored motion.
                            brake=seq(f,[(1,0),(41,0),(45,.58),(49,1),(53,.72),(58,0)])
                            catch=seq(f,[(1,0),(42,0),(47,.55),(51,1),(55,.66),(58,0)])
                            left+=Vector((.014,.124,-.039))*brake
                            head-=8.4*brake
                            head_yaw=-6.1*brake+2.7*catch
                    apron_clearance=9.0*stance+7.0*opens+21.0*drop
            if weighted and style.get('staged_reaction',False):
                if name=='Executioner Hit':
                    # The blow drives the near shoulder back first. Let the
                    # hips catch it and get both fists back into guard last.
                    force=seq(t,[(0,0),(.23,1),(.48,.74),(.79,.12),(1,0)])
                    catch=seq(t,[(0,0),(.12,0),(.52,1),(.77,.60),(1,0)])
                    lowered=.112+.074*catch
                    sway=.018-.074*force+.038*catch
                    advance=.040-.141*force+.021*catch
                    tilt=10.8-28*force+8*catch
                    head=-8.6-10*force+16*catch
                    torsion=8.1-19*force
                    feet['L']+=Vector((.018,-.149,0))
                    feet['R']+=Vector((-.026,.101,0))
                    left=Vector((.295,-.272,1.346)).lerp(Vector((.306,-.175,1.425)),force)
                    right=Vector((-.225,-.197,1.282)).lerp(Vector((-.329,-.115,1.178)),force)
                    apron_clearance=9.5*catch
                elif name=='Executioner Defeat':
                    # Read the loss of balance in three beats: the knee stalls,
                    # the top-heavy plate tips, and the bracing arm folds late.
                    buckle=seq(t,[(0,0),(.21,.85),(.38,1),(.62,.22),(.77,0),(1,0)])
                    topple=seq(t,[(0,0),(.17,.02),(.36,.13),(.61,.71),(.82,1),(1,1)])
                    settle=seq(t,[(0,0),(.53,0),(.69,.75),(.83,1),(1,1)])
                    rotate('root',(1,0,0),-86*topple-8*settle)
                    pose['root'].rotation_quaternion=pose['root'].rotation_quaternion@Quaternion(native['root']@Vector((0,1,0)),math.radians(-9*settle+5*buckle))
                    reaction_root=(-.135*topple,.183*topple,.132*topple-.093*buckle)
                    translate('root',reaction_root)
                    rotate('chest',(1,0,0),11*buckle-6*settle)
                    rotate('head',(1,0,0),-7*buckle+14*settle)
                    rotate('upperL',(0,0,1),-14*buckle-23*settle)
                    rotate('upperR',(0,0,1),22*buckle+11*settle)
                    rotate('foreL',(1,0,0),39*buckle+8*settle)
                    rotate('shinL',(1,0,0),-24*topple-19*buckle)
                    rotate('shinR',(1,0,0),-15*buckle+12*settle)
                    rotate('apron',(1,0,0),-18*buckle+5*settle)
                    if style.get('heavy_settle',False):
                        # Knees unfold at different times. Let the boots and open
                        # palms settle after the plate makes contact, not above it.
                        heels=seq(t,[(0,0),(.60,0),(.81,.69),(.96,1),(1,1)])
                        release=seq(t,[(0,0),(.58,0),(.78,.7),(.96,1),(1,1)])
                        rotate('thighL',(1,0,0),14*heels)
                        rotate('thighR',(1,0,0),13*heels)
                        rotate('shinL',(1,0,0),16*heels)
                        rotate('shinR',(1,0,0),5*heels)
                        rotate('footL',(1,0,0),16*heels)
                        rotate('footR',(1,0,0),9*heels)
                        rotate('upperL',(1,0,0),19*release)
                        rotate('upperR',(1,0,0),22*release)
                        rotate('foreL',(1,0,0),48*release)
                        rotate('foreR',(1,0,0),48*release)
            if style.get('settled_front_drape',False):
                # As each knee comes forward, move the drape at its belt
                # anchor, not the knee or the attack. Wrap the curve at the
                # cycle seam so it cannot pop between loops.
                if name=='Executioner Stalk':
                    apron_clearance+=seq(t,[(0,19),(.08,15),(.16,5),(.27,3),(.36,18),(.42,21),(.52,15),(.61,8),(.70,2),(.75,4),(.81,18),(.88,27),(.96,22),(1,19)])
                elif name=='Executioner Hit':
                    apron_clearance+=10*math.sin(math.pi*t)
                elif name=='Executioner Planted Strike and Return':
                    # Keep the cloth clear while the rear knee returns
                    # under the belt, after the punch and its damage window.
                    apron_clearance+=seq(t,[(0,0),(.64,0),(.70,11),(.76,20),(.81,19),(.86,10),(.91,0),(1,0)])
            if name!='Executioner Defeat':
                translate('pelvis',(sway,-advance,-lowered))
                rotate('chest',(1,0,0),tilt)
                if torsion:
                    pose['chest'].rotation_quaternion=pose['chest'].rotation_quaternion@Quaternion(native['chest']@Vector((0,0,1)),math.radians(torsion))
                rotate('head',(1,0,0),head)
                if head_yaw:
                    pose['head'].rotation_quaternion=pose['head'].rotation_quaternion@Quaternion(native['head']@Vector((0,0,1)),math.radians(head_yaw))
                rotate('apron',(1,0,0),-3*math.sin(phase)-advance*24.-apron_clearance)
                update()
                for sd,q in feet.items():
                    limb('thigh'+sd,'shin'+sd,'foot'+sd,q,(-.045 if sd=='L' else .045,-.39,.01),True,foot_pitch[sd])
                lowered_arm=name=='Executioner Stalk' and style.get('unloaded_furnace_arm',False)
                limb('upperL','foreL','handL',left,(.19,.13,-.31) if lowered_arm else (-.25,.04,-.38))
                displayed=name=='Executioner Stalk' and style.get('display_leading_palm',False)
                limb('upperR','foreR','handR',right,(.32,.05,-.47) if displayed else (.31,.07,-.37))
                if lowered_arm:
                    relaxed=pose['handL']; h=relaxed.head.copy();fore=pose['foreL'].head.copy()
                    q=relaxed.matrix.to_quaternion()
                    direction=(h-fore).normalized().lerp(Vector((.21,-.10,-.97)).normalized(),.79).normalized()
                    digits=(q@(native['handL']@Vector((0.,-.39,-.92)))).normalized()
                    rotation=digits.rotation_difference(direction)
                    twist=Quaternion(direction,math.radians(10.+7.*math.sin(phase)))
                    relaxed.matrix=Matrix.Translation(h)@(twist@rotation@q).to_matrix().to_4x4()
                    update()
                if displayed:
                    palm=pose['handR']; h=palm.head.copy();fore=pose['foreR'].head.copy()
                    fore_axis=(h-fore).normalized()
                    lift=Vector((-.14,-.42,.895)).normalized()
                    directed=fore_axis.lerp(lift,.73).normalized()
                    palm_q=palm.matrix.to_quaternion()
                    # The terminal hand bone points UP in bind space while
                    # the sculpted fingers run DOWN from the cuff. Align
                    # the actual digit axis, not the terminal bone's Y axis.
                    digits=native['handR']@Vector((0.,-.39,-.92))
                    seen=(palm_q@digits).normalized()
                    turn=seen.rotation_difference(directed)
                    twist=Quaternion(directed,math.radians(-14.+5.*math.sin(phase)))
                    palm.matrix=Matrix.Translation(h)@(twist@turn@palm_q).to_matrix().to_4x4()
                    update()
            update()
            if name=='Executioner Defeat' and ground_geometry:
                # Rigid pieces remain in the authored pose; lower or raise the
                # root from actual vertex height so shoulders and boots land
                # on the floor without a hover or a cut-through.
                near=float('inf')
                for obj,xyz in ground_geometry:
                    x,y,z,w=obj.matrix_world[2]
                    near=min(near,float(np.min(x*xyz[:,0]+y*xyz[:,1]+z*xyz[:,2]+w)))
                x,y,z=reaction_root
                translate('root',(x,y,z+max(-.23,min(.38,.004-near))))
                update()
            for bone in pose:
                bone.keyframe_insert(data_path='location',frame=f,group=bone.name)
                bone.keyframe_insert(data_path='rotation_quaternion',frame=f,group=bone.name)
        for curve in act.fcurves:
            for key in curve.keyframe_points:key.interpolation='LINEAR'
        r.animation_data.action=None
        track=r.animation_data.nla_tracks.new()
        track.name=name
        track.strips.new(name,1,act)
        track.mute=True
        all_actions.append(track)
    for t in all_actions:t.mute=False
    bpy.ops.object.select_all(action='DESELECT')
    for obj in collection.objects:
        obj.select_set(True)
    s.frame_set(1)
    dest=Path(output);dest.parent.mkdir(parents=True,exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=str(dest),export_format='GLB',use_selection=True,
         export_apply=True,export_animation_mode='NLA_TRACKS',export_frame_range=False)
    for t in all_actions:t.mute=True
    r.animation_data.action=bpy.data.actions['Executioner Closed Guard']
    s.frame_set(1)
    return r
