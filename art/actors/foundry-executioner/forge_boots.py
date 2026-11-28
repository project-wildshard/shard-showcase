"""Shape the Executioner's soled boots without changing either foot bone."""
import bpy,math,sys
from mathutils import Vector
from pathlib import Path
s=bpy.context.scene;s.frame_set(1)
c=bpy.data.collections['Executioner | Editable Form'];rig=c.objects['Executioner | pose skeleton']
bpy.context.view_layer.update()

def material(old,name,color,rough):
    m=old.copy();m.name=name;m.diffuse_color=(*color,1)
    n=m.node_tree.nodes.get('Principled BSDF');n.inputs['Roughness'].default_value=rough
    for node in m.node_tree.nodes:
        if node.type=='VALTORGB':
            for stop,scale in zip(node.color_ramp.elements,(.53,1.35)):
                stop.color=(*(k*scale for k in color),1)
    return m
def soft_power(v,n):return math.copysign(abs(v)**n,v)

oldhide=c.objects['Boot R | toe and instep'].data.materials[0]
steel=c.objects['Hand-shaped vambrace R'].data.materials[0]
uppermat=material(oldhide,'05h · Heat-darkened ankle hide',(.047,.030,.019),.76)
solemat=material(oldhide,'05i · Compressed sole leather',(.025,.022,.019),.87)
weltmat=material(oldhide,'05j · Exposed layered welt',(.095,.059,.037),.72)
toemat=material(steel,'02d · Sooted toe guard steel',(.103,.091,.071),.58)
strapmat=material(oldhide,'05k · Tensioned boot leather',(.073,.048,.031),.74)

for sd,sign in [('L',-1),('R',1)]:
    toe=c.objects['Boot '+sd+' | toe and instep'];sole=c.objects['Boot '+sd+' | leather welt']
    foot=rig.pose.bones['foot.'+sd].head.copy()
    x0,y0=foot.x,foot.y
    def make(ob,rows,exponent,mats,pattern):
        xf=ob.matrix_world.copy();inv=xf.inverted();n=36
        verts=[];faces=[];indices=[]
        for z,w,aft,fore,shift in rows:
            for i in range(n):
                q=2*math.pi*i/n
                u,v=soft_power(math.cos(q),exponent),soft_power(math.sin(q),exponent)
                # Wider toward ball than heel. Slightly medial toe box.
                dx=u*w*(.88+.12*max(0,-v))+sign*.009*max(0,-v)**1.8
                dy=(aft if v>0 else fore)*v
                verts.append(inv@Vector((x0+dx+shift,y0+dy,z)))
        faces.append(tuple(range(n-1,-1,-1)));indices.append(0)
        for a in range(len(rows)-1):
            for i in range(n):
                j=(i+1)%n;k=a*n;faces.append((k+i,k+j,k+j+n,k+i+n))
                indices.append(pattern(a,math.sin(2*math.pi*(i+.5)/n)))
        faces.append(tuple(range((len(rows)-1)*n,len(rows)*n)));indices.append(0)
        mesh=bpy.data.meshes.new(ob.name+' | shaped sections')
        mesh.from_pydata(verts,[],faces);mesh.update()
        for m in mats:mesh.materials.append(m)
        for f,i in zip(mesh.polygons,indices):f.material_index=i;f.use_smooth=True
        ob.data=mesh
        for mod in list(ob.modifiers):ob.modifiers.remove(mod)
        sub=ob.modifiers.new('Fitted leather smoothing','SUBSURF');sub.levels=1;sub.render_levels=1
    make(sole,[
     (.009,.066,.079,.169,0),(.009,.069,.080,.174,0),(.012,.073,.083,.181,0),
     (.020,.074,.083,.184,0),(.027,.072,.081,.183,0),(.029,.071,.080,.181,0),
     (.034,.068,.078,.178,0),(.035,.066,.077,.176,0)],.71,[solemat,weltmat],
     lambda a,v:1 if a in (4,5) else 0)
    make(toe,[
     (.023,.066,.078,.174,0),(.034,.068,.076,.174,0),(.046,.069,.074,.170,0),
     (.061,.064,.074,.153,0),(.075,.056,.062,.118,0),(.088,.048,.053,.081,0),
     (.105,.047,.047,.055,0),(.130,.046,.047,.049,0),(.153,.043,.044,.043,0),
     (.158,.043,.044,.043,0)],.80,[uppermat,toemat,strapmat],
     lambda a,v:1 if a in (1,2,3) and v<-.65 else 2 if a==7 else 0)
    seam=c.objects.get('Boot '+sd+' | broken toe seam')
    if seam:bpy.data.objects.remove(seam,do_unlink=True)
s['executioner_boots']='articulated reinforced sole'
bpy.ops.wm.save_as_mainfile(filepath=str(Path(sys.argv[sys.argv.index('--')+1])),compress=True)
