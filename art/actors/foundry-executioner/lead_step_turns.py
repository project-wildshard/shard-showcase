"""Add a held head-led look and shoulder follow-through to the two existing steps."""
import bpy,sys,math,json
from pathlib import Path
from mathutils import Vector,Quaternion
s=bpy.context.scene
c=bpy.data.collections['Executioner | Editable Form'].objects
r=c['Executioner | pose skeleton']
primary=r.animation_data.action
start=1;end=25
brains=('head','neck','chest')
base={n:(r.data.bones[n].matrix_local.to_quaternion().inverted()@Vector((0,0,1))).normalized() for n in brains}
def interp(p,knots):
 for (a,x),(b,y) in zip(knots,knots[1:]):
  if p<=b:
   t=(p-a)/(b-a);t=t*t*(3-2*t)
   return x+(y-x)*t
 return knots[-1][1]
knots={
 'head':[(0,0),(.125,10),(.29,15),(.53,12),(.77,5),(.94,0),(1,0)],
 'neck':[(0,0),(.18,2),(.38,4),(.65,3),(.87,1),(1,0)],
 'chest':[(0,0),(.19,0),(.45,5),(.68,5),(.90,1),(1,0)],
}
# In-place key edits on the two published clips; no new action or action length.
records={}
for side,sign in [('L',-1),('R',1)]:
 name='Executioner Step Turn '+side
 a=bpy.data.actions[name];r.animation_data.action=a
 old={n:[] for n in brains};out={}
 for i in range(start,end+1):
  s.frame_set(i);bpy.context.view_layer.update()
  for n in brains:old[n].append(r.pose.bones[n].rotation_quaternion.copy())
 for i in range(start,end+1):
  s.frame_set(i);p=(i-start)/(end-start);out[str(i)]={}
  for n in brains:
   angle=sign*interp(p,knots[n])
   r.pose.bones[n].rotation_quaternion=old[n][i-1]@Quaternion(base[n],math.radians(angle))
   r.pose.bones[n].keyframe_insert(data_path='rotation_quaternion',frame=i,group=n)
   out[str(i)][n]=angle
 for fc in a.fcurves:
  for k in fc.keyframe_points:k.interpolation='LINEAR'
 records[side]=out
r.animation_data.action=primary;s.frame_set(1)
out=Path(sys.argv[sys.argv.index('--')+1])
(out.parent/'lead-turn-keys.json').write_text(json.dumps(records,indent=2)+'\n')
bpy.ops.wm.save_as_mainfile(filepath=str(out),compress=True)
