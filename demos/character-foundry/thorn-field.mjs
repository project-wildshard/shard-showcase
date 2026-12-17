import * as T from 'three';
import {hangMantle} from './panel-hang.mjs';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {ringAt,wristPattern} from './garment-cuff.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {sew} from './sewn-stitch.mjs';
import {crownSlope,fitTailoredSleeve,sleevePanels,sleeveCuffPlan} from './tailored-sleeve.mjs';

export function fitThornField(slot,{spine,b,L,arms,legs,pattern,clothFrames,kit},{surface,strip,loft,row,fit,ball,material,follow}){
 const pine=finish(0x435344,'waxed'),lichen=finish(0x677250,'linen'),dark=finish(0x333e34,'linen');
 const hide=finish(0x5c4d3c,'hide'),sole=finish(0x302d26,'hide'),seed=material(0x9f8b64,.58,.34),thread=material(0xa89575,.92);
 const curve=(f,n=37)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const edge=(f,v,n)=>curve(u=>f(u,v),n),line=(f,u,n)=>curve(v=>f(u,v),n);
 const stitch=(p,path,dense=false)=>sew(p,thread,path,{pitch:dense?.0043:.0086,length:dense?.0026:.00277,width:dense?.00076:.00052,lift:.00117});
 const cut=fittedFieldShell(L,b,pattern,.29,{chestBridge:true});
 const ownSleeve=kit.body==='thornrunner-body-0'||kit.robe==='thornrunner-robe-0';
 const at=(u,v,r=0)=>{
  const t=(u-.5)*2*Math.PI,[x,y,z]=cut(u,v);
  return [x+r*Math.sin(t),y,z+r*Math.cos(t)];
 };
 const belt=(u,v)=>at(u,.083+.058*v+.008*Math.sin((u-.5)*2*Math.PI),.0030+.0023*Math.sin(Math.PI*v));
 if(slot==='body'||slot==='robe'){
  const coat=slot==='robe';
  for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,coat?pine:dark,b,L,a,sleeveCuffPlan(kit.gloves),true,{armholeReturn:true}));
  for(const [a,z] of [[0,.234],[.234,.50],[.50,.769],[.769,1]])surface(spine,coat?pine:dark,(u,v)=>cut(a+(z-a)*u,v),27,35);
  const crossing=(u,v)=>{
   const q=2*u-1,pos=.589-.186*v+.025*Math.sin(Math.PI*v),w=(coat?.08:.062)+.066*Math.sin(Math.PI*v);
   const fullness=.0039*Math.exp(-((q-.250-.10*v)**2)/.112)*Math.sin(Math.PI*v);
   return at(pos+q*w,.111+.835*v+.034*q*v,.0045+.0053*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+fullness);
  };
  surface(spine,lichen,crossing,39,36);
  for(const u of [.088,.915])stitch(spine,line(crossing,u,44));
  // Fold the opening around the bias edge, then sew through the
  // turn. Keep it nearly flat so the lap still reads as a jacket.
  const turn=(u,v)=>{
   const [x,y,z]=crossing(.028+.102*u,v),t=(.589-.186*v-.5)*2*Math.PI;
   const roll=.00035+.00152*Math.sin(Math.PI*u);
   return [x+roll*Math.sin(t),y,z+roll*Math.cos(t)];
  };
  surface(spine,coat?pine:dark,turn,9,37);
  stitch(spine,line(turn,.724,44));
  for(const v of [.48,.67,.827]){
   const [cx,cy,cz]=crossing(.66,v);
   ball(spine,seed,cx,cy,cz+.00282,.0046,.0053,.0025);
  }
  // Hood is folded and pinned against the measured back. The
  // terminal fold is separate; hair presets stay available.
  const hood=(u,v)=>{
   const q=2*u-1,t=Math.PI+1.114*q,c=Math.cos(t),s=Math.sin(t);
   const drape=(.115+.326*Math.max(0,1-q*q))*(.83+.17*Math.sin(Math.PI*v*.68));
   const [x,y,z]=cut((.5+t/(2*Math.PI))%1,.981-drape*v);
   const ridge=.0075*Math.exp(-((q+.24-.16*v)**2)/.092)*Math.sin(Math.PI*v);
   const d=.0076+.0092*Math.sin(Math.PI*v)+.0044*v+ridge;
   return [x+d*s,y+(.0059*q*v-.011*Math.sin(Math.PI*u)*v*v)*L,z+d*c];
  };
  const backHood=new T.Group();backHood.name='sewn folded hood';spine.add(backHood);
  surface(backHood,pine,hood,53,31);
  // At the neck the hood is turned outward to show its dry lining;
  // the cap of the turn stays separate from the long rear drape.
  const facing=(u,v)=>{
   const q=2*u-1,t=Math.PI+1.114*q;
   const [x,y,z]=hood(u,.064+(.303-.112*q*q)*v);
   const roll=.0016+.0031*Math.sin(Math.PI*v)*Math.sin(Math.PI*u);
   return [x+roll*Math.sin(t),y,z+roll*Math.cos(t)];
  };
  surface(backHood,finish(0x62654d,'wool'),facing,49,17);
  stitch(backHood,edge(facing,.885,56));
  stitch(backHood,line(hood,.582,43));
  const hem=(u,v)=>{
   const t=Math.PI+1.114*(2*u-1),[x,y,z]=hood(u,.934+.062*v),d=.0016+.0010*Math.sin(Math.PI*v);
   return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
  };
  surface(backHood,dark,hem,52,8);stitch(backHood,edge(hem,.74,54));
  const yNeck=hood(.5,0)[1],drop=Math.max(.068*L,yNeck-hood(.5,1)[1]);
  clothFrames.push(hangMantle(backHood,yNeck,drop,L,'hood'));
  for(const s of [-1,1]){
   const pocket=(u,v)=>{
    const q=2*u-1;
    return at(.50+s*(.158+.038*v)+q*(.052+.021*v),.193+.230*v+.034*q*s,.0037+.0097*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(spine,coat?dark:pine,pocket,26,21);
   stitch(spine,edge(pocket,.925,39));
   for(const u of [.10,.902])stitch(spine,line(pocket,u,24));
  }
  surface(spine,hide,belt,62,11);strip(spine,sole,edge(belt,.899,53),.00172);
  if(coat)for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.009,.012),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(dark,l,L,thigh,shin));
   for(const back of [false,true]){
    const cut=fieldTail(L,b,l,s,back,fittedForTail,s<0?.320:.405,.476);
    function fittedForTail(u,v){return at(u,v);}
    const flap=(u,v)=>cut(.5+(u-.5)*(1-(back?.039:.110)*v),v);
    const cloth=follow(l.upper,s,back,back?.68:.74,thigh);
    surface(cloth,back?pine:lichen,flap,39,27);
    strip(cloth,hide,edge(flap,.960,57),.00212);
    stitch(cloth,line(flap,s<0?.20:.80,40));
   }
  }
 }else if(slot==='shoulders'){
  for(const a of arms){
   const lead=a.s<0;
   const binding=(u,v)=>{
    const q=2*u-1,t=q*(1.094+.126*v)+a.s*.084;
    const y=((lead?.015:.010)-.057*v-.016*q*q+.008*q*a.s*v)*L;
    const run=Math.max(0,Math.min(.31,(.024-y/L)/.487));
    const sl=ownSleeve?sleevePanels(run,b,L,a,true):null;
    const [rx,rz,z,x]=sl?[sl.ux,sl.uz,sl.uc,sl.ux0]:ringAt(a.bicep,y);
    const lift=(sl?.0024:.0044)+.0023*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    const slope=sl?crownSlope(run,Math.sin(t)*a.s,L,true):0;
    return [x+(rx+lift)*Math.sin(t),y+slope,z+(rz+lift)*Math.cos(t)];
   };
   surface(a.arm,lead?hide:pine,binding,35,24);stitch(a.arm,edge(binding,.924,47));
   if(lead){
    // A single flexible leaf with a welt down the middle.
    const leaf=(u,v)=>{
     const q=2*u-1,[x,y,z]=binding(.53+q*.423*Math.sin(Math.PI*v)**.7,.108+.742*v);
     return [x,y,z+.0016+.0028*(1-q*q)*Math.sin(Math.PI*v)];
    };
    surface(a.arm,lichen,leaf,27,24);
    stitch(a.arm,line(leaf,.517,43),true);
    for(const u of [.106,.903])stitch(a.arm,line(leaf,u,23));
   }
  }
 }else if(slot==='pants'){
  // Only the jacket carries a leather belt. The trousers rise
  // smoothly into it, with the two angled seams cut in the cloth.
  const trouserRise=(u,v)=>{
   const t=(u-.5)*2*Math.PI,c=Math.cos(t),s=Math.sin(t),y=(-.079+.099*v+.011*Math.abs(c)*(1-v))*L;
   const a=b.hip+.008+.009*v,breadth=.104*b.depth+.014-.006*v;
   const radius=1/Math.hypot(s/a,c/breadth);
   return [s*radius,y,.013+c*radius];
  };
  surface(spine,pine,trouserRise,62,23);
  for(const side of [-1,1]){
   const dart=(u,v)=>{
    const t=.5+side*(.145+.081*v)+.026*(u-.5),angle=(t-.5)*2*Math.PI;
    const [x,y,z]=trouserRise(t,.11+.77*v),d=.0017+.0011*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+d*Math.sin(angle),y,z+d*Math.cos(angle)];
   };
   surface(spine,dark,dart,11,24);stitch(spine,line(dart,side<0?.3:.7,38));
  }
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.010,.012),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(pine,l,L,thigh,shin));
   const sweep=(u,v)=>{
    const q=2*u-1,t=s*(.817+.147*v)+q*(.39+.11*v),y=(-.311+.326*v-.022*q*q)*L;
    const [rx,rz,z,x]=ringAt(thigh,y),d=.0035+.0059*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*Math.cos(t)];
   };
   surface(l.upper,lichen,sweep,28,25);
   for(const u of [.103,.890])stitch(l.upper,line(sweep,u));
   const patch=(u,v)=>{
    const q=2*u-1,t=q*(.77+.394*Math.sin(Math.PI*v)),y=(.019-.110*v-.021*q*q)*L;
    const [rx,rz,z,x]=ringAt(shin,y),d=.0055+.0065*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*Math.cos(t)];
   };
   surface(l.lower,hide,patch,30,24);
   stitch(l.lower,edge(patch,.920,42));
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   const fitted=wristPattern(a.forearm,L,a.s,{longSleeve:true,desert:true}),hem=(u,v)=>fitted(u,.094+.705*v);
   surface(a.fore,hide,hem,41,22);stitch(a.fore,edge(hem,.92,44));
   const cover=(u,v)=>{
    const q=2*u-1,[x,y,z]=hem(.514+q*(.179-.041*v)*Math.sin(.39+2.23*v),.130+.730*v);
    return [x,y,z+.0037+.0042*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,pine,cover,29,28);
   for(const u of [.093,.90])stitch(a.fore,line(cover,u));
  }
 }else if(slot==='boots'){
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.foot,sole,[row(-.071,.049,.105,.052),row(-.060,.052,.108,.052),row(-.051,.051,.107,.052)]);
   const leather=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),f=Math.max(0,c);
    return [(.052-.016*v)*Math.sin(t)*(.938+.062*f)+s*.0079*f**5*(1-.58*v),-.053+.078*v+.008*c*c*v,.052+(.108-.047*v)*c];
   };
   surface(l.foot,hide,leather,47,26);stitch(l.foot,edge(leather,.087,54));
   const tongue=(u,v)=>{
    const [x,y,z]=leather(.50+(u-.5)*(.329-.111*v),.311+.608*v);
    return [x,y+.0025+.0033*Math.sin(Math.PI*u),z+.0027];
   };
   surface(l.foot,pine,tongue,24,24);
   for(const u of [.087,.906])stitch(l.foot,line(tongue,u,32));
   for(const v of [.23,.44,.658,.851]){
    const [x,y,z]=tongue(.25,v),[x1,y1,z1]=tongue(.76,v+.054);
    strip(l.foot,sole,[[x,y+.002,z+.001],[(x+x1)*.5,(y+y1)*.5+.0042,(z+z1)*.5+.0020],[x1,y1+.002,z1+.001]],.00152);
   }
   const ankle=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.413+.192*v+.008*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),d=.009+.0031*Math.sin(8.1*t+14.8*v)*(1-v)**2;
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*c];
   };
   surface(l.lower,pine,ankle,46,27);strip(l.lower,hide,edge(ankle,.944,53),.00172);
   const closure=(u,v)=>{
    const [x,y,z]=ankle(.502+s*.125+(u-.5)*(.185-.044*v),.201+.61*v);
    return [x+s*.0018,y,z+.0035+.0012*Math.sin(Math.PI*u)];
   };
   surface(l.lower,hide,closure,24,25);stitch(l.lower,line(closure,.88,37));
   const [x,y,z]=closure(.57,.652);ball(l.lower,seed,x,y,z+.0026,.0037,.0043,.0021);
  }
 }
}
