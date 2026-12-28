from boundary import *
import hashlib
B=bytearray(orig)
def write(a,fmt,type,target=34962):
 a=np.asarray(a,dtype=fmt);B.extend(b'\0'*(-len(B)%4)); G['bufferViews'].append(dict(buffer=0,byteOffset=len(B),byteLength=a.nbytes,target=target));B.extend(a.tobytes())
 q=dict(bufferView=len(G['bufferViews'])-1,componentType={'<f4':5126,'<u2':5123}[fmt],type=type,count=len(a))
 if type=='VEC3':q.update(min=a.min(0).tolist(),max=a.max(0).tolist())
 G['accessors'].append(q);return len(G['accessors'])-1
def read_loop(o,s,mode):
 P,J,W,N,F,L=loops(o)
 I,E=next((I,E) for I,E in L if len(I)>140 and np.all(s*P[I,0]>.12) and P[I,1].min()>(1.28 if mode=="coat" else 1.20))
 graph={p:[] for p in I}
 for a,b in E:graph[a].append(b);graph[b].append(a)
 assert all(len(v)==2 for v in graph.values())
 a=int(I[np.argmax(P[I,1])]);out=[a];curr=graph[a][0]
 while curr!=a:
  out.append(curr);curr=next(c for c in graph[curr] if c!=out[-2])
 Q=P[out]; area=np.sum(Q[:,1]*np.roll(Q[:,2],-1)-Q[:,2]*np.roll(Q[:,1],-1))
 if area<0:out=out[:1]+out[:0:-1]
 out=np.array(out)
 Q=P[out]
 F=F[np.linalg.norm(np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]),axis=1)>1e-12]
 _,idx,inv=np.unique(P.round(5),axis=0,return_index=True,return_inverse=True)
 incident={int(v):[] for v in inv[out]}
 for f in inv[F]:
  for v in f:
   if int(v) in incident:incident[int(v)].append(P[idx[f]].mean(axis=0))
 neighbor=np.array([np.mean(incident[int(q)],axis=0) for q in inv[out]])
 T=Q-neighbor
 along=np.roll(Q,-1,axis=0)-np.roll(Q,1,axis=0)
 along/=np.maximum(np.linalg.norm(along,axis=1,keepdims=True),1e-10)
 T-=np.sum(T*along,axis=1,keepdims=True)*along
 T/=np.maximum(np.linalg.norm(T,axis=1,keepdims=True),1e-10)
 # Smooth exact boundary outward tangent without moving seam vertices.
 T=.17*np.roll(T,-2,axis=0)+.2*np.roll(T,-1,axis=0)+.26*T+.2*np.roll(T,1,axis=0)+.17*np.roll(T,2,axis=0)
 def segment(q):
  a=np.r_[q,q[:1]];d=np.r_[0,np.linalg.norm(np.diff(a,axis=0),axis=1).cumsum()];return d/d[-1]
 t=segment(Q);bot=int(np.argmin(Q[:,1])); t[:bot+1]=.5*t[:bot+1]/t[bot];t[bot+1:]=.5+.5*(t[bot+1:]-t[bot])/(1.-t[bot])
 t[-1]=1.
 return [P[out],N[out],J[out],W[out]],t,get(G["meshes"][o["mesh"]]["primitives"][0]["attributes"]["COLOR_0"])[out],T
coat=obj('GlasswingCourier_coat')
def setup(P,N,J,W):return [list(P),list(N),list(J),list(W)]
def add_weights(J,W):
 ws={}
 for jj,ww in zip(J,W):
  for j,w in zip(jj,ww):ws[int(j)]=ws.get(int(j),0.)+float(w)
 s=sorted(ws.items(),key=lambda x:-x[1])[:4];s += [(0,0.)]*(4-len(s))
 a,b=map(np.array,zip(*s));return a,b/max(b.sum(),1e-9)
def interpolate(X,ts,t):
 P,N,J,W=X; i=np.searchsorted(ts,t,side='right')-1; v=(i+1)%len(P);p=(t-ts[i])/(ts[i+1]-ts[i]);return (1-p)*P[i]+p*P[v],(1-p)*N[i]+p*N[v],J[[i,v]],W[[i,v]]*np.array([[1-p],[p]])
def zipper(a,ta,b,tb):
 i=j=0;F=[]
 while i<len(a) or j<len(b):
  if j==len(b) or (i<len(a) and ta[i+1]<=tb[j+1]):
   F.append([a[i%len(a)],a[(i+1)%len(a)],b[j%len(b)]]);i+=1
  else:
   F.append([a[i%len(a)],b[(j+1)%len(b)],b[j%len(b)]]);j+=1
 return F
