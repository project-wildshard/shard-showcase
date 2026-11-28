"""Bake left and right 90-degree two-step turns on the existing rig."""
import bpy,math,json,sys
from mathutils import Matrix,Vector,Euler
from pathlib import Path
s=bpy.context.scene;s.frame_set(1)
c=bpy.data.collections['Executioner | Editable Form']
r=c.objects['Executioner | pose skeleton'];pb=r.pose.bones
primary=r.animation_data.action;primary.use_fake_user=True
frames=25
rest={b.name:b.matrix_local.copy() for b in r.data.bones}
joint={n:v.translation.copy() for n,v in rest.items()}
records={}
def ease(t):
    t=max(0,min(1,t));return t*t*(3-2*t)

def rotation(x,y,z):
    return Euler(tuple(math.radians(t) for t in (x,y,z)),'XYZ').to_quaternion()

def aim(n,a,b,yaw):
    qr=yaw.to_quaternion()@rest[n].to_quaternion()
    d=(qr@Vector((0,1,0))).rotation_difference((b-a).normalized())
    pb[n].matrix=Matrix.Translation(a)@(d@qr).to_matrix().to_4x4()

def leg(side,theta,phase,start,end,yaw):
    n,k,foot=[k+'.'+side for k in ('thigh','shin','foot')]
    u=max(0,min(1,(phase-start)/(end-start)))
    e=ease(u)
    pos=joint[foot]
    target=pos.lerp(Matrix.Rotation(theta,3,'Z')@pos,e)
    target.z+=.12*math.sin(math.pi*u)**2
    a=pb[n].head.copy();off=target-a
    len1=(joint[k]-joint[n]).length;len2=(joint[foot]-joint[k]).length
    d=min(off.length,len1+len2-.0001);axis=off.normalized()
    pole=yaw@Vector((-.05 if side=='L' else .05,-.34,-.027))
    pole-=axis*axis.dot(pole)
    m=(len1*len1-len2*len2+d*d)/(2*d)
    knee=a+axis*m+pole.normalized()*math.sqrt(max(0,len1*len1-m*m))
    b=a+axis*d
    aim(n,a,knee,yaw);bpy.context.view_layer.update()
    aim(k,knee,b,yaw);bpy.context.view_layer.update()
    rot=Matrix.Rotation(theta*e,3,'Z')@rest[foot].to_quaternion().to_matrix()
    pb[foot].matrix=Matrix.Translation(b)@rot.to_4x4()
    bpy.context.view_layer.update()
    return {'head':list(pb[foot].head),'target':list(target),'moving':0<u<1}

for name,sign,first in [('Executioner Step Turn R',1,'R'),('Executioner Step Turn L',-1,'L')]:
    theta=sign*math.pi/2
    r.animation_data.action=bpy.data.actions.new(name);a=r.animation_data.action
    result=[]
    for f in range(1,frames+1):
        p=(f-1)/(frames-1)
        s.frame_set(f)
        for b in pb:
            b.location=(0,0,0);b.rotation_mode='QUATERNION';b.rotation_quaternion=(1,0,0,0);b.scale=(1,1,1)
        e=ease(p)
        lean=math.sin(math.pi*p)**.95
        dz=-.092*lean
        sw=-.034*sign*math.sin(2*math.pi*p)*lean
        yaw=Matrix.Rotation(theta*e,3,'Z')
        pb['root'].matrix=Matrix.Translation(Vector((sw,.017*lean,dz)))@yaw.to_4x4()@rest['root']
        pb['pelvis'].rotation_quaternion=rotation(5*lean,3*sign*lean,-3*sign*lean)
        pb['chest'].rotation_quaternion=rotation(-4*lean,8*sign*lean,2*sign*lean)
        pb['head'].rotation_quaternion=rotation(2*lean,5*lean*sign,-5*lean*sign)
        for sd,hand in [('R',1),('L',-1)]:
            pb['upper_arm.'+sd].rotation_quaternion=rotation(hand*6*lean,2*lean,(-6+3*hand*sign)*lean)
            pb['forearm.'+sd].rotation_quaternion=rotation(5*hand*lean,0,-4*lean)
        bpy.context.view_layer.update()
        steps={sd:leg(sd,theta,p,*((.04,.48) if sd==first else (.52,.96)),yaw) for sd in 'LR'}
        result.append({'frame':f,'phase':p,'angle':theta*e,'feet':steps})
        for b in pb:
            b.keyframe_insert(data_path='location',frame=f,group=b.name)
            b.keyframe_insert(data_path='rotation_quaternion',frame=f,group=b.name)
    for q in a.fcurves:
        for k in q.keyframe_points:k.interpolation='LINEAR'
    a.use_fake_user=True
    tr=r.animation_data.nla_tracks.new();tr.name=name;tr.strips.new(name,1,a);tr.mute=True
    records[name]=result
r.animation_data.action=primary;s.frame_set(1)
out=Path(sys.argv[sys.argv.index('--')+1])
(out.parent/'samples.json').write_text(json.dumps(records,indent=2)+'\n')
bpy.ops.wm.save_as_mainfile(filepath=str(out),compress=True)
