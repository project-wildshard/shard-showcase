import * as T from 'three';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {finish} from './garment-finish.mjs';
export const PASSRIDER='bell-keeper-robe-passrider';
export const PASSRIDER_TWILL=0x424858;
const A=Math.PI*2,{sin:S,cos:C}=Math,{lerp:M,smoothstep:H}=T.MathUtils;
export function fitPassrider({spine,b,L,legs,pattern,clothFrames},{surface,strip,fit,follow}){
 const twill=finish(PASSRIDER_TWILL,'linen'),ink=finish(0x2d323c,'wool'),rust=finish(0x855547,'linen'),
  lead=finish(0x383438,'hide'),brass=finish(0x9f8870,'bronze'),under=finish(0x9e9180,'linen'),
  chalk=finish(0xb2a79a,'linen'),pants=finish(0x35383a,'wool');
 const base=fittedFieldShell(L,b,pattern,.045,{chestBridge:true});
 const rim=a=>.997-.168*Math.abs(S(a))**4.9-.068*Math.max(0,C(a))**6;
 function shape(a,v,d=0){
  const q=base(.5+a/A,.081+.862*v),r=H(v,.901,1);
  const add=.0065+.0155*H(Math.abs(S(a)),.38,.91)*Math.exp(-(((v-.75)/.214)**2))+
   .011*H(-C(a),.59,.93)*Math.exp(-(((v-.76)/.17)**2))+d+
   .00175*S(9*a+11*v)*S(Math.PI*v)**2;
  return [M(q[0],.067*S(a),r)+add*S(a),M(q[1],(.389+.021*Math.max(-C(a),0))*L,r),
   M(q[2],.012+.061*C(a),r)+add*C(a)];
 }
 const panel=(p,n,mat,fn,U=48,V=34)=>{const mesh=surface(p,mat,fn,U,V);mesh.name='Passrider / '+n;return mesh;};
 const seam=(p,mat,fn,w=.0011)=>strip(p,mat,Array.from({length:46},(_,i)=>fn(i/45)),w);
 const jacket=(u,v,h=0)=>{const a=(u-.5)*A;return shape(a,v*rim(a),h);};
 panel(spine,'close woven riding jacket',twill,jacket,84,49);
 seam(spine,ink,u=>jacket(u,.987,.00115),.0014);
 // The soft revers forms a scooped scarf opening; long diagonals, no upright barrel collar.
 const neckline=(u,v,d=0)=>{
  const a=M(-.63,.55,u);
  const curve=.038*S(Math.PI*u)**1.4;
  const depth=.038+.071*S(Math.PI*u)**.8;
  const n=(.983-curve-depth*(1-v))*rim(a);
  return shape(a,n,.0033+d+.0025*S(Math.PI*u)*S(Math.PI*v));
 };
 panel(spine,'stone lintel scarf',under,neckline,58,28);
 seam(spine,ink,u=>neckline(.009+.980*u,.078,.00135),.00145);
 const diagonal=(u,v,d=0)=>{
  const a=.635-1.12*v+.128*S(Math.PI*v)+(u-.5)*(.078+.237*S(Math.PI*v)**.61);
  return shape(a,(.134+.777*v)*rim(a),.0027+d);
 };
 panel(spine,'bias red storm closure',rust,diagonal,38,43);
 seam(spine,chalk,v=>diagonal(.166,.045+.873*v,.0012),.00085);
 // Flat wrapped fasteners are stitched through the overlapping placket.
 for(const v of [.24,.410,.58]){
  panel(spine,'storm closure buckle',brass,(u,k)=>diagonal(.59+.26*k*C(A*u),v+.027*k*S(A*u),.00135+.001*(1-k*k)),30,9);
 }
 const girdle=(u,v)=>{const a=(u-.5)*A;return shape(a,.092+.069*v+.012*S(a-.33),.0048);};
 panel(spine,'lapping waist stay',lead,girdle,70,13);
 seam(spine,chalk,u=>girdle(u,.182),.00072);
 panel(spine,'same-grain trouser rise',pants,(u,v)=>{
  const a=(u-.5)*A,y=(-.077+.092*v+.012*S(a)**2*(1-v)**2)*L;
  return [(b.hip*(1.008+.034*S(Math.PI*v))+.0031)*S(a),y,.006+(.089+.007*S(Math.PI*v)+.006*C(a))*C(a)];
 },68,21);
 // A low-profile dispatch wallet lies against the right-back seam, with its
 // hanging flap sewn to the same piece, wholly inboard of the arm swing.
 const wallet=(u,v,d=0)=>{
  const a=M(2.51,3.23,u)-.058*S(Math.PI*v),y=.186+.245*v+.024*S(Math.PI*u);
  return shape(a,y,.014+d+.0068*S(Math.PI*u)**.65*S(Math.PI*v)**.85);
 };
 panel(spine,'flat rear dispatch wallet',lead,wallet,34,26);
 panel(spine,'curved scarlet wallet flap',rust,(u,v)=>wallet(.014+.97*u,.68+.292*v,.0024),35,12);
 seam(spine,chalk,u=>wallet(.041+.918*u,.735,.0042),.00077);
 for(const [i,leg] of legs.entries()){
  const s=i?1:-1,th=fit(leg.thigh,.0055,.0069),sh=fit(leg.shin,.0040,.0048);
  clothFrames.push(fitTrouserLeg(pants,leg,L,th,sh));
  const rear=follow(leg.upper,s,true,.58,th,true);
  const q=fieldTail(L,b,leg,s,true,(u,v)=>shape((u-.5)*A,v+.012),.158,.223);
  const vent=(u,v,d=0)=>{
   const outward=s<0?1-u:u,t=M(.21+.08*v,.80-.108*v,u);
   const [x,y,z]=q(t,v);
   return [x-s*.011*outward*S(Math.PI*v),y+(.033+.074*outward)*v*v*L,z-.0042-.0046*S(Math.PI*u)*S(Math.PI*v)-d];
  };
  panel(rear,'independent split rising tail '+s,twill,vent,43,33);
  seam(rear,ink,u=>vent(.013+.973*u,.933,.00112),.0018);
  seam(rear,chalk,v=>vent(s<0?.963:.035,.095+.826*v,.00125),.0008);
 }
}
