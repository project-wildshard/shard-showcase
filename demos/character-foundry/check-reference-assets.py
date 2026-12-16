#!/usr/bin/env python3
"""Fail before shipping if an anatomy derivative is missing, incomplete, or too large."""
from pathlib import Path
from struct import unpack_from

root=Path(__file__).with_name("assets")
expected={
    'reference-head.bin':(4440,26484),
    'reference-upper.bin':(5105,29970),
    'reference-leg.bin':(1701,10068),
    'reference-lower.bin':(3571,21288),
    'upper-male-morph.bin':(5105,0),
    'upper-female-morph.bin':(5105,0),
}
total=0
for name,(verts,indices) in expected.items():
    data=(root/name).read_bytes()
    assert len(data)==12+6*verts+2*indices, name
    magic,v,i=unpack_from('<4sII',data)
    assert (magic,v,i)==(b'WFH1',verts,indices),name
    if i:
        lo=min(unpack_from('<'+'H'*i,data,12+6*v))
        hi=max(unpack_from('<'+'H'*i,data,12+6*v))
        assert 0<=lo<=hi<v,name
    if name=='reference-lower.bin':
        parents=list(range(v))
        def root_of(j):
            while parents[j]!=j:
                parents[j]=parents[parents[j]]
                j=parents[j]
            return j
        ix=unpack_from('<'+'H'*i,data,12+6*v)
        for a,b,c in zip(ix[0::3],ix[1::3],ix[2::3]):
            x,y,z=map(root_of,(a,b,c))
            parents[y]=parents[z]=x
        assert len(set(map(root_of,range(v))))==1,'lower-body derivative includes disconnected islands'
    total+=len(data)
assert total<328000,total
uv=(root/'reference-head-uv.bin').read_bytes()
assert unpack_from('<4sI',uv)==(b'WFU1',4440)
assert len(uv)==8+6*4440
webp=(root/'reference-face-albedo.webp').read_bytes()
assert webp[:4]==b'RIFF' and webp[8:12]==b'WEBP'
assert unpack_from('<I',webp,4)[0]+8==len(webp)
forms=(root/'reference-face-morphs.bin').read_bytes()
assert unpack_from('<4sII',forms)==(b'WFM2',4440,6)
assert len(forms)==12+18*4440
total+=len(uv)+len(webp)+len(forms)
assert total<481000,total
print(f'Nine licensed reference derivatives verified, {total:,} bytes loaded in total.')
