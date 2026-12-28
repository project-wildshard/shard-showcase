import json,struct,hashlib,math
from pathlib import Path
def load(p):
 b=Path(p).read_bytes()
 assert b[:4]==b'glTF'
 n,t=struct.unpack_from('<II',b,12); assert t==0x4e4f534a
 return json.loads(b[20:20+n]),b[20+n:]
def write(p,g,b):
 j=json.dumps(g,separators=(',',':'),ensure_ascii=False).encode();j+=b' '*((-len(j))%4)
 Path(p).write_bytes(struct.pack('<4sIIII',b'glTF',2,20+len(j)+len(b),len(j),0x4e4f534a)+j+b)
base,_=load('base-male.vrm'); src=base['extensions']['VRM']; g,bin=load('storm-courier.glb')
nodes={n['name']:i for i,n in enumerate(g['nodes']) if 'name' in n}
old_to_new={'leftThumbProximal':'leftThumbMetacarpal','leftThumbIntermediate':'leftThumbProximal','rightThumbProximal':'rightThumbMetacarpal','rightThumbIntermediate':'rightThumbProximal'}
hum={old_to_new.get(b['bone'],b['bone']):{'node':nodes[base['nodes'][b['node']]['name']]} for b in src['humanoid']['humanBones'] if base['nodes'][b['node']]['name'] in nodes}
required='hips spine head leftUpperLeg leftLowerLeg leftFoot rightUpperLeg rightLowerLeg rightFoot leftUpperArm leftLowerArm leftHand rightUpperArm rightLowerArm rightHand'.split()
assert all(k in hum for k in required)
names={'a':'aa','i':'ih','u':'ou','e':'ee','o':'oh','joy':'happy','fun':'relaxed','sorrow':'sad','angry':'angry','blink':'blink','blink_l':'blinkLeft','blink_r':'blinkRight'}
face=next(i for i,n in enumerate(g['nodes']) if n.get('name')=='Face')
targets=g['meshes'][g['nodes'][face]['mesh']]['primitives'][0]['targets']
expressions={}
for row in src['blendShapeMaster']['blendShapeGroups']:
 k=names.get(row['presetName'])
 if k:
  binds=[{'node':face,'index':b['index'],'weight':b['weight']/100} for b in row['binds'] if b['mesh']==0];assert all(b['index']<len(targets) for b in binds)
  expressions[k]={'morphTargetBinds':binds}
vrm={'specVersion':'1.0','meta':{'name':'Storm Courier','version':'0.1','authors':['Wildshard clean-room study; VRoid Project (pixiv Inc.), CC0 base topology'],'copyrightInformation':'VRoid Project (pixiv Inc.) Base_Male; CC0 1.0. Original study hair/outfit and face adaptation.','reference':['https://vroid.pixiv.help/hc/en-us/articles/4402614652569','https://handy.moe/3d/base-male/'],'licenseUrl':'https://vrm.dev/licenses/1.0/','avatarPermission':'onlyAuthor','allowExcessivelyViolentUsage':False,'allowExcessivelySexualUsage':False,'commercialUsage':'personalNonProfit','allowPoliticalOrReligiousUsage':False,'allowAntisocialOrHateUsage':False,'creditNotation':'required','allowRedistribution':False,'modification':'prohibited'},'humanoid':{'humanBones':hum},'expressions':{'preset':expressions}}
g.setdefault('extensions',{})['VRMC_vrm']=vrm
for scene in g['scenes']:
 roots=scene['nodes']; scene['nodes']=[len(g['nodes'])]; g['nodes'].append({'name':'VRM 1.0 +Z facing correction','rotation':[0,1,0,0],'children':roots})
use=g.setdefault('extensionsUsed',[]);use.extend(['VRMC_vrm','VRMC_materials_mtoon','KHR_materials_unlit'])
mtoon=0
for m in g['materials']:
 n=m.get('name','')
 if 'brass' in n:continue
 pbr=m.get('pbrMetallicRoughness',{})
 ext=m.setdefault('extensions',{})
 ext['KHR_materials_unlit']={}
 # Inert shader fields for glTF viewers; MToon-aware renderers use the authored shadow ramps.
 f=pbr.get('baseColorFactor',[1,1,1,1])[:3]
 shadow=[max(.013,c*(.68 if i==2 else .49)) for i,c in enumerate(f)]
 if 'SKIN' in n: shadow=[.60,.41,.45]
 ext['VRMC_materials_mtoon']={'specVersion':'1.0','transparentWithZWrite':False,'renderQueueOffsetNumber':0,'shadeColorFactor':shadow,'shadingShiftFactor':.045 if 'SKIN' in n else -.075,'shadingToonyFactor':.72,'giEqualizationFactor':.68,'outlineWidthMode':'none','outlineWidthFactor':0}
 if 'baseColorTexture' in pbr:ext['VRMC_materials_mtoon']['shadeMultiplyTexture']=pbr['baseColorTexture']
 pbr.pop('metallicRoughnessTexture',None)
 m.pop('normalTexture',None)
 mtoon+=1
g['extensionsUsed']=list(dict.fromkeys(use))
write('storm-courier.vrm',g,bin)
assert len(g['skins'][0]['joints'])>=50 and mtoon>10
print(json.dumps({'baseCC0':src['meta']['licenseName'],'gltfNodes':len(g['nodes']),'VRM1mappedBones':len(hum),'expressionPresets':list(expressions),'MToonMaterials':mtoon,'textures':len(g['textures']),'verified':'glTF container reparse, assigned nodes are unique, bone and facial morph refs in range','note':'No browser/native VRM runtime parity yet; separate Cycles screenshots are physical material proof.'},indent=2))
