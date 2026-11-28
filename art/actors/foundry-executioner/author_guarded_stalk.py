"""Keep a softly guarded left arm on the distance-keyed stalk."""
import bpy, math, sys
from mathutils import Vector, Matrix, Euler
s=bpy.context.scene
r=bpy.data.objects['Executioner | pose skeleton']
p=r.pose.bones
rest={b.name:b.matrix_local.copy() for b in r.data.bones}
arm,fore,hand=('upper_arm.L','forearm.L','hand.L')
a,b,c=(rest[x].translation for x in (arm,fore,hand))
l1=(b-a).length;l2=(c-b).length
up=bpy.context.view_layer.update
keep=r.animation_data.action
walk=bpy.data.actions['Executioner Stalk']
r.animation_data.action=walk
f0,f1=map(int,walk.frame_range)
assert (f0,f1)==(1,37)
def aim(n,a,b):
 q=rest[n].to_quaternion()
 f=(q@Vector((0,1,0))).rotation_difference((b-a).normalized())
 p[n].matrix=Matrix.Translation(a)@(f@q).to_matrix().to_4x4()

for f in range(f0,f1+1):
 s.frame_set(f);up()
 cycle=(f-f0)*math.tau/(f1-f0)
 sway=math.cos(cycle);roll=math.sin(cycle)
 # Retain some opposing swing while keeping enough clearance for the
 # lower edge of a curled glove to miss the high left leg plate.
 target=Vector((-.315-.021*sway,-.208+.027*sway,1.252+.018*roll))
 root=p[arm].head.copy()
 ray=target-root;u=ray.normalized();d=min(ray.length,l1+l2-.00025)
 d0=(l1*l1-l2*l2+d*d)/(2*d)
 e=Vector((-.19,.061,-.35));perp=(e-u*e.dot(u)).normalized()
 elbow=root+u*d0+perp*math.sqrt(max(0.,l1*l1-d0*d0))
 end=root+u*d
 aim(arm,root,elbow);up()
 aim(fore,elbow,end);up()
 aim(hand,end,end+(end-elbow).normalized())
 p[hand].rotation_quaternion=p[hand].rotation_quaternion@Euler((-.15,-.16+.025*sway,-.065),'XYZ').to_quaternion()
 for n in (arm,fore,hand):
  p[n].keyframe_insert(data_path='rotation_quaternion',frame=f,group=n)
 for i,angle in enumerate((-24,-31,-36,-34)):
  n=f'finger_{i}.L'
  p[n].rotation_quaternion=Euler((math.radians(angle+2*roll),0.,.013*(1.5-i)),'XYZ').to_quaternion()
  p[n].keyframe_insert(data_path='rotation_quaternion',frame=f,group=n)
for fc in walk.fcurves:
 if fc.data_path.endswith('rotation_quaternion') and any('"'+n+'"' in fc.data_path for n in (arm,fore,hand,*(f'finger_{i}.L' for i in range(4)))):
  for k in fc.keyframe_points:k.interpolation='LINEAR'
r.animation_data.action=keep;s.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=sys.argv[sys.argv.index('--')+1],compress=True)
