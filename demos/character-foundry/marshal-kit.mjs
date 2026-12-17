import * as T from 'three';
import {hangRainYoke} from './panel-hang.mjs';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitAnkleGusset,ringAt,wristPattern} from './garment-cuff.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {sew} from './sewn-stitch.mjs';
import {crownSlope,fitTailoredSleeve,sleeveCuffPlan,sleevePanels} from './tailored-sleeve.mjs';

export function fitMarshal(slot,{spine,b,L,arms,legs,pattern,clothFrames,kit},{surface,strip,loft,row,fit,ball,material,follow}){
 const navy=finish(0x2e404d,'waxed'),wool=finish(0x435564,'wool'),storm=finish(0x3a4955,'wool');
 const lining=finish(0x675d51,'linen'),stitchNavy=material(0x827b6e,.89);
 const pale=finish(0xafa38e,'linen'),hide=finish(0x3e423f,'hide'),sole=finish(0x2d3440,'hide');
 const brass=material(0xb0a477,.52,.46),thread=material(0xb3a78b,.89);
 const track=(f,n=38)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const edge=(f,v,n)=>track(u=>f(u,v),n),line=(f,u,n)=>track(v=>f(u,v),n);
 const stitch=(p,path,dense=false)=>sew(p,thread,path,{pitch:dense?.0041:.0084,length:dense?.00262:.00277,width:dense?.00077:.00056,lift:.00118});
 const ownSleeve=kit.body==='salt-marshal-body-0'||kit.robe==='salt-marshal-robe-0';
 const fitted=fittedFieldShell(L,b,pattern,.29,{chestBridge:true});
 const ankleCloth=leg=>{
  if(kit.boots!=='salt-marshal-boots-0')return fit(leg.shin,.008,.011);
  return [-.399,-.318,-.249,-.205,-.132,.014].map(k=>{
   const y=k*L,[rx,rz,z,x]=ringAt(leg.shin,y),rise=Math.max(0,Math.min(1,(k+.254)/.10));
   return row(y,rx+.0036+.0046*rise,rz+.0040+.0069*rise,z,x);
  });
 };
 const at=(u,v,d=0)=>{
  const t=(u-.5)*2*Math.PI,[x,y,z]=fitted(u,v);
  return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
 };
 const belt=(u,v)=>at(u,.064+.086*v,.0038+.0028*Math.sin(Math.PI*v));
 if(slot==='body'||slot==='robe'){
  const coat=slot==='robe';
  for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,coat?navy:wool,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true}));
  for(const [a,z] of [[0,.24],[.24,.50],[.50,.762],[.762,1]])surface(spine,coat?navy:storm,(u,v)=>fitted(a+(z-a)*u,v),26,35);
  // The salt coat has a plain double-breasted overlap and one
  // contrasting neckline instead of an oversized rigid collar.
  const front=(u,v)=>{
   const q=2*u-1,m=.503+.039*v-.014*Math.sin(Math.PI*v);
   const w=coat?.054+.052*Math.sin(Math.PI*v*.93):.031+.041*Math.sin(Math.PI*v*.93);
   const folds=.0029*Math.sin(8*q+4*v)*Math.sin(Math.PI*v)*Math.sin(Math.PI*u);
   return at(m+q*w,.110+.850*v+.018*q*v,.0033+.0041*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+folds);
  };
  surface(spine,coat?wool:navy,front,37,34);
  for(const u of [.079,.925])stitch(spine,line(front,u,44));

  // The shoulder yoke laps over the rear body. Its back edge
  // arches into the center sew line and rolls clear of the sleeves.
  const rear=(u,v,d=0)=>{
   const q=2*u-1, width=.196-.049*v;
   const az=q*width;
   return at(az,.606+.349*v+.071*q*q*(1-v),
    d+.0021+.0044*Math.sin(Math.PI*v)*Math.sin(Math.PI*u));
  };
  surface(spine,coat?navy:wool,(u,v)=>rear(u,v),47,25);
  const flatSew=(path)=>sew(spine,stitchNavy,path,{pitch:.0069,length:.00262,width:.00063,lift:-.00073});
  flatSew(edge(rear,.098,56));
  flatSew(line(rear,.508,29));
  const backWaist=(u,v)=>{
   const q=2*u-1,w=.102-.023*Math.sin(Math.PI*v);
   const d=.0012+.0023*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return at(q*w,.18+.40*v+.031*q*q,d);
  };
  if(coat){
   surface(spine,storm,backWaist,34,28);
   for(const u of [.095,.905])flatSew(line(backWaist,u,38));
   const tab=(u,v)=>at((u-.5)*.201,.122+.059*v-.016*Math.cos((u-.5)*Math.PI),.0041+.0023*Math.sin(Math.PI*v));
   surface(spine,navy,tab,35,13);
   flatSew(edge(tab,.169,41));
   for(const u of [.15,.85]){
    const [x,y,z]=tab(u,.498);ball(spine,brass,x,y,z-.0019,.0039,.0044,.0016);
   }
  }
  // The two button rows belong to the same overlap. Each metal
  // button has a cloth-backed slot so it reads as a fastening.
  for(const u of [coat?.31:.65,.77])for(const v of [.236,.408,.577,.74]){
   if(u===.65&&v!==.577)continue;
   const [x,y,z]=front(u,v);
   const hole=(a,h)=>{
    const [px,py,pz]=front(u+(a-.5)*.092,v+(h-.5)*.014);
    return [px,py,pz+.0020];
   };
   surface(spine,hide,hole,8,4);
   ball(spine,brass,x,y,z+.0031,.0045,.0051,.0029);
  }
  // A pair of cut lapels, broad enough at the fold to read from the
  // gameplay camera, with a shallow break that returns into the placket.
  const lapel=side=>(u,v)=>{
   const q=2*u-1, w=(.014+.035*Math.sin(Math.PI*v)**.75)*(1-.22*v);
   const m=.507+side*(.044+.077*v-.013*Math.sin(Math.PI*v));
   const y=.480+.496*v+q*.071*v;
   const roll=.0049*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)**.76;
   return at(m+q*w,y,.0058+roll+.0018*side*q*v);
  };
  for(const side of [-1,1]){
   const flap=lapel(side);
   surface(spine,coat?finish(0x526570,'wool'):wool,flap,29,29);
   stitch(spine,line(flap,side<0?.115:.887,34));
   strip(spine,storm,line(flap,side<0?.90:.10,36),.00111);
  }
  const stand=(u,v)=>{
   const t=.239+(2*Math.PI-.478)*u,c=Math.cos(t),rear=Math.max(0,-c);
   const [x,y,z]=fitted((.5+t/(2*Math.PI))%1,.984-.010*v);
   const pinch=(.056+.166*rear)*v;
   return [x*(1-pinch),y+(.009+.026*rear)*v*L,.015+(z-.015)*(1-pinch)];
  };
  surface(spine,pale,stand,56,17);
  stitch(spine,edge(stand,.896,58));
  for(const side of [-1,1]){
   // Slash pocket cut as a narrow welt rather than a box added to the
   // jacket. The inset bed shows through the break between the lips.
   const cut=(u,v,d=0)=>{
    const q=u-.5;
    return at(.50+side*.153+q*.115,.312+.171*side*q+(v-.50)*.049,d);
   };
   surface(spine,sole,(u,v)=>cut(u,v,.0029),26,8);
   for(const top of [false,true]){
    const welt=(u,v)=>{
     const w=.31+.69*Math.sin(Math.PI*u)**.4;
     return cut(.019+.962*u,.5+(top?1:-1)*(.152+.29*v)*w,
      .0030+(.0018+.0014*Math.sin(Math.PI*v))*Math.sin(Math.PI*u));
    };
    surface(spine,coat?navy:wool,welt,28,8);
    flatSew(edge(welt,.85,32));
   }
   for(const u of [.045,.955])stitch(spine,track(v=>cut(u,.115+.770*v,.0038),9),true);
  }
  surface(spine,hide,belt,65,10);strip(spine,sole,edge(belt,.931,57),.00178);
  const buckle=(u,v)=>{
   const [x,y,z]=belt(.467+.068*u,.115+.769*v);
   return [x,y,z+.0032];
  };
  const corners=[[0,0],[1,0],[1,1],[0,1],[0,0]];
  strip(spine,brass,corners.map(q=>buckle(...q)),.0020);
  strip(spine,brass,[buckle(.39,.48),buckle(.95,.48)],.00135);

  if(coat)for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.009,.012),shin=ankleCloth(l);
   clothFrames.push(fitTrouserLeg(storm,l,L,thigh,shin));
   for(const back of [false,true]){
    const pattern=fieldTail(L,b,l,s,back,fitted,back?.46:.345,back?.490:.345);
    const hem=(u,v)=>{
     const q=2*u-1,sign=back?-1:1;
     const [x,y,z]=pattern(.5+(u-.5)*(1-(back?.158:.245)*v)+s*.030*v*v,v);
     const bend=.0091*Math.exp(-((q+.25*s-.12*v)**2)/.115)*Math.sin(Math.PI*v);
     const fold=.0037*Math.sin(7.25*q+5*v)*(1-Math.abs(q))**2*Math.sin(Math.PI*v);
     const round=(back?.028:.048)*Math.abs(q)**5+(back?.007:.017)*q*s;
     return [x-s*.0046*v*v,y+round*v**3*L,z+sign*(bend+fold-.0126*v*v)];
    };
    const panel=follow(l.upper,s,back,back?.65:.76,thigh,'vent');
    surface(panel,navy,hem,43,29);
    if(back){
     const facing=(u,v)=>{
      const q=2*u-1;
      const [x,y,z]=hem((s<0?.35:.63)+q*(.061+.103*v),.126+.815*v+.033*q*s*v);
      return [x,y,z-(.0015+.0032*Math.sin(Math.PI*u)*Math.sin(Math.PI*v))];
     };
     surface(panel,finish(0x465c65,'waxed'),facing,32,28);
     for(const u of [.073,.919])stitch(panel,line(facing,u,42));
    }
    const lip=(u,v)=>{
     const [x,y,z]=hem(u,.944+.052*v);
     return [x,y,z+(back?-1:1)*(.001+.0011*Math.sin(Math.PI*v))];
    };
    surface(panel,back?wool:storm,lip,47,8);
    stitch(panel,edge(hem,.93,57));
    stitch(panel,line(hem,s<0?.11:.89,41));
   }
  }
 }else if(slot==='shoulders'){
  // Rank stripes are a thin epaulette stitched onto the upper arm,
  // not three tiers of outsized armor.
  for(const a of arms){
   const lead=a.s<0;
   const panel=(u,v)=>{
    const q=2*u-1,t=q*(.958+.124*v)+a.s*.091,y=((lead?.024:.018)-.067*v-.017*q*q+.011*a.s*q*v)*L;
    const run=Math.max(0,Math.min(.35,(.024-y/L)/.487));
    const sleeve=ownSleeve?sleevePanels(run,b,L,a,'fitted-linen'):null;
    const [rx,rz,z,x]=sleeve?[sleeve.ux,sleeve.uz,sleeve.uc,sleeve.ux0]:ringAt(a.bicep,y);
    const d=(sleeve?.0018:.0041)+(lead?.0020:.0018)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    const slope=sleeve?crownSlope(run,Math.sin(t)*a.s,L,true):0;
    return [x+(rx+d)*Math.sin(t),y+slope,z+(rz+d)*Math.cos(t)];
   };
   surface(a.arm,navy,panel,34,24);
   for(const v of [.124,.896])stitch(a.arm,edge(panel,v,46));
   for(const v of lead?[.424,.585,.741]:[.52,.70]){
    const stripe=(u,h)=>{
     const [x,y,z]=panel(.217+.574*u,v+(.045*h-.026*Math.sin(Math.PI*u)));
     return [x,y,z+.0017+.0008*Math.sin(Math.PI*u)];
    };
    surface(a.arm,pale,stripe,23,8);
   }
   const [x,y,z]=panel(.56,.303);ball(a.arm,brass,x,y,z+.0032,.0044,.0047,.0025);
  }
 }else if(slot==='pants'){
  loft(spine,hide,[row(-.065*L,b.hip+.025,.109),row(-.021*L,b.hip+.031,.120),row(.019*L,b.waist+.030,.108)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.009,.012),shin=ankleCloth(l);
   clothFrames.push(fitTrouserLeg(storm,l,L,thigh,shin));
   const patch=(u,v)=>{
    const q=2*u-1,t=s*(.92+.097*v)+q*(.384+.141*v),y=(-.301+.329*v-.019*q*q)*L;
    const [rx,rz,z,x]=ringAt(thigh,y),lift=.0036+.0050*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+lift)*Math.sin(t),y,z+(rz+lift)*Math.cos(t)];
   };
   surface(l.upper,navy,patch,28,23);
   for(const u of [.089,.906])stitch(l.upper,line(patch,u,39));
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   const base=(u,v,extra=0)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),sn=Math.sin(t);
    const y=(-.217+.064*v+.009*c*v*v)*L;
    const [rx,rz,z,x]=ringAt(a.forearm,y);
    const collar=.0018*Math.exp(-((v-.81)**2)/.033);
    const ease=(ownSleeve?.0069:.0051)+extra+collar+.00125*Math.sin(8*t+3.0*v)*Math.sin(Math.PI*v)**1.5;
    return [x+(rx+ease)*sn,y,z+(rz+ease)*c];
   };
   surface(a.fore,hide,(u,v)=>base(u,v),43,25);
   for(const v of [.10,.905])stitch(a.fore,edge(base,v,51));
   const tape=(u,v)=>base(u,.818+.155*v,.0012+.0015*Math.sin(Math.PI*v));
   surface(a.fore,lining,tape,44,10);stitch(a.fore,edge(tape,.63,53));
   const fasten=(u,v)=>{
    const q=2*u-1,uAt=.507+a.s*(.078-.051*v)+q*(.137-.031*v);
    return base(uAt,.307+.301*v-.045*q*a.s,.00133+.0016*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(a.fore,navy,fasten,26,17);
   stitch(a.fore,edge(fasten,.86,42));
   const [x,y,z]=fasten(.61,.51);ball(a.fore,brass,x,y,z+.00181,.0029,.0036,.00168);
  }
 }else if(slot==='boots'){
  const glazed=finish(0x494e4b,'hide'),heelHide=finish(0x3e4541,'hide');
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   const upper=(u,v,d=0)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),f=Math.max(0,c),back=Math.max(0,-c);
    const toe=side*.0076*f**4*(1-.59*v),blend=v*v*(3-2*v);
    const r=(.052-.017*v)*(1-.10*back);
    const y=-.055+v*(.091-.018*f*(1-blend)+.0064*back)+.0044*f**5*(1-v);
    return [(r+d)*Math.sin(t)+toe,y,.052-.046*blend+(.107-.064*v+d-.0026*back*blend)*c];
   };
   surface(l.foot,hide,(u,v)=>upper(u,v),55,27);
   const tip=(u,v)=>upper(.266+.468*u,.022+(.404+.104*Math.sin(Math.PI*u))*v,.0014+.0016*Math.sin(Math.PI*v));
   const heel=(u,v)=>upper(.802+.396*u,.055+.484*v,.0018);
   surface(l.foot,glazed,tip,36,21);
   surface(l.foot,heelHide,heel,32,21);
   stitch(l.foot,edge(tip,.933,46));
   stitch(l.foot,edge(heel,.897,44));
   const welt=(u,v)=>{
    const [x,y,z]=upper(u,0,.0014+.0015*Math.sin(Math.PI*v));
    return [x,y+(-.071-y)*v,z];
   };
   surface(l.foot,sole,welt,52,10);
   surface(l.foot,sole,(u,v)=>{const [x,,z]=welt(u,1);return [x*v,-.071,.052+(z-.052)*v];},55,5);
   stitch(l.foot,edge(welt,.32,65));
   const shaft=(u,v,d=0)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),sn=Math.sin(t),y=(-.417+.184*v+.008*v*v*c+.014*v*v*side*sn)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),bend=.0027*Math.sin(9.5*t+15.3*v)*(1-v)**2;
    const back=Math.max(0,-c),e=.0068+.0073*v*v+.0074*back**2*Math.exp(-((v-.16)**2)/.048)+bend+d;
    return [x+(rx+e)*sn,y,z+(rz+e)*c];
   };
   surface(l.lower,navy,(u,v)=>shaft(u,v),53,33);
   const rolled=(u,v)=>shaft(u,.938+.061*v,.0015+.0016*Math.sin(Math.PI*v));
   surface(l.lower,heelHide,rolled,47,10);
   stitch(l.lower,edge(rolled,.201,54));
   const tab=(u,v)=>{
    const q=2*u-1,open=.5+.093*side+.066*side*v+q*(.116-.034*v)*.5;
    return shaft(open,.129+.755*v,.0021+.0023*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(l.lower,glazed,tab,29,25);
   for(const u of [.102,.897])stitch(l.lower,line(tab,u,41));
   // A short strap and rectangular loop sit against the outer gaiter.
   const strap=(u,v)=>shaft(.51+side*(.056+.147*u),.591+.077*v+.036*Math.sin(Math.PI*u),.0026+.0018*Math.sin(Math.PI*v));
   surface(l.lower,hide,strap,30,12);
   const loop=(u,v)=>{
    const [x,y,z]=strap(.472+.37*u,.1+.81*v);
    return [x+side*.0017,y,z+.0017];
   };
   strip(l.lower,brass,[[0,0],[1,0],[1,1],[0,1],[0,0]].map(q=>loop(...q)),.00126);
   strip(l.lower,brass,[loop(.23,.54),loop(.96,.54)],.00091);
  }
 }
}

