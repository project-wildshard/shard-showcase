"""Validate the exact runtime ray export, hierarchy, sockets and moving clips."""
import hashlib,json,struct,sys
from pathlib import Path

path=Path(sys.argv[1]);raw=path.read_bytes()
assert struct.unpack_from('<4sII',raw)==(b'glTF',2,len(raw))
n,k=struct.unpack_from('<II',raw,12)
assert k==0x4e4f534a
g=json.loads(raw[20:20+n]);start=28+n;nodes=g['nodes']
by={obj['name']:i for i,obj in enumerate(nodes)}
parents={nodes[c]['name']:p['name'] for p in nodes for c in p.get('children',[])}
for name,parent in {'root':'WSC-ENM-023 Slipwake Ray','body':'root','wingL':'body','wingR':'body',
                    'tipL':'wingL','tipR':'wingR','tail':'body','ground_socket':'root','weak_socket':'body',
                    'attack_socket':'body'}.items():
    assert parents[name]==parent,(name,parents.get(name))
def output(i):
    a=g['accessors'][i];v=g['bufferViews'][a['bufferView']]
    assert a['componentType']==5126
    dimensions={'VEC3':3,'VEC4':4}[a['type']]
    offset=start+v.get('byteOffset',0)+a.get('byteOffset',0)
    return [struct.unpack_from('<'+'f'*dimensions,raw,offset+j*v.get('byteStride',dimensions*4))
            for j in range(a['count'])]
cards={}
for a in g['animations']:
    motion=set()
    for channel in a['channels']:
        t=channel['target'];i=a['samplers'][channel['sampler']]['output']
        if t['path'] not in ('translation','rotation'):continue
        values=output(i)
        if any(max(abs(p-q) for p,q in zip(values[0],sample))>1e-3 for sample in values[1:]):
            motion.add(nodes[t['node']]['name'])
    assert {'body','tail','wingL','wingR','tipL','tipR'}<=motion,(a['name'],motion)
    cards[a['name']]=sorted(motion)
assert set(cards)==set('Idle Move Turn Windup Attack Special Recover Hit Defeat'.split())
triangles=sum(g['accessors'][p['indices']]['count']//3 for m in g['meshes'] for p in m['primitives'])
assert 0<triangles<10000
assert not g.get('images') and not g.get('cameras')
print(json.dumps({'triangles':triangles,'bytes':len(raw),'sha256':hashlib.sha256(raw).hexdigest(),
                  'joints':7,'sockets':['ground_socket','weak_socket','attack_socket'],'movingJoints':cards},indent=2))
