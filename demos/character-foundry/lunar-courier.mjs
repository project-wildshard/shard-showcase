import {lunarJacquard} from './lunar-jacquard.mjs';
// Lunar Courier: close-cut silk jacket with overlapping wrap and a riding skirt.
import {fitAnkleGusset,ringAt} from './garment-cuff.mjs';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitTailoredSleeve,sleeveCuffPlan} from './tailored-sleeve.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
const TAU=Math.PI*2,S=Math.sin,C=Math.cos,Lerp=(a,b,t)=>a+(b-a)*t;
export function fitLunarCourier({spine,b,L,arms,legs,kit,pattern,clothFrames},{surface,strip,ball,fit,follow}){
 const ivory=finish(0xbec6b2,'silk'),jade=finish(0x2e5c56,'silk'),fern=finish(0x153e38,'velvet'),dark=finish(0x202d30,'wool'),antique=finish(0xb4986b,'bronze');
 const brocade=finish(0xffffff,'silk');
 brocade.map=lunarJacquard();brocade.userData.surfaceUV=true;brocade.roughness=.53;
 const shell=fittedFieldShell(L,b,pattern,.096,{chestBridge:true});
 const at=(u,v,d=0)=>{
  const a=(u-.5)*TAU,front=Math.max(0,C(a)),val=.029+.95*v-.043*front**6*v**7;
  const [x,y,z]=shell(u,val);return [x+d*S(a),y,z+d*C(a)];
 };
 const named=(p,m,name,fn,u=50,v=40)=>{const o=surface(p,m,fn,u,v);o.name='Lunar Courier / '+name;return o};
 const braid=(p,m,fn,w=.0012,n=49)=>strip(p,m,Array.from({length:n},(_,i)=>fn(i/(n-1))),w);
 named(spine,ivory,'fitted silk jacket',(u,v)=>at(u,v),90,51);
 for(const arm of arms)clothFrames.push(fitTailoredSleeve(spine,fern,b,L,arm,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true,compression:true,armholeBinding:jade}));
 const lap=(u,v,d=0)=>{
  const q=2*u-1,a=.605-.197*v+.031*S(Math.PI*v)+q*(.027+.068*v**.87);
  return at(a,.16+.834*v-.029*q*v,.0045+d+.0029*S(Math.PI*u)*S(Math.PI*v));
 };
 named(spine,brocade,'jacquard bias wrap facing',lap,44,44);
 for(const u of [.045,.95])braid(spine,antique,v=>lap(u,v,.001),.00107);
 // Turn the ivory jacket itself up to the neck. Reserve green for
 // the narrow bound edge; a solid green bridge read as a shoulder plate.
 const collar=(u,v,d=0)=>{
  const a=(u-.5)*TAU,c=C(a),sn=S(a),f=Math.max(0,c),r=.056+.006*Math.max(0,-c);
  const [x,y,z]=at(u,.985,.0038),bend=S(Math.PI*v)**1.4;
  const lift=.0014*bend+.0009*(1-v)*Math.sin(a*5);
  const roll=Math.max(0,v-.77)**1.3*.012;
  return [Lerp(x,r*sn,v)+(d+.010*bend)*sn,Lerp(y,(.363-.021*f)*L,v)+(.004*bend+roll)*L+lift,Lerp(z,.013+r*c,v)+(d+.012*bend)*c];
 };
 named(spine,ivory,'turned ivory shoulder facing',collar,96,35);
 const welt=(u,v,d=0)=>collar(u,.866+.127*v,.00145+d);
 named(spine,fern,'narrow collar binding',welt,96,16);
 braid(spine,antique,u=>welt(u,.903,.00065),.00083,100);
 const sash=(u,v,d=0)=>at(u,.118+.080*v+.014*S((u-.5)*TAU),.0065+.0021*S(Math.PI*v)+d);
 named(spine,fern,'waist sash',sash,80,16);
 for(const v of [.076,.925])braid(spine,jade,u=>sash(u,v,.0011));
 const [x,y,z]=sash(.604,.51,.003);ball(spine,antique,x,y,z,.010,.011,.0037);
 for(const [i,leg] of legs.entries()){
  const side=i?1:-1,th=fit(leg.thigh,.0048,.0063),sh=fit(leg.shin,.0037,.0046);
  clothFrames.push(fitTrouserLeg(dark,leg,L,th,sh));
  for(const rear of [true,false]){
   const rig=follow(leg.upper,side,rear,rear?.59:.68,th);
   const drape=fieldTail(L,b,leg,side,rear,at,rear?.496:(i?.37:.28),rear?.59:.465);
   const panel=(u,v,d=0)=>{
    const q=2*u-1,[x,y,z]=drape(rear?u:.5+(u-.5)*(.87-.12*v),v);
    const pleat=(.0021+.0078*v)*S(u*TAU*3.4+.55*v)*S(Math.PI*u)*v;
    return [x*(rear?1:1-.07*v)+side*.007*v*v,y+(.032*q*q+.076*u)*v*v*L,z+(rear?-1:1)*(.008+.012*v+pleat+d)];
   };
   named(rig,rear?fern:jade,'split riding skirt',panel,47,39);
   const edge=(u,v)=>panel(.034+.932*u,.852+.119*v,.0016);
   named(rig,rear?jade:ivory,'turned silk hem',edge,46,11);
   if(!rear){const inset=(u,v)=>panel(.095+.81*u,.255+.59*v,.0019);named(rig,brocade,'woven river motif inset',inset,45,35);}
   braid(rig,antique,u=>edge(u,.94),.00083);
  }
 }
}

