#!/usr/bin/env python3
"""Create the head-only, quantized derivative from the pinned CC0 MakeHuman OBJ."""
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
out = array.array("h")
for i in ids:
    x, y, z = vertices[i]
    out.extend(round(t * 100000) for t in (x * .100, (y - 7.15) * .084, (z - .61) * .092))
triangles = array.array("H", (
    index[v] for face in source_faces
    for k in range(1, len(face) - 1)
    for v in (face[0], face[k], face[k+1])
))
if sys.byteorder != "little":
    out.byteswap()
    triangles.byteswap()
blob = struct.pack("<4sII", b"WFH1", len(ids), len(triangles)) + out.tobytes() + triangles.tobytes()
target = pathlib.Path(__file__).with_name("assets") / "reference-head.bin"
target.parent.mkdir(exist_ok=True)
target.write_bytes(blob)
print(len(ids), len(triangles) // 3, len(blob), hashlib.sha256(payload).hexdigest(), hashlib.sha256(blob).hexdigest())
