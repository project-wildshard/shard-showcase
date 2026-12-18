import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell} from './fitted-field-shell.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {ringAt} from './garment-cuff.mjs';
import {sew} from './sewn-stitch.mjs';
export const WITNESS_COAT='cinder-witch-witness-coat';
export const EVENSHADE_COAT='cinder-witch-evenshade-coat';
export const EVENSHADE_BOOT='cinder-witch-evenshade-boots';
const {sin,cos,PI}=Math;const tau=2*PI;
export function fitWitnessCoat({spine,b,L,arms,legs,pattern,clothFrames,evening=false},{surface,strip,ball,fit}){
 const ink=finish(0x22232a,'wool'),facing=finish(0x353039,'velvet'),ivory=finish(0xd5c5aa,'linen'),thread=finish(0xaaa192,'silk'),nickel=finish(0x8d877e,'forged'),trouser=finish(0x373036,'wool'),lining=finish(0x523242,'silk');
 const wine=finish(0x633141,'velvet'),inkSilk=finish(0x374047,'silk'),polished=finish(0x88715d,'bronze');
 const shell=fittedFieldShell(L,b,pattern,evening?.048:.086,{chestBridge:true});
 const at=(u,v,e=0)=>{const a=(u-.5)*tau, front=Math.max(0,cos(a));const high=v**6, side=Math.abs(sin(a));const [x,y,z]=shell(u,.058+.942*v-.125*front**6*v**5-.048*side**4*high);
  const biasHem=evening?(.027*Math.sin(a+.53)+.015*front)*(1-v)**2:0;
  const shoulderBias=evening?.012*Math.sin(a-.43)*v**5*side**.65:0;
  const d=.0044+e-.0032*(1-v)**3*side+.001*cos(a*5+.5)*(sin(PI*v)**2);return[x+d*sin(a),y+(biasHem+shoulderBias)*L,z+d*cos(a)];};
 const path=(fn,n=59)=>Array.from({length:n},(_,i)=>fn(i/(n-1)));
 const stitch=(p,m,fn)=>sew(p,m,path(fn),{pitch:.0067,length:.0029,width:.00059,lift:.001});
 const add=(p,m,label,fn,w,h)=>{const g=surface(p,m,fn,w,h);g.name='Witness / '+label;return g;};
 add(spine,ink,'fitted wool shell',at,87,46);
 if(evening){
  const curve=v=>.650-.265*v+.018*Math.sin(PI*v*2);
  const under=(u,v,d=0)=>at(curve(v)+(u-.5)*(.019+.133*sin(PI*v)**.94),.123+.844*v,.0031+d);
  add(spine,wine,'swept wine-velvet underlap',under,35,55);
  const edge=(u,v)=>under(.88+.11*u,v,.00115+.00082*sin(PI*u));
  add(spine,inkSilk,'turned bias front seam',edge,9,55);
  stitch(spine,polished,v=>edge(.73,v));
  const shoulder=(u,v,d=0)=>at(.394-.119*v+.046*v*v+(u-.5)*(.039-.025*v),.926+.054*sin(PI*v),.0025+d);
  add(spine,inkSilk,'shaped shoulder bias facing',shoulder,14,38);
  stitch(spine,thread,v=>shoulder(.84,v,.00028));
  for(const v of [.20,.36,.52]){const a=under(.89,v,.0013);ball(spine,polished,...a,.0034,.0028,.0019);}
 }else{
 const dip=v=>.029+.072*v**1.6;
 const seam=(u,v,d=0)=>{const a=.5+(u-.5)*2*dip(v);return at(a,.215+.762*v,d+.0029+.00073*cos((u-.5)*tau*3)*sin(PI*v));};
 add(spine,ivory,'pleated ivory bib',seam,38,49);
 for(const u of [.34,.47,.53,.66])strip(spine,thread,path(v=>seam(u,.14+.79*v,.00115)),.00066);
 for(const side of [-1,1]){
  const lapel=(u,v,d=0)=>at(.5+side*(dip(v)+(.009+.031*sin(PI*v)**1.3)*(u-.5)),.215+.762*v,d+.0057+.0033*sin(PI*u)*sin(PI*v));
  add(spine,facing,'velvet lapel with turned edge',lapel,28,38);stitch(spine,thread,v=>lapel(.91,v,.00073));
  const dart=v=>at(.5+side*(.149-.027*sin(PI*v)+.026*v),.20+.65*v,.00166);
  stitch(spine,facing,dart);
 }
 for(const v of [.22,.342,.465,.583,.70]){const [x,y,z]=seam(.5,v,.0028);ball(spine,nickel,x,y,z,.0043,.0043,.0018);}
 }
 for(const arm of arms){
  const cuff=(u,v,d=0)=>{const a=(u-.5)*tau,y=(-.216+.025*v)*L,[rx,rz,z,x]=ringAt(arm.forearm,y);
   const e=.0026+.0014*sin(PI*v)+d;return[x+(rx+e)*sin(a),y,z+(rz+e)*cos(a)];};
  add(arm.fore,evening?wine:ivory,evening?'velvet wrist facing':'turned linen wrist',cuff,42,13);stitch(arm.fore,evening?polished:thread,u=>cuff(u,.28,.001));
 }
 for(const l of legs)clothFrames.push(fitTrouserLeg(trouser,l,L,fit(l.thigh,.008,.009),fit(l.shin,.006,.006)));
 // The pair is stitched to the fitted waist, not rigidly hung from the shoulder.
 // Extend a dedicated seat stay under the two tails to cover walking gaps.
 const seat=(u,v)=>{const a=(u-.5)*tau,c=cos(a),s=sin(a),r=1/Math.hypot(s/(b.hip-.008),c/(.109*b.depth+.008));
  const p=at(u,.205,.003),sn=v*v*(3-2*v);return[T.MathUtils.lerp(r*s,p[0],sn),T.MathUtils.lerp(-.102*L,p[1],v),T.MathUtils.lerp(.015+r*c,p[2],sn)];};
 add(spine,trouser,'attached trouser seat',seat,73,22);
 for(const side of evening?[1]:[-1,1]){
  const tail=new T.Group();spine.add(tail);
  const sample=(u,v,d=0)=>{
   const q=2*u-1,a=PI+side*(.49+.105*v+q*(evening?.246-.052*v:.403-.092*v)),base=at((.5+a/tau)%1,.204,.0046);
   const folds=.0073*sin(PI*v*.85)*(cos(q*5.4+side*.73)+.37*cos(q*10.2-1.3*v));
   const release=.005+(evening?.050:.045)*v+(evening?.044:.034)*v*v+folds+d;const drop=(evening?.204+.059*(1-q*q)+side*q*.055:.245+.098*(1-q*q)+side*q*.029)*L;
   return[base[0]+release*sin(a),base[1]-drop*v,base[2]+release*cos(a)];
  };
  const tailShape=(u,v)=>sample(u,v);
  const panel=add(tail,ink,'independently draped wool tail',tailShape,33,32);
  const inside=add(tail,evening?wine:lining,'turned plum lining',(u,v)=>sample(u,v,-.00135),33,32);
  const bind=add(tail,facing,'turned tail edge',(u,v)=>sample(u,.945+.055*v,.00135),33,7);
  const saves=[panel,inside,bind].map((mesh,k)=>{const attr=mesh.geometry.getAttribute('position');return[mesh,attr,Float32Array.from(attr.array),k===2];});
  clothFrames.push((phase,walking)=>{
   const swing=(walking?.017:.005)*sin(phase*(walking?6.05:1.58)+side*.94);
   for(const [mesh,attr,p,hem] of saves){for(let j=0;j<attr.count;j++){
    const i=j*3,t=hem?.945+.055*Math.floor(j/34)/7:Math.floor(j/34)/32;
    attr.setXYZ(j,p[i]+swing*.65*t*t,p[i+1]+Math.abs(swing)*.22*t*t,p[i+2]-.013*t*t*Math.max(0,t)+swing*t*t);
   }attr.needsUpdate=true;mesh.geometry.computeVertexNormals();}
  });
 }
}
