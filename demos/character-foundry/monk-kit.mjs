import * as T from 'three';
import {hangMantle,hangRibbon,hangStole} from './panel-hang.mjs';
import {fitTailoredSleeve,sleeveCuffPlan} from './tailored-sleeve.mjs';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitAnkleGusset,ringAt,wristPattern} from './garment-cuff.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {sew} from './sewn-stitch.mjs';

// Pilgrim's cloth: off-centre sewn layers, soft knots, short side
// gores and narrowed bindings. No shoulder plates or rigid gauntlets.
export function fitMonk(slot,{spine,b,L,arms,legs,pattern,clothFrames,kit},{surface,strip,loft,row,fit,ball,material,follow}){
 const hemp=finish(0x9b876e,'linen'),oak=finish(0x736554,'linen'),ash=finish(0x575148,'linen');
 const dyed=finish(0x85534b,'linen'), hempDark=finish(0x6b423b,'linen');
 const oat=finish(0xb0a083,'linen'), clay=finish(0x845c4d,'wool');
 const muted=finish(0x64554a,'hide'),grain=finish(0x3e3c36,'hide'),pale=material(0xc3ae93,.92),cord=material(0x845248,.91);
 const wrap=fittedFieldShell(L,b,pattern,.25,{chestBridge:true});
 const across=(f,v,n=47)=>Array.from({length:n},(_,i)=>f(i/(n-1),v));
 const track=(f,u,n=37)=>Array.from({length:n},(_,i)=>f(u,i/(n-1)));
 const stitches=(p,path)=>sew(p,pale,path,{pitch:.0084,length:.00285,width:.00058,lift:.00113});
 const outside=(u,v,d=0)=>{
  const t=(u-.5)*2*Math.PI,[x,y,z]=wrap(u,v);
  return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
 };
 if(slot==='body'||slot==='robe'){
  const long=slot==='robe';
  for(const [a,z] of [[0,.23],[.23,.50],[.50,.77],[.77,1]])surface(spine,long?ash:hemp,(u,v)=>wrap(a+(z-a)*u,v),26,35);
  // Front wrap follows the body across its strong diagonal. Its welt
  // sits on the nape before opening along the facing, not above it.
  const apron=(u,v)=>{
   const q=2*u-1,center=.630-.257*v+.024*Math.sin(Math.PI*v);
   const width=.045+(long?.112:.064)*Math.sin(Math.PI*v*.83);
   const tuck=.0067*Math.exp(-((q+.28-.25*v)**2)/.101)*Math.sin(Math.PI*v);
   const press=.0023*Math.cos(13*q+3*v)*Math.sin(Math.PI*v)*Math.sin(Math.PI*u);
   const tucked=T.MathUtils.smoothstep(v,.063,.16);
   // The pale bib turns under the woven waist tie. Put the facing
   // inside that overlap instead of letting it split the two wraps.
   const lift=.0009+tucked*(.0022+.0046*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+tuck+press);
   return outside(center+q*width,.104+.853*v+.045*q*v,lift);
  };
  surface(spine,long?oat:oak,apron,43,38);
  for(const u of [.081,.908])stitches(spine,track(apron,u));
  if(long&&kit.shoulders!=='hollow-monk-shoulders-0'){
   // The pilgrim's second wrap turns down behind the shoulder. Its
   // lower bias follows the ribs rather than becoming another pad.
   const bias=(u,v)=>{
    const q=2*u-1,t=(.874+.189*v+q*(.033+.077*Math.sin(Math.PI*v))+1)%1;
    const r=.0039+.0042*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return outside(t,.925-.632*v+.047*q*v,r);
   };
   surface(spine,clay,bias,37,32);
   for(const u of [.063,.932])stitches(spine,track(bias,u,42));
  }
  const stand=(u,v)=>{
   const t=.317+(2*Math.PI-.634)*u,c=Math.cos(t),back=Math.max(0,-c);
   const [x,y,z]=wrap((.5+t/(2*Math.PI))%1,.984-.007*v);
   const tuck=(.075+.16*back)*v;
   const roll=(.009+.018*back)*Math.sin(2.25*v),tip=.0041*Math.abs(2*u-1)**7*Math.sin(Math.PI*v);
   return [x*(1-tuck),y+(roll-tip)*L,.015+(z-.015)*(1-tuck)];
  };
  surface(spine,oak,stand,49,16);
  const binding=(u,v)=>{const [x,y,z]=stand(u,.88+.11*v);return [x,y+.0011*Math.sin(Math.PI*v),z];};
  surface(spine,hempDark,binding,51,8);
  stitches(spine,across(binding,.63,53));
  const girdle=(u,v)=>{
   // Two tight woven wraps pinch toward the knot on the right hip.
   // Measured roll ridges are shallow so this never reads as a belt shell.
   const q=2*(u-.598)*Math.PI;
   const wrapWave=.010*Math.sin(q)+.008*Math.sin(2*q-.38);
   const inside=(.5+.5*Math.cos(q))**5;
   const pleats=.00146*Math.cos(4.16*Math.PI*v+.78*Math.sin(q))*Math.sin(Math.PI*v);
   return outside(u,.084+.103*(v-(v-.5)*.39*inside)+wrapWave,
    .00245+.00187*Math.sin(Math.PI*v)+pleats*(.63+.37*inside));
  };
  surface(spine,hempDark,girdle,70,19);
  for(const v of [.158,.811])stitches(spine,across(girdle,v,62));
  const overlap=(u,v)=>{
   const [x,y,z]=girdle(.506+.157*u,.248+.472*v+.107*Math.sin(Math.PI*u));
   return [x,y,z+.00173+.00194*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
  };
  surface(spine,dyed,overlap,32,18);
  stitches(spine,across(overlap,.132,44));
  const [kx,ky,kz]=girdle(.598,.51);
  // A short looped knot binds the sash. Each tail starts under
  // the opposite bight and opens as the linen unrolls.
  const knot=(u,v)=>{
   const q=2*u-1,t=(u-.5)*Math.PI*2;
   const lift=.0038*Math.sin(Math.PI*v),radius=.0070-.0016*q*q;
   return [kx+(.009+.017*v)*q,ky+radius*Math.sin(t)+.0031*q,kz+.0036+lift+.0046*Math.cos(t)*Math.sin(Math.PI*v)];
  };
  surface(spine,hempDark,knot,27,22);
  for(const s of [-1,1]){
   const loop=(u,v)=>{
    const theta=Math.PI*(.12+1.66*v),bend=Math.sin(theta);
    const neck=.38+.62*Math.sin(Math.PI*v)**.68,w=(u-.5)*.011*neck;
    return [kx+s*(.005+.020*Math.sin(Math.PI*v))+s*w*Math.sin(theta),
     ky+.010*bend+.0026*s*Math.sin(Math.PI*v)+w*Math.cos(theta),
     kz+.003+.0104*Math.sin(Math.PI*v)*(.66+.34*Math.cos(theta))+.0012*u];
   };
   surface(spine,s>0?dyed:hempDark,loop,22,29);
   stitches(spine,track(loop,s<0?.14:.86,37));
   const reach=(s<0?.176:.116)*L;
   const ribbon=(u,v)=>{
    const q=2*u-1,short=s>0,w=(.0047+(short?.0038:.0068)*Math.sin(Math.PI*v*.66))*(1-.08*v);
    const twist=.25+.57*Math.sin(4.2*v-1.12*s),arc=Math.sin(v*Math.PI*.86);
    const angledEnd=.007*q*s*v**6-.0028*q*q;
    const curled=.0031*Math.sin((q+.25*v)*Math.PI)*Math.sin(Math.PI*v)*arc;
    return [kx+s*(.005+.033*v)+q*w*Math.cos(twist),
     ky-reach*v+angledEnd-.0041*arc,
     kz+.005+.0101*arc+.0044*v*v+curled+q*w*Math.sin(twist)];
   };
   const tail=new T.Group();tail.name='linen sash tail';spine.add(tail);
   surface(tail,s>0?hempDark:dyed,ribbon,24,36);
   stitches(tail,track(ribbon,s<0?.11:.89,42));
   strip(tail,hemp,across(ribbon,.962,28),.00126);
   clothFrames.push(hangRibbon(tail,[kx,ky,kz],reach,s));
  }
  if(long)for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.009,.012),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(ash,l,L,thigh,shin));
   for(const back of [false,true]){
    const gore=fieldTail(L,b,l,s,back,wrap,s<0?.306:.475,s<0?.477:.507);
    const panel=(u,v)=>{
     const q=2*u-1,[x,y,z]=gore(.5+(u-.5)*(1-(back?.075:.103)*v),v);
     const pleat=(.0071*Math.cos(12.4*q+2.51*v)+.0034*Math.cos(21*q+3.4*v))*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     return [x+s*.0103*v*v,y+(.016+.051*q*s)*v*v*L,z+(back?-1:1)*pleat];
    };
    const cloth=follow(l.upper,s,back,back?.71:.77,thigh);
    surface(cloth,back?oak:s<0?ash:oat,panel,48,31);
    for(const u of [.10,.91])stitches(cloth,track(panel,u,32));
    const bound=(u,v)=>{
     const [x,y,z]=panel(u,.897+.098*v);
     return [x,y,z+(back?-1:1)*(.0015+.0009*Math.sin(Math.PI*v))];
    };
    surface(cloth,back?clay:hempDark,bound,46,9);
    stitches(cloth,across(bound,.83,55));
   }
  }
 }else if(slot==='shoulders'){
  // One worn pilgrim mantle has a shoulder seam and a lower,
  // uneven back corner. Its edge is a turned woven binding.
  const cloth=new T.Group();cloth.name='pilgrim shoulder mantle';spine.add(cloth);
  const scarf=(u,v,lift=0)=>{
   const q=2*u-1,t=1.96+q*(1.308-.275*v)+.168*v,c=Math.cos(t),w=Math.sin(t),qU=(.5+t/(2*Math.PI))%1;
   const front=Math.max(0,c),rear=Math.max(0,-c);
   const rearTip=.118*rear*Math.exp(-((q-.58)**2)/.231);
   const tip=.162*Math.sin(Math.PI*u)**1.41+.185*rear+.099*q+.102*q*rear+rearTip;
   const yv=.990-(.084+tip)*v;
   const known=Math.sin(Math.PI*v)*Math.sin(Math.PI*u);
   const crease=.0059*Math.exp(-((q+.30-.19*v)**2)/.081)*known-.0028*Math.exp(-((q-.117+.18*v)**2)/.067)*known;
   const [x,y,z]=wrap(qU,yv);
   const d=.0040+.0048*v+.0037*rear*v*v+.0018*front*v*v+crease+lift;
   return [x+d*w,y-.0061*v*v*rear*L,z+d*c];
  };
  surface(cloth,finish(0x77564b,'linen'),(u,v)=>scarf(u,v),65,41);
  const bound=(u,v)=>scarf(.013+.974*u,.923+.076*v,.00145+.00120*Math.sin(Math.PI*v));
  surface(cloth,oak,bound,64,10);
  stitches(cloth,across(bound,.71,62));
  for(const u of [.063,.937])stitches(cloth,track(scarf,u,45));
  const seam=(u,v)=>scarf(.465+.073*v+(u-.5)*(.061-.024*v),.109+.842*v,.00162+.00104*Math.sin(Math.PI*u));
  surface(cloth,oak,seam,15,31);stitches(cloth,track(seam,.783,46));
  const neck=scarf(.46,0)[1],drop=Math.max(.073*L,neck-scarf(.68,1)[1]);
  clothFrames.push(hangMantle(cloth,neck,drop,L,'silk'));
 }else if(slot==='pants'){
  loft(spine,muted,[row(-.067*L,b.hip+.022,.109),row(-.028*L,b.hip+.029,.117),row(.018*L,b.waist+.029,.107)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.011,.013),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(ash,l,L,thigh,shin));
   const stripEdge=(u,v)=>{
    const q=2*u-1,t=s*.97+q*.075,y=(-.337+.352*v)*L;
    const [rx,rz,z,x]=ringAt(thigh,y);return [x+(rx+.003)*Math.sin(t),y,z+(rz+.0032)*Math.cos(t)];
   };
   surface(l.upper,oak,stripEdge,13,26);stitches(l.upper,track(stripEdge,.63));
   const binding=(u,v)=>{
    const a=(u-.5)*2*Math.PI,c=Math.cos(a),y=(-.304+.123*v+.008*Math.sin(a))*L;
    const [rx,rz,z,x]=ringAt(l.shin,y);
    const ripple=.0026*Math.sin(6.3*Math.PI*v+1.51*a);
    return [x+(rx+.0094+ripple)*Math.sin(a),y,z+(rz+.0107+ripple)*c];
   };
   surface(l.lower,hemp,binding,50,21);
   for(const v of [.13,.38,.63,.88])strip(l.lower,oak,across(binding,v,50),.00155);
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   const outline=wristPattern(a.forearm,L,a.s,{longSleeve:false,desert:true});
   const band=(u,v,i)=>{
    const t=(u-.5)*2*Math.PI;
    const turn=.031*Math.sin(t-.31*i),lift=.0013*Math.sin(Math.PI*v);
    const [x,y,z]=outline(u,.073+(i+1.13*v+.237*u)*.153+turn);
    const d=.0011+.0017*v+lift+.0016*Math.sin(6*t+2.1*i)*Math.sin(Math.PI*v)**2;
    return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
   };
   for(let i=0;i<5;i++){
    const wrap=(u,v)=>band(u,v,i);
    surface(a.fore,i===3?oak:hemp,wrap,50,13);
    stitches(a.fore,across(wrap,.875,48));
    const selvedge=(u,v)=>{
     const t=(u-.5)*2*Math.PI,[x,y,z]=wrap(u,.046+.129*v);
     const wave=.00104+.00074*Math.sin(Math.PI*v);
     return [x+wave*Math.sin(t),y,z+wave*Math.cos(t)];
    };
    surface(a.fore,i===3?hempDark:ash,selvedge,47,8);
   }
   // Tuck the tail under the last turn on the inside of the wrist.
   const tail=(u,v)=>{
    const q=2*u-1,cu=.63+.127*v+a.s*.039;
    const [x,y,z]=band(cu+q*(.081-.043*v),.42+.331*v,4);
    return [x+a.s*.0009*v,y-.0031*Math.sin(Math.PI*v),z+.0016+.0019*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,oak,tail,24,19);
   stitches(a.fore,track(tail,.891,28));
  }
 }else if(slot==='boots'){
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.foot,grain,[row(-.071,.048,.102,.051),row(-.062,.051,.106,.052),row(-.054,.050,.106,.052)]);
   const upper=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),f=Math.max(0,c);
    return [(.050-.014*v)*Math.sin(t)*(.94+.06*f)+s*.0071*f**5*(1-.58*v),-.055+.075*v+.008*c*c*v,.051+(.106-.042*v)*c];
   };
   surface(l.foot,muted,upper,45,25);
   stitches(l.foot,across(upper,.085,53));
   for(const side of [-1,1]){
    const upperStrap=(u,v)=>{
     const q=2*u-1,[x,y,z]=upper(.50+q*(.215-.068*v)+side*(.072-.127*v),.30+.53*v+.067*q*side);
     return [x,y+.0026+.0048*Math.sin(Math.PI*u)*Math.sin(Math.PI*v),z+.0021];
    };
    surface(l.foot,oak,upperStrap,24,23);
    stitches(l.foot,track(upperStrap,side<0?.16:.84,25));
   }
   const anklet=(u,v)=>{
    const a=(u-.5)*2*Math.PI,c=Math.cos(a),y=(-.418+.089*v+.006*Math.sin(a))*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),d=.0075+.0033*Math.sin(Math.PI*v);
    return [x+(rx+d)*Math.sin(a),y,z+(rz+d)*c];
   };
   surface(l.lower,muted,anklet,47,21);
   for(const v of [.136,.84])stitches(l.lower,across(anklet,v,48));
  }
 }
}

