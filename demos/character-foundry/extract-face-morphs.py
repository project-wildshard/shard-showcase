#!/usr/bin/env python3
"""Extract six editable adult head shape deltas from pinned CC0 MakeHuman targets."""
import array
import hashlib
import pathlib
import struct
import sys
import urllib.request

REF = "a8bc2d54ff0ac92e78ff71431b1023eda42bf482"
URL = f"https://raw.githubusercontent.com/makehumancommunity/makehuman/{REF}/makehuman/data/3dobjs/base.obj"
payload = pathlib.Path(sys.argv[1]).read_bytes() if len(sys.argv) > 1 else urllib.request.urlopen(URL, timeout=30).read()
vertices = []
source_faces = []
def above(p):
    return p[1]-5.45-.95*max(0,abs(p[0])-.52)
cut_edges = {}
group = ""
for line in payload.decode("utf-8").splitlines():
    fields = line.split()
    if not fields:
        continue
    if fields[0] == "v":
        vertices.append(tuple(map(float, fields[1:4])))
    elif fields[0] == "g":
        group = fields[1]
    elif fields[0] == "f" and group == "body":
        f = [int(i.split("/")[0]) - 1 for i in fields[1:]]
        clipped = []
        for a, b in zip(f[-1:] + f[:-1], f):
            p, q = vertices[a], vertices[b]
            sp,sq=above(p),above(q)
            if (sp >= 0) != (sq >= 0):
                edge = tuple(sorted((a, b)))
                if edge not in cut_edges:
                    t = sp/(sp-sq)
                    cut_edges[edge] = len(vertices)
                    vertices.append((p[0] + (q[0] - p[0]) * t,p[1] + (q[1]-p[1])*t,p[2] + (q[2] - p[2]) * t))
                clipped.append(cut_edges[edge])
            if sq >= 0:
                clipped.append(b)
        if len(clipped) >= 3:
            source_faces.append(clipped)
ids = sorted({i for face in source_faces for i in face})
index = {old: new for new, old in enumerate(ids)}
weights=('african-male-young','asian-male-young','caucasian-male-young',
         'african-female-young','asian-female-young','caucasian-female-young')
source_dir=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else None
blobs=[]
edge_for={index:(a,b) for (a,b),index in cut_edges.items()}
for variant in weights:
    name=variant+'.target'
    url=f'https://raw.githubusercontent.com/makehumancommunity/makehuman/{REF}/makehuman/data/targets/macrodetails/{name}'
    text=(source_dir/name).read_text() if source_dir else urllib.request.urlopen(url,timeout=30).read().decode('utf-8')
    deltas={}
    for line in text.splitlines():
        f=line.split()
        if len(f)==4 and f[0].isdigit():deltas[int(f[0])]=tuple(map(float,f[1:]))
    zero=(0.,0.,0.)
    def delta(i):
        if i not in edge_for:return deltas.get(i,zero)
        a,b=edge_for[i]; u,v=map(above,(vertices[a],vertices[b]));t=u/(u-v)
        return tuple(x+(y-x)*t for x,y in zip(deltas.get(a,zero),deltas.get(b,zero)))
    # Quarter-millimeter signed deltas are enough for the fitted head.
    blob=array.array('b',(max(-127,min(127,round(v*scale*4000))) for i in ids for v,scale in zip(delta(i),(.100,.084,.092))))
    blobs.append(blob.tobytes())
asset=struct.pack('<4sII',b'WFM2',len(ids),len(blobs))+b''.join(blobs)
target=pathlib.Path(__file__).with_name('assets')/'reference-face-morphs.bin'
target.write_bytes(asset)
print(len(ids),len(blobs),len(asset),hashlib.sha256(asset).hexdigest())
