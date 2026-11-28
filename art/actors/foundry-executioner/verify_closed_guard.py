import bpy,json,math
from mathutils.bvhtree import BVHTree
s=bpy.context.scene
c=bpy.data.collections['Executioner | Editable Form'].objects
rig=c['Executioner | pose skeleton']
act=bpy.data.actions['Executioner Closed Guard']
rig.animation_data.action=act
parts={
    'harness':'Chest suspension harness | chest fitted',
    'chest':'Cuirass | compound curvature breastplate',
    'mantle':'Shoulder mantle | asymmetric front lap',
    'cuffL':'Hand-shaped vambrace L','cuffR':'Hand-shaped vambrace R',
    'gloveL':'Sculpted glove | L','gloveR':'Sculpted glove | R',
    'bootL':'Boot L | leather welt','bootR':'Boot R | leather welt',
    'hip':'Quilted suit | rib cage / pelvis','mask':'Ceramic face | lower jaw'
}
pairs=[(x,y) for x in ('cuffL','cuffR','gloveL','gloveR') for y in ('harness','chest','mantle')]
pairs += [('gloveL','gloveR'),('gloveL','hip'),('gloveR','hip')]
pairs+= [(x,'mask') for x in ('cuffL','gloveL')]
hits={x+'/'+y:[] for x,y in pairs}
def read(o,d):
 a=o.evaluated_get(d);m=a.to_mesh()
 p=[a.matrix_world@v.co for v in m.vertices]
 q=[tuple(f.vertices) for f in m.polygons];a.to_mesh_clear()
 return p,q
frames=[]
for f in range(1,74):
 s.frame_set(f);d=bpy.context.evaluated_depsgraph_get()
 p={k:read(c[n],d) for k,n in parts.items()}
 trees={k:BVHTree.FromPolygons(*v) for k,v in p.items() if not k.startswith('boot')}
 for x,y in pairs:
  n=len(trees[x].overlap(trees[y]))
  if n:hits[x+'/'+y].append((f,n))
 frames.append({
  'f':f,'head':list(rig.pose.bones['head'].head),
  'hands':[list(rig.pose.bones['hand.'+x].head) for x in 'LR'],
  'feet':[list(rig.pose.bones['foot.'+x].head) for x in 'LR'],
  'soleZ':[min(v.z for v in p['boot'+x][0]) for x in 'LR']
 })
assert not any(hits.values()), hits
feet = max(math.dist(v, a) for f in frames for v,a in zip(f['feet'],frames[0]['feet']))
heights = [v for f in frames for v in f['soleZ']]
head = max(math.dist(f['head'],frames[0]['head']) for f in frames)
seam = max([math.dist(frames[0]['head'],frames[-1]['head'])]+
           [math.dist(a,b) for a,b in zip(frames[0]['hands'],frames[-1]['hands'])])
assert feet < .00001 and max(heights)-min(heights) < .00001
assert min(heights) > 0 and max(heights) < .010
assert seam < .00001
print(json.dumps({'integerPoses':len(frames),'namedPairsNoIntersection':len(hits),
                  'maxFootDriftM':feet,'soleZRangeM':[min(heights),max(heights)],
                  'maxHeadTravelM':head,'seamHandsAndHeadM':seam}))
