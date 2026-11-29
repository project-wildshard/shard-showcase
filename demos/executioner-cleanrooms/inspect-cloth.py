"""Inspect exact clean-room GLBs in matched, glare-free lighting."""
from pathlib import Path
import bpy,sys
from mathutils import Vector

out, base, head = sys.argv[sys.argv.index('--')+1:]
out=Path(out);out.mkdir(parents=True,exist_ok=True)
def aim(ob,at):
    ob.rotation_euler=(Vector(at)-ob.location).to_track_quat('-Z','Y').to_euler()

for key,camera_xyz,aim_xyz,scale in [
    ('visual-hull',(-.75,-5,1.25),(0,0,.81),1.23),
    ('runtime',(-3.55,-3.85,2.26),(-.065,0,1.49),.92),
    ('runtime-back',(-4.30,3.22,2.20),(-.065,.02,1.51),.86),
]:
    attempt=key.removesuffix('-back')
    for mode,folder in [('before',base),('after',head)]:
        path=Path(folder)/(attempt+'.glb' if mode=='before' else attempt+'/attempt.glb')
        bpy.ops.wm.read_factory_settings(use_empty=True)
        bpy.ops.import_scene.gltf(filepath=str(path))
        s=bpy.context.scene
        for obj in bpy.data.objects:
            if obj.animation_data:obj.animation_data_clear()
        s.world=bpy.data.worlds.new('Slate study')
        s.world.use_nodes=True
        b=s.world.node_tree.nodes.get('Background')
        b.inputs[0].default_value=(.11,.123,.148,1);b.inputs[1].default_value=.52
        for n,loc,energy,col,size in [
            ('North window',(-2,-3,4),420,(.86,.92,1),3.4),
            ('Warm bounce',(3,-2,2),190,(1,.81,.69),2.4),
            ('Upper rim',(-1,2.5,4),540,(.69,.82,1),2.8),
        ]:
            d=bpy.data.lights.new(n,'AREA');d.energy=energy;d.color=col;d.size=size
            o=bpy.data.objects.new(n,d);s.collection.objects.link(o);o.location=loc;aim(o,aim_xyz)
        d=bpy.data.cameras.new('Matched orthographic');o=bpy.data.objects.new(d.name,d);s.collection.objects.link(o)
        o.location=camera_xyz;aim(o,aim_xyz);d.type='ORTHO';d.ortho_scale=scale;s.camera=o
        s.render.engine='CYCLES';s.cycles.samples=28;s.cycles.use_denoising=False
        s.render.resolution_x=460;s.render.resolution_y=510;s.render.resolution_percentage=100
        s.render.image_settings.file_format='JPEG';s.render.image_settings.quality=92
        s.render.filepath=str(out/(key+'-'+mode+'.jpg'))
        bpy.ops.render.render(write_still=True)
