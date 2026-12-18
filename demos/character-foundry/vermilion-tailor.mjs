import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {ringAt} from './garment-cuff.mjs';
import {fittedFieldShell} from './fitted-field-shell.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {sew} from './sewn-stitch.mjs';

const {PI,sin,cos}=Math,TAU=2*PI;
export const VERMILION_CLOTH=0x532b36;
export function wrapSeam(u,v){
 const cross=.367+.218*v+.032*sin(PI*v),q=2*u-1;
 return [cross+q*(.018+.051*sin(v*PI)**.81+.020*v),.219+.732*v+.019*q*v];
}
export function splitCut(u,v,side,rear){
 const q=2*u-1,arc=.5+(u-.5)*(1-(rear?.24:.43)*v+(rear?.071:.117)*sin(PI*v));
 const foldScale=sin(PI*v)**.90;
 const pleats=foldScale*(.0059*(.65*cos(q*7.6-1.1*v)+.29*cos(q*14.8-1.15*v))+
   .0069*Math.exp(-(((q-(rear?.24:-.26))/.22)**2)));
 const hem=(.021+.058*q*q+side*q*.019+(rear?.035:0)*(.5+.5*q))*v*v;
 return [arc,pleats,hem];
}
export function fitVermilionTailor(slot,{spine,b,L,arms,legs,kit,pattern,clothFrames},{surface,strip,ball,follow,fit,row}){
 const jacket=finish(VERMILION_CLOTH,'linen'),wine=finish(0x783939,'wool'),hose=finish(0x402b30,'wool'),clove=finish(0x312326,'hide'),tabac=finish(0x564032,'hide');
 const ivory=finish(0xcebaa3,'linen'),copper=finish(0x8e493c,'linen'),lining=finish(0x48252d,'linen');
 const gold=finish(0xb99865,'bronze'),tedge=finish(0xac8561,'linen'),redThread=finish(0xa45946,'silk'),eggshell=finish(0xc5a98a,'silk');
 const rows=(f,n=43)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const stitches=(p,mat,curve,n=43)=>sew(p,mat,rows(curve,n),{pitch:.0066,length:.00254,width:.00052,lift:.0008});
 function make(parent,mat,label,fn,u,v){const piece=surface(parent,mat,fn,u,v);piece.name='Vermilion / '+label;return piece;}
 const shell=fittedFieldShell(L,b,pattern,.095,{chestBridge:true});
 const at=(u,v,d=0)=>{
  const t=(u-.5)*TAU,s=sin(t),c=cos(t),f=Math.max(0,c),rear=Math.max(0,-c);
  const cut=.041*sin(t)**2*v**6+.055*f**4*v**5;
  const [x,y,z]=shell(u,v*(1-cut));
  const waist=.0043*Math.exp(-(((v-.36)/.19)**2));
  const dart=.0012*sin((t+.4)*3+v*5)*sin(PI*v)*(.75+.25*rear);
  const e=d-waist+dart;
  return [x+e*s,y,z+e*c];
 };
 const shellEdge=(u,v,d)=>at(u,.205+.764*v,d);
 make(spine,jacket,'bias-fitted cutaway jacket',(u,v)=>shellEdge(u,v),90,52);
 // The neckline is the same deforming wool surface as the clavicle and
 // the sleeve head. No separate stand projects beyond the throat as it
 // turns; the web of the saddle is sewn to the jacket below.
 const facing=(u,v,d=0)=>shellEdge(u,.986+.014*v,d+.00135);
 make(spine,wine,'turned seam where jacket meets native saddle',facing,90,4);
 stitches(spine,redThread,u=>facing(u,.42,.00065),88);
 // The sleeves are the continuous garment-owned surface of the normal
 // deforming arm mesh. Do not cover them with a second sleeve: the competing
 // geometry broke the shoulder crown and left pinholes at the underarm.
 // A short continuous facing covers the sleeve-to-hand seam without
 // replacing the whole moving arm or adding bulk around the wrist.
 for(const arm of arms){
  const cuff=(u,v,d=0)=>{
   const a=(u-.5)*TAU,y=(-.222+.035*v)*L,[rx,rz,z,x]=ringAt(arm.forearm,y);
   const e=.0029+.0008*sin(PI*v)+d;return[x+(rx+e)*sin(a),y,z+(rz+e)*cos(a)];
  };
  make(arm.fore,jacket,'turned wrist seam',cuff,38,15);
  stitches(arm.fore,redThread,u=>cuff(u,.17,.0014),51);
 }
 // Ivory panel narrows near the hip and has an actual curved seam rather than
 // a broad sheet pinned to the shoulders. The cloth is an offset of the cut.
 const bias=(u,v,d=0)=>{
  const [a,t]=wrapSeam(u,v),tension=.0014*sin(PI*u)*sin(PI*v)**1.3;
  return shellEdge(a,(t-.205)/.764,.0025+d+tension);
 };
 make(spine,ivory,'linen diagonal overlay',bias,38,54);
 for(const u of [.021,.979]){
  strip(spine,copper,rows(v=>bias(u,v,.0009),62),.00145);
  stitches(spine,eggshell,v=>bias(u+.025*(u<.5?1:-1),v,.00097));
 }
 // Clusters follow the seam's measured surface; geometry, not a texture
 // decal, supplies the stacked threads catching grazing light.
 for(let row=0;row<8;row++){
  const v=.19+.083*row;
  for(const side of [-1,1]){
   const stitchPath=t=>bias(.50+side*(.014+.123*t),v+.044*t,.00117);
   strip(spine,copper,rows(stitchPath,11),.00061+.00007*row);
  }
 }
 for(const s of [-1,1]){
  const dart=v=>shellEdge(.5+s*(.143+.032*v-.027*sin(PI*v)),.09+.68*v,.00137);
  stitches(spine,redThread,dart,50);
 }
 // A finite seam return hides the jacket body-to-skirt stitch line.
 const belt=(u,v,d=0)=>{
  const [x,y,z]=at(u,.202+.093*v+.007*cos(TAU*u+.9),.0045+d+.0009*sin(PI*v));
  return [x,y,z];
 };
 make(spine,clove,'fitted leather hip sash',belt,82,15);
 for(const k of [.15,.87])stitches(spine,tedge,u=>belt(u,k,.0013),70);
 // High-waisted undersuit continues underneath the sewn tails. It avoids
 // an open wedge when both of the thigh mounts are rotated down and out.
 if(slot==='robe'){
  const waistStay=(u,v)=>{
   const t=(u-.5)*TAU,c=cos(t),s=sin(t),r=1/Math.hypot(s/(b.hip-.013),c/(.107*b.depth+.005));
   const [x,y,z]=at(u,.222,.0025),k=v*v*(3-2*v);
   return [T.MathUtils.lerp(r*s,x,k),T.MathUtils.lerp(-.075*L,y,v),T.MathUtils.lerp(.015+r*c,z,k)];
  };
  make(spine,hose,'overlapped trouser waist stay',waistStay,78,18);
 }
 const strap=(u,v)=>{
  const [x,y,z]=belt(.589+.031*u,.05+.92*v,.0024);
  return[x,y,z];
 };
 make(spine,tabac,'keeper for concealed wrap tie',strap,11,16);
 for(const j of [.27,.71]){
  const [x,y,z]=belt(.584,j,.004);ball(spine,gold,x,y,z,.004,.002,.0022);
 }
 if(slot!=='robe')return;
 // A single bias-cut overskirt, anchored continuously in the sash.
 // The opening widens below the hip and sits over the forward thigh.
 const shinFit=l=>kit.boots==='moon-cantor-boots-1'?[row(-.418*L,.029,.041),row(-.314*L,.039,.046),row(-.226*L,.048,.054),row(.012*L,b.leg*.59,.061,.015)]:fit(l.shin,.006,.006);
 for(const leg of legs)clothFrames.push(fitTrouserLeg(hose,leg,L,fit(leg.thigh,.008,.009),shinFit(leg)));
 // Measure the real, already posed trousers in torso space. A circular
 // proxy misses the deep front edge of the bent thigh.
 const trousers=legs.map(leg=>leg.upper.getObjectByName('sewn trouser leg'));
 const N=96,H=54,clearance=new Float32Array(N*H),inv=new T.Matrix4(),toSpine=new T.Matrix4(),pt=new T.Vector3();
 const height=y=>T.MathUtils.clamp((.075-y/L)/.50*(H-1),0,H-1);
 const angle=a=>((a/TAU%1)+1)%1*N;
 const support=(a,y)=>{
  const q=angle(a),h=height(y),i=Math.floor(q),j=Math.floor(h),k=Math.min(H-1,j+1);
  const lerp=T.MathUtils.lerp,next=(i+1)%N;
  return lerp(lerp(clearance[j*N+i],clearance[j*N+next],q-i),lerp(clearance[k*N+i],clearance[k*N+next],q-i),h-j);
 };
 // A shaped seat stay supports the skirt immediately below the waistband.
 // This allowance follows the cloth's upper back only; the hem stays slim.
 const seatEase=(a,v)=>{
  const rear=Math.max(0,-cos(a)),rise=T.MathUtils.smoothstep(v,.028,.112);
  const fall=1-T.MathUtils.smoothstep(v,.224,.438);
  return .027*rear**.72*rise*fall;
 };
 const skirt=(u,v,d=0)=>{
  const open=v*v*.66, seam=.29-.27*v;
  const a=seam+open+u*(TAU-2*open),c=cos(a),ss=sin(a);
  const [sx,sy,sz]=belt((.5+(a%TAU)/TAU)%1,.12,.0022);
  const hem=.258+.073*ss+.041*Math.max(0,-c)+.017*cos(a*2-.8);
  const y=sy-L*hem*v;
  const fold=.007*sin(a*10+.86*cos(a*3))*v*v+.0026*sin(a*17)*v;
  let r=Math.hypot(sx,sz-.015)+(.015+.015*Math.max(0,-c))*v+fold+seatEase(a,v);
  const needed=support(a,y);
  r+=Math.max(0,needed-r)*T.MathUtils.smoothstep(v,.008,.088);
  return [(r+d)*ss,y,.015+(r+d)*c];
 };
 const panels=[];
 function cut(mat,name,fn,n,m){panels.push([make(spine,mat,name,fn,n,m),fn,n,m]);}
 cut(wine,'asymmetric bias overskirt',skirt,96,32);
 cut(lining,'turned overskirt hem',(u,v)=>skirt(u,1-.025*v,-.002*sin(PI*v/2)),96,4);
 for(const side of [0,1])cut(copper,'overstitched slit facing',(u,v)=>skirt(side+(1-2*side)*.011*u,v,.0012),4,32);
 clothFrames.push(()=>{
  spine.updateWorldMatrix(true,false);inv.copy(spine.matrixWorld).invert();
  clearance.fill(0);
  for(const mesh of trousers){
   mesh.updateWorldMatrix(true,false);toSpine.multiplyMatrices(inv,mesh.matrixWorld);
   const pos=mesh.geometry.getAttribute('position');
   for(let i=0;i<pos.count;i++){
    pt.fromBufferAttribute(pos,i).applyMatrix4(toSpine);
    if(pt.y<-.445*L||pt.y>.085*L)continue;
    const z=pt.z-.015,a=Math.round(angle(Math.atan2(pt.x,z))),h=Math.round(height(pt.y));
    const r=Math.hypot(pt.x,z)+.006;
    // Spread by two cells in each direction to bridge the space between
    // neighbouring sample vertices and keep the animated outer seam shut.
    for(let j=Math.max(0,h-2);j<=Math.min(H-1,h+2);j++)for(let k=-2;k<=2;k++){
     const ix=j*N+(a+k+N)%N;clearance[ix]=Math.max(clearance[ix],r);
    }
   }
  }
  for(const [panel,fn,n,m] of panels){
   const pos=panel.geometry.getAttribute('position');
   for(let i=0;i<=m;i++)for(let j=0;j<=n;j++)pos.setXYZ(i*(n+1)+j,...fn(j/n,i/m));
   pos.needsUpdate=true;panel.geometry.computeVertexNormals();panel.geometry.computeBoundingSphere();
  }
 });
}
