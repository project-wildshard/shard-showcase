import * as T from 'three';
import {hangStole} from './panel-hang.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {wristPattern,ringAt} from './garment-cuff.mjs';
import {crownSlope,fitTailoredSleeve,sleevePanels,sleeveCuffPlan} from './tailored-sleeve.mjs';
import {wrappedJacket} from './pattern-fit.mjs';
import {sew} from './sewn-stitch.mjs';
import {finish} from './garment-finish.mjs';

// Elite desert wayfinder. The indigo, copper and bone pieces do not
// reuse the field kit's tiled bronze lamellar or wool coat.
let tapestry;
function desertTapestry(){
 if(!tapestry){
  const W=192,H=320,data=new Uint8Array(W*H*4);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const u=(x+.5)/W,v=(y+.5)/H,side=Math.min(u,1-u);
   const local=(6.25*v+.49)%1,chevron=Math.abs(local-.50),edge=Math.abs(u-.50);
   const diamond=edge+chevron*.255;
   const stitch=Math.abs((x+2*y)%4-2)*.008;
   const bands=side>.132&&side<.157||side>.192&&side<.201;
   const chain=side>.151&&side<.259&&Math.abs(edge-.283-chevron*.228)<.018;
   const central=diamond<.158&&diamond>.128;
   const centerDot=edge<.027&&chevron<.116&&edge+chevron*.168<.028;
   const thread=centerDot?[208,166,107]:chain||central?[139,83,60]:bands?[83,72,71]:[182,150,116];
   const warp=.96+.041*Math.sin(2*Math.PI*x/3)+.030*Math.sin(2*Math.PI*y/4)-stitch;
   const j=(y*W+x)*4;
   for(let k=0;k<3;k++)data[j+k]=Math.min(255,Math.round(thread[k]*warp));
   data[j+3]=255;
  }
  tapestry=new T.DataTexture(data,W,H,T.RGBAFormat,T.UnsignedByteType);
  tapestry.colorSpace=T.SRGBColorSpace;tapestry.magFilter=T.LinearFilter;
  tapestry.minFilter=T.LinearMipmapLinearFilter;tapestry.generateMipmaps=true;tapestry.needsUpdate=true;
 }
 const mat=finish(0xffffff,'silk');mat.map=tapestry;mat.userData.surfaceUV=true;return mat;
}
export function fitEclipsedSun(slot,{spine,b,L,trunk,arms,legs,kit,pattern,clothFrames},{surface,loft,row,fit,strip,ball,material,follow}){
 const indigo=finish(0x535467,'linen'),unbleached=finish(0xc1a481,'linen'),hide=finish(0x443736,'hide');
 const aged=finish(0x8c7150,'bronze'),ivory=finish(0xb7a384,'bone'),trim=material(0x977355,.55,.48);
 const line=(f,n=26)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const arc=(f,v,n)=>line(u=>f(u,v),n),seam=(f,u,n)=>line(v=>f(u,v),n);
 const tailoredBody=(t,y)=>{
  const x=Math.sin(t),z=Math.cos(t),a=Math.max(0,Math.min(1,(.106*L-y)/(.133*L)));
  const hip=1/Math.hypot(x/(b.hip+.010),z/(.109*b.depth+.014));
  const exact=pattern(t,y);
  return Math.max(exact,exact*(1-a)+hip*a);
 };

 if(slot==='body'){
  const harness=(u,v)=>{
   const t=(u-.5)*2*Math.PI,[x,y,z]=wrappedJacket(t,v,L,tailoredBody,.28);
   const ridge=.003*Math.max(0,Math.cos(t))*Math.sin(Math.PI*v);
   return [x,y,z+ridge];
  };
  // A dust jacket, not a sleeveless metal cuirass. The dyed panel
  // runs diagonally across the plain linen and carries the closure.
  for(const [start,end] of [[0,.251],[.251,.50],[.50,.75],[.75,1]]){
   surface(spine,indigo,(u,v)=>harness(start+(end-start)*u,v),21,32);
  }
  strip(spine,hide,arc(harness,.96,64),.0021);
  const wrap=(u,v)=>{
   const q=2*u-1;
   const [x,y,z]=harness(.38+.241*v+q*(.103-.051*v),.11+.808*v+.026*q);
   return [x+Math.sign(x)*.0023,y,z+.004+.005*(1-q*q)*Math.sin(Math.PI*v)];
  };
  surface(spine,unbleached,wrap,32,33);
  for(const u of [.055,.95])strip(spine,hide,seam(wrap,u,28),.0017);
  for(const v of [.37,.56,.72,.83]){
   const [x,y,z]=wrap(.83,v);ball(spine,aged,x,y,z+.0031,.0040,.0036,.0024);
  }
  // Just one shaped rib guard follows the left flank, with the cloth
  // clearly carrying the silhouette elsewhere.
  for(let i=0;i<3;i++){
   const rib=(u,v)=>{
    const q=2*u-1;
    const [x,y,z]=harness(.32+.058*q+.024*v,.237+.102*i+.125*v+.031*q);
    const lift=.006+.008*(1-q*q)*Math.sin(Math.PI*v);
    return [x-.43*lift,y,z+.91*lift];
   };
   surface(spine,i===2?ivory:aged,rib,21,14);
   strip(spine,trim,arc(rib,.19,20),.00165);
  }
  for(const arm of arms){
   const sleeve=(u,v)=>{
    const t=Math.PI*2*u;
    const y=(.022-.175*v+.009*Math.cos(t)*v)*L;
    const [rx,rz,z,x]=ringAt(arm.bicep,y);
    const film=.0026*Math.sin(7*t+6*v)*Math.sin(Math.PI*v)**2;
    return [x+(rx+.008+film)*Math.sin(t),y,z+(.008+rz+film)*Math.cos(t)];
   };
   surface(arm.arm,indigo,sleeve,42,22);
   for(const v of [.87,.975])strip(arm.arm,hide,arc(sleeve,v,43),.0018);
  }
  // The belt is a thin, tensioned band following the jacket rather
  // than separate rings hovering over the pelvis. Its tongue overlaps.
  const tuck=(u,v)=>{
   const t=(u-.5)*Math.PI*2;
   const [x,y,z]=harness(u,.098+.116*v+.021*Math.sin(t));
   const lift=.003+.0018*Math.sin(v*Math.PI);
   return [x+lift*Math.sin(t),y,z+lift*Math.cos(t)];
  };
  surface(spine,hide,tuck,64,12);
  for(const v of [.13,.86])strip(spine,trim,arc(tuck,v,63),.00165);
  const tongue=(u,v)=>{
   const [x,y,z]=tuck(.493+.104*u,.12+.68*v);
   return [x,y,z+.0035+.001*Math.sin(v*Math.PI)];
  };
  surface(spine,hide,tongue,23,11);
  strip(spine,ivory,arc(tongue,.55,21).slice(0,5),.0026);
  for(const u of [.54,.73,.92]){
   const [x,y,z]=tongue(u,.54);ball(spine,aged,x,y,z+.0017,.0026,.0025,.0016);
  }
  // The crescent is pinned to the actual wrap; it follows body presets.
  const crescent=(u,v)=>{
   const a=(u-.5)*Math.PI*1.61;
   const [x,y,z]=wrap(.47+(.12+.042*v)*Math.sin(a),.65+(.049+.033*v)*Math.cos(a));
   return [x,y,z+.005+.0015*Math.sin(Math.PI*v)];
  };
  surface(spine,ivory,crescent,29,9);
 }
 if(slot==='shoulders'){
  for(const a of arms){
   const left=a.s<0;
   const base=(u,v)=>{
    const q=2*u-1,t=q*(1.14-.129*v)+a.s*(.139-.146*v);
    const y=((left?.022:.017)-.061*v-.019*q*q-.008*a.s*q*v)*L;
    const run=Math.max(0,Math.min(.31,(.024-y/L)/.487));
    const cloth=kit.robe==='sun-exile-robe-1'?sleevePanels(run,b,L,a,'fitted-linen'):null;
    const [rx,rz,z,x]=cloth?[cloth.ux,cloth.uz,cloth.uc,cloth.ux0]:ringAt(a.bicep,y);
    const slope=cloth?crownSlope(run,Math.sin(t)*a.s,L,'fitted-linen'):0;
    const d=.0031+.0027*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+d)*Math.sin(t),y+slope,z+(rz+d)*Math.cos(t)];
   };
   surface(a.arm,indigo,base,43,29);
   sew(a.arm,unbleached,arc(base,.904,51),{pitch:.0078,length:.0025,width:.00052,lift:.00111});
   for(const k of (left?[0,1,2]:[0])){
    const panel=(u,v)=>{
     const q=2*u-1,span=(left?.309:.224)-.035*k;
     const uAt=.49+q*span*Math.sin(.55+1.96*v),vAt=.104+k*.233+.296*v-.037*q*q*v;
     const [x,y,z]=base(uAt,vAt),t=(2*uAt-1)*(1.14-.129*vAt)+a.s*(.139-.146*vAt);
     const d=.0019+.00265*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
    };
    surface(a.arm,k===0&&left?ivory:k===1?hide:aged,panel,31,24);
    strip(a.arm,trim,arc(panel,.90,39),.00169);
    for(const u of [.24,.737]){
     const [x,y,z]=panel(u,.52);ball(a.arm,aged,x,y,z+.0027,.0039,.0043,.0023);
    }
   }
  }
 }
 if(slot==='pants'){
  loft(spine,indigo,[row(-.105*L,b.hip+.027,.112),row(-.048*L,b.hip+.032,.121),row(.034*L,b.waist+.032,.111)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   const shin=kit.boots==='sun-exile-boots-1'?
    [row(-.395*L,.033,.040),row(-.299*L,.040,.048),row(-.217*L,.049,.055),row(.013*L,b.leg*.58,.057,.013)]:fit(l.shin,.009,.011);
   const thigh=fit(l.thigh,.011,.013);
   clothFrames.push(fitTrouserLeg(indigo,l,L,thigh,shin));
   const fold=(u,v)=>{
    const q=2*u-1,t=s*(.77+.095*v)+q*(.89-.11*v);
    // The bias-cut panel has one pocket fold and a shallower knee break.
    const pleat=Math.sin(Math.PI*v)**1.14*(.008*Math.exp(-((q+.34-.31*v)**2)/.037)
      +.0044*Math.exp(-((q-.45+.16*v)**2)/.053));
    const y=(-.326+.343*v+.029*q*q*(1-v))*L;
    const [rx,rz,z,x]=ringAt(thigh,y),allow=.0032+.64*pleat;
    return [x+(rx+allow)*Math.sin(t),y,z+(rz+allow)*Math.cos(t)];
   };
   // Trousers read as fabric, not two inset aprons. The contrast
   // panel is only visible on the side seam; the pocket bag is internal.
   const sidePanel=finish(0x615b69,'linen');
   surface(l.upper,sidePanel,fold,42,26);
   for(const u of [.10,.89])strip(l.upper,hide,seam(fold,u),.00165);
   const welt=(u,v)=>{
    const along=.14+.67*u,across=.754+.103*u+.043*v;
    const [x,y,z]=fold(along,across);
    return [x+s*.0025,y,z+.0028+.0015*Math.sin(Math.PI*v)];
   };
   surface(l.upper,hide,welt,21,8);
   strip(l.upper,trim,arc(welt,.72,18),.0014);
   for(const u of [.07,.93]){
    const [x,y,z]=welt(u,.54);ball(l.upper,aged,x,y,z+.002,.0029,.0026,.0021);
   }
   const shield=(u,v)=>{
    const q=2*u-1,t=q*(.79+.29*Math.sin(Math.PI*v))+s*.041;
    const y=(-.115+.143*v+.013*q*q)*L;
    const [rx,rz,z,x]=ringAt(shin,y),seating=.0041+.0060*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+seating)*Math.sin(t),y,z+(rz+seating)*Math.cos(t)];
   };
   surface(l.lower,aged,shield,29,22);
   for(const u of [.10,.9])sew(l.lower,unbleached,seam(shield,u,41),{pitch:.0084,length:.0023,width:.00052,lift:.0010});
  }
 }
 if(slot==='gloves'){
  for(const a of arms){
   const longSleeve=kit.body==='frost-shepherd-body-1';
   const cuff=wristPattern(a.forearm,L,a.s,{longSleeve,desert:true});
   surface(a.fore,hide,cuff,42,23);
   for(const v of [.10,.942])strip(a.fore,trim,arc(cuff,v,38),.0021);
   const pad=(u,v)=>{
    const [x,y,z]=cuff(.5+(u-.5)*(.42-.16*v),.26+.59*v);
    return [x,y,z+.0042+.0044*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,ivory,pad,22,21);
   strip(a.fore,trim,seam(pad,.51),.0021);
   const hand=(u,v)=>{
    const q=2*u-1;
    return [q*(.034-.010*v)+a.s*.005,(-.025-.051*v+.010*q*a.s)*L,.024+.008*Math.cos(q*Math.PI*.47)];
   };
   surface(a.hand,hide,hand,25,17);
   strip(a.hand,trim,arc(hand,.86),.0022);
  }
 }
 if(slot==='boots'){
  const sole=material(0x312d28,.93),lapThread=material(0xa48e75,.9),toecap=finish(0x755547,'hide');
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   const gaiter=(u,v,d=0)=>{
    const a=(u-.5)*2*Math.PI,c=Math.cos(a),m=Math.sin(a),front=Math.max(0,c);
    const y=(-.414+.194*v+.013*v**3*side*m)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y);
    const tuck=.0022*Math.sin(8.4*a+12.1*v)*(1-v)**2*front;
    const ease=.0074+.0069*v*v+tuck+d;
    return [x+(rx+ease)*m,y,z+(rz+ease)*c];
   };
   surface(l.lower,hide,(u,v)=>gaiter(u,v),48,29);
   for(const v of [.105,.959]){
    const band=(u,w)=>gaiter(u,v+(w-.5)*.049,.00115+.00162*Math.sin(Math.PI*w));
    surface(l.lower,unbleached,band,47,9);
   }
   // Bias-cut fabric wraps the leather from heel to outside calf.
   // Its stitched free edge follows the radial shell, not world Z.
   const bias=(u,v)=>{
    const q=2*u-1,span=.19-.053*v;
    return gaiter(.49+side*(.091+.108*v)+q*span*.5,.072+.882*v,.0020+.0028*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(l.lower,indigo,bias,37,33);
   for(const u of [.08,.905])sew(l.lower,lapThread,seam(bias,u,48),{pitch:.0075,length:.00251,width:.0005,lift:.0010});
   for(const v of [.30,.559,.811]){
    const [x,y,z]=bias(.71,v);ball(l.lower,aged,x,y,z+.0016,.0031,.0028,.0019);
   }
   const boot=(u,v,d=0)=>{
    const a=(u-.5)*2*Math.PI,c=Math.cos(a),front=Math.max(0,c),heel=Math.max(0,-c);
    const t=v*v*(3-2*v);
    const r=(.051-.016*v)*(1-.112*heel);
    const y=-.055+v*(.092-.022*front*(1-t)+.007*heel)+.005*front**4*(1-v);
    return [(r+d)*Math.sin(a)+side*.0059*front**3*(1-.51*v),y,.052-.047*t+(.106-.061*v+d)*c];
   };
   surface(l.foot,hide,(u,v)=>boot(u,v),54,27);
   const cap=(u,v)=>boot(.237+.526*u,.028+(.329+.106*Math.sin(Math.PI*u))*v,.00155+.0013*Math.sin(Math.PI*v));
   surface(l.foot,toecap,cap,34,20);
   sew(l.foot,lapThread,arc(cap,.915,49),{pitch:.0072,length:.00207,width:.0005,lift:.0009});
   const welt=(u,v)=>{
    const [x,y,z]=boot(u,0,.0011+.0013*Math.sin(Math.PI*v));
    return [x,y+(-.071-y)*v,z];
   };
   surface(l.foot,sole,welt,55,10);
   surface(l.foot,sole,(u,v)=>{const[x,,z]=welt(u,1);return [x*v,-.071,.052+(z-.052)*v];},56,5);
   sew(l.foot,lapThread,arc(welt,.224,64),{pitch:.0087,length:.00214,width:.00051,lift:.00083});
  }
 }
 if(slot==='robe'){
  // The long overcoat carries sleeves independent of the armor
  // slot. Trace the armhole over the shoulder and pin the cuff to
  // the selected glove, instead of leaving exposed elbows.
  for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,indigo,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true,compression:true}));
  const outer=(u,v)=>wrappedJacket((u-.5)*Math.PI*2,v,L,tailoredBody,.25);
  surface(spine,indigo,outer,65,31);
  const binding=(u,v)=>{
   const t=(u-.5)*2*Math.PI;
   const [x,y,z]=outer(u,.058+.104*v+.013*Math.sin(2*t));
   const lift=.0025+.0015*Math.sin(Math.PI*v);
   return [x+lift*Math.sin(t),y,z+lift*Math.cos(t)];
  };
  surface(spine,hide,binding,64,13);
  strip(spine,trim,arc(binding,.87,64),.0014);
  strip(spine,hide,arc(outer,.94,58),.0026);
  // A single bias-cut shoulder return follows the silk on the
  // front. Two narrow sewn edges keep it close to the ribs.
  const sewing=(u,v,d=0)=>{
   const q=2*u-1,span=(.044+.119*Math.sin(Math.PI*v)**1.15)*(1-.39*v);
   const ar=(.876+.176*v+q*span)%1,t=(ar-.5)*2*Math.PI;
   const [x,y,z]=outer(ar,.971-.814*v-.035*q*v);
   const velvetRoll=.0022*Math.sin(Math.PI*v)*Math.cos(9.8*q+1.54*v);
   const lift=d+.0038+.0047*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+velvetRoll;
   return [x+lift*Math.sin(t),y,z+lift*Math.cos(t)];
  };
  const chestnutSilk=finish(0x8b7365,'silk');
  surface(spine,chestnutSilk,(u,v)=>sewing(u,v),45,39);
  const bound=(u,v)=>sewing(.041+.053*u,.108+.838*v,.00175+.00104*Math.sin(Math.PI*u));
  surface(spine,trim,bound,16,37);
  for(const u of [.083,.923])sew(spine,unbleached,seam(sewing,u,47),{pitch:.0077,length:.00252,width:.00051,lift:.00115});
  const seat=(u,v)=>sewing(.257+.516*u,.920+.051*v,.0022+.00114*Math.sin(Math.PI*v));
  surface(spine,hide,seat,26,10);
  sew(spine,unbleached,arc(seat,.799,38),{pitch:.0072,length:.00242,width:.00051,lift:-.00095});
  const wrap=(u,v,extra=0)=>{
   const q=2*u-1,tuck=Math.sin(Math.PI*v)**.79;
   const centre=.306+.410*v-.029*tuck;
   const w=.101+.041*tuck-.032*Math.pow(v,3);
   const ar=centre+q*w,t=(ar-.5)*2*Math.PI;
   const [x,y,z]=outer(ar,.153+.759*v-.018*q*v+.031*q*(1-v));
   const ridge=.0049*Math.exp(-((q+.36-.25*v)**2)/.094)*tuck;
   const hollow=.00165*Math.exp(-((q-.369+.12*v)**2)/.060)*tuck;
   const lift=extra+Math.max(.0047+.0018*tuck,.0054+.0032*tuck+ridge-hollow);
   return [x+lift*Math.sin(t),y,z+lift*Math.cos(t)];
  };
  const fieldSilk=desertTapestry(),sealBand=finish(0x514954,'linen');
  const wrapped=new T.Group();wrapped.name='belt-and-shoulder pinned desert wrap';spine.add(wrapped);
  surface(wrapped,fieldSilk,(u,v)=>wrap(u,v),44,40);
  for(const u of [.084,.91]){
   strip(wrapped,hide,seam(wrap,u,41),.00152);
   sew(wrapped,unbleached,seam(wrap,u<.5?.132:.862,44),{pitch:.0079,length:.0026,width:.00052,lift:.00114});
  }
  for(const v of [.092,.923]){
   const [x,y,z]=wrap(.72,v);ball(spine,ivory,x,y,z+.0037,.0057,.0036,.0028);
  }
  const warp=(u,v)=>{
   return wrap(.049+.112*u,.089+.836*v,.00135+.00138*Math.sin(Math.PI*u));
  };
  surface(wrapped,sealBand,warp,11,38);
  sew(wrapped,unbleached,seam(warp,.861,45),{pitch:.0082,length:.00262,width:.00051,lift:.00116});
  clothFrames.push(hangStole(wrapped,wrap(.5,.025)[1],wrap(.5,.967)[1],L));
  // Turn the neckline in from the actual cut edge. The previous
  // separate neck cone crossed the outer robe at the clavicles.
  const collar=(u,v)=>{
   const [x,y,z]=outer(u,.997-.028*v),t=(u-.5)*2*Math.PI,c=Math.cos(t);
   const roll=Math.sin(Math.PI*v),back=Math.max(0,-c);
   return [x*(1-.19*v),y+(.008+.007*back)*L*roll,.016+(z-.016)*(1-.23*v)];
  };
  surface(spine,hide,collar,62,14);
  strip(spine,trim,arc(collar,.36,63),.0024);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   const trousers=fit(l.thigh,.011,.012);
   const shin=kit.boots==='sun-exile-boots-1'?
    [row(-.398*L,.033,.041),row(-.287*L,.041,.049),row(-.208*L,.048,.055),row(.010*L,b.leg*.59,.057,.015)]:fit(l.shin,.009,.011);
   clothFrames.push(fitTrouserLeg(indigo,l,L,trousers,shin));
   for(const rear of [false,true]){
    const sign=rear?-1:1,pivot=follow(l.upper,s,rear,rear?.64:.82,trousers,rear?'vent':'silk');
    const veil=(u,v)=>{
     const q=2*u-1,t=s*(.72+.09*v)+q*(.74+.26*v);
     const drape=Math.sin(Math.PI*v)*(.011*Math.exp(-((q+.24-.14*v)**2)/.071)
      -.005*Math.exp(-((q-.27+.09*v)**2)/.047));
     const hem=(rear?(s<0?.465:.512):(s<0?.356:.462))+.079*Math.cos(q*1.92)+.051*s*q;
     const x=(b.hip*.75+.020+.021*v+drape)*Math.sin(t)+s*.010*v*v;
     const y=(.017-hem*v-.012*(1-v)*s*q)*L;
     // Only put extra ease along the moving ridge of the thigh.
     // The free inner margin can stay close to avoid a balloon shape.
     const thighEase=(rear?.007:.017)*Math.exp(-((q+.38*s)**2)/.44)*Math.sin(Math.PI*v*.90);
     // The far half of the bias panel passes over the moving thigh.
     // Release ease at that one corner, keeping the hip seam pinned.
     const release=rear?0:(s<0?.020:.024)*Math.exp(-((q+.35*s)**2)/.34)
      *Math.exp(-((v-.72)**2)/.091)*Math.min(1,v/.21);
     const z=sign*((.127+.037*v+drape)*Math.cos(t)+thighEase+release);
     // Trace the top from the robe shell in torso space. Transfer it
     // into the hip-sewn panel's pivot before blending into the loose
     // skirt. The split no longer originates as floating thigh flaps.
     const theta=Math.atan2(x+l.upper.position.x,z-.015);
     const top=wrappedJacket(theta,.127,L,tailoredBody,.25);
     const a=Math.min(1,v/.19),blend=a*a*(3-2*a);
     return [blend*x+(1-blend)*(top[0]-l.upper.position.x-.010*Math.sin(theta)),
      blend*y+(1-blend)*(top[1]+.015*L-l.upper.position.y-v*.49*L),
      blend*z+(1-blend)*(top[2]-.010*Math.cos(theta))];
    };
    const liftVeil=(u,v,d)=>{
     const A=veil(u,v),e=.0007;
     const U=veil(Math.min(1,u+e),v),U0=veil(Math.max(0,u-e),v);
     const V=veil(u,Math.min(1,v+e)),V0=veil(u,Math.max(0,v-e));
     const x=U.map((c,i)=>c-U0[i]),y=V.map((c,i)=>c-V0[i]);
     const n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];
     const D=sign*Math.sign(n[2]||-1)*d/Math.max(1e-10,Math.hypot(...n));
     return A.map((c,i)=>c+D*n[i]);
    };
    surface(pivot,rear?indigo:unbleached,veil,51,36);
    if(!rear){
     const pleat=(u,v)=>{
      const q=2*u-1,m=s<0?.478:.550,width=.076+.146*v**1.52;
      const ridge=.0048*Math.exp(-((q-.21*s)**2)/.12)*Math.sin(Math.PI*v);
      return liftVeil(m+q*width+.050*s*v,.112+.779*v+.031*q*s*v,.00235+.00148*Math.sin(Math.PI*u)+ridge);
     };
     surface(pivot,finish(s<0?0xab8967:0xa17756,'silk'),pleat,37,37);
     for(const u of [.091,.903])sew(pivot,unbleached,seam(pleat,u,49),{pitch:.0084,length:.00254,width:.00055,lift:.00109});
    }
    const fold=(u,v)=>liftVeil(u,.942+.057*v,.0020+.0018*Math.sin(Math.PI*v));
    surface(pivot,rear?hide:indigo,fold,48,9);
    sew(pivot,unbleached,arc(fold,.823,55),{pitch:.0087,length:.00254,width:.00054,lift:.00108});
    for(const u of [.08,.90])strip(pivot,hide,seam(veil,u,36),.00135);
   }
  }
 }

}
