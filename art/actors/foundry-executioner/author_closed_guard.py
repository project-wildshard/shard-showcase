"""A planted close guard for the Executioner's waiting pose."""
import bpy, math, sys
from mathutils import Vector, Matrix, Euler

scene = bpy.context.scene
rig = bpy.data.collections['Executioner | Editable Form'].objects['Executioner | pose skeleton']
pose = rig.pose.bones
basis = {b.name:b.matrix_local.copy() for b in rig.data.bones}
joints = {name: m.translation.copy() for name,m in basis.items()}
original = rig.animation_data.action
action = bpy.data.actions.new('Executioner Closed Guard')
action.use_fake_user = True
rig.animation_data.action = action
update = bpy.context.view_layer.update

def euler(name,x,y,z):
    pose[name].rotation_quaternion = Euler(tuple(map(math.radians,(x,y,z))), 'XYZ').to_quaternion()

def aim(name, a, b):
    ref = basis[name].to_quaternion()
    delta = (ref@Vector((0,1,0))).rotation_difference((b-a).normalized())
    pose[name].matrix = Matrix.Translation(a)@(delta@ref).to_matrix().to_4x4()

def plant(upper, lower, end, target, bias):
    a=pose[upper].head.copy()
    l1=(joints[lower]-joints[upper]).length
    l2=(joints[end]-joints[lower]).length
    v=target-a
    direction=v.normalized()
    distance=min(v.length,l1+l2-.0002)
    bias=Vector(bias)
    side=(bias-direction*bias.dot(direction)).normalized()
    t=(l1*l1-l2*l2+distance*distance)/(2.*distance)
    elbow=a+direction*t+side*math.sqrt(max(0.,l1*l1-t*t))
    endpoint=a+direction*distance
    aim(upper,a,elbow);update()
    aim(lower,elbow,endpoint);update()
    return endpoint

for f in range(1,74,2):
    scene.frame_set(f)
    for bone in pose:
        bone.rotation_mode='QUATERNION'
        bone.rotation_quaternion=(1.,0.,0.,0.)
        bone.location=(0.,0.,0.)
    phase=(f-1)*math.tau/72.
    breath=math.cos(phase)
    shift=math.sin(phase)
    pose['root'].location = basis['root'].to_3x3().inverted() @ Vector((-.025+.008*shift,.008,-.049+.005*breath))
    euler('pelvis',2.5+1.2*breath,2,-1.8)
    euler('spine',4+1.5*breath,-3+2*shift,0)
    euler('chest',5+2*breath,3.5-2.*shift,1.9)
    euler('head',-5-1.6*breath,2.5,1.5*shift)
    update()
    for side,sign in (('L',-1),('R',1)):
        u,l,h=(x+'.'+side for x in ('thigh','shin','foot'))
        point=plant(u,l,h,joints[h],(.04*sign,-.37,-.062))
        pose[h].matrix=Matrix.Translation(point)@basis[h].to_quaternion().to_matrix().to_4x4()
        update()
        u,l,h=(x+'.'+side for x in ('upper_arm','forearm','hand'))
        goal=Vector((-.245,-.218,1.359+.013*breath)) if side=='L' else Vector((.339,-.152,1.196+.010*breath))
        point=plant(u,l,h,goal,(.26*sign,.06,-.35))
        aim(h,point,point+(point-pose[l].head).normalized())
        pose[h].rotation_quaternion=pose[h].rotation_quaternion@Euler((-.18,(.36 if side=='R' else .21)*sign,.065*sign),'XYZ').to_quaternion()
        for n in range(4):
            euler(f'finger_{n}.{side}',((-41,-53,-59,-57) if side=='R' else (-24,-31,-39,-34))[n]+breath*2.,0.,sign*(n-1.5)*1.2)
        euler('thumb.'+side,-14. if side=='R' else -9.,10.*sign,-2.)
    update()
    for bone in pose:
        bone.keyframe_insert(data_path='location',frame=f,group=bone.name)
        bone.keyframe_insert(data_path='rotation_quaternion',frame=f,group=bone.name)
for ch in action.fcurves:
    for k in ch.keyframe_points:
        k.interpolation='LINEAR'
track=rig.animation_data.nla_tracks.new()
track.name=action.name
track.strips.new(action.name,1,action)
track.mute=True
rig.animation_data.action=original
scene.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=sys.argv[sys.argv.index('--')+1],compress=True)