// Harbor captain's fitted double-breasted wool and oilskin.
export function fitBreakwater(slot,{spine,b,L,arms,legs,kit,pattern,clothFrames},{surface,strip,ball,material,loft,row,fit,follow}){
 const wool=finish(0x273b52,'wool'),oil=finish(0x394d60,'waxed');
 const velvet=finish(0x365269,'velvet'),hide=finish(0x28363d,'hide');
 const trim=finish(0x6e5a3f,'hide'),brass=material(0xc4a36a,.49,.47),thread=material(0xa4a18a,.90);
 const seeds=(n,f)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const edge=(f,v,n=47)=>seeds(n,u=>f(u,v)),line=(f,u,n=46)=>seeds(n,v=>f(u,v));
 const stitch=(p,path)=>sew(p,thread,path,{pitch:.0077,length:.00262,width:.00053,lift:.00109});
 if(slot==='boots'){
  const leather=finish(0x303e48,'hide'),sole=finish(0x252d35,'hide');
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   loft(l.foot,sole,[row(-.071,.049,.102,.050),row(-.061,.053,.108,.050),row(-.053,.052,.107,.050)]);
   const vamp=(u,v,d=0)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),s=Math.sin(t),f=Math.max(0,c);
    return [(.052-.015*v+d)*s*(.950+.050*f)+side*.0068*f**4*(1-.56*v),
     -.053+.092*v+.0067*c*c*v,.051+(.107-.049*v+d)*c];
   };
   surface(l.foot,leather,vamp,51,34);
   const lip=(u,v)=>vamp(u,.070+.11*v,.00128+.00142*Math.sin(Math.PI*v));
   surface(l.foot,sole,lip,51,11);stitch(l.foot,edge(lip,.83,57));
   const deckToe=(u,v)=>{
    const q=2*u-1,[x,y,z]=vamp(.501+q*.210,.115+.427*v-.097*q*q*v,.00153);
    return [x,y+.00165+.00291*Math.sin(Math.PI*v),z+.00189*Math.cos(q*Math.PI*.5)];
   };
   surface(l.foot,hide,deckToe,42,26);stitch(l.foot,edge(deckToe,.86,53));
   const gait=(u,v,d=0)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),s=Math.sin(t),y=(-.419+.188*v+.008*c*v*v)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),pad=.0094+d+.00220*Math.sin(7.3*t+10*v)*(1-v)**1.65;
    return [x+(rx+pad)*s,y,z+(rz+pad)*c];
   };
   surface(l.lower,leather,gait,55,34);
   clothFrames.push(fitAnkleGusset(l,leather,u=>vamp(u,.944,-.00158),u=>gait(u,.16,-.00182)));
   const stand=(u,v)=>gait(u,.874+.108*v,.00151+.00130*Math.sin(Math.PI*v));
   surface(l.lower,oil,stand,51,12);stitch(l.lower,edge(stand,.78,55));
   for(const k of [0,1]){
    const strap=(u,v)=>gait(.094+.815*u,.223+.308*k+.089*v+.034*Math.sin(u*Math.PI),.00215+.00147*Math.sin(Math.PI*v));
    surface(l.lower,hide,strap,46,10);
    stitch(l.lower,edge(strap,.834,49));
    const [x,y,z]=strap(.51,.61);ball(l.lower,brass,x,y,z+.00232,.00359,.00401,.00171);
   }
  }
  return;
 }
 if(slot==='shoulders'){
  const aligned=kit.body==='salt-marshal-body-1'||kit.robe==='salt-marshal-robe-1';
  for(const arm of arms){
   const lead=arm.s<0;
   const pad=(u,v,d=0)=>{
    const q=2*u-1,t=q*(1.122+.105*v)+arm.s*(.114-.127*v);
    const y=((lead?.023:.016)-(.060-(lead?0:.017))*v-.020*q*q+.009*q*arm.s*v)*L;
    const run=Math.max(0,Math.min(.315,(.024-y/L)/.487));
    const fitted=aligned?sleevePanels(run,b,L,arm,'fitted-linen'):null;
    const [rx,rz,z,x]=fitted?[fitted.ux,fitted.uz,fitted.uc,fitted.ux0]:ringAt(arm.bicep,y);
    const slope=fitted?crownSlope(run,Math.sin(t)*arm.s,L,'fitted-linen'):0;
    const offset=.00355+d+.00262*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+offset)*Math.sin(t),y+slope,z+(rz+offset)*Math.cos(t)];
   };
   surface(arm.arm,oil,pad,45,28);
   const collar=(u,v)=>pad(.044+.903*u,.850+.142*v,.0013+.0012*Math.sin(Math.PI*v));
   surface(arm.arm,hide,collar,42,12);stitch(arm.arm,edge(collar,.813,51));
   for(const side of [-1,1]){
    const cord=(u,v)=>pad(.502+side*(.323-.051*v)+.045*(u-.5),.195+.610*v,.00220+.00128*Math.sin(Math.PI*u));
    surface(arm.arm,trim,cord,12,32);
    strip(arm.arm,brass,line(cord,.763,41),.00081);
   }
   if(lead){
    const crest=(u,v)=>{
     const q=2*u-1;
     return pad(.489+q*.214*Math.sin(.52+2.09*v),.287+.441*v,.00256+.00317*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
    };
    surface(arm.arm,velvet,crest,28,21);
    const shape=[[.114,.419],[.50,.851],[.880,.419],[.50,.19],[.114,.419]];
    strip(arm.arm,brass,shape.map(([u,v])=>crest(u,v)),.00087);
   }
  }
  return;
 }
 if(slot==='pants'){
  const denim=finish(0x505c69,'wool'),shale=finish(0x4d6677,'waxed');
  const rise=(u,v,d=0)=>{
   const t=(u-.5)*2*Math.PI,c=Math.cos(t),s=Math.sin(t);
   const rho=1/Math.hypot(s/(b.hip+.009-.012*v),c/(.107*b.depth+.020-.008*v));
   return [(rho+d)*s,(-.066+.101*v+.010*c*(1-v))*L,.015+(rho+d)*c];
  };
  surface(spine,denim,rise,63,23);
  const waist=(u,v)=>rise(u,.742+.204*v,.00138+.00143*Math.sin(Math.PI*v));
  surface(spine,hide,waist,63,11);stitch(spine,edge(waist,.854,68));
  for(const [i,l] of legs.entries()){
   const side=i?1:-1,th=fit(l.thigh,.007,.009),sh=fit(l.shin,.007,.009);
   clothFrames.push(fitTrouserLeg(denim,l,L,th,sh));
   const piping=(u,v,d=0)=>{
    const q=2*u-1,t=side*(1.365-.151*v)+q*(.151+.139*v);
    const y=(-.282+.291*v-.023*q*q)*L,[rx,rz,z,x]=ringAt(th,y);
    const offset=d+.0040+.00347*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+offset)*Math.sin(t),y,z+(rz+offset)*Math.cos(t)];
   };
   surface(l.upper,shale,piping,22,35);
   stitch(l.upper,line(piping,side<0?.79:.212,47));
   const welt=(u,v)=>piping(.095+.81*u,.744+.079*v,.00185+.00148*Math.sin(Math.PI*v));
   surface(l.upper,hide,welt,25,11);stitch(l.upper,edge(welt,.815,38));
  }
  return;
 }
 if(slot==='gloves'){
  for(const a of arms){
   const frame=wristPattern(a.forearm,L,a.s,{longSleeve:true,desert:true});
   const cuff=(u,v,d=0)=>{
    const t=(u-.5)*2*Math.PI,[x,y,z]=frame(u,.128+.593*v+.025*Math.sin(t)*Math.sin(Math.PI*v));
    return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
   };
   surface(a.fore,hide,cuff,51,25);
   for(const v of [.141,.865])stitch(a.fore,edge(cuff,v,54));
   const join=(u,v)=>{
    const q=2*u-1;
    return cuff(.503+a.s*.17+q*(.171-.037*v),.249+.549*v,.00199+.0019*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(a.fore,oil,join,31,23);stitch(a.fore,line(join,.81,40));
   const bar=(u,v)=>join(.072+.853*u,.382+.155*v);
   surface(a.fore,trim,bar,27,17);strip(a.fore,brass,edge(bar,.874,31),.00104);
   for(const u of [.185,.82]){
    const [x,y,z]=bar(u,.52);ball(a.fore,brass,x,y,z+.00241,.0031,.0038,.00164);
   }
  }
  return;
 }
 const long=slot==='robe';
 const cut=fittedFieldShell(L,b,pattern,.228,{chestBridge:true});
 const shell=(u,v,d=0)=>{
  const t=(u-.5)*2*Math.PI,[x,y,z]=cut(u,v),rear=Math.max(0,-Math.cos(t));
  const room=d+(.0066+.0106*rear)*Math.pow(1-Math.min(1,v/.233),1.45);
  return [x+room*Math.sin(t),y,z+room*Math.cos(t)];
 };
 for(const [a,z] of [[0,.238],[.238,.5],[.5,.762],[.762,1]])surface(spine,long?finish(0x2c414e,'waxed'):wool,(u,v)=>shell(a+(z-a)*u,v),29,36);
 for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,wool,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true}));
 const panel=(u,v,d=0)=>{
  const q=2*u-1,flare=.099+.052*Math.sin(Math.PI*v)**.85;
  const m=.519+.047*v-.012*Math.sin(Math.PI*v);
  const crease=.00252*Math.exp(-((q-.26)**2)/.095)*Math.sin(Math.PI*v);
  return shell(m+q*flare,.102+.846*v+.029*q*v,.0028+.0058*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+crease+d);
 };
 surface(spine,oil,(u,v)=>panel(u,v),51,44);
 for(const u of [.084,.920])stitch(spine,line(panel,u));
 for(const s of [-1,1]){
  const lapel=(u,v)=>{
   const q=2*u-1,near=.50+s*(.063+.143*v-.041*Math.sin(Math.PI*v));
   const width=.013+.045*Math.sin(Math.PI*v*.91);
   const turn=.0021+.0039*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return shell(near+q*width,.586+.392*v+.035*q*v,turn+.0051);
  };
  surface(spine,velvet,lapel,31,32);
  const cuff=(u,v)=>{
   const [x,y,z]=lapel((s>0?.711:.175)+.106*u,.071+.879*v);
   return [x+s*.00067*Math.sin(Math.PI*u),y,z+.00141+.00124*Math.sin(Math.PI*u)];
  };
  surface(spine,trim,cuff,12,38);stitch(spine,line(cuff,.742));
  for(const v of [.269,.470,.674]){
   const [x,y,z]=panel(.50+s*(.269-.036*v),v,.0026);
   ball(spine,brass,x,y,z+.0011,.0045,.0051,.00269);
  }
 }
 const stand=(u,v)=>{
  const t=.49+u*(2*Math.PI-.98),back=Math.max(0,-Math.cos(t)),[x,y,z]=shell((.5+t/(2*Math.PI))%1,.991-.009*v);
  const take=(.050+.165*back)*v;
  const rise=(.006+(long?.035:.026)*back)*Math.sin(Math.PI*v*.60)*L;
  return [x*(1-take),y+rise,.015+(z-.015)*(1-take)];
 };
 surface(spine,hide,stand,55,22);stitch(spine,edge(stand,.891,65));
 // A turnover liner sits over the measured collar. Where it breaks
 // toward the throat the lapel leaves a real vee, not a closed tube.
 const facing=finish(0x6d674e,'linen');
 const turnover=(u,v)=>{
  const theta=.49+u*(2*Math.PI-.98),s=Math.sin(theta),c=Math.cos(theta);
  const [x,y,z]=stand(.031+.938*u,.536+.454*v),fade=Math.sin(Math.PI*u);
  const roll=(.0013+.0027*Math.sin(Math.PI*v))*fade;
  return [x+roll*s,y-.0021*Math.sin(Math.PI*v)*fade,z+roll*c];
 };
 surface(spine,facing,turnover,56,17);
 stitch(spine,edge(turnover,.81,58));
 // The hand openings are slanted welts with linings, cut into the
 // wool. Keep the volume behind the stitching instead of hanging
 // a render-only rectangle off the hip.
 for(const side of [-1,1]){
  const pocket=(u,v,d=0)=>{
   const q=2*u-1,near=.5+side*(.222+.018*v),t=near+.051*q;
   const bend=.022*q*side+.006*Math.sin(Math.PI*u);
   const roll=.00211+.00194*Math.sin(Math.PI*v)*Math.sin(Math.PI*u);
   return shell(t,.206+.042*v+bend,roll+d);
  };
  surface(spine,velvet,(u,v)=>pocket(u,v),23,11);
  const lip=(u,v)=>pocket(.034+.93*u,.629+.350*v,.00121+.00114*Math.sin(Math.PI*v));
  surface(spine,hide,lip,26,8);stitch(spine,edge(lip,.78,32));
  for(const u of [.095,.919])stitch(spine,line(lip,u,12));
 }

 for(const s of [-1,1]){
  const vent=(u,v)=>{
   const q=2*u-1,t=(1+s*(.079+.084*v)+q*(.019+.007*v))%1;
   return shell(t,.151+.784*v+.022*q*s*v,.0018+.0026*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
  };
  surface(spine,oil,vent,18,38);stitch(spine,line(vent,s>0?.22:.77));
 }
 const belt=(u,v)=>shell(u,.075+.066*v+.008*Math.cos((u-.5)*2*Math.PI),.00312+.00170*Math.sin(Math.PI*v));
 surface(spine,hide,belt,64,12);stitch(spine,edge(belt,.861,65));
 if(long){
  const coarse=finish(0x435367,'wool'),wet=finish(0x2d4657,'waxed'),velour=finish(0x4b5c61,'wool');
  const innerCoat=(u,v)=>shell(u,v);
  const yoke=new T.Group();yoke.name='captain pinned rain cape';spine.add(yoke);
  const cape=(u,v,d=0)=>{
   const q=2*u-1,t=Math.PI+q*(1.33+.107*Math.sin(Math.PI*v)),uv=(.5+t/(2*Math.PI))%1;
   const fall=(.164+.231*(1-q*q))*v;
   const rumple=.00441*Math.cos(8.5*q+4.1*v)*Math.sin(Math.PI*v)*Math.sin(Math.PI*u);
   return shell(uv,.986-fall+.016*q*q*Math.sin(Math.PI*v),
    d+.00361+.00506*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+rumple+.00425*v*v);
  };
  surface(yoke,wet,(u,v)=>cape(u,v),52,35);
  const rim=(u,v)=>cape(.021+.959*u,.912+.077*v,.00147+.00145*Math.sin(Math.PI*v));
  surface(yoke,oil,rim,51,11);sew(yoke,thread,edge(rim,.822,59),{pitch:.0082,length:.00258,width:.00052,lift:.00106});
  for(const u of [.077,.917])sew(yoke,thread,line(cape,u),{pitch:.0087,length:.00261,width:.00052,lift:.00106});
  clothFrames.push(hangRainYoke(yoke,cape(.50,0)[1],.157*L,.65));
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.009,.011),shin=fit(l.shin,.007,.009);
   clothFrames.push(fitTrouserLeg(coarse,l,L,thigh,shin));
   for(const rear of [false,true]){
    const cutTail=fieldTail(L,b,l,s,rear,innerCoat,rear?.468:.394,rear?.566:(s<0?.450:.493));
    const tail=(u,v,d=0)=>{
     const q=2*u-1,[x,y,z]=cutTail(.5+(u-.5)*(1-(rear?.076:.149)*v),v);
     const ripple=.0055*Math.sin(9.4*u+4.7*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     const lift=(rear?.004:.014)*Math.exp(-((q+.37*s)**2)/.474)*Math.sin(Math.PI*v*.85);
     return [x+.0081*s*v*v,y+(.024+.033*q*q+.021*q*s)*v*v*L,z+(rear?-1:1)*(ripple+lift+d)];
    };
    const rig=follow(l.upper,s,rear,rear?.664:.753,thigh);
    surface(rig,rear?wet:wool,tail,51,38);
    const hem=(u,v)=>tail(u,.929+.064*v,.00236+.00133*Math.sin(Math.PI*v));
    surface(rig,velour,hem,51,11);stitch(rig,edge(hem,.819,58));
    if(!rear){
     const vent=(u,v)=>tail((s<0?.851:.149)+(u-.5)*.103,.163+.725*v,.00192+.00138*Math.sin(Math.PI*u));
     surface(rig,oil,vent,17,33);stitch(rig,line(vent,s<0?.827:.19,45));
    }
   }
  }
 }

}
