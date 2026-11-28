"""Shape a grounded wind-up and recoil for the existing Bellows Break timing."""
import bpy, math, json, sys
from pathlib import Path
from mathutils import Matrix, Vector, Euler
s=bpy.context.scene;s.frame_set(1)
r=bpy.data.collections['Executioner | Editable Form'].objects['Executioner | pose skeleton']
assert len(r.data.bones)==34
pb=r.pose.bones
rest={b.name:b.matrix_local.copy() for b in r.data.bones}
j={n:m.translation.copy() for n,m in rest.items()}
keep=r.animation_data.action;keep.use_fake_user=True
old=bpy.data.actions.get('Executioner Bellows Break')
assert old is not None and keep!=old
for tr in list(r.animation_data.nla_tracks):
    if any(st.action==old for st in tr.strips):r.animation_data.nla_tracks.remove(tr)
bpy.data.actions.remove(old)
r.animation_data.action=bpy.data.actions.new('Executioner Bellows Break')
act=r.animation_data.action
def shape(f,keys):
    for (a,x),(b,y) in zip(keys,keys[1:]):
        if f<=b:
            t=min(1,max(0,(f-a)/(b-a)));t=t*t*(3-2*t)
            return Vector(x).lerp(Vector(y),t) if isinstance(x,tuple) else x+(y-x)*t
    return Vector(keys[-1][1]) if isinstance(keys[-1][1],tuple) else keys[-1][1]
def orient(name,angles):
    pb[name].rotation_quaternion=Euler(tuple(math.radians(v) for v in angles),'XYZ').to_quaternion()
def aim(n,a,b):
    q=rest[n].to_quaternion()
    d=(q@Vector((0,1,0))).rotation_difference((b-a).normalized())
    pb[n].matrix=Matrix.Translation(a)@(d@q).to_matrix().to_4x4()
def chain(n,k,end,target,pole):
    a=pb[n].head.copy()
    l1=(j[k]-j[n]).length;l2=(j[end]-j[k]).length
    v=target-a;d=min(v.length,l1+l2-.00025);u=v.normalized()
    p=Vector(pole);p-=u*p.dot(u)
    m=(l1*l1-l2*l2+d*d)/(2*d)
    mid=a+u*m+p.normalized()*math.sqrt(max(0,l1*l1-m*m))
    point=a+u*d
    aim(n,a,mid);bpy.context.view_layer.update()
    aim(k,mid,point);bpy.context.view_layer.update()
    return point
rows=[]
for f in range(1,59):
    s.frame_set(f)
    for b in pb:
        b.location=(0,0,0);b.rotation_mode='QUATERNION';b.rotation_quaternion=(1,0,0,0);b.scale=(1,1,1)
    bpy.context.view_layer.update()
    charge=shape(f,[(1,0),(8,.19),(19,.55),(29,.94),(33,1),(37,0),(58,0)])
    plunge=shape(f,[(1,0),(31,0),(33,.065),(37,1),(40,.95),(44,.67),(50,.21),(58,0)])
    anticipation=shape(f,[(1,0),(9,.42),(22,.82),(31,1),(37,0),(58,0)])
    rebound=shape(f,[(1,0),(37,0),(40,.7),(44,.35),(52,0),(58,0)])
    # Rock back to collect the move, then drop with planted feet.
    v=Vector((-.031*plunge+.024*anticipation,.048*charge-.157*plunge,-.114*charge-.392*plunge+.029*rebound))
    pb['root'].location=rest['root'].to_3x3().inverted()@v
    orient('pelvis',(9*plunge+3*charge,-6*plunge,4*charge))
    orient('spine',(13*plunge+6*charge,6*plunge,-2*charge))
    orient('chest',(17*plunge+7*charge-4*rebound,5*plunge,-7*charge))
    orient('head',(12*plunge-6*charge+3*rebound,-4*plunge,5*charge))
    bpy.context.view_layer.update()
    for sd,sg in [('L',-1),('R',1)]:
        us,fs,hs=[q+'.'+sd for q in ['thigh','shin','foot']]
        at=chain(us,fs,hs,j[hs],(.065*sg,-.37,-.065))
        pb[hs].matrix=Matrix.Translation(at)@rest[hs].to_quaternion().to_matrix().to_4x4()
        bpy.context.view_layer.update()
        ua,fa,ha=[q+'.'+sd for q in ['upper_arm','forearm','hand']]
        target=j[ha].lerp(Vector(((.384 if sg>0 else -.24),(-.171 if sg>0 else -.307),(1.69 if sg>0 else 1.41))),charge)
        target=target.lerp(Vector((.25,-.59,.47) if sg>0 else (-.28,-.40,.63)),plunge)
        at=chain(ua,fa,ha,target,(.38*sg,.13,-.23))
        aim(ha,at,at+(at-pb[fa].head).normalized())
        wrist=Euler((math.radians(-10*charge+12*plunge),math.radians((sg*12 if sg>0 else sg*22)*charge),math.radians(sg*6*charge)),'XYZ').to_quaternion()
        pb[ha].rotation_quaternion=pb[ha].rotation_quaternion@wrist
        for i in range(4):orient('finger_'+str(i)+'.'+sd,(-(14 if sg>0 else 29)*charge-18*plunge,0,-sg*(4-i)*charge))
        orient('apron.'+sd,(-28*plunge,0,sg*4*plunge))
        orient('mantle.'+sd,(7*plunge*sg,0,0))
    bpy.context.view_layer.update()
    rows.append({'frame':f,'rightPalm':list(pb['hand.R'].head),'leftPalm':list(pb['hand.L'].head),'hips':list(pb['pelvis'].head),'head':list(pb['head'].head),
                 'feet':{sd:list(pb['foot.'+sd].head) for sd in 'LR'}})
    for b in pb:
        b.keyframe_insert(data_path='location',frame=f,group=b.name)
        b.keyframe_insert(data_path='rotation_quaternion',frame=f,group=b.name)
for fc in act.fcurves:
    for k in fc.keyframe_points:k.interpolation='LINEAR'
act.use_fake_user=True
tr=r.animation_data.nla_tracks.new();tr.name=act.name;tr.strips.new(act.name,1,act);tr.mute=True
r.animation_data.action=keep;s.frame_set(1)
out=Path(sys.argv[sys.argv.index('--')+1])
(out.parent/'bellows-keys.json').write_text(json.dumps(rows,indent=2)+'\n')
bpy.ops.wm.save_as_mainfile(filepath=str(out),compress=True)
