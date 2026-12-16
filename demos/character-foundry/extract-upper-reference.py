#!/usr/bin/env python3
"""Cut a topologically connected, upper-body-only CC0 derivative on known planes."""
import array
import hashlib
import pathlib
import struct
import sys
import urllib.request

REF = "a8bc2d54ff0ac92e78ff71431b1023eda42bf482"
URL = f"https://raw.githubusercontent.com/makehumancommunity/makehuman/{REF}/makehuman/data/3dobjs/base.obj"
payload = pathlib.Path(sys.argv[1]).read_bytes() if len(sys.argv) > 1 else urllib.request.urlopen(URL, timeout=30).read()
legacy='--reuse-legacy-deltas' in sys.argv
source_dir=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 and not sys.argv[2].startswith('--') else None
source_targets={}
for body in ('male','female'):
    data={}
    for ancestry in (() if legacy else ('african','asian','caucasian')):
        name=f'{ancestry}-{body}-young.target'
        url=f'https://raw.githubusercontent.com/makehumancommunity/makehuman/{REF}/makehuman/data/targets/macrodetails/{name}'
        text=(source_dir/name).read_text() if source_dir else urllib.request.urlopen(url,timeout=30).read().decode('utf-8')
        for line in text.splitlines():
            f=line.split()
            if len(f)!=4 or not f[0].isdigit():continue
            i=int(f[0])
            prior=data.get(i,(0,0,0))
            data[i]=tuple(a+float(b)/3 for a,b in zip(prior,f[1:]))
    source_targets[body]=data
vertices, polys, intersections, raw_faces = [], [], {}, []
morphs={body:[] for body in source_targets}

group = ""
def clip(poly, axis, plane, sign):
    out = []
    for a, b in zip(poly[-1:] + poly[:-1], poly):
        u, v = vertices[a], vertices[b]
        def d(q):
            return sign*(q[1]-5.45-.95*max(0,abs(q[0])-.52)) if axis==3 else sign*(q[axis]-plane)
        du,dv=d(u),d(v)
        a_inside,b_inside=du>=0,dv>=0
        if a_inside != b_inside:
            key = (axis, plane, min(a,b), max(a,b))
            if key not in intersections:
                t = du/(du-dv)
                intersections[key] = len(vertices)
                vertices.append(tuple(i+(j-i)*t for i,j in zip(u,v)))
                for body in morphs:morphs[body].append(tuple(i+(j-i)*t for i,j in zip(morphs[body][a],morphs[body][b])))

            out.append(intersections[key])
        if b_inside:
            out.append(b)
    return out
for line in payload.decode("utf-8").splitlines():
    fields = line.split()
    if not fields:
        continue
    if fields[0] == "v":
        vertices.append(tuple(map(float, fields[1:4])))
        i=len(vertices)-1
        for body,source in source_targets.items():morphs[body].append(source.get(i,(0,0,0)))

    elif fields[0] == "g":
        group = fields[1]
    elif fields[0] == "f" and group == "body":
        poly = [int(i.split("/")[0]) - 1 for i in fields[1:]]
        raw_faces.append(poly)
        for axis, plane, sign in [(1,1.44,1),(3,0,-1)]:
            if len(poly) < 3:
                break
            poly = clip(poly,axis,plane,sign)
        if len(set(poly)) >= 3:
            polys.append(poly)
legacy_ids=sorted({i for face in polys for i in face})
legacy_deltas={}
target_dir=pathlib.Path(__file__).with_name('assets')
if legacy:
    for body in source_targets:
        old=(target_dir/f'upper-{body}-morph.bin').read_bytes()
        if len(old)!=12+len(legacy_ids)*6 or struct.unpack_from('<4sII',old)!=(b'WFH1',len(legacy_ids),0):
            raise ValueError('Legacy morph does not match the pinned original upper topology')
        legacy_deltas[body]=dict(zip(legacy_ids,struct.iter_unpack('<3h',old[12:])))
# The waist cut is for the trunk, not the hands. Include complete fingers
# below it on either side. Reuse intersections at the shared cut.
for original in raw_faces:
    if min(vertices[i][1] for i in original)>=1.44:
        continue
    for plane,sgn in ((3.0,1),(-3.0,-1)):
        if not any((vertices[i][0]-plane)*sgn>=0 for i in original):
            continue
        poly=clip(original,1,1.44,-1)
        if len(poly) < 3:continue
        poly=clip(poly,0,plane,sgn)
        if len(set(poly))>=3:polys.append(poly)
legacy_set=set(legacy_ids)
ids = sorted({i for face in polys for i in face})
index = {old:new for new,old in enumerate(ids)}
positions = array.array("h", (c for i in ids for c in (
    round(vertices[i][0]*.100*50000),
    round(((vertices[i][1]-7.15)*.084+.25)*50000),
    round((vertices[i][2]-.61)*.092*50000))))
triangles = array.array("H",(index[v] for face in polys for k in range(1,len(face)-1) for v in (face[0],face[k],face[k+1])))
if sys.byteorder != "little":
    positions.byteswap()
    triangles.byteswap()
blob=struct.pack("<4sII",b"WFH1",len(ids),len(triangles))+positions.tobytes()+triangles.tobytes()
target=pathlib.Path(__file__).with_name("assets")/"reference-upper.bin"
target.write_bytes(blob)
print(len(ids),len(triangles)//3,len(blob),hashlib.sha256(blob).hexdigest())

for body,delta in morphs.items():
    if legacy:
        d=array.array('h',(x for i in ids for x in legacy_deltas[body].get(i,(0,0,0))))
    else:
        d=array.array('h',(round(v*scale*100000) for i in ids for v,scale in zip(delta[i] if i in legacy_set else (0,0,0),(.100,.084,.092))))
    if sys.byteorder!='little':d.byteswap()
    morph=struct.pack('<4sII',b'WFH1',len(ids),0)+d.tobytes()
    (target.parent/f'upper-{body}-morph.bin').write_bytes(morph)
    print(body,len(morph),hashlib.sha256(morph).hexdigest())
