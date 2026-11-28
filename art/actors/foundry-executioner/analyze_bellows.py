import bpy,json,math
s=bpy.context.scene
rig=bpy.data.collections['Executioner | Editable Form'].objects['Executioner | pose skeleton']
act=bpy.data.actions['Executioner Bellows Break'];rig.animation_data.action=act
names=['foot.L','foot.R','pelvis','head','hand.L','hand.R']
a,b=map(int,act.frame_range)
out=[]
for f in range(a,b+1):
 s.frame_set(f);bpy.context.view_layer.update()
 out.append({n:list(rig.pose.bones[n].head) for n in names})
print(json.dumps({'frames':len(out),'releaseFrame':37,
 'plantedFootDriftMm':1000*max(math.dist(row[foot],out[0][foot]) for foot in names[:2] for row in out),
 'samples':{str(i):{n:out[i-1][n] for n in names} for i in (1,19,29,33,37,40,44,58)}}))
