"""The hero armor may change; the rig, weapon sockets and animation keys may not."""
from pathlib import Path
import sys,json,struct,math

def read_glb(path):
 b=Path(path).read_bytes()
 assert b[:4]==b'glTF'
 n=struct.unpack_from('<I',b,12)[0]
 return json.loads(b[20:20+n]),b[28+n:]

def payload(asset,index):
 d,b=asset;a=d['accessors'][index];v=d['bufferViews'][a['bufferView']]
 w={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
 sz={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4}[a['componentType']]
 assert not a.get('sparse') and not v.get('byteStride')
 off=v.get('byteOffset',0)+a.get('byteOffset',0)
 return b[off:off+w*sz*a['count']]


before,after=map(read_glb,sys.argv[1:3])
def tracks(asset):
 d=asset[0];ans={}
 for ac in d['animations']:
  for ch in ac['channels']:
   t=ch['target'];s=ac['samplers'][ch['sampler']]
   label=(ac['name'],d['nodes'][t['node']]['name'],t['path'])
   ans[label]=(s.get('interpolation','LINEAR'),payload(asset,s['input']),payload(asset,s['output']))
 return ans
def contract(asset):
 d=asset[0];n={node['name']:node for node in d['nodes']}
 parent={d['nodes'][child]['name']:node['name'] for node in d['nodes'] for child in node.get('children',[])}
 sockets=('grip_R','grip_L','ground_socket')
 rig=('root','pelvis','chest','head','pack','coat')+tuple(x+'_'+k for k in 'LR' for x in ('upper','elbow','hand','hip','knee','boot'))
 return {key:([n[key].get(x) for x in ('translation','rotation','scale','matrix')],parent.get(key)) for key in rig+sockets}
assert tracks(before)==tracks(after),'Animation keys changed'
assert contract(before)==contract(after),'Joints or sockets changed'
assert len({clip for clip,_,_ in tracks(after)})==12
print(json.dumps({'clipCount':12,'articulatedJointCount':18,'allAnimationKeysExact':True,'allRigAndSocketTransformsExact':True,'sockets':['grip_R','grip_L','ground_socket']}))
