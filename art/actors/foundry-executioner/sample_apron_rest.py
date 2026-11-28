import bpy,json
s=bpy.context.scene;r=bpy.data.objects['Executioner | pose skeleton'];r.data.pose_position='REST';s.frame_set(1);bpy.context.view_layer.update()
n=('Front leather apron | overlapped left tail','Front leather apron | longer right tail')
print(json.dumps({name:[list(o.matrix_world@v.co) for v in o.data.vertices] for name in n for o in [bpy.data.objects[name]]}))
