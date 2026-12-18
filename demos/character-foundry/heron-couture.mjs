// Night Heron: a single assembled stage costume, cut from measurements at build time.
// The feather on the left hip is embroidery, not a baked image or reference asset.
import * as T from 'three';
import {jacquardMap} from './heron-jacquard.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {ringAt} from './garment-cuff.mjs';
import {fitTailoredSleeve,sleeveCuffPlan} from './tailored-sleeve.mjs';
import {finish} from './garment-finish.mjs';
const TAU=2*Math.PI, sin=Math.sin,cos=Math.cos, mix=T.MathUtils.lerp;
const curve=(f,n=24)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
export function fitHeron({spine,b,L,arms,legs,pattern,clothFrames},{surface,strip,ball,fit,follow}){
 const tailored=!b.feminine,bram=b.label?.startsWith('Bram ·');
 const ivory=finish(0xe9e1cb,'silk'),ink=finish(0x182831,'velvet'),teal=finish(0x144e54,'silk'), dark=finish(0x21323c,tailored?'wool':'waxed'), ice=finish(0x78c9be,'pearl'),gold=finish(0xc69967,'bronze');
 teal.roughness=tailored?.54:.37;teal.sheen=tailored?.37:.58;teal.sheenColor.setHex(0x65b0a3);ivory.roughness=.51;gold.roughness=.34;
 const brocade=finish(0x368784,'silk');brocade.map=jacquardMap();brocade.userData.surfaceUV=true;
 brocade.roughness=.48;brocade.sheen=.58;brocade.sheenColor.setHex(0x84a498);
 const inset=finish(0x153a42,'silk'),fabric=fittedFieldShell(L,b,pattern,.09,{chestBridge:true});
 const mensUpper=(t,v,d=0)=>{
  const c=cos(t),a=sin(t),side=Math.abs(a),front=Math.max(0,c);
  const low=.003+.012*side,high=.397-.035*front+.019*Math.max(0,-c);
  const y=mix(low,high,v)*L;
  const armholeFront=Math.max(0,c);
  const saddle=(bram?.0045:.012)*Math.exp(-(((side-.83)/.17)**2))*Math.exp(-(((v-.815)/.131)**2))*( .37+.63*armholeFront);
  const shoulderEase=(bram?.0035:.009)*side**3*T.MathUtils.smoothstep(v,.60,.89)+saddle;
  const tuck=.0018*sin(11*t+4*v)*sin(Math.PI*v)**2;
  const garment=Math.max(pattern(t,.065*L),pattern(t,y))+.0092+shoulderEase+tuck;
  const neck=.063+.013*side;
  const collar=T.MathUtils.smoothstep(v,.78,1);
  const r=mix(garment,neck,collar)+d;
  return [r*a,y,.015+r*c];
 };
 const originalShell=(t,v,d=0)=>{
   const front=Math.max(0,cos(t)),rear=Math.max(0,-cos(t));
   const rim=tailored?.822+.106*Math.abs(sin(t))**.8+.141*rear**1.6-.058*front**9:.741+.216*front**1.5+.108*rear**2+.055*sin(t*2)*front;
   const hem=.064+.075*Math.abs(sin(t))**1.7;
   const k=mix(hem,rim,v),[x,y,z]=fabric(.5+t/TAU,k);
   const tuck=(.0014*sin(13*t+v*4)+.0009*sin(23*t-v*9))*sin(v*Math.PI)**2;
   const underarm=.0068*Math.abs(sin(t))**8*v**4;return [x+(d+tuck-underarm)*sin(t),y,z+(d+tuck)*cos(t)];
 };
 const mensShell=(t,v,d=0)=>{
   const old=originalShell(t,v,d);
   if(v<=.65)return old;
   const upper=mensUpper(t,v,d),weight=T.MathUtils.smoothstep(v,.65,.94);
   return old.map((coordinate,i)=>mix(coordinate,upper[i],weight));
 };
 const shell=(t,v,d=0)=>tailored?mensShell(t,v,d):originalShell(t,v,d);
 const piece=(name,mat,fn,U=42,V=26,par=spine)=>{const o=surface(par,mat,fn,U,V);o.name='Heron / '+name;return o};
 const seam=(par,material,fn,width=.0011,n=24)=>strip(par,material,curve(fn,n),width);
 const lip=(mat,f,width=.0012,par=spine)=>seam(par,mat,f,width);
 // The underbody terminates inside the yoke overlap at the front.
 // Retain the rear and side coverage; shorten only the two rays
 // where the dark base used to poke through the upper panel.
 const shellTop=()=>1.;
 piece('midnight side panels',tailored?dark:ink,(u,v)=>{const t=(u-.5)*TAU;return shell(t,v*shellTop(t));},82,45);
 if(tailored){
  const collar=(u,v,d=0)=>{
   const t=(u-.5)*TAU,c=cos(t),a=sin(t);
   const lower=mensShell(t,.984,.002),upper=mensShell(t,1,.0011);
   const roll=.0026*sin(Math.PI*v)**1.2;
   return [mix(lower[0],upper[0],v)+(d+roll)*a,
    mix(lower[1],upper[1],v)+.010*v,
    mix(lower[2],upper[2],v)+(d+roll)*c];
  };
  piece('turned collar facing',dark,collar,74,17);
  lip(teal,u=>collar(u,.899,.00072),.00110);
  // A diagonal closure lies on the main fitted shell itself rather than
  // riding over a spear-shaped second yoke. Ends disappear under the hem
  // binding and opening collar so there is no abrupt square flap.
  const closure=(u,v,lift=0)=>{
   const q=u-.5,w=.095+.081*sin(Math.PI*v),t=.47-.90*v+q*w;
   const roll=.0012*sin(Math.PI*u)*sin(Math.PI*v);
   return mensShell(t,.176+.793*v,.0019+roll+lift);
  };
  const gabardine=finish(0x284551,'wool'),silkCord=finish(0x71998d,'silk');
  gabardine.roughness=.77;
  piece('diagonal jacket overlap',gabardine,closure,38,56);
  const piping=(u,v)=>closure(.105+.056*u,.07+.85*v,.00115+.00038*sin(Math.PI*u));
  piece('bound gabardine placket',inset,piping,8,58);
  lip(silkCord,v=>piping(.80,v),.00069);
  lip(teal,v=>closure(.03,v,.0008),.00130);
  lip(teal,v=>closure(.97,v,.0008),.00130);
  for(const v of [.30,.48,.66]){
   const clasp=(u,k)=>{
    const a=TAU*u,[x,y,z]=closure(.81+.17*k*cos(a),v+.025*k*sin(a),.003+.0017*(1-k*k));
    return [x,y,z];};
   piece('sewn shell fastener',gold,clasp,24,8);
   lip(ice,u=>clasp(u,.51),.00054);
  }
  // A true welt pocket sewn into the side stay. Both lips curve with
  // the fitted silhouette; a dark, recessed pocket mouth reads at range.
  const welt=(u,v,d=0)=>{
   const t=-.48-.44*u,low=.307-.040*u+.008*sin(Math.PI*u);
   return shell(t,low+.026*v,.0027+d+.00072*sin(Math.PI*u)*sin(Math.PI*v));
  };
  piece('angling jacket welt',dark,(u,v)=>welt(u,v),32,9);
  const mouth=(u,v)=>welt(.075+.850*u,.42+.163*v,.00145);
  piece('recessed pocket mouth',ink,mouth,29,5);
  lip(teal,u=>welt(u,.176,.00059),.00061);

 }

 // Ivory plastron: four independently cut shell panels, with a taper at the
 // waist and a bifurcated rising neckline. Pinching is in the cut, not extra bulk.
 const halfWidth=v=>tailored?.13+.38*v+.11*sin(Math.PI*v):.19+.85*v+.18*sin(Math.PI*v);
 for(const s of [-1,1]){
  const panel=(u,v,d=0)=>shell(s*(.012+u*halfWidth(v)),.037+(tailored?.71:.953)*v-.032*u*(1-v),.0026+d+.0016*sin(Math.PI*u)*sin(Math.PI*v));
  if(!tailored){
   piece('silk chest gore '+s,ivory,panel,35,48);
   lip(teal,v=>panel(1,v,.0006),.00205);
  }
  const sweep=(u,v)=>shell(s*(halfWidth(v)+.057+u*(.09+.20*sin(Math.PI*v))),.035+(tailored?.73:.939)*v,.0033);
  piece('peacock side stay '+s,teal,sweep);
  lip(gold,v=>sweep(.98,v),.00091);
  // Diagonal cording creates a faint shell/fan at the sternum, following
  // the round of the chest rather than projecting floating straight lines.
  for(let i=0;i<(tailored?0:5);i++){
   const k=i/5;
   seam(spine,ivory,t=>panel(.12+.70*t,.50+.14*k+.16*t-.16*t*t+.14*t*k,.0017),.00077,17);
  }
 }
 if(!tailored)lip(ink,u=>shell((u-.5)*TAU,.998,.002),.0020);
 // Crossback straps are sewn from each front corner to the opposite
 // lower back. They remain narrow around the exposed deltoids.
 for(const s of [-1,1]){
  const A=shell(s*.83,.989,.002),B=shell(s*2.35,.986,.002);
  const strap=(u,v)=>{
   const q=2*u-1,arch=sin(Math.PI*v),w=.0096*(1+.15*arch);
   // Front and rear tapes meet at the shoulder; the convex leading ramp
   // travels outside the skin rather than tunneling through the deltoid.
   const cover=arch**.83,roll=.00145*(1-q*q)*cover;
   return [mix(A[0],B[0],v)+s*.005*cover+q*w,
    mix(A[1],B[1],v)+.116*L*arch**.69+roll,
    mix(A[2],B[2],v)+.039*Math.sin(2*Math.PI*v)*cover];
  };
  if(!tailored){
   piece('shoulder silk tape '+s,ivory,strap,12,37);
   lip(gold,v=>strap(s>0?.12:.88,v),.0009);
  }else{
   // A low collar grows directly out of the body-fitted neckline. Broad at
   // the shoulder and tapered where the lapel meets the belted torso.
   const lapel=(u,v,d=0)=>shell(s*(.51+.57*v+(u-.5)*(.051+.14*v)),.42+.337*v-.034*u*v,.0032+d+.0008*sin(Math.PI*u));
   piece('swept collar and lapel '+s,dark,lapel,24,34);
   lip(teal,v=>lapel(.93,.03+.75*v,.0005),.00114);
   lip(gold,v=>lapel(.18,.21+.57*v,.0007),.00071);
  }
  const rear=(u,v)=>shell(s*(Math.PI-(.81*(1-v)+.038*v)+(u-.5)*.100),.35+.63*(1-v),.0040);
  piece('back herringbone binding '+s,teal,rear);
 }
 // Narrow bound obi, dipped at the front instead of a rigid circular belt.
 const waist=(u,v)=>{const t=(u-.5)*TAU;return shell(t,.151+.115*v+.073*sin(t-.24)-.047*cos(t),.005+.0019*sin(Math.PI*v));};
 piece('swept waist binding',dark,waist,76,14);for(const h of [.04,.95])lip(gold,u=>waist(u,h),.0012);
 // Sew the long sleeve from the shoulder return to the edge of the wrist wrap.
 // The joint blends upper and forearm sections instead of exposing a separate tube.
 if(tailored&&!bram)for(const arm of arms){
  const narrowCuff={...sleeveCuffPlan(),rings:30};
  clothFrames.push(fitTailoredSleeve(spine,dark,b,L,arm,narrowCuff,'fitted-linen',{
   armholeReturn:true,compression:true,armholeBinding:dark
  }));
 }
 // Short wrist wraps cut against the narrow forearm, with an overlapping bias binding.
 for(const arm of arms){
  const s=arm.s;
  const cuff=(u,v,d=0)=>{const t=(u-.5)*TAU,c=cos(t), ys=(-.206+.070*v+.007*v**3*(.5+.5*s*sin(t)))*L;
   const [rx,rz,z,x]=ringAt(arm.forearm,ys),e=(bram?.0018:tailored?.00135:.0018)+d+.0008*(1-v)**3+.0009*sin(12*t+2*v)*sin(Math.PI*v);
   const turn=bram?(.83+.04*Math.sin(Math.PI*v)):1;
   return [x+(rx*turn+e)*sin(t),ys,z+(rz*turn+e)*c];};
  piece('close-cut wrist wrap '+s,ink,cuff,40,28,arm.fore);
  const inlay=(u,v)=>cuff(.5+s*(.05+.10*v)+(u-.5)*(.30-.20*v),.06+.89*v,.0012);
  piece('cuff inlay '+s,teal,inlay,18,22,arm.fore);
  lip(ice,u=>cuff(u,.99,.0006),.00089,arm.fore);lip(gold,u=>cuff(u,.036,.0006),.00084,arm.fore);
  const disk=(u,v,d=0)=>{const a=u*TAU,theta=.48+.069*cos(a)*v,y=.57+.139*sin(a)*v;return cuff(theta,y,d);};
  for(const [base,rad,depth] of [[gold,1,.0018],[inset,.78,.0024],[ice,.49,.0028]])piece('radial cuff seal',base,(u,v)=>disk(u,v*rad,depth+.0007*(1-v*v)),28,8,arm.fore);
  for(const h of [.24,.29,.34])lip(teal,u=>cuff(u,h+.06*sin(TAU*u),.0005),.00077,arm.fore);
 }
 // Heron feather in enamel on left bias. Curved stem, alternating barbs.
 const token=(u,v,d=0)=>{const a=TAU*u;return shell(.54+.077*v*cos(a),.271+.024*v*sin(a)+.073*sin(.54-.24)-.047*cos(.54),.009+d);};
 for(const [mat,f,h] of [[gold,1,.001],[inset,.80,.002],[ice,.49,.003]])piece('enamel waist rivet',mat,(u,v)=>token(u,v*f,h+.0014*(1-v)),28,8);
 const badge=(x,y,depth)=>shell(-.91+x,.27+y,.0065+depth);
 seam(spine,gold,u=>badge(-.26+.39*u,.015+.35*u+.026*sin(Math.PI*u),.0013),.00175,22);
 for(let i=0;i<6;i++)for(const s of [-1,1]){
  const k=.13+i*.132,w=sin(Math.PI*k)**.72;
  const vane=(u,v)=>{const mid=sin(Math.PI*v),x=-.26+.39*k+s*(.032+.166*w)*v+.034*v*v,y=.015+.35*k+.026*sin(Math.PI*k)+.089*v+.040*(1-(2*u-1)**2)*mid;
   return badge(x+(2*u-1)*.024*w*mid,y,.0015+.0008*mid);};
  piece('enamel feather vane',i%3===0?gold:ice,vane,8,15);
 }
 for(const [i,leg] of legs.entries()){
  const s=i?1:-1,th=fit(leg.thigh,.0061,.0068),sh=fit(leg.shin,.0047,.006);
  if(leg.boot==='heron-patrol-boots'){
   // End the trousers on the protected lower shin. The lower leather
   // ankle owns the visible flex instead of being filled by a full-length hem.
   const y=-.309*L,ankle=ringAt(sh,y);sh[0]=[y,...ankle];
  }
  clothFrames.push(fitTrouserLeg(ink,leg,L,th,sh));
  const welt=(u,v,d=0)=>{const t=s*(1.05+.33*v+(u-.5)*(.48-.24*v)),y=(-.036-.24*v)*L;
   const [rx,rz,z,x]=ringAt(th,y);return [x+(rx+d+.0019)*sin(t),y,z+(rz+d+.0019)*cos(t)];};
  piece('fitted trouser side dart '+s,dark,welt,12,28,leg.upper);lip(teal,v=>welt(.03,v,.0007),.0014,leg.upper);
  // The overskirt is a single diagonal fan on the left hip, not four
  // identical tubes. Two petals overlap: teal exterior, celadon glimpse.
  if(bram)for(const rear of [false,true]){
   // Hip-length, two-piece riding skirt. Shape the front quarters back
   // toward the side seams and leave a short working vent at the seat.
   // Each half follows its own thigh on a stride rather than stretching
   // one braced tube across both moving legs.
   const support=fieldTail(L,b,leg,s,rear,(u,v)=>shell((u-.5)*TAU,Math.min(1,v+.033)),.206,.282);
   const rig=follow(leg.upper,s,rear,.80,th,true),z=rear?-1:1;
   function quarter(u,v,d=0){
    const aft=rear?.035:.075, across=s<0?1-u:u;
    const cut=rear?(.045+.025*v*v):(.016+.48*v**1.65);
    const lo=s<0?.035:cut,hi=s<0?1-cut:.965;
    const [x,y,p]=support(mix(lo,hi,u),v);
    const lifted=(rear?.034:.077)*(1-across)**1.6*v*v;
    const fold=.0028*sin(Math.PI*across*2.3-.61*v)*sin(Math.PI*v);
    return [x+s*(.0026+fold)*v,y+lifted*L,p+z*(d+.003+fold+aft*.025*v)];
   }
   piece('riding jacket '+(rear?'back vent ':'cutaway front ')+s,dark,quarter,38,29,rig);
   const fac=(u,v,d=0)=>quarter(u,.88+.12*v,d+.0013);
   piece('turned hem facing '+s,inset,fac,37,9,rig);
   lip(teal,u=>quarter(u,.963,.0019),.00082,rig);
   const edge=s<0?.995:.005;
   lip(inset,v=>quarter(edge,.05+.92*v,.0009),.00135,rig);
  }
  if(!bram&&i===0)for(const rear of [false,true]){
   const skirt=fieldTail(L,b,leg,s,rear,(u,v)=>shell((u-.5)*TAU,Math.min(1,v+.033)),.51,.57);
   const rig=follow(leg.upper,s,rear,.86,th,true),z=rear?-1:1;
   const petal=(u,v,d=0)=>{const [x,y,p]=skirt(.11+.88*u,v);const q=2*u-1;
    return [x-.014*v*v+.0026*cos(u*15+v*4)*v,y+(.147*u+.072*q*q)*v*v*L,p+z*(.012+.007*v+.012*sin(5*Math.PI*u+2*v)*sin(Math.PI*v)+d)];};
   piece('asymmetric swallowtail '+rear,brocade,petal,48,39,rig);
   const interfacing=(u,v)=>petal(.08+.84*u,.822+.129*v+.027*sin(u*Math.PI),.0019);
   piece('swallowtail hem lining '+rear,inset,interfacing,44,12,rig);
   for(const f of [.065,.94])lip(gold,u=>interfacing(u,f),.0009,rig);
   // Three nested blade motifs run up from the hem like bird plumage.
   for(let j=0;j<3;j++){
    const vane=(u,v)=>petal(.15+.18*j+.15*v+(u-.5)*.085*sin(Math.PI*v),.823-(.24+.065*j)*v+.018*sin(Math.PI*v),.0026);
    piece('bias skirt feather '+j,j===1?ice:inset,vane,9,26,rig);
   }
  }
 }
}
