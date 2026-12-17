import * as T from 'three';
import {hangRainYoke} from './panel-hang.mjs';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitAnkleGusset,ringAt,wristPattern} from './garment-cuff.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {sew} from './sewn-stitch.mjs';
import {crownSlope,fitTailoredSleeve,sleeveCuffPlan,sleevePanels} from './tailored-sleeve.mjs';

export function fitMire(slot,{spine,b,L,arms,legs,kit,pattern,clothFrames},{loft,row,fit,surface,strip,ball,material,follow}){
 const oil=finish(0x535943,'waxed'),dry=finish(0x747555,'linen'),reed=finish(0x8a8059,'linen');
 const peat=finish(0x3d4639,'waxed'),oiledTwill=finish(0x807458,'waxed');
 const cork=finish(0x9d8e64,'hide'),cord=finish(0x695c42,'linen');
 const hide=finish(0x454637,'hide'),dark=finish(0x31382d,'hide'),sole=material(0x292e25,.96);
 const brass=material(0x9b895a,.58,.35),thread=material(0xb4a37b,.91);
 const track=(f,n=41)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const edge=(f,v,n)=>track(u=>f(u,v),n),line=(f,u,n)=>track(v=>f(u,v),n);
 const stitch=(p,path,dense=false)=>sew(p,thread,path,{pitch:dense?.0045:.0084,length:dense?.00268:.00276,width:dense?.00071:.00054,lift:.00116});
 const cut=fittedFieldShell(L,b,pattern,.27,{chestBridge:true});
 const rainSleeve=kit.robe==='mire-stalker-robe-0';
 if(slot==='robe')for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,oil,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true}));
 const at=(u,v,d=0)=>{
  const t=(u-.5)*Math.PI*2,[x,y,z]=cut(u,v);
  return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
 };
 const seam=(u,v)=>at(u,.062+.081*v+.006*Math.sin((u-.5)*2*Math.PI),.0041+.0021*Math.sin(Math.PI*v));
 if(slot==='body'||slot==='robe'){
  const wader=slot==='robe';
  for(const [a,z] of [[0,.242],[.242,.50],[.50,.756],[.756,1]])surface(spine,wader?oil:dry,(u,v)=>cut(a+(z-a)*u,v),26,35);
  if(wader){
   // Flat front storm bib overlaps the waist without raising the
   // collar. Behind it a back vent throws water over any layer below.
   const bib=(u,v)=>{
    const q=2*u-1,t=.479+q*(.085+.058*Math.sin(Math.PI*v))+.019*v;
    const bias=.0036*Math.cos(10.1*q+4.7*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return at(t,.074+.751*v+.088*q*q*v,.0031+.0047*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+bias);
   };
   surface(spine,oiledTwill,bib,42,36);
   // Flat-felled panels join the chest into the rain fly. The
   // shoulders stay narrow; stitches follow the woven bias.
   for(const u of [.100,.913])stitch(spine,line(bib,u,43));
   const turn=(u,v)=>{
    const [x,y,z]=bib(.031+.121*u,.065+.865*v);
    const d=.00105+.00107*Math.sin(Math.PI*u);
    return [x-d*.6,y,z+d*.8];
   };
   surface(spine,peat,turn,12,37);stitch(spine,line(turn,.75,45));
   // A floating rain cape over the fitted back. Its upper seam
   // follows the nape; the short lower lip drains outside the coat.
   const stormYoke=(u,v,d=0)=>{
    const q=2*u-1,a=(.176+.037*Math.sin(Math.PI*v))*(1-.116*v*v);
    const t=(1+q*a+.014*Math.sin(Math.PI*v))%1;
    const drop=.263+.160*(1-q*q)-.014*q;
    const fold=.0045*Math.cos(13.0*q+4.7*v)*Math.sin(Math.PI*v)*(1-.23*q*q);
    const drain=.0061*v**2*(.58+.42*(1-q*q));
    return at(t,.984-drop*v+.025*q*q*Math.sin(Math.PI*v),
     d+.0025+drain+.0042*Math.sin(Math.PI*v)*Math.sin(Math.PI*u)+fold);
   };
   const yoke=new T.Group();yoke.name='sewn moving rain yoke';spine.add(yoke);
   surface(yoke,peat,(u,v)=>stormYoke(u,v),57,33);
   const dyedEdge=(u,v)=>stormYoke(u,.932+.064*v,.00103+.00147*Math.sin(v*Math.PI));
   surface(yoke,oiledTwill,dyedEdge,57,11);stitch(yoke,edge(dyedEdge,.78,61));
   // Twin stitched darts tie the draped panel into its nape seam.
   for(const side of [-1,1]){
    const dart=(u,v)=>stormYoke(.50+side*(.144+.094*v)+(u-.5)*(.029-.008*v),.08+.774*v,.00174);
    surface(yoke,oil,dart,10,32);
    stitch(yoke,line(dart,side<0?.31:.70,40));
   }
   for(const u of [.08,.92]){
    const [x,y,z]=stormYoke(u,.233,.0037);
    ball(spine,brass,x,y,z-.0027,.00405,.00465,.0019);
   }

   clothFrames.push(hangRainYoke(yoke,stormYoke(.5,0)[1],.132*L));
  }
  // Three toggles cross the offset rain fly. Each loop meets a
  // small holder on the opposing panel rather than sitting over skin.
  const flap=(u,v)=>{
   const q=2*u-1,m=.469+.138*v-.017*Math.sin(Math.PI*v);
   const w=(wader?.046:.047)+.032*Math.sin(Math.PI*v);
   const drape=.0037*Math.exp(-((q-.28)**2)/.11)*Math.sin(Math.PI*v);
   return at(m+q*w,.124+.842*v+.027*q*v,(wader?.0090:.0046)+.0053*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+drape);
  };
  surface(spine,wader?oil:hide,flap,39,37);
  for(const u of [.088,.91])stitch(spine,line(flap,u,46));
  for(const v of [.339,.540,.740]){
   const socket=(u,k,d=0)=>{
    const [x,y,z]=flap(u,k);
    return [x,y,z+d];
   };
   const n=.52+.044*Math.sin(v*Math.PI);
   // Each cord comes out of two sewn eyes on the actual flap.
   const loop=t=>socket(n+.242*Math.cos(t),v+.043*Math.sin(t),.0022+.0026*Math.sin(t)**2);
   strip(spine,cord,track(u=>loop(u*2*Math.PI),36),.00138);
   const toggle=(u,k)=>{
    const q=2*u-1;
    return socket(n+.173+q*.126*Math.sin(Math.PI*k)**.73,v+.083*(k-.5)+.015*q,
     .0028+.0041*Math.sin(Math.PI*u)*Math.sin(Math.PI*k));
   };
   surface(spine,cork,toggle,19,23);
   const eye=(u,k)=>{
    const [x,y,z]=socket(n-.236+(u-.5)*.075,v+.056*(k-.5));
    return [x,y,z+.0018+.0016*Math.sin(Math.PI*u)];
   };
   surface(spine,hide,eye,16,15);
   stitch(spine,line(eye,.25,22));
  }
  const roll=(u,v)=>{
   const t=.30+u*(2*Math.PI-.60),c=Math.cos(t),back=Math.max(0,-c);
   const [x,y,z]=cut((.5+t/(2*Math.PI))%1,.985-.010*v),pinch=(.055+.168*back)*v;
   return [x*(1-pinch),y+(.009+.024*back)*v*L,.015+(z-.015)*(1-pinch)];
  };
  surface(spine,oil,roll,53,16);stitch(spine,edge(roll,.887,61));
  if(wader){
   const lining=(u,v)=>{
    const [x,y,z]=roll(u,.783+.203*v);
    const lay=.00112+.00088*Math.sin(Math.PI*v);
    return [x,y+lay,z];
   };
   surface(spine,oiledTwill,lining,53,10);
   stitch(spine,edge(lining,.77,61));
  }
  const pouch=(u,v)=>{
   const q=2*u-1;
   return at(.424+.072*q,.217+.235*v+.046*q*q,.004+.0096*Math.sin(Math.PI*u)*Math.sin(Math.PI*v*.83));
  };
  surface(spine,dark,pouch,24,20);
  stitch(spine,edge(pouch,.923,37));
  const [x,y,z]=pouch(.66,.77);ball(spine,brass,x,y,z+.003,.0044,.0048,.0023);
  surface(spine,hide,seam,65,11);strip(spine,dark,edge(seam,.92,58),.0018);
  if(wader)for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.010,.012),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(dry,l,L,thigh,shin));
   for(const back of [false,true]){
    const tail=fieldTail(L,b,l,s,back,cut,.375,.505);
    const bend=(u,v)=>{
     const q=2*u-1,[x,y,z]=tail(.5+(u-.5)*(1-(back?.046:.103)*v),v);
     const fold=.0076*Math.sin(9.5*u+5*v)*Math.sin(Math.PI*v*.87)*Math.sin(Math.PI*u);
     return [x+.0051*s*v*v,y+(.018+.041*q*q-.023*q*s)*v*v*L,z+(back?-1:1)*fold];
    };
    const cloth=follow(l.upper,s,back,back?.69:.78,thigh);
    surface(cloth,back?peat:oil,bend,43,28);
    strip(cloth,dark,edge(bend,.968,53),.0021);
    for(const u of [.104,.908])stitch(cloth,line(bend,u));
    if(!back){
     const patch=(u,v)=>{
      const q=2*u-1,[x,y,z]=bend(.675+q*(.163-.020*v),.216+.254*v+.071*q*s);
      return [x,y,z+.0026+.0034*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
     };
     surface(cloth,hide,patch,28,20);
     stitch(cloth,edge(patch,.878,35));
    }
   }
  }
 }else if(slot==='shoulders'){
  // The woven shoulder screen bends around just the leading arm.
  // Interleaved thin reeds and a binding edge replace hanging blades.
  const a=arms[1];
  const pad=(u,v)=>{
   const q=2*u-1,t=q*(1.10-.106*v)+a.s*(.105-.185*v),y=(.018-(.064-.012*q*q)*v-.015*q*q+.011*q*a.s*v)*L;
   const run=Math.max(0,Math.min(.42,(.024-y/L)/.487));
   const sleeve=rainSleeve?sleevePanels(run,b,L,a,'fitted-linen'):null;
   const [rx,rz,z,x]=sleeve?[sleeve.ux,sleeve.uz,sleeve.uc,sleeve.ux0]:ringAt(a.bicep,y);
   const d=(rainSleeve?.00175:.0036)+.0021*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   const slope=sleeve?crownSlope(run,Math.sin(t)*a.s,L,true):0;
   return [x+(rx+d)*Math.sin(t),y+slope,z+(rz+d)*Math.cos(t)];
  };
  surface(a.arm,oil,pad,45,28);stitch(a.arm,edge(pad,.916,52));
  for(let i=0;i<10;i++){
   const reedWarp=(u,v)=>{
    const q=2*u-1,c=(i+.63)/11,w=(.049-.009*(i%2))*Math.sin(Math.PI*v)**.71;
    const [x,y,z]=pad(c+q*w+.046*v,.089+(.616+.124*Math.sin(Math.PI*c))*v);
    const arch=.0031*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    const twist=.00165*Math.cos(7.6*Math.PI*v+i*Math.PI*.91)*Math.sin(Math.PI*v);
    return [x,y-.0035*v*v,z+.00148+.76*arch+.83*twist];
   };
   surface(a.arm,i%3===0?reed:dry,reedWarp,10,24);
  }
  for(const v of [.223,.399,.564,.748]){
   const reedWeft=(u,r)=>{
    const [x,y,z]=pad(.084+.817*u,v+.045*r+.021*Math.sin(2.3*u));
    return [x,y,z+.0035+.00125*Math.cos(20*Math.PI*u+v*22.1)];
   };
   surface(a.arm,cord,reedWeft,55,9);
  }
  strip(a.arm,hide,edge(pad,.88,55),.00154);
 }else if(slot==='pants'){
  loft(spine,hide,[row(-.067*L,b.hip+.024,.110),row(-.025*L,b.hip+.030,.117),row(.018*L,b.waist+.031,.106)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.009,.012);
   const shin=kit.boots==='mire-stalker-boots-0'?[row(-.404*L,.038,.042),row(-.307*L,.045,.050),row(-.214*L,.050,.057),row(-.142*L,.055,.062),row(.020*L,b.leg*.56,.064,.010)]:fit(l.shin,.008,.011);
   clothFrames.push(fitTrouserLeg(hide,l,L,thigh,shin));
   const quilt=(u,v)=>{
    const q=2*u-1,t=s*(.81+.114*v)+q*(.449+.095*v),y=(-.312+.333*v-.020*q*q)*L;
    const [rx,rz,z,x]=ringAt(thigh,y);
    const d=.0037+.0059*Math.cos(q*11.4)*Math.sin(Math.PI*v);
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*Math.cos(t)];
   };
   surface(l.upper,oil,quilt,31,26);
   for(const u of [.107,.386,.620,.894])stitch(l.upper,line(quilt,u,40));
   const knee=(u,v)=>{
    const q=2*u-1,t=q*(.771+.411*Math.sin(Math.PI*v)),y=(.025-.117*v-.016*q*q)*L;
    const [rx,rz,z,x]=ringAt(shin,y),d=.0061+.0063*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*Math.cos(t)];
   };
   surface(l.lower,dark,knee,28,24);stitch(l.lower,edge(knee,.895,42));
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   const fitted=wristPattern(a.forearm,L,a.s,{longSleeve:rainSleeve||kit.body==='frost-shepherd-body-1'||kit.robe==='frost-shepherd-robe-1'||kit.body==='star-archivist-body-1'||kit.robe==='star-archivist-robe-1',desert:true}),cuff=(u,v)=>fitted(u,.092+.692*v);
   surface(a.fore,hide,cuff,41,23);
   for(const v of [.137,.917])stitch(a.fore,edge(cuff,v,50));
   const closure=(u,v)=>{
    const q=2*u-1,[x,y,z]=cuff(.52+q*(.185-.037*v)*Math.sin(.4+2.2*v),.128+.722*v);
    return [x,y,z+.0038+.0041*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,oil,closure,27,22);
   for(const u of [.115,.895])stitch(a.fore,line(closure,u,34));
  }
 }else if(slot==='boots'){
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.foot,sole,[row(-.071,.050,.106,.052),row(-.061,.054,.110,.052),row(-.052,.052,.108,.052)]);
   const shoe=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),f=Math.max(0,c);
    return [(.052-.015*v)*Math.sin(t)*(.938+.062*f)+s*.0081*f**5*(1-.58*v),-.053+.078*v+.009*c*c*v,.052+(.108-.045*v)*c];
   };
   surface(l.foot,hide,shoe,49,27);stitch(l.foot,edge(shoe,.087,50));
   const toe=(u,v)=>{
    const q=2*u-1,[x,y,z]=shoe(.50+.211*q,.062+(.357-.085*q*q)*v);
    return [x,y+.0026+.0041*Math.sin(Math.PI*v),z+.0025*Math.cos(.52*Math.PI*q)];
   };
   surface(l.foot,dark,toe,38,24);stitch(l.foot,edge(toe,.889,50));
   const shaft=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.416+.210*v+.011*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),d=.0090+.0031*Math.sin(8.1*t+15.4*v)*(1-v)**2;
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*c];
   };
   surface(l.lower,oil,shaft,50,29);
   clothFrames.push(fitAnkleGusset(l,hide,u=>shoe(u,.944),u=>shaft(u,.169)));
   strip(l.lower,dark,edge(shaft,.941,55),.0018);
   const keeper=(u,v)=>{
    const a=.5+s*.128+(u-.5)*(.174-.046*v),t=(a-.5)*2*Math.PI;
    const [x,y,z]=shaft(a,.132+.718*v);
    const lift=.00245+.00171*Math.sin(Math.PI*u);
    return [x+lift*Math.sin(t),y,z+lift*Math.cos(t)];
   };
   surface(l.lower,hide,keeper,28,25);
   for(const u of [.096,.897])stitch(l.lower,line(keeper,u));
   for(const v of [.31,.71]){
    const [x,y,z]=keeper(.64,v);ball(l.lower,brass,x,y,z+.0024,.0037,.0048,.0024);
   }
  }
 }
}
