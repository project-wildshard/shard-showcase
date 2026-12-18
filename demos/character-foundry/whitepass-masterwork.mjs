import {sew} from './sewn-stitch.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {ringAt,wristPattern} from './garment-cuff.mjs';
import {crownSlope,fitTailoredSleeve,sleeveCuffPlan,sleevePanels} from './tailored-sleeve.mjs';
import {wrappedJacket} from './pattern-fit.mjs';
import {finish} from './garment-finish.mjs';
import {fit as groomFur} from './frost-fur.mjs';

// Whitepass climbing layers: a wool anorak with a storm flap, rope
// anchors and wool at the shoulder only where pack straps take weight.
export function fitWhitepass(slot,{spine,b,L,trunk,arms,legs,kit,pattern,clothFrames},{surface,loft,row,fit,strip,ball,material,follow}){
 const wool=finish(0x69776f,'wool'),pelt=finish(0x9c9789,'fur'),canvas=finish(0x515e55,'cloth');
 const stormcloth=finish(0x505d53,'waxed'),thread=material(0x9d9880,.94);
 const hide=finish(0x483f37,'hide'),tan=finish(0x917855,'linen'),wax=finish(0xa68d65,'hide'),iron=material(0x645e52,.58,.38);
 const sleeveCuff=sleeveCuffPlan(kit.gloves);
 const curve=(f,n=29)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const arc=(f,v,n)=>curve(u=>f(u,v),n),seam=(f,u,n)=>curve(v=>f(u,v),n);
 // Extend the bodice profile across the join to the pelvis, which
 // is measured by a different rig. Keeps the belt from being the
 // only part hiding a disconnected jacket/leg seam.
 const atHem=(t,y)=>{
  const s=Math.sin(t),c=Math.cos(t),a=Math.max(0,Math.min(1,(.116*L-y)/(.129*L))); 
  const hip=1/Math.hypot(s/(b.hip+.011),c/(.112*b.depth+.013+Math.max(0,-c)*.008));
  return Math.max(pattern(t,y),pattern(t,y)*(1-a)+hip*a);
 };

 if(slot==='body'){
  const shell=(u,v)=>wrappedJacket((u-.5)*2*Math.PI,v,L,atHem,.05);
  for(const [a,b0] of [[0,.265],[.265,.5],[.5,.735],[.735,1]]){
   surface(spine,wool,(u,v)=>shell(a+(b0-a)*u,v),19,36);
  }
  for(const v of [.046,.979])strip(spine,canvas,arc(shell,v,59),.0027);
  const seamShell=(u,v,d=0)=>{
   const t=(u-.5)*2*Math.PI,[x,y,z]=shell(u,v);
   return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
  };
  // One weatherproof yoke across the upper back and both clavicles.
  // The quilted return fades into the normal sleeve seam, not a
  // shoulder pad. The dark cloth below protects the pack contact.
  const yoke=(u,v)=>{
   const t=.94+u*(2*Math.PI-1.88),rear=Math.max(0,-Math.cos(t));
   const fall=.097+.218*rear**1.3+.046*Math.sin(t)**2;
   return seamShell((.5+t/(2*Math.PI))%1,.982-fall*v,
    .0026+.0027*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
  };
  surface(spine,stormcloth,yoke,58,23);
  sew(spine,thread,arc(yoke,.905,64),{pitch:.0075,length:.0026,width:.00055,lift:.00115});
  for(const side of [-1,1]){
   const pad=(u,v)=>{
    const q=2*u-1,t=(1+side*(.081+.019*v)+q*(.064-.024*v))%1;
    const pressure=.0035*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return seamShell(t,.220+.516*v+.039*q*side*v,.0028+pressure);
   };
   surface(spine,canvas,pad,27,34);
   for(const u of [.089,.901])sew(spine,thread,seam(pad,u,42),{pitch:.0088,length:.0026,width:.00055,lift:.0010});
  }
  for(const u of [.18,.82]){
   const dart=v=>{
    const [x,y,z]=shell(u+(u<.5?1:-1)*(.024*Math.sin(Math.PI*v)),.14+.67*v);
    return [x+(x>0?.0017:-.0017),y,z-.0014];
   };
   strip(spine,canvas,curve(dart,28),.00165);
  }
  const storm=(u,v)=>{
   const q=2*u-1,t=.496+.043*v+q*(.041+.027*Math.sin(Math.PI*v*.95));
   const roll=.0039+.0050*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return seamShell(t,.12+.83*v+.020*q*v,roll);
  };
  surface(spine,stormcloth,storm,29,32);
  strip(spine,wax,seam(storm,.876),.0017);
  sew(spine,thread,seam(storm,.161,42),{pitch:.0081,length:.00265,width:.00059,lift:.00114});
  for(const v of [.284,.537,.796]){
   const [x,y,z]=storm(.44,v),[a,b,c]=storm(.78,v+.024);
   strip(spine,tan,[[x,y,z+.0024],[(x+a)*.5,(y+b)*.5+.0016,(z+c)*.5+.0046],[a,b,c+.0021]],.00235);
   ball(spine,iron,a,b,c+.0025,.0047,.0045,.0027);
  }
  for(const side of [-1,1]){
   const welt=(u,v)=>{
    const q=2*u-1,[x,y,z]=shell(.5+side*.165+.085*q,.289+side*.079*q+.036*v);
    return [x,y,z+.0035+.0027*Math.sin(Math.PI*v)];
   };
   surface(spine,hide,welt,25,9);
   strip(spine,canvas,arc(welt,.86,24),.0024);
   sew(spine,thread,arc(welt,.90,26),{pitch:.0061,length:.0023,lift:.002});
   const bagTrace=t=>{
    const [x,y,z]=shell(.5+side*(.135+.025*Math.sin(t*Math.PI)),.112+.14*t);
    return [x,y,z+.0018];
   };
   strip(spine,canvas,curve(bagTrace,26),.0015);
   const [x,y,z]=welt(side>0?.90:.10,.51);
   ball(spine,iron,x,y,z+.002,.0036,.0033,.0019);
  }
  const upper=(u,v)=>{
   const [x,y,z]=shell(u,.993),t=(u-.5)*Math.PI*2,c=Math.cos(t),back=Math.max(0,-c);
   return [x*(1-.29*v),y+(.035+.018*back)*L*v,.015+(z-.015)*(1-.27*v)];
  };
  surface(spine,pelt,upper,49,20);groomFur(spine,upper,151,.27);
  const rim=(u,v)=>{
   const t=(u-.5)*2*Math.PI,[x,y,z]=upper(u,.08+.24*v);
   return [x+.0016*Math.sin(t),y,z+.0016*Math.cos(t)];
  };
  surface(spine,hide,rim,48,8);
  sew(spine,thread,arc(rim,.853,51),{pitch:.0077,length:.0022,width:.00051,lift:.0010});
  for(const a of arms){
   clothFrames.push(fitTailoredSleeve(spine,wool,b,L,a,sleeveCuff,'workwear',{armholeReturn:true,compression:true}));
   if(sleeveCuff.ownsWrist)continue;
   const cuff=(u,v)=>{const t=2*Math.PI*u,r=b.arm*.51+.013;return [r*Math.sin(t),(-.213+.053*v)*L,.005+.031*Math.cos(t)];};
   surface(a.fore,hide,cuff,32,11);strip(a.fore,wax,arc(cuff,.74,35),.0025);
  }
 }
 if(slot==='shoulders'){
  for(const a of arms){
   const loaded=a.s<0;
   // The reinforcement sits on the sewn sleeve crown, not the wider
   // volume of a separate padded armor part.
   const panel=(u,v)=>{
    const q=2*u-1,t=q*(1.15-.105*v)+a.s*(.138-.207*v);
    const y=((loaded?.016:.012)-.063*v-.019*q*q+.011*q*a.s)*L;
    const run=Math.max(0,Math.min(.43,(.024-y/L)/.487));
    const own=kit.body==='frost-shepherd-body-1'||kit.robe==='frost-shepherd-robe-1';
    const p=own?sleevePanels(run,b,L,a,'workwear'):null;
    const [ux,uz,uc,ux0]=p?[p.ux,p.uz,p.uc,p.ux0]:ringAt(a.bicep,y);
    const bias=.0024+.0021*Math.sin(Math.PI*v)*Math.sin(Math.PI*u);
    const slope=own?crownSlope(run,Math.sin(t)*a.s,L,true):0;
    return [ux0+(ux+bias)*Math.sin(t),y+slope,uc+(uz+bias)*Math.cos(t)];
   };
   surface(a.arm,stormcloth,panel,36,26);
   strip(a.arm,hide,arc(panel,.913,36),.0018);
   for(const u of [.094,.925]){
    sew(a.arm,thread,seam(panel,u,28),{pitch:.0067,length:.0024,lift:.00135,width:.00055});
   }
   const anchor=(u,v)=>{
    const q=2*u-1,w=.171+.027*Math.sin(Math.PI*v);
    const [x,y,z]=panel(.503+q*w+.049*v,.132+.631*v+.053*q*a.s);
    return [x,y,z+.0019+.0028*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.arm,loaded?hide:wool,anchor,24,22);
   sew(a.arm,thread,arc(anchor,.887,35),{pitch:.0077,length:.00236,lift:.00112,width:.00049});
   const [x,y,z]=anchor(.50,.50);
   if(loaded){
    for(const xoff of [-.0048,.0048])strip(a.arm,iron,[[x+xoff,y-.0055,z+.0023],[x+xoff,y+.0055,z+.0023]],.00125);
    for(const yoff of [-.0055,.0055])strip(a.arm,iron,[[x-.0048,y+yoff,z+.0023],[x+.0048,y+yoff,z+.0023]],.00125);
   }else ball(a.arm,wax,x,y,z+.0024,.0037,.0043,.0019);
  }
 }
 if(slot==='pants'){
  loft(spine,wool,[row(-.091*L,b.hip+.022,.114*b.depth),row(-.047*L,b.hip+.022,.120*b.depth),row(.022*L,b.waist+.024,.109*b.depth)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   const shin=kit.boots==='frost-shepherd-boots-1'?
    [row(-.396*L,.034,.042),row(-.313*L,.040,.048),row(-.205*L,.048,.054),row(.012*L,b.leg*.61,.061,.014)]:fit(l.shin,.009,.012);
   const thigh=fit(l.thigh,.011,.013);
   clothFrames.push(fitTrouserLeg(wool,l,L,thigh,shin));
   const side=(u,v)=>{
    const q=2*u-1,t=s*(.86+.15*v)+q*(.59-.11*v);
    const y=(-.324+.331*v+.019*q*q)*L;
    const [rx,rz,z,x]=ringAt(thigh,y);
    const dart=.0042*Math.exp(-((q-.30*s+.18*v)**2)/.054)*Math.sin(Math.PI*v);
    return [x+(rx+.0028+dart)*Math.sin(t),y,z+(rz+.0035+dart)*Math.cos(t)];
   };
   surface(l.upper,canvas,side,39,30);
   for(const u of [.09,.911])strip(l.upper,wool,seam(side,u,28),.00165);
   const tuck=(u,v)=>{
    const k=.13+.71*u,[x,y,z]=side(k,.657+.12*u+.041*v);
    const lift=.00132+.0016*Math.sin(Math.PI*v);
    const t=s*1.112+(k-.5)*.88;
    return [x+lift*Math.sin(t),y,z+lift*Math.cos(t)];
   };
   surface(l.upper,hide,tuck,22,12);
   strip(l.upper,tan,arc(tuck,.86,23),.00122);
   // A shaped canvas reinforcement folds into the trouser shell
   // toward the bend. It does not stand off as a detached knee cap.
   const pad=(u,v)=>{
    const q=2*u-1,t=q*(.701+.241*Math.sin(Math.PI*v))+s*.047;
    const y=(-.109+.107*v-.024*q*q*v)*L;
    const [rx,rz,z,x]=ringAt(shin,y);
    const crown=.0024+.0026*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+crown)*Math.sin(t),y,z+(rz+crown)*Math.cos(t)];
   };
   surface(l.lower,canvas,pad,37,27);
   for(const v of [.103,.899])sew(l.lower,tan,arc(pad,v,41),{pitch:.0077,length:.00218,width:.00050,lift:.00085});
   for(const u of [.09,.91])strip(l.lower,wool,seam(pad,u,32),.00112);
  }
 }
 if(slot==='boots'){
  const sole=finish(0x292c29,'hide'),reinforcement=finish(0x554637,'hide'),lace=finish(0x928063,'linen');
  const stitch=(parent,path)=>sew(parent,thread,path,{pitch:.0075,length:.0021,width:.00061,lift:.0008});
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   // Cut the boot around measured calf and ankle rings rather than
   // oversizing a tube; allow trousers at the mouth, not the heel.
   const shaft=(u,v,d=0)=>{
    const t=2*Math.PI*(u-.5),c=Math.cos(t),y=(-.414+.204*v+.013*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y);
    const ease=.0085+.008*v*v+.0037*Math.cos(19*v+3*t)*(1-v)**2*Math.max(0,c);
    return [x+(rx+ease+d)*Math.sin(t),y,z+(rz+ease+d)*c];
   };
   for(const [a,z] of [[.0,.24],[.24,.76],[.76,1]])surface(l.lower,hide,(u,v)=>shaft(a+(z-a)*u,v),22,26);
   const cuff=(u,v)=>shaft(u,.889+.11*v,.0013+.0028*Math.sin(Math.PI*v));
   surface(l.lower,pelt,cuff,47,10);groomFur(l.lower,cuff,140,.18);
   stitch(l.lower,arc((u,v)=>shaft(u,v,.0006),.871,58));
   for(const u of [.235,.765])stitch(l.lower,seam((u,v)=>shaft(u,.18+.676*v,.00065),u,41));

   // Footbed mirrors toe-box bias and keeps the same ground plane
   // while the ankle articulation takes place above the knuckles.
   const toe=(u,v,d=0)=>{
    const t=2*Math.PI*(u-.5),c=Math.cos(t),f=Math.max(0,c),back=Math.max(0,-c);
    const bend=side*.0072*f**3*(1-.59*v),pinch=1-.13*back;
    const ship=(.052-.017*v)*pinch;
    const throat=v*v*(3-2*v);
    const rise=-.055+v*(.094-.022*f*(1-throat)+.006*back)+.006*f**5*(1-v);
    return [bend+(ship+d)*Math.sin(t),rise,.051-.047*throat+(.109-.063*v+d)*c];
   };
   surface(l.foot,hide,toe,64,28);
   const welt=(u,v)=>{
    const [x,y,z]=toe(u,0,.0013+.0018*Math.sin(Math.PI*v));
    return [x,y-.002+(-.071-y)*v,z];
   };
   surface(l.foot,sole,welt,62,12);
   surface(l.foot,sole,(u,v)=>{
    const [x,,z]=welt(u,1);
    return [x*v,-.071,.051+(z-.051)*v];
   },60,4);
   const tip=(u,v)=>toe(.268+.464*u,.005+v*(.395+.17*Math.sin(Math.PI*u)),.00155+.0014*Math.sin(Math.PI*v));
   const heel=(u,v)=>toe(.784+.432*u,.058+( .652+.15*Math.cos((u-.5)*Math.PI))*v,.0016);
   surface(l.foot,reinforcement,tip,32,20);
   surface(l.foot,reinforcement,heel,31,22);
   stitch(l.foot,arc(tip,.924,37));stitch(l.foot,arc(heel,.915,48));
   stitch(l.foot,arc(welt,.287,68));
   const tongue=(u,v)=>{
    const [x,y,z]=shaft(.50+(u-.5)*(.281-.056*v),.205+.645*v,.0027);
    return [x,y,z+.0051*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(l.lower,canvas,tongue,29,26);
   for(const u of [.106,.894])stitch(l.lower,seam(tongue,u,41));
   // Diagonal lacing crosses a sewn-in tongue; paired points anchor
   // into the two quarters instead of floating over the foot.
   for(const v of [.196,.353,.510,.667]){
    for(const slope of [-1,1]){
     strip(l.lower,lace,curve(u=>{
      const [x,y,z]=tongue(.142+.716*u,v+slope*.092*(u-.5));
      return [x,y,z+.0021+.0011*Math.sin(Math.PI*u)];
     },13),.00103);
    }
    for(const u of [.145,.855]){
     const [x,y,z]=tongue(u,v);
     ball(l.lower,iron,x,y,z+.0012,.0025,.0029,.0017);
    }
   }
  }
 }

 if(slot==='gloves'){
  for(const a of arms){
   const longSleeve=kit.body==='frost-shepherd-body-1'||kit.robe==='frost-shepherd-robe-1';
   const cuff=wristPattern(a.forearm,L,a.s,{longSleeve});
   surface(a.fore,hide,cuff,42,23);
   for(const v of [.10,.942])strip(a.fore,wax,arc(cuff,v,38),.0021);
   const shield=(u,v)=>{
    const [x,y,z]=cuff(.25+.50*u,.23+.59*v);
    return [x,y,z+.005+.004*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,canvas,shield,20,18);
   for(const u of [.14,.863])strip(a.fore,tan,seam(shield,u),.00195);
   // At the wrist the actual articulated glove continues out of the
   // cuff. Sewn darts are applied only on the fixed cuff panel.
   for(const j of [-1,0,1]){
    const at=(v)=>{
     const y=(-.206+.041*v)*L;
     const [rx,rz,z,x]=ringAt(a.forearm,y),angle=.246*j+.054*a.s;
     return [x+(rx+.0086)*Math.sin(angle),y,z+(rz+.0097+.00141*Math.sin(Math.PI*v))*Math.cos(angle)];
    };
    strip(a.fore,j===0?tan:wax,curve(at,18),j===0?.00111:.00077);
   }
  }
 }
 if(slot==='robe'){
  
  const coat=(u,v)=>wrappedJacket((u-.5)*2*Math.PI,v,L,atHem,.59);
  surface(spine,stormcloth,coat,62,31);
  const waistFacing=(u,v)=>{
   const t=(u-.5)*2*Math.PI;
   const [x,y,z]=coat(u,.068+.088*v+.017*Math.cos(t));
   const piping=.0038+.0015*Math.sin(Math.PI*v);
   return [x+piping*Math.sin(t),y,z+piping*Math.cos(t)];
  };
  surface(spine,stormcloth,waistFacing,64,14);
  strip(spine,wool,arc(waistFacing,.90,63),.0018);
  strip(spine,wool,arc(coat,.943,62),.0025);
  // Diagonal storm wrap and toggle closures are cut from double
  // canvas, unlike the open lapels on parade clothes.
  const edgeAt=(u,v,d)=>{
   const t=(u-.5)*2*Math.PI,[x,y,z]=coat(u,v);
   return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
  };
  const overlap=(u,v)=>{
   const cross=.425+.150*v+(u-.5)*(.153-.034*v);
   const roll=.0036+.00511*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return edgeAt(cross,.146+.794*v,roll);
  };
  surface(spine,wool,overlap,31,31);
  for(const u of [.104,.907]){
   strip(spine,hide,seam(overlap,u),.0019);
   sew(spine,thread,seam(overlap,u<.5?.155:.855,35),{pitch:.0083,length:.0029,lift:.0018});
  }
  for(const v of [.32,.50,.70,.85]){
   // Sewn loops emerge from opposite sides of the fold. The toggle is
   // supported by the loop, not drawn as flat metal on the cloth.
   const loop=(a,r=1)=>{
    const [x,y,z]=overlap(.497+.181*r*Math.cos(a),v+.024*r*Math.sin(a));
    return [x,y,z+.0027+.0019*Math.sin(a)**2];
   };
   strip(spine,tan,curve(t=>loop(t*2*Math.PI),28),.00115);
   const toggle=(u,k)=>{
    const q=2*u-1,[x,y,z]=overlap(.663+q*.099,v-.004+.071*k-.021*q);
    return [x,y,z+.0044+.0047*Math.sin(Math.PI*u)*Math.sin(Math.PI*k)];
   };
   surface(spine,hide,toggle,17,16);
   strip(spine,wax,arc(toggle,.385,24),.00149);
   for(const u of [.255,.730]){
    const [x,y,z]=overlap(u,v+.005);
    ball(spine,iron,x,y,z+.0032,.0031,.0036,.00165);
   }
  }
  for(const side of [-1,1]){
   const pocket=(u,v)=>{
    const q=2*u-1,cross=.5+side*.178+.065*q;
    return edgeAt(cross,.247+.079*v+.048*q*side,.00282+.0041*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   // Flap over the hand opening, not a second rigid block sitting
   // outside the jacket. Sleeve can pass without clipping an edge.
   surface(spine,wool,pocket,24,13);
   strip(spine,hide,arc(pocket,.165,25),.00137);
   strip(spine,wax,arc(pocket,.86,25),.00123);
   sew(spine,thread,arc(pocket,.893,27),{pitch:.006,length:.0026,lift:.0017});
   const [x,y,z]=pocket(side>0?.84:.16,.54);
   ball(spine,iron,x,y,z+.0023,.0033,.0036,.0020);
  }
  // The wool stand opens at the throat. Its windward edge is
  // buttoned over a narrow fleece lining instead of a continuous
  // padded ring across the sternum.
  const cowl=(u,v)=>{
   const t=.274+(2*Math.PI-.548)*u,c=Math.cos(t),s=Math.sin(t),rear=Math.max(0,-c),tip=Math.abs(2*u-1)**10;
   const [x,y,z]=coat((.5+t/(2*Math.PI))%1,.992-.017*v),take=(.042+.218*rear+.117*Math.max(0,c))*v*(1-.31*tip);
   const rise=(.013+.031*rear**1.22+.006*s*s)*Math.sin(1.54*v)*(1-.76*tip)*L;
   return [x*(1-take),y+rise-.004*tip*v*L,.015+(z-.015)*(1-take)];
  };
  surface(spine,stormcloth,cowl,62,21);
  // Collapsed hood hangs off the stand at the nape. A broad, shallow
  // panel releases into two down-back folds, never across the arms.
  const hood=(u,v,layer=0)=>{
   const q=2*u-1,w=.866+.421*Math.sin(Math.PI*v)-.592*v**2,t=Math.PI+q*w;
   const point=(.5+t/(2*Math.PI))%1;
   const drop=(.029+.376*v-.073*q*q*v)*(.94+.06*v);
   const crease=.008*Math.sin(7.77*q+1.8*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   const center=.016*Math.exp(-(q*q)/.188)*Math.sin(Math.PI*v)**1.4;
   return edgeAt(point,.991-drop,.0032+(center+crease+.0034)*(v*.56+.37*Math.sin(Math.PI*v))+layer);
  };
  surface(spine,finish(0x425751,'waxed'),(u,v)=>hood(u,v),58,33);
  for(const u of [.081,.918]){
   sew(spine,thread,seam(hood,u,44),{pitch:.0079,length:.0026,width:.00060,lift:.00121});
  }
  const foldedHem=(u,v)=>hood(.049+.902*u,.784+.206*v,.00103+.0015*Math.sin(Math.PI*v));
  surface(spine,finish(0x596154,'linen'),foldedHem,42,11);
  sew(spine,thread,arc(foldedHem,.868,47),{pitch:.0065,length:.00215,width:.00048,lift:.00116});
  const center=u=>hood(.5+.067*Math.sin(u*1.74),.067+u*.681,.0011);
  strip(spine,wool,curve(center,39),.00092);
  const fleeceEdge=(u,v)=>{
   const t=.274+(2*Math.PI-.548)*u,[x,y,z]=cowl(u,.691+.296*v),tip=Math.abs(2*u-1)**10;
   const d=(.00165+.00122*Math.sin(Math.PI*v))*(1-.46*tip);
   return [x+d*Math.sin(t),y+.0008*Math.sin(Math.PI*v),z+d*Math.cos(t)];
  };
  surface(spine,pelt,fleeceEdge,62,14);groomFur(spine,fleeceEdge,278,.22);
  sew(spine,thread,arc(cowl,.562,61),{pitch:.0071,length:.00247,width:.00053,lift:.00111});
  for(const u of [.028,.971]){
   strip(spine,hide,seam(cowl,u,23),.00123);
   const [x,y,z]=cowl(u,.48);
   ball(spine,iron,x,y,z+.0019,.0032,.0033,.00168);
  }
  for(const a of arms){
   clothFrames.push(fitTailoredSleeve(spine,stormcloth,b,L,a,sleeveCuff,'workwear',{armholeReturn:true,compression:true}));
  }
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   const trousers=fit(l.thigh,.012,.013);
   const shin=kit.boots==='frost-shepherd-boots-1'?
    [row(-.399*L,.032,.041),row(-.289*L,.041,.049),row(-.201*L,.049,.054),row(.011*L,b.leg*.60,.057,.014)]:fit(l.shin,.010,.011);
   clothFrames.push(fitTrouserLeg(canvas,l,L,trousers,shin));
   for(const rear of [false,true]){
    const sign=rear?-1:1,pivot=follow(l.upper,s,rear,rear?.71:.81,trousers);
    const tail=(u,v)=>{
     const q=2*u-1,t=s*(.76+.13*v)+q*(.76+.21*v);
     const tuck=(.0105*Math.exp(-((q-.29*s+.25*v)**2)/.067)
      -.0043*Math.exp(-((q+.31*s-.09*v)**2)/.088))*Math.sin(Math.PI*v*.91);
     const hem=(rear?.563:.487)+.076*Math.cos(q*1.82)+.027*q*s;
     const x=(b.hip*.736+.023+.024*v+tuck)*Math.sin(t)+s*.011*v*v;
     const y=(.019-hem*v)*L;
     const z=sign*(.136+.042*v+tuck)*Math.cos(t);
     // The two coat fronts and backs share the hem sample above.
     // Each is tucked under the waist facing, then falls freely.
     const theta=Math.atan2(x+l.upper.position.x,z-.015),[tx,ty,tz]=coat(.5+theta/(2*Math.PI),.125);
     const a=Math.min(1,v/.223),w=a*a*(3-2*a);
     return [w*x+(1-w)*(tx-l.upper.position.x-.010*Math.sin(theta)),
      w*y+(1-w)*(ty+.015*L-l.upper.position.y-v*.476*L),
      w*z+(1-w)*(tz-.010*Math.cos(theta))];
    };
    surface(pivot,rear?stormcloth:wool,tail,45,33);
    strip(pivot,hide,arc(tail,.954,44),.00295);
    for(const u of [.08,.91])strip(pivot,hide,seam(tail,u),.0021);
   }
  }
 }

}
