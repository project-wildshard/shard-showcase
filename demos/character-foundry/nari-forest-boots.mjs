import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {fitAnkleGusset,ringAt} from './garment-cuff.mjs';
import {flexVamp} from './panel-hang.mjs';
export const BELLGROVE_BOOTS='frost-shepherd-bellgrove-boots';
const P=Math.PI,TAU=2*P,S=Math.sin,C=Math.cos, smooth=T.MathUtils.smoothstep;
const line=(fn,n=60)=>Array.from({length:n},(_,i)=>fn(i/(n-1)));
export function bellgroveLast(u,v,side,scale=1,depth=0){
 const a=(u-.5)*TAU,s=S(a),c=C(a),front=Math.max(0,c),rear=Math.max(0,-c);
 const k=smooth(v,0,1),ball=Math.exp(-(((front-.63)/.29)**2));
 const rim=.039+.0038*ball-.0104*k+depth;
 const x=s*rim*(1-.22*front*front)+side*.0064*front**2*(1-k);
 const y=-.0608+.086*v+.011*front**6*(1-v)**3+.0037*rear;
 const z=.040-.037*k+(.104-.058*k+depth)*c+.005*front**4*(1-k);
 return [x*scale,y*scale,z*scale];
}
export function bellgroveShaft(u,v,L,rings,side,depth=0){
 const a=(u-.5)*TAU,s=S(a),c=C(a),front=Math.max(0,c);
 const y=(-.429+.136*v+(.019*front**1.55-.012*Math.max(0,-c)+.008*side*s)*v**4)*L;
 const [rx,rz,z,x]=ringAt(rings,y);
 const fold=.00125*S(9*a-17*v)*Math.exp(-(((v-.30)/.26)**2));
 const ease=.0069+.0024*v+fold+depth;
 return [x+(rx+ease)*s,y,z+(rz+ease)*c];
}
export function fitBellgroveBoots({legs,L,clothFrames},{surface,strip,ball}){
 const leather=finish(0x343c2c,'hide'),lining=finish(0x645b49,'hide'),felt=finish(0x565f48,'wool'),sole=finish(0x201d17,'hide');
 const brass=finish(0xbc945c,'bronze'),thread=finish(0xc5ae78,'linen'),lace=finish(0x3b2c22,'linen');
 for(const [i,leg] of legs.entries()){
  const side=i?1:-1,scale=.96+.04*L;
  const f=(u,v,d=0)=>bellgroveLast(u,v,side,scale,d),g=(u,v,d=0)=>bellgroveShaft(u,v,L,leg.shin,side,d);
  const fore=new T.Group();fore.name='Bellgrove / articulated forefoot';leg.foot.add(fore);
  surface(fore,leather,f,58,34).name='Bellgrove / asymmetrical capped toe';
  const apron=(u,v)=>{const a=.50+(u-.5)*(.622-.136*v*v);return f(a,.098+.42*v,.00162+.00072*S(P*v));};
  surface(fore,felt,apron,44,22).name='Bellgrove / short apron stitched into apron seam';
  for(const u of [.035,.965])strip(fore,thread,line(v=>{const p=apron(u,v);return [p[0]+side*.00037,p[1]+.00062,p[2]+.00044];},42),.00047);
  const welt=(u,v)=>{const [x,y,z]=f(u,0,.0014*S(P*v));return [x,y-(.007+.004*Math.max(0,-C((u-.5)*TAU)))*v,z];};
  surface(leg.foot,sole,welt,57,8);
  surface(leg.foot,sole,(u,v)=>{const [x,y,z]=welt(1-u,1);return [x*v,y,.041+(z-.041)*v];},57,7);
  strip(leg.foot,thread,line(u=>{const [x,y,z]=welt(u,.19);return [x,y+.00032,z];}),.00054);
  clothFrames.push(flexVamp(fore,leg.foot),fitAnkleGusset(leg,felt,u=>f(u,.987),u=>g(u,.127)));
  surface(leg.lower,felt,(u,v)=>g(u,.132+.868*v),57,39).name='Bellgrove / sculpted calf shaft';
  const stay=(u,v,d=0)=>g(u,.116+.172*v,.0019+.0011*S(P*v)+d);
  surface(leg.lower,leather,stay,56,12).name='Bellgrove / leather ankle seam stay';
  strip(leg.lower,thread,line(u=>stay(u,.70,.00062)),.00048);
  const turnover=(u,v,d=0)=>g(u,.854+.145*v,.0019+.0013*S(P*v)+d);
  surface(leg.lower,leather,turnover,58,13).name='Bellgrove / rolled hide cuff';
  strip(leg.lower,thread,line(u=>turnover(u,.41,.00069)),.00066);
  // A padded front tongue houses a three-pair diagonal closure, with an
  // offset overstep that keeps the seam clear of the ankle bend.
  const tongue=(u,v,d=0)=>g(.49+side*.024*v+(u-.5)*(.254-.047*v),.29+.60*v,.0018+.0013*S(P*u)+d);
  surface(leg.lower,lining,tongue,27,25).name='Bellgrove / ribbon tongue and lacing';
  for(const u of [.09,.91])strip(leg.lower,thread,line(t=>tongue(u,t,.0010),36),.00052);
  for(let j=0;j<3;j++){
   for(const side of [.17,.83]){
    const [x,y,z]=tongue(side,.18+.29*j,.0028);
    ball(leg.lower,brass,x,y,z,.0033,.0029,.0019);
   }
   if(j<2)for(const u0 of [.17,.83])strip(leg.lower,lace,line(t=>tongue(u0+(1-2*u0)*t,.18+.29*(j+t),.0036+.0018*S(P*t)),21),.00105);
  }
 }
}
