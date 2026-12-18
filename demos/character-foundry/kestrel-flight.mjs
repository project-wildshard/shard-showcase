// Ash Kestrel: independent fitted flight separates, joined as a wardrobe set.
import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitTailoredSleeve,sleeveCuffPlan} from './tailored-sleeve.mjs';
import {ringAt} from './garment-cuff.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
const TAU=2*Math.PI,{sin,cos}=Math,mix=(a,b,t)=>a+(b-a)*t;
export function fitKestrel({spine,b,L,arms,legs,kit,pattern,clothFrames},{surface,strip,ball,fit,follow}){
 const linen=finish(0xd8ccbd,'linen'),garnet=finish(0x642e37,'waxed'),shadow=finish(0x281e24,'hide'),brass=finish(0xc0a078,'bronze'),ash=finish(0x333136,'linen');
 linen.roughness=.925;linen.sheen=.18;linen.sheenColor.setHex(0xded2c7);garnet.clearcoat=.075;garnet.clearcoatRoughness=.76;
 const satin=finish(0x5d3139,'silk'),facing=finish(0x965d55,'silk');
 const shape=fittedFieldShell(L,b,pattern,.17,{chestBridge:true});
 const cut=(u,v,lift=0)=>{
  const a=(u-.5)*TAU,c=cos(a),sn=sin(a),f=Math.max(0,c);
  const hem=.207+.031*sin(a+.61)-.024*f**4;
  const shoulder=.990+.016*Math.abs(sn)**.7-.006*f**2;
  const [x,y,z]=shape(u,mix(hem,shoulder,v));
  // Raise the upper front by a small amount so the neckline follows the
  // collarbone instead of plunging into a separate triangular chest panel.
  const neckline=.027*L*f**1.6*Math.max(0,(v-.62)/.38)**1.7;
  const fold=sin(Math.PI*v)**2*(.0018*cos(a*9+v*10)+.0011*sin(a*14-v*5));
  return [x+(lift+fold)*sn,y+neckline,z+(lift+fold)*c];
 };
 const panel=(name,parent,mat,f,w=42,h=30)=>{const mesh=surface(parent,mat,f,w,h);mesh.name='Kestrel / '+name;return mesh;};
 const edge=(parent,mat,f,w=.0012,n=37)=>strip(parent,mat,Array.from({length:n},(_,i)=>f(i/(n-1))),w);
 panel('knit wrap',spine,linen,cut,94,48);
 for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,linen,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true,compression:true,armholeBinding:garnet}));
 // Each bias-cut shoulder panel grows from the almond neckline and collarbone.
 for(const side of [-1,1]){
  const dart=(u,v,d=0)=>{
   const angle=.5+side*(.047+.091*v+(u-.5)*(.072+.043*v));
   return cut(angle,.12+.87*v,.0023+d+.0009*sin(Math.PI*u));};
  panel('ink-edged shoulder dart '+side,spine,ash,dart,28,32);
  edge(spine,garnet,v=>dart(side===1?.09:.92,v,.0006),.00105);
  for(let k=0;k<3;k++)edge(spine,ash,u=>dart(.15+.72*u,.36+k*.123+.09*u,.0013),.00070,20);
 }
 // The shoulder facing lies against the collarbone with no raised bib.
 const yoke=(u,v)=>{
  const a=(u-.5)*TAU,c=cos(a),s=sin(a),front=Math.max(0,c),r=b.feminine?.062:.074;
  const start=cut(u,.984,.0021),end=[r*s,(.389-.017*front)*L,.014+c*(r+.007)];
  const ease=.0042*sin(Math.PI*v)**1.2;
  return [mix(start[0],end[0],v)+s*ease,mix(start[1],end[1],v),mix(start[2],end[2],v)+ease*c];
 };
 panel('continuous knit shoulder facing',spine,linen,yoke,86,33);
 for(const side of [-1,1]){
  // A narrow attachment tape finishes each deliberate shoulder opening.
  // Do not fill the whole gap with an armour-like cap.
  const armhole=(u,v)=>{
   const a=.5+side*(.174+.105*u),[x,y,z]=yoke(a,.025+.064*v);
   return [x+.0014*sin((a-.5)*TAU),y+.0016,z+.0014*cos((a-.5)*TAU)];
  };
  panel('bias-bound shoulder opening '+side,spine,garnet,armhole,26,7);
 }
 // Garnet is now seam binding at the neck, not a stiff bib over the chest.
 const binding=(u,v)=>{
  const a=(u-.5)*TAU,[x,y,z]=yoke(u,.745+.242*v);
  const d=.0013+.0007*sin(Math.PI*v);
  return [x+sin(a)*d,y,z+cos(a)*d];
 };
 panel('low-profile garnet neck binding',spine,garnet,binding,90,16);
 edge(spine,brass,u=>binding(u,.84),.00063,77);
 edge(spine,shadow,u=>binding(u,.16),.00059,82);
 // Waist panel pins down the woven folds instead of floating above the hips.
 const waist=(u,v,d=0)=>{
  const a=(u-.5)*TAU,c=cos(a),s=sin(a),k=.107+.198*v-.016*c+.028*sin(a-.27);
  const [x,y,z]=shape(u,k);
  return [x+s*(.004+d),y,z+c*(.004+d)];
 };
 panel('high-waisted flight panel',spine,garnet,waist,106,36);
 for(const v of [.035,.94])edge(spine,shadow,u=>waist(u,v,.0009),.0016,90);
 for(const side of [-1,1]){
  edge(spine,brass,v=>waist(.5+side*(.065+.038*v),.12+.77*v,.0022),.0012);
  edge(spine,ash,v=>waist(.5+side*(.16-.024*v),.12+.77*v,.001),.0011);
 }
 for(const v of [.38,.56,.74]){
  const [x,y,z]=waist(.51,v,.004);
  ball(spine,brass,x,y,z,.0050,.0042,.0017);
 }
 for(const [i,l] of legs.entries()){
  const h=i?1:-1,th=fit(l.thigh,.0055,.0065),sh=fit(l.shin,.0035,.0049);
  clothFrames.push(fitTrouserLeg(garnet,l,L,th,sh));
  const sideDart=(u,v,d=0)=>{
   const a=h*(.93+.18*v+(u-.5)*(.52-.29*v));
   const y=(-.028-.27*v)*L,[rx,rz,z,x]=ringAt(th,y);
   return [x+(rx+.0026+d)*sin(a),y,z+(rz+.0026+d)*cos(a)];
  };
  panel('pigmented leather side facing '+h,l.upper,shadow,sideDart,22,31);
  edge(l.upper,brass,v=>sideDart(.91,.10+.74*v,.0010),.0008);
  if(i===0)for(const rear of [false,true]){
   // A single left-side flight panel breaks the silhouette. Split it
   // front/rear at the heel of the hip so each half can ease over a stride.
   const front=rear?-1:1,carrier=follow(l.upper,h,rear,rear?.47:.57,th,true);
   const base=fieldTail(L,b,l,h,rear,(u,v)=>waist(u,.045+.31*v,.002),.37,.44);
   const train=(u,v,lift=0)=>{
    const s=.21+.70*u,[x,y,z]=base(s,v);
    const ease=Math.sin(Math.PI*v)*( .0068*Math.cos(11*u+3*v) + .0027*Math.cos(21*u-3*v) );
    const taper=v*v*(.105*u+.029*Math.cos(Math.PI*u))*L;
    return [x-h*.010*v*v,y+taper,z+front*(lift+ease+.014*v*v)];
   };
   panel('articulated bias flight panel '+rear,carrier,satin,train,53,40);
   for(const side of [.036,.954]){
    panel('folded satin side facing '+rear+' '+side,carrier,facing,(u,v)=>train(side+(u-.5)*.059,.12+.87*v,.0016),9,41);
    edge(carrier,brass,v=>train(side,.16+.79*v,.0023),.00062,45);
   }
   for(const band of [0,1,2]){
    const wave=(u,v)=>train(.24+.155*band+.20*v+(u-.5)*.056,.27+.54*v+.038*Math.sin(Math.PI*u),.0027);
    panel('swept flight inlay '+rear+' '+band,carrier,band===0?facing:shadow,wave,9,37);
   }
  }
 }
}