let laurelCloth;
function laurelWeave(){
 if(!laurelCloth){
  const w=144,h=252,pix=new Uint8Array(w*h*4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const u=(x+.5)/w,v=(y+.5)/h,border=Math.min(u,1-u);
   const bar=(border>.056&&border<.104)||(border>.134&&border<.154);
   const a=Math.abs((u*3+.50)%1-.50),b=Math.abs((v*9+.50)%1-.50);
   const mark=Math.abs(a+b-.278)<.032&&border>.183;
   const thread=.928+.069*Math.cos(1.62*x+2.18*y);
   const col=bar?[99,108,88]:mark?[153,124,80]:[178,151,106],i=(y*w+x)*4;
   for(let j=0;j<3;j++)pix[i+j]=Math.round(col[j]*thread);
   pix[i+3]=255;
  }
  laurelCloth=new T.DataTexture(pix,w,h,T.RGBAFormat,T.UnsignedByteType);
  laurelCloth.colorSpace=T.SRGBColorSpace;laurelCloth.magFilter=T.LinearFilter;
  laurelCloth.minFilter=T.LinearMipmapLinearFilter;laurelCloth.generateMipmaps=true;laurelCloth.needsUpdate=true;
 }
 const m=finish(0xffffff,'linen');m.map=laurelCloth;m.userData.surfaceUV=true;return m;
}

