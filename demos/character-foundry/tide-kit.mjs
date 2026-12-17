import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {ringAt,wristPattern} from './garment-cuff.mjs';
import {sew} from './sewn-stitch.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {crownSlope,fitTailoredSleeve,sleeveCuffPlan,sleevePanels} from './tailored-sleeve.mjs';

export function fitTide(slot,rig,draw){
 const {spine,b,L,trunk,arms,legs,kit,pattern,clothFrames}=rig,{loft,row,fit,surface,strip,ball,material,follow}=draw;
 const canvas=finish(0xa7a697,'linen'),teal=finish(0x2d5554,'linen'),apron=finish(0x416968,'hide'),wet=finish(0x2e4246,'hide'),edge=finish(0xa99a73,'linen');
 const gilt=material(0xbfa570,.41,.47),glass=material(0x405764,.25,.14),amber=material(0xaf7045,.31,.09),dark=material(0x343d3f,.94);
 const seam=(p,m,fn,v,weight=.0021)=>strip(p,m,Array.from({length:25},(_,i)=>fn(i/24,v)),weight);
 const oil=finish(0x395d5b,'waxed'),thread=material(0xb1a48a,.91);
 const ownSleeve=kit.robe==='tide-physician-robe-0';
 const fitted=fittedFieldShell(L,b,pattern,.28);
 const raise=(u,v,offset)=>{
  const t=(u-.5)*2*Math.PI,[x,y,z]=fitted(u,v);
  return [x+offset*Math.sin(t),y,z+offset*Math.cos(t)];
 };
 const line=(f,u,n=38)=>Array.from({length:n},(_,i)=>f(u,i/(n-1)));
 const stitch=(parent,path)=>sew(parent,thread,path,{pitch:.0081,length:.0027,width:.00051,lift:.00112});
 const shell=(m)=>{for(const [a,z] of [[0,.234],[.234,.50],[.50,.766],[.766,1]])surface(spine,m,(u,v)=>fitted(a+(z-a)*u,v),24,34);};
 const waist=(u,v)=>raise(u,.061+.077*v,.0037+.0029*Math.sin(Math.PI*v));
 function bottle(p,x,y,z,rot,kind=0,carry=1){
  const vial=new T.Group();vial.position.set(x,y,z);vial.rotation.z=rot;vial.scale.setScalar((kind?1.09:.88)*carry);p.add(vial);
  loft(vial,kind?amber:glass,[row(-.033,.010,.010),row(-.021,.016,.012),row(.008,.016,.012),row(.016,.011,.010),row(.026,.008,.007)]);
  loft(vial,gilt,[row(.020,.009,.008),row(.027,.010,.009),row(.030,.009,.008)]);
  loft(vial,wet,[row(-.029,.014,.013),row(-.020,.017,.014)]);
  strip(vial,edge,[[-.009,-.017,.011],[-.004,.009,.014],[.003,.022,.008]],.00155);
  return vial;
 }
 if(slot==='body'){
  // Washable bib with a sewn diagonal sling; linen is the garment, not
  // the packing material between an oversized vest and apron.
  shell(canvas);
  const bib=(u,v)=>{
   const q=2*u-1,c=.501+.068*v-.071*v**4,w=.091+.066*Math.sin(v*Math.PI*.80)-.024*v**5;
   const gather=.0043*Math.exp(-((q+.28-.14*v)**2)/.093)*Math.sin(Math.PI*v);
   return raise(c+q*w,.109+.778*v+.052*q*v,.0050+.0049*Math.sin(Math.PI*u)*v+gather);
  };
  surface(spine,oil,bib,42,31);
  for(const u of [.063,.943])stitch(spine,line(bib,u,46));
  seam(spine,wet,bib,.951,.00185);
  const sling=(u,v)=>raise(.379+.206*v+(u-.50)*.027,.388+.581*v,.0057+.0067*Math.sin(Math.PI*v)+.0018*Math.sin(Math.PI*u));
  surface(spine,wet,sling,14,25);
  const [sx,sy,sz]=sling(.55,.77);const clasp=ball(spine,gilt,sx,sy,sz+.0033,.0095,.0122,.0039);clasp.rotation.z=-.34;
  const pocket=(u,v)=>{
   const q=2*u-1,[x,y,z]=bib(.14+.43*u,.285+.20*v+.028*q*q);
   return [x,y,z+.0037+.0083*Math.sin(Math.PI*u)*Math.sin(.26+v*1.54)];
  };
  surface(spine,teal,pocket,25,18);seam(spine,edge,pocket,.946,.00188);
  for(const u of [.095,.90])stitch(spine,line(pocket,u,22));
  surface(spine,wet,waist,63,10);seam(spine,edge,waist,.89,.0016);
  // A waxed leather cradle is sewn across the belt. Two short
  // elastic keepers wrap the vials back to the cradle itself.
  const cradle=(u,v)=>{
   const q=2*u-1,t=.571+q*(.060-.012*v);
   return raise(t,.034+.163*v+.012*q*q,.0077+.0058*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
  };
  surface(spine,apron,cradle,32,24);
  for(const u of [.095,.905])stitch(spine,line(cradle,u,40));
  stitch(spine,Array.from({length:41},(_,i)=>cradle(i/40,.11)));
  for(const [i,u] of [.365,.644].entries()){
   const [x,y,z]=cradle(u,.49),rot=i?.145:-.115,carry=i?.67:.79;
   const vial=bottle(spine,x,y,z+.0079,rot,i,carry);
   const keeper=(a,v)=>{
    const t=(a-.5)*Math.PI*1.62;
    return [.0181*Math.sin(t),-.016+.0093*v,.0139*Math.cos(t)];
   };
   surface(vial,wet,keeper,35,7);
   for(const a of [.085,.915]){
    const [dx,dy,dz]=keeper(a,.51),sign=Math.sign(dx);
    const [tx,ty,tz]=cradle(u+.155*sign,.476);
    const px=x+carry*(dx*Math.cos(rot)-dy*Math.sin(rot)),py=y+carry*(dx*Math.sin(rot)+dy*Math.cos(rot));
    strip(spine,wet,[[px,py,z+.0079+carry*dz],[(px+tx)*.5,(py+ty)*.5,tz+.003],[tx,ty,tz+.0009]],.00155);
   }
  }

 }else if(slot==='shoulders'){
  for(const a of arms){
   const reinforced=a.s<0;
   const mantle=(u,v)=>{
    const q=2*u-1,t=q*(1.11+.25*v)+.062*a.s;
    const y=((reinforced?.029:.020)-.102*v-.022*q*q+.016*a.s*q*v)*L;
    const run=Math.max(0,Math.min(.35,(.024-y/L)/.487));
    const sl=ownSleeve?sleevePanels(run,b,L,a,'fitted-linen'):null;
    const [rx,rz,z,x]=sl?[sl.ux,sl.uz,sl.uc,sl.ux0]:ringAt(a.bicep,y);
    const ease=(sl?.0021:.0063)+(reinforced?.0031:.0018)*Math.sin(Math.PI*v)*Math.sin(Math.PI*u);
    const slope=sl?crownSlope(run,Math.sin(t)*a.s,L,true):0;
    return [x+(rx+ease)*Math.sin(t),y+slope,z+(rz+ease)*Math.cos(t)];
   };
   surface(a.arm,reinforced?wet:oil,mantle,36,22);
   seam(a.arm,edge,mantle,.934,.00162);
   if(reinforced){
    const [x,y,z]=mantle(.54,.49);ball(a.arm,gilt,x,y,z+.0029,.0084,.0102,.0036);
   }else{
    const panel=(u,v)=>{
     const [x,y,z]=mantle(.22+.54*u,.24+.55*v);
     return [x,y,z+.0025+.0038*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
    };
    surface(a.arm,canvas,panel,20,17);
    for(const v of [.22,.79])seam(a.arm,wet,panel,v,.00165);
   }
  }
 }else if(slot==='pants'){
  loft(spine,wet,kit.body==='tide-physician-body-0'?[row(-.074*L,b.hip+.016,.105),row(-.043*L,b.hip+.015,.110),row(.009*L,b.waist+.013,.099)]:[row(-.063*L,b.hip+.027,.114),row(-.024*L,b.hip+.035,.120),row(.016*L,b.waist+.041,.116)]);
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   const thigh=fit(l.thigh,.0092,.0118);
   const tucked=kit?.boots==='tide-physician-boots-0';
   const shinRows=tucked?[
    row(-.393*L,.036,.043,.004),row(-.311*L,.042,.050,.003),
    row(-.255*L,.051,.060,.003),row(-.179*L,.055,.068),row(-.126*L,.061,.079,-.003),
    row(.014*L,b.leg*.60,.064,.012)
   ]:fit(l.shin,.010,.012);
   clothFrames.push(fitTrouserLeg(teal,l,L,thigh,shinRows));
   const stripe=(u,v)=>{
    const t=side*(1.04+.10*Math.sin(Math.PI*v))+(u-.5)*.065,y=(-.316+.320*v)*L;
    const [rx,rz,z,x]=ringAt(thigh,y);
    return [x+(rx+.0025)*Math.sin(t),y,z+(rz+.0025)*Math.cos(t)];
   };
   stitch(l.upper,line(stripe,.50,44));
   const pocket=(u,v)=>{
    const q=2*u-1,t=side*.78+q*.321,y=(-.208+.159*v-.019*q*q)*L;
    const [rx,rz,z,x]=ringAt(thigh,y),d=.0033+.0082*Math.sin(Math.PI*u)*Math.sin(Math.PI*v*.83);
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*Math.cos(t)];
   };
   surface(l.upper,apron,pocket,20,15);seam(l.upper,edge,pocket,.81,.0024);
   const [x,y,z]=pocket(.52,.76);ball(l.upper,gilt,x,y,z+.004,.0039,.0039,.0031);
   if(!tucked)loft(l.lower,canvas,[row(-.302*L,.050,.065),row(-.274*L,.051,.066),row(-.257*L,.056,.069)]);
  }
 }else if(slot==='robe'){
  const linen=finish(0xaeb3a8,'linen'),washed=finish(0xc1b9a1,'linen'),draft=finish(0x567174,'waxed');
  shell(linen);
  const chemise=finish(0xa7afa1,'linen');
  for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,chemise,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true}));
  const placket=(u,v)=>{
   const q=2*u-1,c=.543+.031*v+.032*Math.sin(2.65*v);
   return raise(c+q*(.029+.080*Math.sin(Math.PI*v*.86)),.112+.854*v+.051*q*v,
    .0038+.0067*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+.0023*Math.sin(q*7+v)*Math.sin(Math.PI*v));

  };
  surface(spine,draft,placket,32,38);
  for(const u of [.12,.90])stitch(spine,line(placket,u));
  for(const v of [.24,.45,.66]){
   for(const u of [.27,.78]){
    const [x,y,z]=placket(u,v);ball(spine,gilt,x,y,z+.0027,.0042,.0042,.0022);
   }
  }
  const collar=(u,v)=>{
   const t=.31+(2*Math.PI-.62)*u,c=Math.cos(t),back=Math.max(0,-c);
   const [x,y,z]=fitted((.5+t/(2*Math.PI))%1,.984-.007*v),cinch=(.051+.134*back)*v;
   return [x*(1-cinch),y+(.006+.019*back)*Math.sin(1.6*v)*L,.015+(z-.015)*(1-cinch)];
  };
  surface(spine,oil,collar,52,16);seam(spine,edge,collar,.894,.00155);
  const chestPocket=(u,v,lift=0)=>{
   const q=2*u-1;
   const fullness=.0041*Math.sin(Math.PI*u)*Math.sin(Math.PI*v*.87);
   return raise(.359+(u-.5)*(.091-.018*v),.225+.257*v+.018*q*q,.0029+lift+fullness);
  };
  surface(spine,oil,(u,v)=>chestPocket(u,v),32,24);
  const pocketMouth=(u,v)=>chestPocket(.044+.912*u,.846+.137*v,.00152+.0009*Math.sin(Math.PI*v));
  surface(spine,wet,pocketMouth,34,9);seam(spine,edge,pocketMouth,.82,.00118);
  for(const u of [.082,.918])stitch(spine,line(chestPocket,u,34));
  for(const [u,angle,kind] of [[.27,.079,0],[.71,-.072,1]]){
   const [x,y,z]=chestPocket(u,.75);
   bottle(spine,x,y+.022*L,z+.008,angle,kind,kind?.73:.83);
   const loop=(a,v)=>{
    const q=2*a-1,[sx,sy,sz]=chestPocket(u+q*.161,.621+.109*v+.009*q);
    const reach=.0021+.0129*Math.sin(Math.PI*a)**.84;
    return [sx,sy,sz+reach];
   };
   surface(spine,edge,loop,26,9);seam(spine,oil,loop,.81,.00110);
  }
  surface(spine,wet,waist,63,11);seam(spine,edge,waist,.84,.00154);
  // The half-belt and dart seams take in the back; the lower vent
  // stays free to open when the physician kneels or takes a long step.
  for(const sign of [-1,1]){
   const dart=(u,v)=>{
    const q=2*u-1,t=(1+sign*(.125-.091*v)+q*(.017+.012*v))%1;
    return raise(t,.135+.732*v+.043*Math.abs(q)*v,.0027+.0041*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(spine,washed,dart,22,34);
   stitch(spine,line(dart,.64,43));
  }
  const tie=(u,v)=>{
   const q=2*u-1,t=(1+.234*q)%1;
   return raise(t,.112+.056*v+.017*q*q,.0039+.0035*Math.sin(Math.PI*v));
  };
  surface(spine,draft,tie,42,13);
  seam(spine,wet,tie,.882,.0015);
  for(const u of [.139,.863]){
   const [x,y,z]=tie(u,.52);ball(spine,gilt,x,y,z-.0028,.0047,.0046,.0021);
  }
  for(const [i,l] of legs.entries()){
   const side=i?1:-1,trousers=fit(l.thigh,.010,.012);
   const shin=kit.boots==='tide-physician-boots-0'?
    [row(-.393*L,.036,.043,.004),row(-.311*L,.042,.050,.003),row(-.255*L,.051,.060,.003),row(-.179*L,.055,.068,.003),row(.014*L,b.leg*.60,.064,.012)]:fit(l.shin,.008,.011);
   clothFrames.push(fitTrouserLeg(teal,l,L,trousers,shin));
   for(const back of [false,true]){
    const cut=fieldTail(L,b,l,side,back,fitted,.429,.482);
    const panel=(u,v)=>{
     const q=2*u-1,[x,y,z]=cut(.5+(u-.5)*(1-(back?.081:.159)*v),v);
     const press=.0042*Math.sin(Math.PI*v)*Math.cos(8*q+v*3.6)*Math.sin(Math.PI*u);
     return [x-side*.0043*v*v,y+(.014+.043*q*q)*v*v*L,z+(back?-1:1)*press];
    };
    const cloth=follow(l.upper,side,back,back?.69:.76,trousers);
    surface(cloth,back?canvas:linen,panel,43,28);
    for(const u of [.079,.925])stitch(cloth,line(panel,u,33));
    const turned=(u,v)=>{
     const [x,y,z]=panel(u,.882+.116*v);
     return [x,y,z+(back?-1:1)*.0019];
    };
    surface(cloth,draft,turned,42,9);
    seam(cloth,wet,turned,.883,.00162);
   }
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   const fitCuff=wristPattern(a.forearm,L,a.s,{longSleeve:true,desert:true});
   const cuff=(u,v)=>fitCuff(u,.089+.669*v);
   surface(a.fore,wet,cuff,39,20);for(const v of [.14,.923])seam(a.fore,edge,cuff,v,.00146);
   const buttonTab=(u,v)=>{
    const [x,y,z]=cuff(.50+a.s*.074+(u-.5)*(.26-.092*v),.14+.67*v);
    return [x,y,z+.0025+.0038*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,oil,buttonTab,21,19);
   for(const v of [.31,.72]){
    const [x,y,z]=buttonTab(.55,v);ball(a.fore,gilt,x,y,z+.0023,.0036,.0036,.0021);
   }
  }
 }else if(slot==='boots'){
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   // Same sole contact as the existing boot. Shape the leather over
   // the instep and move laces onto a folded centre tongue.
   loft(l.foot,dark,[row(-.071,.049,.104,.052),row(-.060,.052,.108,.052),row(-.052,.051,.108,.052)]);
   const upper=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),toe=Math.max(0,c),r=.052-.016*v;
    return [r*Math.sin(t)*(.938+.062*toe)+side*.007*toe**5*(1-.54*v),-.054+.083*v+.008*c*c*v,.052+(.108-.049*v)*c];
   };
   surface(l.foot,wet,upper,46,26);
   seam(l.foot,dark,upper,.06,.00178);
   const tongue=(u,v)=>{
    const [x,y,z]=upper(.499+(u-.5)*(.371-.152*v),.255+.67*v);
    return [x,y+.0019+.0031*Math.sin(Math.PI*u),z+.0027];
   };
   surface(l.foot,oil,tongue,24,23);
   for(const u of [.12,.88])stitch(l.foot,line(tongue,u,25));
   for(const v of [.18,.36,.53,.70,.86]){
    const [x,y,z]=tongue(.25,v),[x2,y2,z2]=tongue(.75,v+.055);
    const lace=[[x,y+.0021,z+.0012],[(x+x2)*.5,(y+y2)*.5+.0042,(z+z2)*.5+.0020],[x2,y2+.0021,z2+.0012]];
    strip(l.foot,wet,lace,.00134);
   }
   const shaft=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.416+.218*v+.009*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y);
    const fold=.0028*Math.sin(8.2*t+14*v)*(1-v)**2;
    return [x+(rx+.0089+fold)*Math.sin(t),y,z+(rz+.0101+fold)*c];
   };
   surface(l.lower,oil,shaft,49,27);
   const hem=(u,v)=>{
    const t=(u-.5)*2*Math.PI,[x,y,z]=shaft(u,.84+.155*v),ease=.0028+.0024*Math.sin(Math.PI*v);
    return [x+ease*Math.sin(t),y,z+ease*Math.cos(t)];
   };
   surface(l.lower,canvas,hem,47,10);
   seam(l.lower,edge,hem,.859,.00154);
   const lapped=(u,v)=>{
    const [x,y,z]=shaft(.505+side*.130+(u-.5)*(.180-.034*v)-side*.038*v,.135+.66*v);
    return [x+.0021*side,y,z+.0039+.0014*Math.sin(Math.PI*u)];
   };
   surface(l.lower,wet,lapped,25,23);
   for(const u of [.10,.90])stitch(l.lower,line(lapped,u,29));
  }
 }
}