def sin0(u):return np.sin(np.pi*u)
info={}
for side,sign in [('left',1),('right',-1)]:
 q=obj('9S tailored jacket · '+side+' long sleeve'); A,ta,ac,at=read_loop(coat,sign,'coat');D,td,dc,dt=read_loop(q,sign,'sleeve')
 ca,sa=G['skins'][coat['skin']],G['skins'][q['skin']];assert ca['joints']==sa['joints'] and np.array_equal(get(ca['inverseBindMatrices']),get(sa['inverseBindMatrices']))
 P,N,J,W=setup(*A); TT=list(ta[:-1]); PF=[];C=ac.tolist();start=list(range(len(P)));ts=ta
 for lev,u in enumerate([.14,.29,.44,.59,.74,.89]):
  K=156;mt=np.linspace(0,1,K+1);last=[]
  for t in mt[:-1]:
   x,a,ja,wa=interpolate(A,ta,t);y,b,jb,wb=interpolate(D,td,t)
   j,w=add_weights(np.r_[ja,jb],np.r_[wa*(1-u),wb*u]);normal=(1-u)*a+u*b;normal/=np.linalg.norm(normal)
   p=(1-u)*x+u*y; n0=np.array([.22*sign,p[1]-1.428,(p[2]+.012)*1.04]);n0/=max(np.linalg.norm(n0),1e-9)
   d1=np.array([np.interp(t,ta,np.r_[at[:,c],at[0,c]]) for c in range(3)])
   d2=np.array([np.interp(t,td,np.r_[dt[:,c],dt[0,c]]) for c in range(3)])
   gain=np.clip(np.linalg.norm(y-x)*.80,.014,.043)
   ss=u*u*(3.-2*u)
   p=(1-ss)*x+ss*y + (gain*(1-u)**2*u)*d1 + (gain*u*u*(1-u))*d2
   ux=np.array([sign,0.,0.])
   p+=sin0(u)**2*(.003*n0+.003*ux*(1-u))
   q0=.65+.35*np.sin(51.*t+5*u)**2
   color=(1-u)*np.array([np.interp(t,ta,np.r_[ac[:,c],ac[0,c]]) for c in range(3)])+u*np.array([np.interp(t,td,np.r_[dc[:,c],dc[0,c]]) for c in range(3)])
   last.append(len(P));TT.append(t);P.append(p);N.append(normal);J.append(j);W.append(w);C.append(color.tolist())
  PF+=zipper(start,ts,last,mt);start=last;ts=mt
 ix=len(P);Pd,Nd,Jd,Wd=D
 P.extend(Pd);TT.extend(td[:-1]);N.extend(Nd);J.extend(Jd);W.extend(Wd);C.extend(dc.tolist());last=list(range(ix,len(P)))
 PF+=zipper(start,ts,last,td)
 P=np.array(P);N=np.array(N);F=np.array(PF);T=np.asarray(TT)
 # Both shell sections overlap above their medial axilla. Work on the exposed lower crescent only,
 # stopping exactly at the turn where signed lateral separation becomes <= 11mm.
 xp=np.interp(T,ta,np.r_[A[0][:,0],A[0][0,0]]);yp=np.interp(T,td,np.r_[D[0][:,0],D[0][0,0]])
 sep=(yp-xp)*sign
 F=F[np.all(sep[F]>=.011,axis=1)]
 # Keep primitive storage tight; explicit source and seam provenance stay unchanged.
 ixmask=(np.arange(len(P))>=len(A[0]))&(np.arange(len(P))<ix)
 Q=P[F];normal=np.cross(Q[:,1]-Q[:,0],Q[:,2]-Q[:,0]);nd=N[F].sum(1); ifflip=np.median((normal*nd).sum(1))<0
 if ifflip:F=F[:,::-1];normal=-normal
 nn=np.zeros_like(N);np.add.at(nn,F[:,0],normal);np.add.at(nn,F[:,1],normal);np.add.at(nn,F[:,2],normal)
 nn/=np.maximum(np.linalg.norm(nn,axis=1,keepdims=True),1.e-12)
 k=(np.arange(len(N))>=len(A[0]))&(np.arange(len(N))<ix)
 N[k & (np.linalg.norm(nn,axis=1)>.8)]=nn[k & (np.linalg.norm(nn,axis=1)>.8)]
 E=np.c_[F.reshape(-1),F[:,[1,2,0]].reshape(-1)]; key=np.sort(E,axis=1)
 _,ki,ni=np.unique(key,axis=0,return_inverse=True,return_counts=True)
 cs=np.bincount(ki,weights=np.where(E[:,0]<E[:,1],1,-1))
 assert np.all(cs[ni==2]==0)
 
 assert len(P)<65535 and sum(np.linalg.norm(normal,axis=1)<1e-12)==0
 used,fi=np.unique(F,return_inverse=True); F=fi.reshape(-1,3); counter_coat=int(sum(used<len(A[0])));counter_sleeve=int(sum(used>=ix)); P,N,J,W,C=(np.asarray(a)[used] for a in (P,N,J,W,C))
 mi=len(G['materials']);G['materials'].append(dict(name='9S connected jacket armscye / '+side,doubleSided=True,pbrMetallicRoughness=dict(baseColorFactor=[1.,1.,1.,1.],roughnessFactor=.92,metallicFactor=0)))
 attrs={k:write(a,d,t) for k,a,d,t in [('POSITION',P,'<f4','VEC3'),('NORMAL',N,'<f4','VEC3'),('JOINTS_0',J,'<u2','VEC4'),('WEIGHTS_0',W,'<f4','VEC4'),('COLOR_0',C,'<f4','VEC3')]}
 G['meshes'][coat['mesh']]['primitives'].append(dict(attributes=attrs,indices=write(F.reshape(-1),'<u2','SCALAR',34963),material=mi))
 info[side]=dict(exactCoatSeamVertices=counter_coat,exactSleeveSeamVertices=counter_sleeve,tris=len(F),sameSkin=coat['skin'])
B.extend(b'\0'*(-len(B)%4));G['buffers'][0]['byteLength']=len(B);j=json.dumps(G,separators=(',',':'),ensure_ascii=False).encode();j+=b' '*(-len(j)%4)
Path(sys.argv[2]).write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(j)+len(B),len(j),b'JSON')+j+struct.pack('<I4s',len(B),b'BIN\0')+B)
Path('bridge-v4-build.json').write_text(json.dumps(info,indent=2)); print(info)
