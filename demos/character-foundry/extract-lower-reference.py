#!/usr/bin/env python3
"""Extract and quantize an articulated lower-body CC0 derivative, trimmed to the torso seam."""
import array
import hashlib
import pathlib
import struct
import sys
import urllib.request

REF="a8bc2d54ff0ac92e78ff71431b1023eda42bf482"
URL=f"https://raw.githubusercontent.com/makehumancommunity/makehuman/{REF}/makehuman/data/3dobjs/base.obj"
payload=pathlib.Path(sys.argv[1]).read_bytes() if len(sys.argv)>1 else urllib.request.urlopen(URL,timeout=30).read()
v=[]; faces=[]; splits={}; group=""
def clip(face,axis,plane,sgn):
    out=[]
    for i,j in zip(face[-1:]+face[:-1],face):
        a,b=v[i],v[j]
        ins_a=(a[axis]-plane)*sgn>=0; ins_b=(b[axis]-plane)*sgn>=0
        if ins_a!=ins_b:
            key=axis,plane,min(i,j),max(i,j)
            if key not in splits:
                f=(plane-a[axis])/(b[axis]-a[axis])
                splits[key]=len(v);v.append(tuple(x+(y-x)*f for x,y in zip(a,b)))
            out.append(splits[key])
        if ins_b:out.append(j)
    return out
for line in payload.decode().splitlines():
    f=line.split()
    if not f:continue
    if f[0]=="v":v.append(tuple(map(float,f[1:4])))
    elif f[0]=="g":group=f[1]
    elif f[0]=="f" and group=="body":
        a=[int(i.split("/")[0])-1 for i in f[1:]]
        a=clip(a,1,1.44,-1)
        if len(a)>=3:a=clip(a,0,3.0,-1)
        if len(a)>=3:a=clip(a,0,-3.0,1)
        if len(set(a))>=3:faces.append(a)
ids=sorted({i for f in faces for i in f});idx={i:j for j,i in enumerate(ids)}
xyz=array.array("h",(c for i in ids for c in (round(v[i][0]*.1*50000),round(((v[i][1]-7.15)*.084+.9)*50000),round((v[i][2]-.61)*.092*50000))))
tris=array.array("H",(idx[j] for p in faces for i in range(1,len(p)-1) for j in (p[0],p[i],p[i+1])))
if sys.byteorder!="little":xyz.byteswap();tris.byteswap()
blob=struct.pack("<4sII",b"WFH1",len(ids),len(tris))+xyz.tobytes()+tris.tobytes()
(pathlib.Path(__file__).with_name("assets")/"reference-lower.bin").write_bytes(blob)
print(len(ids),len(tris)//3,len(blob),hashlib.sha256(blob).hexdigest())
