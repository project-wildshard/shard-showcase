"""Author the Executioner's fictional Bellows Break on its existing rig."""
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
    charge=shape(f,[(1,0),(18,.7),(33,1),(37,0),(58,0)])
    plunge=shape(f,[(1,0),(33,0),(37,1),(43,.82),(52,.18),(58,0)])
    # Rock back to collect the move, then drop with planted feet.
    v=Vector((-.021*plunge,.085*charge-.175*plunge,-.067*charge-.415*plunge))
    pb['root'].location=rest['root'].to_3x3().inverted()@v
    orient('pelvis',(7*plunge-5*charge,-6*plunge,3*charge))
    orient('spine',(12*plunge-3*charge,6*plunge,0))
    orient('chest',(19*plunge-7*charge,5*plunge,-7*charge))
    orient('head',(17*plunge-4*charge,-4*plunge,3*charge))
    bpy.context.view_layer.update()
    for sd,sg in [('L',-1),('R',1)]:
        us,fs,hs=[q+'.'+sd for q in ['thigh','shin','foot']]
        at=chain(us,fs,hs,j[hs],(.065*sg,-.37,-.065))
        pb[hs].matrix=Matrix.Translation(at)@rest[hs].to_quaternion().to_matrix().to_4x4()
        bpy.context.view_layer.update()
        ua,fa,ha=[q+'.'+sd for q in ['upper_arm','forearm','hand']]
        target=j[ha].lerp(Vector((sg*.44,-.12,1.68 if sg>0 else 1.54)),charge)
        target=target.lerp(Vector((.22,-.63,.39) if sg>0 else (-.32,-.30,.72)),plunge)
        at=chain(ua,fa,ha,target,(.28*sg,.1,-.26))
        aim(ha,at,at+(at-pb[fa].head).normalized())
        for i in range(4):orient('finger_'+str(i)+'.'+sd,(-24*charge-29*plunge,0,0))
        orient('apron.'+sd,(-28*plunge,0,sg*4*plunge))
        orient('mantle.'+sd,(7*plunge*sg,0,0))
    bpy.context.view_layer.update()
    rows.append({'frame':f,'rightPalm':list(pb['hand.R'].head),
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
