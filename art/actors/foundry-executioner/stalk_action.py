"""Bake one slow, distance-keyed stalk cycle on the same Executioner.

The torso has no baked horizontal travel. A driver advances this clip by
real travel distance; straight constant-speed motion then cancels the
linear foot movement during each stance interval.
"""
import bpy,math,json,sys
from pathlib import Path
from mathutils import Euler, Matrix, Vector

sc=bpy.context.scene;sc.frame_set(1)
col=bpy.data.collections['Executioner | Editable Form']
rig=col.objects['Executioner | pose skeleton']
assert len(rig.data.bones)==34 and sc.get('executioner_gloves')
pb=rig.pose.bones
rest={b.name:b.matrix_local.copy() for b in rig.data.bones}
joint={n:m.translation.copy() for n,m in rest.items()}
attack=rig.animation_data.action
assert attack.name=='Executioner Planted Strike and Return'
attack.use_fake_user=True
rig.animation_data.action=bpy.data.actions.new('Executioner Stalk')
walk=rig.animation_data.action
cycle=36;stride=1.152;stance=.60
tau=2*math.pi

def aim(n,a,b):
    qr=rest[n].to_quaternion()
    d=(qr@Vector((0,1,0))).rotation_difference((b-a).normalized())
    pb[n].matrix=Matrix.Translation(a)@(d@qr).to_matrix().to_4x4()

def orient(n,x,y,z):
    pb[n].rotation_quaternion=Euler(tuple(math.radians(t) for t in (x,y,z)),'XYZ').to_quaternion()

def leg(side, phase):
    n,k,end=[q+'.'+side for q in ['thigh','shin','foot']]
    a=pb[n].head.copy()
    base=joint[end]
    y=.002
    dist=stride*stance
    lift=0
    if phase<=stance:
       y+=dist*(phase/stance-.5)
    else:
       u=(phase-stance)/(1-stance)
       # Cubic Hermite return matching the planted conveyor velocity at
       # both ends. The small overshoot rounds off toe-off and landing.
       t2=u*u;t3=t2*u
       dy=stride*(1-stance)
       y+=(2*t3-3*t2+1)*dist*.5+(t3-2*t2+u)*dy+(-2*t3+3*t2)*-dist*.5+(t3-t2)*dy
       lift=.117*math.sin(math.pi*u)**2
    target=Vector((base.x,y,base.z+lift))
    off=target-a;l1=(joint[k]-joint[n]).length;l2=(base-joint[k]).length
    d=min(off.length,l1+l2-.0001)
    q=off.normalized();pole=Vector((-.036 if side=='L' else .036,-.34,-.03));pole-=q*q.dot(pole)
    m=(l1*l1-l2*l2+d*d)/(2*d)
    knee=a+q*m+pole.normalized()*math.sqrt(max(0,l1*l1-m*m))
    b=a+q*d
    aim(n,a,knee);bpy.context.view_layer.update()
    aim(k,knee,b);bpy.context.view_layer.update()
    pb[end].matrix=Matrix.Translation(b)@rest[end].to_quaternion().to_matrix().to_4x4()
    bpy.context.view_layer.update()
    return dict(phase=phase,stance=phase<=stance,foot=list(pb[end].head),expected=list(target))

rows=[]
for i in range(cycle+1):
    f=i+1;x=i/cycle;motion=math.cos(tau*x)
    sc.frame_set(f)
    for b in pb:
        b.rotation_mode='QUATERNION';b.location=(0,0,0);b.rotation_quaternion=(1,0,0,0);b.scale=(1,1,1)
    bpy.context.view_layer.update()
    root=Vector((.028*math.sin(tau*(x+.07)),0,-.081+.013*math.cos(2*tau*(x+.10))))
    pb['root'].location=rest['root'].to_3x3().inverted()@root
    orient('pelvis',4,5*motion,2*math.sin(tau*x));orient('spine',-3,-4*motion,0)
    orient('chest',-4,-7*motion,-2*math.sin(tau*x));orient('head',4,3*motion,2*math.sin(tau*x))
    for side,sign in [('R',1),('L',-1)]:
        orient('upper_arm.'+side,4*sign,3,12*motion*sign-4)
        orient('forearm.'+side,0,0,-7+4*motion*sign)
        orient('hand.'+side,2,0,-2)
        for j in range(4):orient('finger_'+str(j)+'.'+side,-18,0,0)
        orient('apron.'+side,3*motion*sign,0,1.5)
        orient('mantle.'+side,4*motion*sign,0,0)
    bpy.context.view_layer.update()
    # Lift the loose left apron away from the leading knee late in swing,
    # pivoting at the belt instead of translating the attachment.
    cloth=pb['apron.L'];xf=cloth.matrix.copy()
    local=((x-.37+.5)%1)-.5
    q=Matrix.Rotation(-math.radians(17)*math.exp(-(local/.115)**2),3,'X')
    cloth.matrix=Matrix.Translation(xf.translation)@(q@xf.to_3x3()).to_4x4()
    bpy.context.view_layer.update()
    row=dict(frame=f,translateY=-stride*x,feet={s:leg(s,(x+offset)%1) for s,offset in [('R',0),('L',.5)]})
    rows.append(row)
    for b in pb:
        b.keyframe_insert(data_path='location',frame=f,group=b.name)
        b.keyframe_insert(data_path='rotation_quaternion',frame=f,group=b.name)
for curve in walk.fcurves:
    for p in curve.keyframe_points:p.interpolation='LINEAR'
walk.use_fake_user=True
t=rig.animation_data.nla_tracks.new();t.name='Executioner Stalk'
strip=t.strips.new(walk.name,1,walk);t.mute=True
rig.animation_data.action=attack
sc.frame_set(1)
out=Path(sys.argv[sys.argv.index('--')+1]);out.parent.mkdir(parents=True,exist_ok=True)
sc['executioner_stalk_stride']=stride
(out.parent/'stalk-samples.json').write_text(json.dumps(dict(stride=stride,fps=30,samples=rows),indent=2)+'\n')
bpy.ops.wm.save_as_mainfile(filepath=str(out),compress=True)
