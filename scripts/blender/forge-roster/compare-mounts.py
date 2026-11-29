"""Check that a mesh refit has not moved either joint or presentation socket."""
import argparse
import json
import struct
from pathlib import Path

p=argparse.ArgumentParser()
p.add_argument('before',type=Path)
p.add_argument('after',type=Path)
a=p.parse_args()

def contract(path):
    raw=path.read_bytes()
    assert raw[:4]==b'glTF'
    length=struct.unpack_from('<I',raw,12)[0]
    document=json.loads(raw[20:20+length])
    nodes=document['nodes']
    parent={child:n['name'] for n in nodes for child in n.get('children',[])}
    names={'grip','head','grip_socket','tip_socket'}
    result={n['name']:{'parent':parent.get(i),**{k:n.get(k) for k in ('translation','rotation','scale','matrix')}}
            for i,n in enumerate(nodes) if n['name'] in names}
    assert result.keys()==names
    return result

assert contract(a.before)==contract(a.after),'Weapon mount moved'
print('Grip, head, and both sockets match.')
