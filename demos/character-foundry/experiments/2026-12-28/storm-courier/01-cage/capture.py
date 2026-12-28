import bpy as b,sys,os,math
from mathutils import Vector
s=b.context.scene
def track(o,p):o.rotation_euler=(Vector(p)-o.location).to_track_quat('-Z','Y').to_euler()
def area(n,p,power,size,color,at):
 d=b.data.lights.new(n,'AREA');d.energy=power;d.shape='DISK';d.size=size;d.color=color;o=b.data.objects.new(n,d);s.collection.objects.link(o);o.location=p;track(o,at)
area('softbox warm',(-2.8,-4,4),340,3,(1,.88,.77),(0,0,1.32))
area('sky fill',(4,-2.5,2.8),215,3,(.70,.82,1),(0,0,1.22))
area('blue edge',(.3,3.1,3.0),290,2,(.70,.83,1),(0,0,1.42))
s.world.use_nodes=True;s.world.node_tree.nodes['Background'].inputs[0].default_value=(.163,.21,.28,1);s.world.node_tree.nodes['Background'].inputs[1].default_value=.28
s.render.engine='CYCLES';s.cycles.samples=int(os.getenv('COURIER_SAMPLES','32'));s.cycles.use_denoising=False
s.render.threads_mode='FIXED';s.render.threads=2
s.view_settings.view_transform='AgX'
cam=b.data.objects.new('c',b.data.cameras.new('c'));s.collection.objects.link(cam);s.camera=cam;cam.data.type='ORTHO';os.makedirs('out',exist_ok=True)
mode=sys.argv[-1]
configs=[('front',0,1.565,.66,3),('three-quarter',39,1.565,.66,3),('profile',87,1.565,.66,3),('full',-23,.93,2.03,4)]
for label,angle,height,scale,dist in configs:
 if mode not in ('all',label):continue
 a=math.radians(angle);cam.location=(dist*math.sin(a),-dist*math.cos(a),height+(.16 if label=='full' else .014));track(cam,(0,0,height));cam.data.ortho_scale=scale
 s.render.resolution_x=780 if label=='full' else 800;s.render.resolution_y=1130 if label=='full' else 950;s.render.resolution_percentage=int(os.getenv('COURIER_PCT','73'));s.render.filepath=os.path.abspath('out/'+label+'.png')
 b.ops.render.render(write_still=True)
