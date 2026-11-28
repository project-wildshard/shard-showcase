"""Add a chest recoil and a low, one-knee collapse to the stalk study."""
import bpy,sys,math,json
from mathutils import Matrix,Vector,Euler
from pathlib import Path
s=bpy.context.scene;s.frame_set(1)
c=bpy.data.collections['Executioner | Editable Form']
r=c.objects['Executioner | pose skeleton'];pb=r.pose.bones
attack=r.animation_data.action;attack.use_fake_user=True
rm={b.name:b.matrix_local.copy() for b in r.data.bones}
joint={n:m.translation.copy() for n,m in rm.items()}

def ramp(p,keys):
    for (a,x),(b,y) in zip(keys,keys[1:]):
        if p<=b:
            t=min(1,max(0,(p-a)/(b-a)));f=t*t*(3-2*t)
            return x+(y-x)*f
    return keys[-1][1]

def orient(n,x,y,z):
    pb[n].rotation_quaternion=Euler(tuple(math.radians(t) for t in (x,y,z)),'XYZ').to_quaternion()

def aim(n,a,b):
    q=rm[n].to_quaternion()
    d=(q@Vector((0,1,0))).rotation_difference((b-a).normalized())
    pb[n].matrix=Matrix.Translation(a)@(d@q).to_matrix().to_4x4()

def leg(side,target,bend):
    a,k,f=[q+'.'+side for q in ['thigh','shin','foot']]
    aa=pb[a].head.copy();l1=(joint[k]-joint[a]).length;l2=(joint[f]-joint[k]).length
    v=target-aa
    d=min(v.length,l1+l2-.0001)
    n=v.normalized();pole=bend-n*n.dot(bend)
    m=(l1*l1-l2*l2+d*d)/(2*d)
    kk=aa+n*m+pole.normalized()*math.sqrt(max(0,l1*l1-m*m))
    ff=aa+n*d
    aim(a,aa,kk);bpy.context.view_layer.update()
    aim(k,kk,ff);bpy.context.view_layer.update()
    pb[f].matrix=Matrix.Translation(ff)@rm[f].to_quaternion().to_matrix().to_4x4()
    bpy.context.view_layer.update()

checks={}
for name,n in [('Executioner Hit',9),('Executioner Defeat',40)]:
    r.animation_data.action=bpy.data.actions.new(name)
    act=r.animation_data.action
    is_hit=n==9
    bounds=[]
    for f in range(1,n+1):
        s.frame_set(f);t=(f-1)/(n-1)
        for b in pb:
            b.location=(0,0,0);b.rotation_mode='QUATERNION';b.rotation_quaternion=(1,0,0,0);b.scale=(1,1,1)
        bpy.context.view_layer.update()
        recoil=ramp(t,[(0,0),(.25,1),(.65,.32),(1,0)]) if is_hit else ramp(t,[(0,0),(.15,1),(.37,.19),(1,0)])
        yield_down=0 if is_hit else ramp(t,[(0,0),(.23,.06),(.64,.88),(.87,1),(1,1)])
        pb['root'].location=rm['root'].to_3x3().inverted()@Vector((-.060*yield_down,
             .071*recoil+.109*yield_down,-.036*recoil-.490*yield_down))
        orient('pelvis',11*yield_down-4*recoil,-8*yield_down,8*recoil)
        orient('spine',15*yield_down-8*recoil,10*recoil,-9*yield_down)
        orient('chest',19*yield_down-12*recoil,-9*recoil,10*yield_down)
        orient('head',38*yield_down-7*recoil,3*yield_down,-10*yield_down)
        for side,sign in [('R',1),('L',-1)]:
            orient('upper_arm.'+side,sign*(10*recoil+4*yield_down),4*yield_down,-sign*10*yield_down+10*recoil)
            orient('forearm.'+side,0,0,sign*(6*recoil+4*yield_down))
            orient('apron.'+side,-11*yield_down,0,3*yield_down)
            orient('mantle.'+side,8*yield_down*sign,0,0)
        bpy.context.view_layer.update()
        cloth=pb['apron.R'];xf=cloth.matrix.copy()
        # Hip and right thigh flex while falling. The free side of this
        # panel sweeps forward around the belt, away from the front knee.
        lift=(Matrix.Rotation(-math.radians(47)*yield_down,3,'X')@
              Matrix.Rotation(math.radians(20)*yield_down,3,'Y'))
        offset=Vector((-.034,-.079,.032))*yield_down
        cloth.matrix=Matrix.Translation(xf.translation+offset)@(lift@xf.to_3x3()).to_4x4()
        bpy.context.view_layer.update()
        for side in 'LR':
            target=joint['foot.'+side].copy()
            if not is_hit and side=='R':
                target.y-=.302*yield_down
                target.x+=.037*yield_down
            if not is_hit and side=='L':
                target.y+=.374*yield_down;target.z+=.026*math.sin(math.pi*yield_down)
            leg(side,target,Vector((-.06 if side=='L' else .075,-.32,-.15 if side=='L' else .0)))
        bounds.append({k:list(pb[k].head) for k in ['root','head','shin.L','shin.R','foot.L','foot.R']})
        for b in pb:
            b.keyframe_insert(data_path='location',frame=f,group=b.name)
            b.keyframe_insert(data_path='rotation_quaternion',frame=f,group=b.name)
    for curve in act.fcurves:
        for p in curve.keyframe_points:p.interpolation='LINEAR'
    act.use_fake_user=True
    tr=r.animation_data.nla_tracks.new();tr.name=name;tr.strips.new(name,1,act);tr.mute=True
    checks[name]={'frames':n,'headBefore':bounds[0]['head'],'headAfter':bounds[-1]['head'],
        'minimumKneeZ':{q:min(f[q][2] for f in bounds) for q in ['shin.L','shin.R']}}
r.animation_data.action=attack;s.frame_set(1)
print(json.dumps(checks))
bpy.ops.wm.save_as_mainfile(filepath=str(Path(sys.argv[sys.argv.index('--')+1])),compress=True)
