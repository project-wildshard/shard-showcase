import {finish,anchorWeave} from './garment-finish.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
const P=Math.PI,T=2*P,S=Math.sin,C=Math.cos,mix=(a,b,t)=>a+(b-a)*t;
export const NARI_EMBASSY='frost-shepherd-embassy-jacket';
export const EMBASSY_NAVY=0x202335;
export function fitNariEmbassy({spine,b,L,legs,clothFrames,at,collar,panel,braid,fit,follow,ball}){
 const navy=finish(EMBASSY_NAVY,'linen'),pant=finish(0x292633,'wool'),wine=finish(0x702e49,'silk');
 const depth=finish(0x35293e,'linen'),ivory=finish(0xc5b99c,'linen'),lining=finish(0x958570,'linen');
 const cord=finish(0xa47b85,'silk'),bright=finish(0x94704e,'bronze');
 for(const m of [wine,ivory,lining])m.side=2;
 // A notch is cut into the lapel outline rather than painted on the
 // torso. The roll lifts slowly from the chest before the folded edge.
 const lapel=(side,u,v,d=0)=>{
  const notch=.029*Math.exp(-(((v-.68)/.059)**2));
  const width=.016+.028*S(P*v)**1.38-notch;
  const line=.012+.104*Math.pow(v,.81)-.015*S(P*v);
  return at(.5+side*(line+(u-.41)*width),.46+.535*v,.0041+.0043*S(P*u)*S(P*v)+d);
 };
 for(const side of [-1,1]){
  panel(spine,wine,'folded cranberry notch lapel',(u,v)=>lapel(side,u,v),25,38);
  braid(spine,cord,v=>lapel(side,.92,v,.0012),.00059,49);
  const pocket=(u,v,d=0)=>at(.5+side*(.044+.115*u),.386+.026*v+.028*(1-u),.00499+d);
  panel(spine,depth,'angled cut-in welt',pocket,23,7);
  braid(spine,cord,u=>pocket(u,.70,.0006),.00042,30);
 }
 panel(spine,navy,'fabric collar standing layer',collar,82,28);
 panel(spine,wine,'cranberry collar turn',(u,v)=>collar(u,.874+.119*v,.0014),82,8);
 for(let i=0;i<3;i++){
  const [x,y,z]=at(.516,.431+.062*i,.007);
  ball(spine,bright,x,y,z,.0034,.0034,.0016);
 }
 const blend=(u,v,d=0)=>{
  const a=(u-.5)*T,[x,y,z]=at(u,.395,.0031);
  const [rx,ry,rz]=at(u,.187,.0024),spread=.0018*S(P*v)**1.15+.0013*S(11*a+2*v)*S(P*v);
  return [mix(x,rx,v)+S(a)*(d+spread),mix(y,ry,v)+.009*v*S(2*a+.45)*L,mix(z,rz,v)+C(a)*(d+spread)];
 };
 panel(spine,navy,'reduced waist vent and skirt base',blend,86,24);
 // Separate angled fronts join visibly over the short loose underlay.
 for(const side of [-1,1]){
  const flap=(u,v,d=0)=>{
   const a=.5+side*(.012+.217*u+.020*v*(1-u)),[x,y,z]=blend(a,v,.0042+.0056*v+d);
   return [x,y-.006*v*v*(.125+.875*S(P*u)),z];
  };
  panel(spine,side<0?navy:depth,'narrow shaped coat front',flap,39,24);
  braid(spine,depth,u=>flap(u,.952,.00064),.00068,44);
 }
 for(const leg of legs){
  const th=fit(leg.thigh,.0035,.0043),sh=fit(leg.shin,.0035,.0043);
  clothFrames.push(fitTrouserLeg(pant,leg,L,th,sh));
 }
 // Anchored at one collarbone: the shoulder passes behind the arm before
 // narrowing at the waist. Two strips track each other but open below
 // the pinned root, so the cape has a visible slit rather than a solid slab.
 const shoulder=(u,v,d=0)=>{
  const a=.5+.153+.148*v+(u-.5)*.069;
  return at(a,.960+.024*S(P*v)-.064*v,.0075+.0135*S(P*v)**1.4+d);
 };
 panel(spine,ivory,'one-shoulder cape saddle',shoulder,30,29);
 braid(spine,lining,v=>shoulder(.97,v,.0009),.00070,31);
 const [bx,by,bz]=shoulder(.56,.091,.0081);
 ball(spine,bright,bx,by,bz,.0067,.0070,.0025);
 const panels=[];
 for(const half of [0,1]){
  function draft(u,v,phase=0,walk=false){
   const k=half?(.46+.09*v):0, q=half?mix(k,1,u):mix(0,.56-.10*v,u);
   const start=shoulder(q,1,.0036);
   const ride=v**.88,free=v*v*(1-.11*v);
   const width=.139+.041*S(P*v);
   const y=start[1]-(.385+.071*half+.024*S(P*u))*v*L;
   const x=mix(start[0],(.064+(q-.51)*width+.044*S(v*P*.71))*L,ride)
     +(.013*S(phase*.93+.10*half)+.005*C(phase*1.87))*free*(walk?1:.29);
   const z= mix(start[2],(-.150-.028*S(P*v)-.010*v)*L,Math.min(1,v*3.8))
     +(.007*S(14*u+v*1.5)+.004*C(22*u-5*v))*S(P*v)**.73
     -(.008*S(phase*1.04-.5*v)+.005*C(phase*1.91))*free*(walk?1:.26);
   return [x,y,z];
  }
  for(const [mat,tag,make] of [[ivory,'twill cape side',draft],
      [lining,'folded lower cape facing',(u,v,p,w)=>{const a=draft(u,.937+.062*v,p,w);return [a[0],a[1],a[2]-.0012];}]]){
   const nr=tag.includes('facing')?8:40,nc=44;
   const obj=panel(spine,mat,tag,make,nc,nr);
   anchorWeave(obj,Float32Array.from(obj.geometry.attributes.position.array));panels.push({obj,nr,nc,make});
  }
 }
 clothFrames.push((phase,walk)=>{
  for(const {obj,nr,nc,make} of panels){
   const a=obj.geometry.attributes.position;
   for(let j=0;j<=nr;j++)for(let i=0;i<=nc;i++)a.setXYZ(j*(nc+1)+i,...make(i/nc,j/nr,phase,walk));
   a.needsUpdate=true;obj.geometry.computeVertexNormals();obj.geometry.computeBoundingSphere();
  }
 });
}
