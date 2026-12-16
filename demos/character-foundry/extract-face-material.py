#!/usr/bin/env python3
"""Extract the licensed head island only, align UV coordinates to the head derivative."""
from collections import Counter, defaultdict
import hashlib
import pathlib
import struct
import sys
from PIL import Image, ImageDraw, ImageFilter

path=pathlib.Path(__file__).with_name('assets')
src=pathlib.Path(sys.argv[1]).read_bytes()
albedo=pathlib.Path(sys.argv[2])
vertices=[];uv=[];raw=[];group=''
for line in src.decode().splitlines():
    t=line.split()
    if not t:continue
    if t[0]=='v':vertices.append(tuple(map(float,t[1:4])))
    elif t[0]=='vt':uv.append(tuple(map(float,t[1:3])))
    elif t[0]=='g':group=t[1]
    elif t[0]=='f' and group=='body':
        raw.append([tuple(int(i)-1 for i in x.split('/')[:2]) for x in t[1:]])

xmin,xmax,ymin,ymax=.635,1.,.142,.826
def inside(t):
    u,v=uv[t]
    return .64<u<1 and .144<v<.821
island=[f for f in raw if all(inside(t) for i,t in f) and max(vertices[i][1] for i,t in f)>5.4]
votes=defaultdict(Counter)
for f in island:
    for i,t in f:votes[i][t]+=1
coords=[]
for i in range(len(vertices)):
    if i in votes:
        u,v=uv[votes[i].most_common(1)[0][0]]
        coords.append(((u-xmin)/(xmax-xmin),(v-ymin)/(ymax-ymin),1.0))
    else:
        coords.append((.5,.5,0.))
def above(p):
    return p[1]-5.45-.95*max(0,abs(p[0])-.52)
cut_edges={}
source_faces=[]
for face in raw:
    f=[i for i,t in face];clipped=[]
    for a,b in zip(f[-1:]+f[:-1],f):
        p,q=vertices[a],vertices[b];sp,sq=above(p),above(q)
        if (sp>=0)!=(sq>=0):
            edge=tuple(sorted((a,b)))
            if edge not in cut_edges:
                t=sp/(sp-sq);cut_edges[edge]=len(vertices)
                vertices.append(tuple(x+(y-x)*t for x,y in zip(p,q)))
                ma,mb=coords[a],coords[b]
                if ma[2]==0 and mb[2]>0:ma=(mb[0],mb[1],0.)
                if mb[2]==0 and ma[2]>0:mb=(ma[0],ma[1],0.)
                coords.append(tuple(x+(y-x)*t for x,y in zip(ma,mb)))
            clipped.append(cut_edges[edge])
        if sq>=0:clipped.append(b)
    if len(clipped)>=3:source_faces.append(clipped)
ids=sorted({i for f in source_faces for i in f})
assert len(ids)==4440
binary=struct.pack('<4sI',b'WFU1',len(ids))+b''.join(struct.pack('<HHH',*(round(max(0,min(1,f))*65535) for f in coords[i])) for i in ids)
(path/'reference-head-uv.bin').write_bytes(binary)

im=Image.open(albedo).convert('RGB');ow,oh=im.size
crop=(round(xmin*ow),round((1-ymax)*oh),round(xmax*ow),round((1-ymin)*oh))
head=im.crop(crop);w,h=head.size
m=Image.new('L',head.size);d=ImageDraw.Draw(m)
for f in island:
    points=[(uv[t][0]*ow-crop[0],(1-uv[t][1])*oh-crop[1]) for i,t in f]
    d.polygon(points,fill=255)
m=m.filter(ImageFilter.MaxFilter(5))
head=Image.composite(head,Image.new('RGB',head.size,(174,116,89)),m)
head.thumbnail((700,975),Image.Resampling.LANCZOS)
head.save(path/'reference-face-albedo.webp',quality=86,method=6)
for f in ['reference-head-uv.bin','reference-face-albedo.webp']:
    b=(path/f).read_bytes()
    print(f,len(b),hashlib.sha256(b).hexdigest())
print('upstream diffuse',hashlib.sha256(albedo.read_bytes()).hexdigest(),albedo.name)
