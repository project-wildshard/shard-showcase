import * as T from 'three';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {finish} from './garment-finish.mjs';
export const BRIDGEWATCH='salt-marshal-robe-bridgewatch';
export const BRIDGEWATCH_BLUE=0x34495c;
const tau=2*Math.PI,{sin:S,cos:C}=Math,{lerp:M,smoothstep:H}=T.MathUtils;
export function fitBridgewatch({spine,b,L,legs,pattern,clothFrames},{surface,strip,fit,follow}){
 const indigo=finish(BRIDGEWATCH_BLUE,'wool'),dark=finish(0x1c2a32,'wool'),ivory=finish(0xc9bfa0,'linen'),
  iron=finish(0x615445,'hide'),oldBrass=finish(0x9c8252,'bronze'),pants=finish(0x3f423f,'wool'),blueGray=finish(0x4c6570,'linen');
 const draft=fittedFieldShell(L,b,pattern,.04,{chestBridge:true});
 const rim=a=>.992-.158*Math.abs(S(a))**4.6;
 function shell(a,v,d=0){
  const p=draft(.5+a/tau,.08+.85*v),r=H(v,.906,1);
  const ease=.004+.017*H(Math.abs(S(a)),.37,.9)*Math.exp(-(((v-.77)/.224)**2))+.013*H(-C(a),.57,.93)*Math.exp(-(((v-.78)/.175)**2));
  const g=d+ease+.0017*S(9*a-9*v)*S(Math.PI*v);
  return [M(p[0],.065*S(a),r)+g*S(a),M(p[1],(.39+.019*Math.max(-C(a),0))*L,r),M(p[2],.012+.060*C(a),r)+g*C(a)];
 }
 const make=(p,n,m,f,U=50,V=34)=>{const o=surface(p,m,f,U,V);o.name='Bridgewatch / '+n;return o;};
 const sew=(p,m,f,w=.0011)=>strip(p,m,Array.from({length:46},(_,i)=>f(i/45)),w);
 const body=(u,v,d=0)=>{const a=(u-.5)*tau;return shell(a,v*rim(a),d);};
 make(spine,'fitted indigo mantle',indigo,body,88,52);
 sew(spine,iron,u=>body(u,.991,.00125),.00115);
 // Double-breasted facings use the same fitted arcs as the real jacket, so
 // they follow the chest rather than separating into stiff straight slabs.
 for(const s of [-1,1]){
  const facing=(u,v,d=0)=>{
   const tip=H(v,.71,1),width=(.078+.213*S(.94*Math.PI*v))*(1-.948*tip);
   const a=s*(.151-.056*v+.397*v*v+width*(u-.5));
   return shell(a,rim(a)*(.067+.885*v-.036*tip*(2*u-1)**2),.0033+d);
  };
  make(spine,'double breasted ivory facing '+s,ivory,facing,24,48);
  sew(spine,blueGray,v=>facing(.92,.06+.899*v,.00145),.00085);
  for(const v of [.26,.405,.55]){
   make(spine,'pressed bronze keeper '+s,oldBrass,(u,w)=>facing(.48+.33*w*S(tau*u),v+.019*w*C(tau*u),.0034+.0009*(1-w)),24,8);
  }
 }
 const waist=(u,v)=>{const a=(u-.5)*tau;return shell(a,.097+.052*v+.010*C(a),.0048);};
 make(spine,'shaped rear stay and sash',dark,waist,80,12);
 sew(spine,oldBrass,u=>waist(u,.19),.0008);
 // This fly/seat band replaces the stock binding. Its grain, colour
 // and front depth match the leg cloth at the moving thigh attachment.
 make(spine,'shaped trouser seat',pants,(u,v)=>{
  const a=(u-.5)*tau;const y=(-.079+.095*v+.014*S(a)**2*(1-v)**2)*L;
  const x=(b.hip*(1.005+.032*S(Math.PI*v))+.0031)*S(a);
  return [x,y,.006+(.088+.009*S(Math.PI*v)+.006*C(a))*C(a)];
 },70,21);
 const seam=(u,v)=>{const a=Math.PI+(.011+.026*(v-.68)**2)*(u-.5);return shell(a,.168+.756*v,.004);};
 make(spine,'stitched center back',blueGray,seam,12,48);
 for(const [i,leg] of legs.entries()){
  const s=i?1:-1,th=fit(leg.thigh,.0059,.0072),sh=fit(leg.shin,.0043,.0052);
  clothFrames.push(fitTrouserLeg(pants,leg,L,th,sh));
  for(const rear of [false,true]){
   // The outer margin narrows above the knuckle arc. Each quarter follows
   // just its own leg: front swings forward, rear stays in its own seam.
   const anchor=follow(leg.upper,s,rear,rear?.49:.67,th,true);
   const pattern=fieldTail(L,b,leg,s,rear,(u,v)=>shell((u-.5)*tau,v+.026,.0025),.316,.402);
   const hem=(u,v,d=0)=>{
    const outward=s<0?1-u:u;
    const pin=.074*Math.pow(outward,1.9)*Math.sin(Math.PI*v*.85);
    const t=M(.158+.069*v,.855-.069*v,u);
    const [x,y,z]=pattern(t,v);
    return [x-s*pin,y+(.036+.041*outward)*v*v*L,z+(rear?-1:1)*(.009+d+.006*S(Math.PI*u)*S(Math.PI*v))];
   };
   make(anchor,rear?'vented long back quarter':'long cutaway front',indigo,hem,52,47);
   const lining=(u,v,d=0)=>hem(u,.876+.107*v,d+.0016);
   make(anchor,'turnback hem facing',dark,lining,43,16);
   sew(anchor,ivory,u=>lining(.008+.983*u,.82,.0012),.00116);
   const edge=s<0?.990:.010;
   sew(anchor,blueGray,v=>hem(edge,.03+.94*v,.0017),.0012);
  }
 }
}
