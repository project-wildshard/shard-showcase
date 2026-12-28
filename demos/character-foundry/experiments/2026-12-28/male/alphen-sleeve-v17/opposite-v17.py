import numpy as np,struct,sys,json
from pathlib import Path
raw=Path(sys.argv[1]).read_bytes();n=struct.unpack_from('<I',raw,12)[0];g=json.loads(raw[20:20+n]);B=bytearray(raw[28+n:])
def acc(i):
 a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];d=np.dtype({5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']]);c={'VEC3':3,'VEC4':4,'SCALAR':1}[a['type']];return np.ndarray((a['count'],c),dtype=d,buffer=raw,offset=28+n+v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',d.itemsize*c),d.itemsize)).copy()
def pnode(name):
 o=next(x for x in g['nodes'] if name in x.get('name',''));p=g['meshes'][o['mesh']]['primitives'][0]
 v,n,j,w=[acc(p['attributes'][x]) for x in ('POSITION','NORMAL','JOINTS_0','WEIGHTS_0')];ind=acc(p['indices']).reshape(-1,3)
 return o,v,n,j,w,ind
def emit(name,source,cut,bump,color):
 o,v,n,j,w,ij=source;F=np.stack([f(*v.T) for f in cut],axis=1)
 tris=ij[(F[ij]>=0).any(axis=1).all(axis=1)]
 gv=[];gn=[];gj=[];gw=[];C=[]
 for tri in tris:
  vv=[(v[i],n[i],{int(k):float(t) for k,t in zip(j[i],w[i]) if t>0},F[i,:]) for i in tri]
  for i in range(len(cut)):
   nn=[]
   for a,b in zip(vv,vv[1:]+vv[:1]):
    da,db=a[3][i],b[3][i]
    if da>=0:nn.append(a)
    if (da>=0)!=(db>=0):
     s=da/(da-db);weights={k:a[2].get(k,0)*(1-s)+s*b[2].get(k,0) for k in a[2].keys()|b[2].keys()}
     nn.append(tuple(a[k]+s*(b[k]-a[k]) if k!=2 else weights for k in range(4)))
   vv=nn
   if len(vv)<3:break
  if len(vv)<3:continue
  def addp(o,inner=False):
   pp,no,ww,dd=o; no=no/max(np.linalg.norm(no),1e-8)
   p=pp+no*(bump(*pp,float(min(dd)))-(.00145 if inner else 0));gu=sorted(ww.items(),key=lambda x:-x[1])[:4];wg=sum(q for _,q in gu)
   gv.append(p);gn.append(-no if inner else no);gj.append([k for k,_ in gu]+[0]*(4-len(gu)));gw.append([q/wg for _,q in gu]+[0]*(4-len(gu)));C.append(np.asarray(color(*pp,float(min(dd))))*(.68 if inner else 1.))
  for i in range(1,len(vv)-1):
   for vt in (vv[0],vv[i],vv[i+1]):addp(vt)
  for left,right in zip(vv,vv[1:]+vv[:1]):
   if not np.any((abs(left[3])<1e-6)&(abs(right[3])<1e-6)):continue
   for q,inner in ((left,False),(right,False),(right,True),(left,False),(right,True),(left,True)):addp(q,inner)
 if not gv: raise Exception(name)
 def add(a,d,c):
  v=np.array(a,dtype=d)
  B.extend(b'\x00'*(-len(B)%4));g['bufferViews'].append(dict(buffer=0,byteOffset=len(B),byteLength=v.nbytes,target=34962));B.extend(v.tobytes());ac=dict(bufferView=len(g['bufferViews'])-1,componentType={'<f4':5126,'<u2':5123}[d],type=c,count=len(v))
  if a is gv:ac.update(min=v.min(0).tolist(),max=v.max(0).tolist())
  g['accessors'].append(ac);return len(g['accessors'])-1
 props={k:add(a,d,c) for k,a,d,c in [('POSITION',gv,'<f4','VEC3'),('NORMAL',gn,'<f4','VEC3'),('JOINTS_0',gj,'<u2','VEC4'),('WEIGHTS_0',gw,'<f4','VEC4'),('COLOR_0',C,'<f4','VEC3')]}
 material=len(g['materials']);g['materials'].append(dict(name=name,doubleSided=True,pbrMetallicRoughness=dict(baseColorFactor=[1,1,1,1],metallicFactor=.67,roughnessFactor=.41)))
 mesh=len(g['meshes']);g['meshes'].append(dict(name=name,primitives=[dict(attributes=props,material=material)]))
 node=len(g['nodes']);g['nodes'].append(dict(name=name,mesh=mesh,skin=o['skin']))
 g['scenes'][g.get('scene',0)]['nodes'].append(node)
 return len(gv)//3

skin=pnode('Humanoit_Momentum_Body')
def sm(a,b,x):t=np.clip((x-a)/(b-a),0.,1.);return t*t*(3-2*t)
def cut(x,y,z):
 # tailor to arm axis (from shoulder down and outward), exclude medial armpit.
 reach=(-x-.195)*.5 + (1.47-y)*.866
 medial=sm(1.290,1.332,y)*(1-sm(1.376,1.405,y))*sm(-.040,-.010,z)*(1-sm(.053,.074,z))
 shoulder=-x-.209+.045*sm(1.39,1.51,y)-.027*medial
 return np.minimum(np.minimum(reach+.040,.226-reach),shoulder)
def bump(x,y,z,e):
 reach=(-x-.195)*.5 + (1.47-y)*.866
 hem=sm(.207,.224,reach)
 return .0085+.0020*hem+.0012*(np.sin(117*x+9*y+24*z)**2)*sm(.000, .012, e)
def textile(x,y,z,e):
 reach=(-x-.195)*.5 + (1.47-y)*.866
 weave=.82+.18*np.sin(x*1170+y*822+z*589)**2
 hem=sm(.204,.212,reach)*(1-sm(.218,.228,reach))
 seam=np.exp(-((e-.0027)/.00078)**2)
 return (np.array([.025,.038,.056])*(1-hem)+np.array([.071,.087,.115])*hem+seam*np.array([.011,.015,.022]))*weave
name='Alphen opposite sleeve / woven midnight underlayer'
parts={name:emit(name,skin,[cut],bump,textile)}
g['materials'][-1]['pbrMetallicRoughness'].update(metallicFactor=0.,roughnessFactor=.88)
B.extend(b'\x00'*(-len(B)%4));g['buffers'][0]['byteLength']=len(B);q=json.dumps(g,separators=(',',':'),ensure_ascii=False).encode();q+=b' '*(-len(q)%4)
Path(sys.argv[2]).write_bytes(struct.pack('<III',0x46546c67,2,28+len(q)+len(B))+struct.pack('<I4s',len(q),b'JSON')+q+struct.pack('<I4s',len(B),b'BIN\x00')+B)
assert bytes(B[:len(raw[28+n:])])==raw[28+n:];print(json.dumps(parts),flush=True)
