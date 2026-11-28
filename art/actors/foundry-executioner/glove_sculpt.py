"""Create continuous, skinned gloves on the existing Executioner hand rig.

The original 34-bone hierarchy and keyed action are not edited. Smooth
section surfaces are fused and reduced as geometry; hard voxel cubes
are not part of the rendered model. All dimensions are in metres.
"""
import bpy, bmesh, math, sys, json
from mathutils import Vector
from pathlib import Path

s=bpy.context.scene;s.frame_set(1)
assert s.get('executioner_finish')=='stamped-charcoal'
bpy.context.view_layer.update()
c=bpy.data.collections['Executioner | Editable Form']
rig=c.objects['Executioner | pose skeleton']
def smooth(t):
    t=min(1,max(0,t));return t*t*(3-2*t)

def segments(side):
    names=[f'finger_{i}.{side}' for i in range(4)]+[f'thumb.{side}']
    bones={n:(rig.matrix_world@rig.data.bones[n].head_local,
              rig.matrix_world@rig.data.bones[n].tail_local) for n in names}
    return bones

def build_hand(side):
    sign=1 if side=='R' else -1
    wrist=rig.matrix_world@rig.data.bones['hand.'+side].head_local
    bones=segments(side)
    palm=rig.matrix_world@rig.data.bones['hand.'+side].tail_local
    pts=[];faces=[]
    def loft(a,b,sections):
        d=(b-a).normalized()
        u=(Vector((1,0,0))-d*d.x).normalized()
        v=d.cross(u)
        start=len(pts);n=24
        for t,rx,ry,xoff,yoff in sections:
            point=a.lerp(b,t)+u*xoff+v*yoff
            for i in range(n):
                q=2*math.pi*i/n
                pts.append(point+u*(math.cos(q)*rx)+v*(math.sin(q)*ry))
        faces.append(tuple(range(start+n-1,start-1,-1)))
        for j in range(len(sections)-1):
            for i in range(n):
                k=(i+1)%n;a0=start+j*n
                faces.append((a0+i,a0+k,a0+k+n,a0+i+n))
        last=start+(len(sections)-1)*n
        faces.append(tuple(range(last,last+n)))
    loft(wrist,palm,[
        (-.30,.022,.024,-sign*.003,0),(-.10,.026,.026,0,0),(.12,.028,.024,0,0),
        (.31,.032,.022,-sign*.003,.002),(.57,.037,.021,-sign*.002,.002),
        (.76,.035,.017,sign*.001,.001),(.91,.027,.012,sign*.001,0),(.98,.013,.007,0,0)])
    for i,(name,(a,b)) in enumerate(bones.items()):
        thumb=i==4
        if thumb:
            sect=[(-.32,.011,.013,0,0),(-.07,.014,.013,0,0),(.25,.011,.011,0,0),
                  (.54,.009,.009,0,.001),(.82,.008,.007,0,.000),(.98,.003,.003,0,0)]
        else:
            scale=[.92,1.04,1.01,.87][i]
            sect=[(t,x*scale,y*scale,0,curl) for t,x,y,curl in [
                (-.24,.0085,.0088,0),(.02,.008,.0087,0),(.22,.0073,.0078,.001),
                (.47,.0063,.007,.0015),(.59,.0068,.007,.0005),
                (.75,.0059,.0061,-.0012),(.94,.0051,.0053,-.003),(1.01,.0019,.0020,-.0035)]]
        loft(a,b,sect)
    name='Sculpted glove | '+side
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(pts,[],faces);mesh.update()
    ob=bpy.data.objects.new(name,mesh);c.objects.link(ob)
    bpy.ops.object.select_all(action='DESELECT');ob.select_set(True);bpy.context.view_layer.objects.active=ob
    mesh.remesh_voxel_size=.00095
    bpy.ops.object.voxel_remesh()
    mesh=ob.data;mesh.calc_loop_triangles()
    bm=bmesh.new();bm.from_mesh(mesh)
    for _ in range(3):
        bmesh.ops.smooth_vert(bm,verts=list(bm.verts),factor=.33,use_axis_x=True,use_axis_y=True,use_axis_z=True)
    bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
    bm.to_mesh(mesh);bm.free()
    cap=ob.modifiers.new('Runtime triangle budget','DECIMATE');cap.ratio=min(1,3600/max(1,len(mesh.loop_triangles)))
    bpy.ops.object.modifier_apply(modifier=cap.name)
    mesh=ob.data
    bm=bmesh.new();bm.from_mesh(mesh)
    assert all(e.is_manifold for e in bm.edges)
    remaining=set(bm.verts)
    count=0
    while remaining:
        count+=1;todo=[remaining.pop()]
        while todo:
            for e in todo.pop().link_edges:
                for n in e.verts:
                    if n in remaining:remaining.remove(n);todo.append(n)
    bm.free();assert count==1,(side,count)
    names=['hand.'+side,*bones.keys()]
    groups=[ob.vertex_groups.new(name=n) for n in names]
    weights=[]
    adj=[[] for _ in mesh.vertices]
    for e in mesh.edges:
        a,b=e.vertices[:];adj[a].append(b);adj[b].append(a)
    for v in mesh.vertices:
        # Hold the palm and wrist rigid. Assign each digit to its own
        # existing bone, with shared weights in an 18 mm root band.
        distances=[]
        for n,(a,b) in bones.items():
            d=b-a
            along=(v.co-a).dot(d)/d.length_squared
            q=a+d*min(1,max(0,along))
            distances.append(((q-v.co).length,n,along,d.length))
        _,n,t,length=min(distances)
        w=smooth((t*length+.004)/.038)
        row=[0.0]*len(names)
        row[0]=1-w;row[names.index(n)]=w
        weights.append(row)
    # Diffuse only across actual mesh edges. This smooths each knuckle web
    # without bleeding a digit's influence across a nearby air gap.
    for _ in range(17):
        weights=[[.43*v+.57*sum(weights[j][k] for j in adj[i])/len(adj[i])
                  for k,v in enumerate(row)] for i,row in enumerate(weights)]
    for i,row in enumerate(weights):
        strongest=sorted(enumerate(row),key=lambda pair:-pair[1])[:4]
        den=sum(w for _,w in strongest)
        for j,w in strongest:
            if w>0:groups[j].add([i],w/den,'REPLACE')
    for f in mesh.polygons:f.use_smooth=True
    m=c.objects['Glove palm '+side].data.materials[0].copy();m.name='05e · Close-fitted cured calfskin '+side
    m.diffuse_color=(.054,.029,.018,1)
    dye=mesh.color_attributes.new(name='GloveDye',type='FLOAT_COLOR',domain='POINT')
    mesh.color_attributes.active_color=dye
    for v in mesh.vertices:
        q=v.co-wrist
        down=-q.z
        x=q.x-sign*.004
        # A broad darker overlay follows the palm pad and narrows near the
        # wrist. Fine value variation comes from the real PBR leather graph.
        edge=(x/.022)**2+((down-.050)/.040)**2
        patch=1-smooth((edge-.60)/.70)
        seam=.0055*math.exp(-((abs(x)-.026-.003*math.cos((down-.031)*48))/.0025)**2)
        warm=.005*math.exp(-((down-.012)/.019)**2)
        color=(.060-.017*patch+seam+warm,.032-.010*patch+seam*.63+warm*.47,.019-.006*patch+seam*.34+warm*.21)
        dye.data[v.index].color=(*color,1)
    node=m.node_tree.nodes.new('ShaderNodeVertexColor');node.layer_name=dye.name
    m.node_tree.links.new(node.outputs['Color'],m.node_tree.nodes.get('Principled BSDF').inputs['Base Color'])
    mesh.materials.append(m)
    xf=ob.matrix_world.copy();ob.parent=rig;ob.matrix_world=xf
    mod=ob.modifiers.new('Cuff, palm and digit weights','ARMATURE');mod.object=rig
    mod.use_deform_preserve_volume=True
    old=['Glove palm '+side,'Opposing thumb '+side]+['Glove digit '+side+str(i) for i in range(4)]
    for n in old:bpy.data.objects.remove(c.objects[n],do_unlink=True)
    mesh.calc_loop_triangles()
    return dict(side=side,closed=True,components=count,triangles=len(mesh.loop_triangles),vertices=len(mesh.vertices))

result=[build_hand(s) for s in 'LR']
s['executioner_gloves']='smooth connected leather sculpt'
print(json.dumps(result))
bpy.ops.wm.save_as_mainfile(filepath=str(Path(sys.argv[sys.argv.index('--')+1])),compress=True)
