import * as T from 'three';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {finish} from './garment-finish.mjs';
const TAU=Math.PI*2,S=Math.sin,C=Math.cos,M=T.MathUtils.lerp,H=T.MathUtils.smoothstep;
export const SLATE_FIELDCOAT='thornrunner-robe-bridgewarden';
export const SLATE_CANVAS=0xa18760;
const line=(f,n=36)=>Array.from({length:n},(_,i)=>f(i/(n-1)));

export function slateFieldcoat({spine,b,L,legs,clothFrames,pattern},{surface,strip,fit,follow}){
 const canvas=finish(SLATE_CANVAS,'linen'),mountain=finish(0x4b5340,'wool'),
  wool=finish(0x2c3930,'wool'),leather=finish(0x62442d,'hide'),oat=finish(0xd7c6a1,'linen'),
  trousers=finish(0x4b4336,'wool'),copper=finish(0xaf8050,'bronze');
 const fabric=fittedFieldShell(L,b,pattern,.035,{chestBridge:true});
 const shape=(a,v,d=0)=>{
  const fore=C(a), lateral=Math.abs(S(a));
  const armZone=T.MathUtils.smoothstep(lateral,.37,.84);
  // Keep the upper canvas above the loaded wool at the front and rear rim, without changing its waist.
  const backClearance=.010*H(-fore,.62,.96)*Math.exp(-(((v-.79)/.161)**2));
  const allowance=(.008+.007*Math.max(fore,0))*Math.exp(-(((v-.73)/.211)**2))*armZone+backClearance;
  const shell=fabric(.5+a/TAU,.083+.866*v);
  const local=d+allowance;
  const r=pattern(a,.065*L);
  const round=T.MathUtils.smoothstep(v,.15,.89);
  const collar=T.MathUtils.smoothstep(v,.913,1);
  const baffle=.0019*S(13*a-8*v)*S(Math.PI*v);
  return [M(shell[0],(.070+.004*S(a)**2)*S(a),collar)+(local+baffle)*S(a),
   M(shell[1],(.373+.026*Math.max(0,-C(a)))*L,collar),
   M(shell[2],.012+(.067+.002*round)*C(a),collar)+(local+baffle)*C(a)+.002*r];
 };
 const cut=(v)=>.056+.284*v**2.1+.020*S(Math.PI*v);
 const seam=(p,m,fn,w=.0011)=>strip(p,m,line(fn),w);
 const piece=(p,n,m,fn,U=46,V=30)=>{const object=surface(p,m,fn,U,V);object.name='Slate field coat / '+n;return object;};
 piece(spine,'oat linen throat and open waistcoat',oat,(u,v)=>shape((2*u-1)*(.15+.38*v),.17+.813*v,.0008));
 const rim=a=>.999-.182*Math.pow(Math.abs(S(a)),4.55);
 const top=(u,v,d=0)=>{const a=M(cut(v),TAU-cut(v),u);return shape(a,v*rim(a),.0038+d);};
 piece(spine,'waxless canvas field coat',canvas,top,96,54);
 seam(spine,leather,u=>top(u,.992,.00135),.00135);
 for(const side of [-1,1]){
  const facing=(u,v,d=0)=>shape(side*(cut(v)+(.055+.30*T.MathUtils.smoothstep(v,.69,.96))*u),(.11+.876*v)*rim(side*(cut(v)+.36*u)),.0056+d);
  piece(spine,'olive lapel facing '+side,mountain,facing,14,37);seam(spine,oat,v=>facing(.14,v,.0010),.0009);
  const pocket=(u,v,d=0)=>shape(side*(.36+.65*u),.23+.027*u+.116*v,.0056+d+.0016*S(Math.PI*u)*S(Math.PI*v));
  piece(spine,'buttoned leather map pocket '+side,leather,pocket,21,18);
  piece(spine,'cut flap '+side,canvas,(u,v)=>pocket(u,.68+.28*v,.0017),22,8);
  seam(spine,oat,u=>pocket(.07+.86*u,.16,.0010),.00075);
 }
 const belt=(u,v)=>shape((u-.5)*TAU,.107+.044*v-.015*C(TAU*u),.0088);
 piece(spine,'narrow waxed travel belt',leather,belt,74,11);
 piece(spine,'rounded copper buckle',copper,(u,v)=>{
  const a=TAU*u;return shape(.08+.096*C(a)*v,.134+.027*S(a)*v,.0120);},30,9);
 seam(spine,leather,u=>shape(M(2.42,3.86,u),.672+.032*S(Math.PI*u),.0048),.00076);
 // Dispatch harness is cut on the coat pattern, crossing the chest without
 // tracking an arm. The shoulder-side minimum follows the actual
 // canvas neckline; a separate keeper wraps the full closure around the belt.
 const harness=finish(0x59443c,'hide'),turning=finish(0x957052,'hide'),stitched=finish(0x9e8666,'linen');
 const center=(v,back=false)=>back?M(4.91,2.20,v)+.05*S(Math.PI*v):M(-1.12,1.11,v)+.11*S(Math.PI*v);
 const strap=(u,v,back=false,d=0)=>{
  const a=center(v,back)+(.099+.012*S(Math.PI*v))*(2*u-1);
  const shoulder=H(v,.69,1),f=H(v,.26,.51);
  const y=.12+.720*v+.024*shoulder+.051*f;
  return shape(a,Math.min(y,rim(a)*.979),.0114+d+.0022*S(Math.PI*u));
 };
 for(const back of [false,true]){
  piece(spine,back?'back dispatch strap':'cross-body dispatch strap',harness,(u,v)=>strap(u,v,back),18,57);
  for(const u of [.14,.86])seam(spine,stitched,v=>strap(u,.025+.94*v,back,.00135),.00067);
 }
 // The wearer can detach the web from stitched canvas tabs rather
 // than trapping it under the arm. Both tabs land below the jacket rim.
 for(const back of [false,true]){
  const tab=(u,v,d=0)=>strap(-.43+1.86*u,.913+.087*v,back,.00171+d+.0014*S(Math.PI*u)*S(Math.PI*v));
  piece(spine,back?'rear sewn harness anchor':'front sewn harness anchor',turning,tab,17,14);
  for(const u of [.08,.92])seam(spine,stitched,v=>tab(u,.12+.76*v,.0008),.00068);
  const ring=u=>tab(.5+.39*C(TAU*u),.64+.22*S(TAU*u),.00205);
  seam(spine,copper,ring,.00111);
 }
 function clip(v){
  const frame=(u,w)=>strap(.13+.74*u,v+.042*(w-.5),false,.0028);
  for(const u of [.04,.96])seam(spine,copper,w=>frame(u,w),.00172);
  for(const w of [.04,.96])seam(spine,copper,u=>frame(u,w),.00173);
  seam(spine,turning,w=>frame(.55,w),.00092);
 }
 clip(.48);
 const keeper=(u,v,d=0)=>strap(.089+.822*u,.145+.078*v,false,.0021+.0009*S(Math.PI*v)+d);
 piece(spine,'folded harness keeper',turning,keeper,18,13);
 seam(spine,stitched,u=>keeper(u,.83,.0011),.00061);

 for(const [i,leg] of legs.entries()){
  const side=i?1:-1,th=fit(leg.thigh,.0063,.0069),sh=fit(leg.shin,.0043,.0049);
  clothFrames.push(fitTrouserLeg(trousers,leg,L,th,sh));
  for(const rear of [false,true]){
   const hang=follow(leg.upper,side,rear,rear?.67:.70,th,'vent');
   const curve=fieldTail(L,b,leg,side,rear,(u,v)=>shape((u-.5)*TAU,v+.012),.164,.235);
   const wing=(u,v,d=0)=>{
    const offset=(side===-1?1-u:u);
    const uu=M(side<0?.08:.09,side<0?.91:.92,u);
    const [x,y,z]=curve(uu,v);
    const scoop=(rear?.034:.099)*(1-offset)**1.73*v*v;
    // Keep the sewn root fixed. The upper third slips around the trouser
    // rather than forming a crease where the lower skirt crosses the hip.
    const release=(rear?.0053:.0087)*S(Math.PI*u)**1.3*H(v,.10,.35)*(1-H(v,.53,.86));
    const around=(rear?.004:.0055)*S(Math.PI*u)*H(v,.24,.52);
    const curveHem=(.010+.008*offset)*S(Math.PI*u)*v**2.0;
    return [x+side*around,y+(scoop+curveHem)*L,z+(rear?-1:1)*(.00315+d+release+.004*S(Math.PI*u)*v)];
   };
   piece(hang,'moving '+(rear?'split seat ':'cutaway canvas skirt ')+side,canvas,wing,36,32);
   piece(hang,'turned canvas hem',leather,(u,v)=>wing(.024+.952*u,.957+.042*v,.00105),36,7);
   seam(hang,leather,u=>wing(u,.958,.0019),.0012);
  }
 }
}