export function fitPilgrimLaurel(slot,{spine,b,L,arms,legs,kit,pattern,clothFrames},{surface,strip,ball,material,loft,row,fit,follow}){
 const sage=finish(0x6c8a83,'linen'),indigo=finish(0x4c6566,'wool'),cloth=finish(0x877651,'linen');
 const hide=finish(0x3e4540,'hide'),bead=material(0xa58b4f,.61,.23),thread=material(0xd1bd93,.89);
 const curve=(f,n=41)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const edge=(f,v,n=48)=>curve(u=>f(u,v),n),line=(f,u,n=49)=>curve(v=>f(u,v),n);
 const stitch=(p,points)=>sew(p,thread,points,{pitch:.0077,length:.0026,width:.00055,lift:.00114});
 if(slot==='boots'){
  const sole=finish(0x454139,'hide'),clothUpper=finish(0x8d7f65,'linen');
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   loft(l.foot,sole,[row(-.071,.048,.100,.048),row(-.062,.052,.105,.049),row(-.054,.052,.103,.049)]);
   const vamp=(u,v,d=0)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),s=Math.sin(t),front=Math.max(0,c);
    return [(.050-.014*v+d)*s*(.947+.053*front)+side*.0069*front**4*(1-.62*v),
     -.054+.095*v+.0065*c*c*v,.049+(.104-.049*v+d)*c];
   };
   surface(l.foot,clothUpper,vamp,50,32);
   const welt=(u,v)=>vamp(u,.062+.105*v,.00148+.00142*Math.sin(Math.PI*v));
   surface(l.foot,hide,welt,48,10);stitch(l.foot,edge(welt,.843,55));
   const leaf=(u,v)=>{
    const q=2*u-1,[x,y,z]=vamp(.501+q*.217,.129+.444*v-.088*q*q*v,.00144);
    return [x,y+.00179+.00241*Math.sin(Math.PI*v),z+.00204*Math.cos(q*Math.PI*.5)];
   };
   surface(l.foot,indigo,leaf,42,25);
   stitch(l.foot,edge(leaf,.836,45));
   const shaft=(u,v,d=0)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),s=Math.sin(t),y=(-.417+.137*v+.009*c*v*v)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),pad=.0093+d+.0019*Math.sin(7*t+7.1*v)*Math.sin(Math.PI*v);
    return [x+(rx+pad)*s,y,z+(rz+pad)*c];
   };
   surface(l.lower,clothUpper,shaft,47,29);
   clothFrames.push(fitAnkleGusset(l,clothUpper,u=>vamp(u,.946,-.00152),u=>shaft(u,.180,-.00175)));
   for(let j=0;j<3;j++){
    const wrap=(u,v)=>shaft(u,.149+.223*j+.173*v+.041*Math.sin(2*Math.PI*u+j*.43),.00162+.00133*Math.sin(Math.PI*v));
    surface(l.lower,j===1?indigo:cloth,wrap,48,11);
    stitch(l.lower,edge(wrap,.819,52));
   }
  }
  return;
 }
 if(slot==='shoulders'){
  const shell=fittedFieldShell(L,b,pattern,.245,{chestBridge:true});
  const fabric=laurelWeave(),mantle=new T.Group();mantle.name='pilgrim shoulder cloth';spine.add(mantle);
  const cowl=(u,v,d=0)=>{
   const q=2*u-1,t=Math.PI+(1.263+.323*Math.sin(Math.PI*v*.68))*q+.079*v*v;
   const cut=(.088+.193*(1-q*q)+.031*q)*(.82+.18*Math.sin(Math.PI*v*.62));
   const uv=(.5+t/(2*Math.PI))%1;
   const [x,y,z]=shell(uv,.990-cut*v);
   const crease=.00321*Math.cos(8.86*q+4.03*v)*Math.sin(Math.PI*v)*Math.sin(Math.PI*u);
   const ease=d+.0038+.0038*Math.sin(Math.PI*v)*Math.sin(Math.PI*u)+crease+.0024*v*v;
   return [x+ease*Math.sin(t),y+(.0069*q*v-.0085*Math.sin(Math.PI*u)*v*v)*L,z+ease*Math.cos(t)];
  };
  surface(mantle,fabric,(u,v)=>cowl(u,v),56,34);
  const turned=(u,v)=>cowl(.031+.936*u,.919+.075*v,.0016+.00136*Math.sin(Math.PI*v));
  surface(mantle,indigo,turned,49,10);stitch(mantle,edge(turned,.823,61));
  for(const u of [.074,.929])stitch(mantle,line(cowl,u,49));
  const anchor=cowl(.50,.01)[1],drop=anchor-cowl(.50,.985)[1];
  clothFrames.push(hangMantle(mantle,anchor,Math.max(.073*L,drop),L,'silk'));
  return;
 }
 if(slot==='pants'){
  const gait=finish(0x777766,'linen'),panelDye=finish(0x65786b,'linen');
  const waist=(u,v,d=0)=>{
   const t=(u-.5)*2*Math.PI,s=Math.sin(t),c=Math.cos(t);
   const r=1/Math.hypot(s/(b.hip+.009-.012*v),c/(.107*b.depth+.018-.008*v));
   return [(r+d)*s,(-.064+.104*v+.010*c*(1-v))*L,.015+(r+d)*c];
  };
  surface(spine,gait,waist,63,23);
  const tuck=(u,v)=>waist(u,.816+.125*v,.00133+.00143*Math.sin(Math.PI*v));
  surface(spine,hide,tuck,58,10);stitch(spine,edge(tuck,.82,62));
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.009,.011),shin=fit(l.shin,.007,.009);
   clothFrames.push(fitTrouserLeg(gait,l,L,thigh,shin));
   const patch=(u,v,d=0)=>{
    const q=2*u-1,t=s*(1.13-.223*v)+q*(.328+.114*v);
    const y=(-.265+.287*v-.042*q*q)*L,[rx,rz,z,x]=ringAt(thigh,y);
    const pad=.0043+d+.0049*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+pad)*Math.sin(t),y,z+(rz+pad)*Math.cos(t)];
   };
   surface(l.upper,panelDye,patch,32,35);
   for(const u of [.091,.909])stitch(l.upper,line(patch,u,46));
   const ticket=(u,v)=>patch(.215+.535*u,.766+.169*v,.0022+.0015*Math.sin(Math.PI*v));
   surface(l.upper,cloth,ticket,26,14);stitch(l.upper,edge(ticket,.823,31));
  }
  return;
 }
 if(slot==='gloves'){
  for(const a of arms){
   const t=wristPattern(a.forearm,L,a.s,{longSleeve:true,desert:true});
   const under=(u,v,d=0)=>{
    const theta=(u-.5)*2*Math.PI,[x,y,z]=t(u,.138+.632*v);
    return [x+d*Math.sin(theta),y,z+d*Math.cos(theta)];
   };
   surface(a.fore,hide,under,45,26);
   for(let j=0;j<3;j++){
    const wrap=(u,v)=>under(u,.071+.268*j+.227*v+.037*Math.sin(2*Math.PI*u+j*.43),.0019+.00155*Math.sin(Math.PI*v));
    surface(a.fore,j===1?indigo:cloth,wrap,47,11);
    stitch(a.fore,edge(wrap,.843,54));
   }
   const seam=(u,v)=>under(.49+a.s*.172+(u-.5)*.141,.438+.267*v,.00383+.00112*Math.sin(Math.PI*u));
   surface(a.fore,sage,seam,24,18);
   stitch(a.fore,edge(seam,.779,29));
  }
  return;
 }
 const long=slot==='robe';
 const sewn=fittedFieldShell(L,b,pattern,.24,{chestBridge:true});
 const cut=(u,v)=>{
  const t=(u-.5)*2*Math.PI,[x,y,z]=sewn(u,v),rear=Math.max(0,-Math.cos(t));
  const seat=(.0069+.0107*rear)*Math.pow(1-Math.min(1,v/.231),1.45);
  return [x+seat*Math.sin(t),y,z+seat*Math.cos(t)];
 };
 const at=(u,v,d=0)=>{
  const t=(u-.5)*Math.PI*2,[x,y,z]=cut(u,v);
  return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
 };
 for(const [a,z] of [[0,.23],[.23,.5],[.5,.77],[.77,1]])surface(spine,long?finish(0x697b71,'wool'):sage,(u,v)=>cut(a+(z-a)*u,v),28,38);
 for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,sage,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true}));
 const wrap=(u,v,d=0)=>{
  const q=2*u-1,span=.063+.111*Math.sin(Math.PI*v*.91),m=.637-.209*v+.024*Math.sin(Math.PI*v);
  const crease=.0043*Math.exp(-((q-.29+.18*v)**2)/.098)*Math.sin(Math.PI*v);
  const gather=.00315*Math.cos(8.14*q+3.10*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
  return at(m+q*span,.159+.803*v+.043*q*v,.0042+.0045*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+crease+gather+d);
 };
 const fold=new T.Group();fold.name='pilgrim woven shoulder wrap';spine.add(fold);
 surface(fold,laurelWeave(),(u,v)=>wrap(u,v),48,43);
 const turned=(u,v)=>wrap(.029+.119*u,.10+.834*v,.00132+.00126*Math.sin(Math.PI*u));
 surface(fold,cloth,turned,14,38);
 for(const u of [.087,.922])stitch(fold,line(wrap,u));stitch(fold,line(turned,.73));
 clothFrames.push(hangStole(fold,wrap(.5,.03)[1],wrap(.5,.956)[1],L));
 const neck=(u,v)=>{
  const a=.454+(2*Math.PI-.908)*u,b=Math.max(0,-Math.cos(a));
  const [x,y,z]=cut((.5+a/(2*Math.PI))%1,.989-.009*v),thin=(.072+.124*b)*v;
  return [x*(1-thin),y+(.006+.019*b)*L*Math.sin(Math.PI*v*.68),.015+(z-.015)*(1-thin)];
 };
 surface(spine,indigo,neck,62,20);stitch(spine,edge(neck,.873,64));
 const belt=(u,v)=>{
  const t=(u-.5)*2*Math.PI;
  return at(u,.077+.083*v+.013*Math.sin(t+.64),.0046+.0024*Math.sin(Math.PI*v));
 };
 surface(spine,hide,belt,64,14);
 for(const v of [.129,.871])stitch(spine,edge(belt,v,65));
 const clasp=(u,v)=>{
  const q=2*u-1,[x,y,z]=belt(.621+q*.049*Math.sin(.43+2.02*v),.082+.824*v);
  return [x,y,z+.0025+.0023*Math.sin(Math.PI*v)*Math.sin(Math.PI*u)];
 };
 surface(spine,cloth,clasp,29,19);
 for(const u of [.275,.738]){
  const [x,y,z]=clasp(u,.54);ball(spine,bead,x,y,z+.0030,.0036,.0040,.00195);
 }
 for(const s of [-1,1]){
  const dart=(u,v)=>{
   const q=2*u-1,t=(1+s*(.109+.061*v)+q*(.017+.011*v))%1;
   return at(t,.149+.764*v+.021*q*s*v,.00141+.0021*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
  };
  surface(spine,indigo,dart,17,37);
  stitch(spine,line(dart,s>0?.21:.78,42));
 }
 if(long){
  const drape=finish(0x748176,'linen'),lining=finish(0x85806f,'linen');
  const lower=finish(0x747365,'linen'),merrow=finish(0x8a7b55,'linen');
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,th=fit(l.thigh,.008,.010),sh=fit(l.shin,.007,.009);
   clothFrames.push(fitTrouserLeg(lower,l,L,th,sh));
   for(const rear of [false,true]){
    const cutTail=fieldTail(L,b,l,s,rear,cut,s<0?.450:.409,rear?.516:(s<0?.594:.472));
    const panel=(u,v,d=0)=>{
     const q=2*u-1,[x,y,z]=cutTail(.5+(u-.5)*(1-.106*v),v);
     const fold=.0063*Math.cos(10*u+4.28*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     const pass=(rear?.0053:.0120)*Math.exp(-((q+.32*s)**2)/.46)*Math.sin(Math.PI*v*.80);
     return [x+.0086*s*v*v,y+(.026+.038*q*q+.029*q*s)*L*v*v,z+(rear?-1:1)*(fold+pass+d)];
    };
    const rig=follow(l.upper,s,rear,rear?.62:.74,th);
    surface(rig,rear?lining:drape,panel,52,38);
    const turned=(u,v)=>panel(u,.916+.076*v,.00245+.00133*Math.sin(Math.PI*v));
    surface(rig,merrow,turned,51,11);stitch(rig,edge(turned,.84,57));
    if(!rear&&s<0){
     const fall=(u,v)=>{
      const q=2*u-1;
      return panel(.434+q*(.102+.098*Math.sin(Math.PI*v)**.81)+.047*v,.102+.788*v+.031*q*v,
       .00294+.00194*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
     };
     surface(rig,laurelWeave(),fall,42,35);
     for(const u of [.097,.910])stitch(rig,line(fall,u,49));
    }
   }
  }
 }

}
