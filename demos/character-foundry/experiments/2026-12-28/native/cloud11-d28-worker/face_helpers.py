import numpy as np, struct, json, io
from pathlib import Path
from PIL import Image
def source(path):
 b=Path(path).read_bytes();l=struct.unpack_from('<I',b,12)[0];return json.loads(b[20:20+l]),b[28+l:]
def get(g,B,i):
 a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];dt=np.dtype({5125:'<u4',5123:'<u2',5126:'<f4'}[a['componentType']]);n={'SCALAR':1,'VEC2':2,'VEC3':3}[a['type']];return np.ndarray((a['count'],n),dt,buffer=B,offset=v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',dt.itemsize*n),dt.itemsize)).copy()
def body(g,B):
 n=next(n for n in g['nodes'] if n.get('name')=='Humanoit_Momentum_Body');m=g['meshes'][n['mesh']]['primitives'][0];A=m['attributes']
 material=g['materials'][m['material']]['pbrMetallicRoughness'];t=g['textures'][material['baseColorTexture']['index']];i=g['images'][t['source']];v=g['bufferViews'][i['bufferView']]
 image=Image.open(io.BytesIO(B[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']])).convert('RGB')
 return get(g,B,A['POSITION']),get(g,B,A['TEXCOORD_0']),get(g,B,m['indices']).reshape(-1,3),image,material
def sample(a,b,c,W,H,grow=.015):
 mn=np.floor(np.minimum(np.minimum(a,b),c)).astype(int).clip(0,[W-1,H-1]);mx=np.ceil(np.maximum(np.maximum(a,b),c)).astype(int).clip(0,[W-1,H-1])
 M=np.stack([b-a,c-a],axis=1)
 if abs(np.linalg.det(M))<1e-7:return
 x0,y0=mn;x1,y1=mx
 yg,xg=np.mgrid[y0:y1+1,x0:x1+1];xy=np.column_stack((xg.ravel(),yg.ravel()));q=(xy-a)@np.linalg.inv(M).T
 ok=(q>=-grow).all(1)&(q.sum(1)<=1+grow)
 if ok.any():return xy[ok],q[ok]
def smooth(a,b,v):
 u=np.clip((v-a)/(b-a),0,1); return u*u*(3-2*u)
def blend(a,b,s):return a+(np.asarray(b)-a)*s[...,None]
