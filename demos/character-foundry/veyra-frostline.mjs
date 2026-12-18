import {Vector3} from 'three';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell} from './fitted-field-shell.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {sew} from './sewn-stitch.mjs';
export const FROSTLINE='moon-cantor-robe-frostline';
export const FROSTLINE_IVORY=0xd5d0c3;
const TAU=2*Math.PI;
export function frostline({spine,b,L,legs,pattern,clothFrames},{surface,strip,fit}){
 const shell=fittedFieldShell(L,b,pattern,.032,{chestBridge:true});
 const ivory=finish(FROSTLINE_IVORY,'linen'),ink=finish(0x272532,'wool'),garnet=finish(0x965159,'silk'),ribbon=finish(0x4a2537,'silk'),braid=finish(0xbca580,'bronze');
 const at=(u,v,d=0)=>{
  const t=TAU*(u-.5),z=.52+.46*v,fold=.0018*Math.sin(t*13)*Math.sin(Math.PI*v)*Math.exp(-((v-.16)**2)/.043);
  const p=shell(u,z);
  const front=Math.max(0,Math.cos(t)),support=.0064*front**2.15*Math.exp(-(((v-.219)/.179)**2));
  return [p[0]+(d+fold+support)*Math.sin(t),p[1],p[2]+(d+fold+support)*Math.cos(t)];
 };
 const waist=(u,v,d=0)=>{
  const t=TAU*(u-.5),s=Math.sin(t),c=Math.cos(t),front=Math.max(c,0),rear=Math.max(-c,0);
  const p=shell(u,.281+.257*v),low=(1-v)**1.52,blend=Math.sin(Math.PI*v)**.82;
  const quarter=Math.max(0,Math.cos(t-1.97))**4;
  const overlap=.011*Math.max(0,Math.cos(t-.84))**8*low;
  const dart=.0056*Math.exp(-(((v-.54)/.24)**2))*Math.pow(Math.abs(s),2.3);
  // Carry the right waist seam over the live iliac crest only. The
  // gusset's crown fades into the waist band and its feet into the
  // trouser overlap, leaving the straight leg and opposite side alone.
  const saddleGore=b.duelist?.017*Math.exp(-(((t-1.79)/.74)**2))*Math.sin(Math.PI*v)**.87:0;
  const fittedSeat=b.duelist?low*(.007*front+.024*rear)+saddleGore:0;
  const seatHem=b.duelist?low*(.020+.031*rear+.003*front)*(1-.22*quarter):0;
  const taperBand=.0058*Math.sin(Math.PI*v)**1.2*Math.abs(s)**3.5*(1-.90*Math.exp(-(((t-1.78)/.46)**2)));
  const settle=fittedSeat+.0049*rear*low+.0036*rear*Math.sin(Math.PI*v)**1.19+.0014*Math.sin(7*t-2*v)*blend-taperBand;
  return [p[0]*(1-.069*low)+(.0031+.0018*blend-dart+settle+d)*s,p[1]-L*(low*(.013+.026*quarter)+seatHem)+overlap,p[2]*(1-.049*low)+(.0051+.008*low*rear+.002*low*front+settle+d)*c];
 };
 const line=(fn,n=68)=>Array.from({length:n},(_,i)=>fn(i/(n-1)));
 surface(spine,ink,waist,108,35).name='Frostline / high waist and seat';
 surface(spine,ivory,at,108,46).name='Frostline / short chalk wrap jacket';
 const turnback=finish(0xbfae9d,'linen');
 // Roll the outer edge with the same fitted draft instead of leaving
 // a raw triangular cliff where the neck meets the garment.
 const bound=(u,v,d=0)=>at(u,.935+.064*v,.00110+.00145*Math.sin(Math.PI*v)+d);
 surface(spine,turnback,bound,110,10).name='Frostline / folded linen neckline';
 sew(spine,ivory,line(u=>bound(u,.55,.00072),87),{pitch:.0069,length:.0025,width:.00048,lift:.00058});
 const lapel=(u,v,d=0)=>at(.668-.265*v+(u-.5)*(.014+.063*Math.sin(Math.PI*v)**1.1),.012+.975*v,.0021+d+.0009*Math.sin(Math.PI*u));
 surface(spine,turnback,lapel,25,57).name='Frostline / bias-cut wrap turnback';
 strip(spine,ribbon,line(v=>lapel(.87,v,.00042)),.00115);
 strip(spine,braid,line(v=>lapel(.21,v,.00051)),.00053);
 const sashTop=(u,v,d=0)=>waist(u,.875+.115*v,.0028+d+.0011*Math.sin(Math.PI*v));
 surface(spine,ribbon,sashTop,107,8).name='Frostline / shaped garnet waist ribbon';
 strip(spine,braid,line(u=>sashTop(u,.78,.0010),85),.00064);
 strip(spine,ribbon,line(v=>waist(.59-.022*Math.sin(Math.PI*v),.120+.746*v,.0038),39),.0010);
 const tabs=(u,v)=>waist(.618+.021*u,.742+.068*v,.0038+.0004*Math.sin(Math.PI*u));
 surface(spine,ribbon,tabs,11,8).name='Frostline / small ribbon keeper';
 // Attached at the right bias seam; follows the thigh envelope but
 // is not parented to it. The free end catches up after the leg turns.
 const [left,right]=legs;
 for(const l of [left,right]){
  const th=fit(l.thigh,.004,.006),sh=fit(l.shin,.002,.003);
  clothFrames.push(fitTrouserLeg(ink,l,L,th,sh));
 }
 const PHI=84,Y=22,cache=new Float32Array(PHI*(Y+1)*3);
 for(let j=0;j<=Y;j++)for(let i=0;i<PHI;i++)cache.set(waist(i/PHI,j/Y),(j*PHI+i)*3);
 const mix=(a,b,w)=>a+(b-a)*w;
 const capSash=(x,y,z)=>{
  const theta=Math.atan2(x,z-.012),q=((.5+theta/TAU+1)%1)*PHI,a=Math.floor(q),b=(a+1)%PHI,t=q-a;
  const read=(j,k)=>mix(cache[(j*PHI+a)*3+k],cache[(j*PHI+b)*3+k],t);
  let lo=0,hi=Y;
  while(hi-lo>1){const m=(hi+lo)>>1;if(read(m,1)<y)lo=m;else hi=m;}
  const low=read(lo,1),high=read(hi,1),u=Math.min(1,Math.max(0,(y-low)/Math.max(.0001,high-low)));
  const dy=Math.abs(mix(low,high,u)-y);if(dy>.025*L)return z;
  const px=mix(read(lo,0),read(hi,0),u),pz=mix(read(lo,2),read(hi,2),u);
  const projection=pz-(x-px)*Math.tan(theta)*.58;
  return z+Math.min(.035,Math.max(0,projection+.0042-z))*(1-dy/(.025*L));
 };
 let phase=0,walk=false,clear=0;
 const p=new Vector3();
 const flag=(u,v,d=0)=>{
  const t=.622+.111*u+.028*v, [x,y,z]=waist(t,.92),w=v**1.48,lag=walk?Math.sin(phase-1.4*v):0;
  const xx=x+w*(.135+.020*lag)+d,yy=y-L*v*(.298+.082*Math.sin(Math.PI*(.15+.74*u)));
  let zz=z+.008+w*(.060+clear+.019*Math.sin(3.1*u+.8*v)+.012*lag);
  // The top portion of the bias sash traverses the fitted saddle. Find
  // the local waist envelope so the silk cannot pass back into the fly.
  // Lower free fabric keeps its existing delayed motion.
  if(v<.53)zz=capSash(xx,yy,zz);
  return[xx,yy,zz];
 };
 const hem=(u,v)=>flag(u,.962+.037*v,.0017),fold=(u,v)=>flag(.035+.036*u,v,.0019);
 const layers=[[surface(spine,garnet,flag,42,35),42,35,flag],[surface(spine,ribbon,hem,42,5),42,5,hem],[surface(spine,braid,fold,6,35),6,35,fold]];
 layers[0][0].name='Frostline / bias hanging sash';
 clothFrames.push((t,moving)=>{
  phase=t;walk=moving;spine.updateWorldMatrix(true,false);right.upper.updateWorldMatrix(true,false);
  right.upper.localToWorld(p.set(0,-.22*L,.031));spine.worldToLocal(p);
  clear=Math.max(0,Math.min(.10,(p.z-.03)*.69));
  for(const [mesh,C,R,shape] of layers){
   const a=mesh.geometry.attributes.position;
   for(let j=0;j<=R;j++)for(let k=0;k<=C;k++)a.setXYZ(j*(C+1)+k,...shape(k/C,j/R));
   a.needsUpdate=true;mesh.geometry.computeVertexNormals();mesh.geometry.computeBoundingSphere();
  }
 });
}