// Independently equippable riding boots. The gusset bridges each shoe and
// shaft instead of stretching a rigid boot shell through the ankle joint.
export function fitLunarBoots({L,legs,clothFrames},{loft,row,surface,strip,ball}){
 const hide=finish(0x244f47,'hide'),sole=finish(0x222929,'hide'),jade=finish(0x3c7166,'silk'),bronze=finish(0xb79e69,'bronze');
 const path=(f,n=44)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 for(const [i,leg] of legs.entries()){
  const s=i?1:-1;
  loft(leg.foot,sole,[row(-.071,.048,.101,.049),row(-.064,.050,.104,.049),row(-.054,.050,.103,.049)]);
  const shoe=(u,v,d=0)=>{
   const a=(u-.5)*TAU,c=C(a),toe=Math.max(0,c),t=v**.84;
   return [(.049-.015*t+d)*S(a)+s*.0069*toe**3*(1-t),-.054+.098*v+.004*C(2*a)*v,.049+(.104-.052*t+d)*c];
  };
  const shaft=(u,v,d=0)=>{
   const a=(u-.5)*TAU,cs=C(a),y=(-.415+.143*v+.008*cs*v**3)*L;
   const [rx,rz,z,x]=ringAt(leg.shin,y);
   const e=.0065+d+.0012*S(a*7+v*4)*S(Math.PI*v);
   return [x+(rx+e)*S(a),y,z+(rz+e)*cs];
  };
  surface(leg.foot,hide,shoe,60,30).name='Lunar Courier / leather vamp';
  surface(leg.lower,hide,shaft,61,28).name='Lunar Courier / fitted shaft';
  clothFrames.push(fitAnkleGusset(leg,hide,u=>shoe(u,.942,-.0015),u=>shaft(u,.144,-.0014)));
  const toe=(u,v)=>shoe(.315+.37*u,.172+.188*v+.07*S(Math.PI*u),.00135);
  surface(leg.foot,jade,toe,39,18);
  strip(leg.foot,bronze,path(u=>toe(u,.9)),.00095);
  const piping=(u,v)=>shaft(u,.897+.087*v,.0013);
  surface(leg.lower,jade,piping,60,10);
  strip(leg.lower,bronze,path(u=>piping(u,.84),66),.0008);
  const seam=(u,v)=>shaft(.5+s*.244+(u-.5)*.128,.32+.19*v+.019*S(Math.PI*u),.00173);
  surface(leg.lower,sole,seam,26,13);
  const [x,y,z]=seam(.54,.59);ball(leg.lower,bronze,x+s*.0018,y,z,.0035,.0045,.0028);
 }
}
