"""Tailor the weighted sleeve cage with longitudinal quilting and a folded elbow."""
import bpy, math, sys
from mathutils import Vector

scene = bpy.context.scene
parts = bpy.data.collections['Executioner | Editable Form'].objects
tau = math.tau
def ramp(x):
    x = max(0., min(1., x))
    return x*x*(3.-2.*x)

def apply(obj, side):
    mesh = obj.data
    columns = 28
    rows, rem = divmod(len(mesh.vertices), columns)
    assert rows == 11 and rem == 0
    material = bpy.data.materials.new('Quilted cloth | blue-black hearth jacket')
    material.use_nodes = True
    material.diffuse_color = (.055, .050, .040, 1)
    shader = material.node_tree.nodes['Principled BSDF']
    shader.inputs['Roughness'].default_value = .91
    shader.inputs['Metallic'].default_value = 0.
    mesh.materials[0] = material
    colors = mesh.color_attributes.new(name='QuiltDye', type='FLOAT_COLOR', domain='POINT')
    mesh.color_attributes.active_color = colors
    dye = material.node_tree.nodes.new('ShaderNodeVertexColor')
    dye.layer_name = colors.name
    material.node_tree.links.new(dye.outputs['Color'], shader.inputs['Base Color'])
    coords = [v.co.copy() for v in mesh.vertices]
    for row in range(rows):
        start = row * columns
        center = sum(coords[start:start+columns], Vector())/columns
        for col in range(columns):
            i = start + col
            theta = (col + (.22 if side=='L' else -.25))*tau/columns
            wave = (.5 + .5*math.cos(7*theta+.09*row))**2
            outer = max(0., math.cos(theta*(1 if side=='L' else -1)+(0 if side=='L' else math.pi)))
            padding = (1.0 if row in (1,2,3) else .75 if row in (4,5,6) else .28)
            taper = (0, -.015, -.074, -.06, -.02, .028, -.038, -.025, -.02, 0, 0)[row]
            strength = 1. + taper + padding*(.100*wave-.029)+((.11*outer) if row==5 else 0.)
            mesh.vertices[i].co = center + (coords[i]-center)*strength
            channel = (1-wave)**1.6
            joint = (0,.03,.03,.13,.32,.03,.26,.05,.12,.24,.30)[row]
            shade = (1.-padding*.50*channel-joint)*(.90+.10*math.sin(theta+.65))
            warm = .004*padding*wave
            colors.data[i].color = (.081*shade+warm, .073*shade+.5*warm, .057*shade, 1.)
    mesh.update()

for side in ('L','R'):
    apply(parts['Continuous sleeve '+side], side)
def dye_undersuit(obj, trousers):
    # Fired blue-black cloth is continuous under the breastplate. The hips and
    # knees are higher exposure; the inset side seam stays darker.
    mesh = obj.data
    columns = 28 if trousers else 32
    material = bpy.data.materials.new('Canvas | smoked woven undersuit')
    material.use_nodes = True
    material.diffuse_color = (.045, .047, .041, 1.)
    shader = material.node_tree.nodes['Principled BSDF']
    shader.inputs['Roughness'].default_value = .94
    mesh.materials[0] = material
    colors = mesh.color_attributes.new(name='QuiltDye', type='FLOAT_COLOR', domain='POINT')
    mesh.color_attributes.active_color = colors
    dye = material.node_tree.nodes.new('ShaderNodeVertexColor')
    dye.layer_name = colors.name
    material.node_tree.links.new(dye.outputs['Color'], shader.inputs['Base Color'])
    for v in mesh.vertices:
        c, z = v.index % columns, v.co.z
        theta = c*tau/columns
        seam = (.5+.5*math.cos(3*theta+.55))**10
        dye_age = .14*math.sin(5*theta+4*z) + .08*math.cos(8*theta-19*z)
        if trousers:
            dye_age += .18*math.exp(-((z-.64)/.13)**2)
        shade = max(.35,.84+dye_age-.29*seam)
        colors.data[v.index].color = (.061*shade, .064*shade, .056*shade, 1.)
    mesh.update()

for part in ('Continuous trousers L', 'Continuous trousers R', 'Quilted suit | rib cage / pelvis'):
    dye_undersuit(parts[part], part.startswith('Continuous'))
scene['executioner_quilted_sleeves'] = 'Sewn longitudinal channels on the original weighted jacket; no separate cuff or rig'
bpy.ops.wm.save_as_mainfile(filepath=sys.argv[sys.argv.index('--')+1],compress=True)
