from face_helpers import *
import scipy.ndimage as ndi
import sys,hashlib
base,out=sys.argv[1:];g,orig=source(base);P,U,F,I,m=body(g,orig);a=np.array(I).astype(np.float64);h,w=a.shape[:2];A=a.copy()
# The painted eye region is identified from exact authored diffuse pixels, not pasted over another mesh.
brows=[(346,433),(589,673)]; rep=[]
for k,(l,r) in enumerate(brows):
 crop=a[305:405,l:r];rgb=np.moveaxis(crop,-1,0); mask=(rgb[0]-rgb[1]<31)&(rgb[0]-rgb[2]<53)
 top=np.array([305+np.flatnonzero(c)[0] if c.any() else np.nan for c in mask.T]);bot=np.array([305+np.flatnonzero(c)[-1] if c.any() else np.nan for c in mask.T]);x0=np.arange(l,r);ii=np.isfinite(top)
 top=ndi.gaussian_filter1d(np.interp(x0,x0[ii],top[ii]),1.6);bot=ndi.gaussian_filter1d(np.interp(x0,x0[ii],bot[ii]),1.6)
 yy,xx=np.mgrid[316:393,l:r];u=(xx-l)/(r-l-1);xc=(.50 if k==0 else .47); inner=u if k==0 else 1-u
 lower=(bot-top)*(.054+.076*np.exp(-((inner-.82)/.16)**2)+.026*np.exp(-((inner-.21)/.16)**2))
 line=top+lower
 span=smooth(0.,.10,u)*smooth(1.,.90,u)
 # Blend new skin hood from exact surrounding skin on same texel columns; weighted coverage avoids flattening lower iris and pupil.
 fade=smooth(top-14.,top-7.,yy)*smooth(line+1.7,line-4.3,yy)*span
 src=a[np.broadcast_to(np.round(top-19).astype(int),(len(yy),len(top))),xx]
 dst=blend(crop[316-305:393-305],src-[8,7,6],fade*.98)
 ridge=(.82+1.30*np.sin(np.pi*u)**.8)
 lash=np.exp(-(.78*(yy-line)/ridge)**2)*span*.63
 jawshade=np.exp(-((yy-line-4.9)/3.75)**2)*span*.15
 dst=blend(dst,[60,38,34],lash);dst=blend(dst,[76,79,82],jawshade)
 A[316:393,l:r]=dst
 rep.append(dict(range=[l,r-1],medianHoodPixels=float(np.median(lower)),maximumHoodPixels=float(np.max(lower))))
# Preserve placement/shape of exact baked brows, but make gold-brown vermiculation sharper.
for l,r in [(343,445),(579,676)]:
 Y,X=np.mgrid[246:306,l:r];region=a[246:306,l:r].copy()
 fresh=ndi.gaussian_filter(region[:,:,0],(6,7))
 k0=smooth(1.6,23.,fresh-region[:,:,0])*smooth(193,161,region[:,:,0])
 z=(.73+.27*np.sin(1.8*X+.61*Y)**2)*smooth(246,256,Y)*smooth(306,291,Y)
 stronger=blend(region,[108,70,44], .63*k0*z)
 A[246:306,l:r]=stronger
A=A.round().clip(0,255).astype('uint8');Image.fromarray(A).save('upper-atlas-v3.png')
tex=m['baseColorTexture']['index'];im=g['textures'][tex]['source'];v=g['images'][im]['bufferView'];b=bytearray(orig);b.extend(b'\0'*(-len(b)%4))
raw=Path('upper-atlas-v3.png').read_bytes();dst=len(g['bufferViews']);g['bufferViews'].append(dict(buffer=0,byteOffset=len(b),byteLength=len(raw)));b.extend(raw);g['images'][im]['bufferView']=dst
n=next(n for n in g['nodes'] if n['name']=='Humanoit_Momentum_Body');p=g['meshes'][n['mesh']]['primitives'][0];ip=p['attributes']['POSITION'];inn=p['attributes']['NORMAL'];N=get(g,orig,inn).astype(float);P=P.astype(float)
def warp(p0):
 p=p0.copy();x,y,z=p.T;ax=abs(x);locus=np.where(x>0,1.6492,1.6500)
 t=smooth(.018,.026,ax)*smooth(.052,.041,ax)*smooth(.100,.113,z)
 ys=locus+np.clip((ax-.033)*.035,-.0004,.0006)
 hood=smooth(1.6465,1.6505,y)*np.exp(-((y-(ys+.004))/.0038)**2)
 shelf=np.exp(-((y-(1.6627+.035*(ax-.035)))/.0052)**2)
 p[:,2]+=t*(.00145*hood+.00115*shelf)
 p[:,1]-=t*(.00074*hood+.00050*shelf)
 p=p0+(p-p0)*smooth(1.6467,1.6486,y)[:,None]
 return p
q=warp(P);ii=np.flatnonzero((q!=P).any(1));S=P[ii];J=np.stack([(warp(S+x)-warp(S-x))/2e-6 for x in np.eye(3)*1e-6],-1)
N[ii]=np.linalg.solve(J.transpose(0,2,1),N[ii,:,None])[:,:,0];N[ii]/=np.linalg.norm(N[ii],axis=1)[:,None]
active=np.isin(F,ii).any(1)
def norms(V):E=V[F[active]];return np.cross(E[:,1]-E[:,0],E[:,2]-E[:,0])
assert np.min((norms(P)*norms(q)).sum(1))>0
for i,V in [(ip,q),(inn,N)]:
 ac=g['accessors'][i]; bv=g['bufferViews'][ac['bufferView']];off=bv.get('byteOffset',0)+ac.get('byteOffset',0);d=V.astype('<f4');b[off:off+d.nbytes]=d.tobytes()
 for k,fn in [('min',np.min),('max',np.max)]:
  if k in ac:ac[k]=fn(d,axis=0).tolist()
b.extend(b'\0'*(-len(b)%4));g['buffers'][0]['byteLength']=len(b);qj=json.dumps(g,ensure_ascii=False,separators=(',',':')).encode();qj+=b' '*(-len(qj)%4)
Path(out).write_bytes(struct.pack('<III',0x46546c67,2,28+len(qj)+len(b))+struct.pack('<I4s',len(qj),b'JSON')+qj+struct.pack('<I4s',len(b),b'BIN\0')+b)
print(json.dumps(dict(sourceSHA=hashlib.sha256(Path(base).read_bytes()).hexdigest(),outSHA=hashlib.sha256(Path(out).read_bytes()).hexdigest(),geometry=dict(verts=len(ii),touchedTriangles=int(active.sum()),maxMM=float(np.linalg.norm(q-P,axis=1).max()*1000),minJacobian=float(np.linalg.det(J).min()),noFlips=True,vertexHeightMinimum=float(P[ii,1].min())),revisedDiffusePixels=int(np.sum((A!=np.array(I)).any(2))),paintedHood=rep),indent=2))
