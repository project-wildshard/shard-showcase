import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitAnkleGusset,ringAt,wristPattern} from './garment-cuff.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {sew} from './sewn-stitch.mjs';
import {crownSlope,fitTailoredSleeve,sleeveCuffPlan,sleevePanels} from './tailored-sleeve.mjs';

export function fitEmber(slot,{spine,b,L,arms,legs,pattern,clothFrames,kit},{surface,strip,loft,row,fit,ball,material,follow}){
 const kiln=finish(0x6d4c45,'waxed'),twill=finish(0x575254,'linen'),hide=finish(0x584036,'hide'),sole=finish(0x372f2c,'hide');
 const heat=finish(0x797777,'forged'),copper=material(0xb98053,.56,.48),thread=material(0xbb987d,.89);
 const rows=(fn,n=34)=>Array.from({length:n},(_,i)=>fn(i/(n-1)));
 const edge=(f,v,n)=>rows(u=>f(u,v),n),line=(f,u,n)=>rows(v=>f(u,v),n);
 const stitches=(p,path,dense=false)=>sew(p,thread,path,{pitch:dense?.0041:.0081,length:dense?.00267:.00275,width:dense?.00077:.00054,lift:.00121});
 const ownSleeve=kit.robe==='ember-smith-robe-0',sleeveTwill=finish(0x5d4c49,'linen');
 const cut=fittedFieldShell(L,b,pattern,.31,{chestBridge:true});
 const offset=(u,v,d=0)=>{
  const t=(u-.5)*2*Math.PI,[x,y,z]=cut(u,v);
  return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
 };
 const harness=(u,v)=>offset(.381+.216*v+(u-.5)*.024,.213+.751*v,.0046+.0053*Math.sin(Math.PI*v)+.0019*Math.sin(Math.PI*u));
 const waist=(u,v)=>{
  const t=(u-.5)*2*Math.PI;
  return offset(u,.097+.064*v+.010*Math.sin(t),.0030+.0022*Math.sin(Math.PI*v));
 };
 if(slot==='body'||slot==='robe'){
  const duster=slot==='robe';
  if(duster)for(const arm of arms)clothFrames.push(fitTailoredSleeve(spine,sleeveTwill,b,L,arm,sleeveCuffPlan(kit.gloves),'workwear',{armholeReturn:true}));
  for(const [a,z] of [[0,.23],[.23,.50],[.50,.77],[.77,1]])surface(spine,duster?kiln:twill,(u,v)=>cut(a+(z-a)*u,v),25,35);
  const collar=(u,v)=>{
   const t=.338+(2*Math.PI-.676)*u,c=Math.cos(t),back=Math.max(0,-c),tip=Math.abs(2*u-1)**9;
   const [x,y,z]=cut((.5+t/(2*Math.PI))%1,.989-.015*v);
   const shrink=(.061+.149*back)*v;
   const lip=(.010+.017*back)*Math.sin(Math.PI*v*.72)*(1-.54*tip);
   return [x*(1-shrink),y+(lip-.0041*tip*v*v)*L,.015+(z-.015)*(1-shrink)];
  };
  surface(spine,duster?hide:kiln,collar,53,18);
  const tape=(u,v)=>{const [x,y,z]=collar(u,.831+.164*v);return [x,y+.00114*Math.sin(Math.PI*v),z];};
  surface(spine,twill,tape,52,8);stitches(spine,edge(tape,.72,55));
  // Cut an apron bib with tucked upper corners and a wider lower
  // section. Its shoulder strap and chest pocket carry the load.
  const apron=(u,v)=>{
   const q=2*u-1,w=.151-.067*v+.019*Math.sin(Math.PI*v),m=.489+.048*v;
   const crease=.0044*Math.exp(-((q+.26-.12*v)**2)/.078)*Math.sin(Math.PI*v);
   const tuck=.0014*Math.exp(-((q-.29+.12*v)**2)/.061)*Math.sin(Math.PI*v);
   return offset(m+q*w,.112+.835*v-.064*q*q*v**3,.0030+.0044*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+crease-tuck);
  };
  surface(spine,duster?hide:kiln,apron,47,37);
  for(const u of [.076,.925])stitches(spine,line(apron,u,49));
  stitches(spine,edge(apron,.956,54));
  const chestPocket=(u,v)=>{
   const q=2*u-1,[x,y,z]=apron(.135+.477*u,.373+.247*v+.044*q*q);
   const t=Math.atan2(x,z-.015),d=.0019+.0027*Math.sin(Math.PI*u)*Math.sin(.23+v*1.65);
   return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
  };
  surface(spine,hide,chestPocket,29,20);
  strip(spine,sole,edge(chestPocket,.949,39),.00173);
  for(const u of [.103,.901])stitches(spine,line(chestPocket,u,34));
  const lid=(u,v)=>{
   const [x,y,z]=chestPocket(.072+.852*u,.804+.176*v);
   const t=Math.atan2(x,z-.015),d=.00145+.0013*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
  };
  surface(spine,kiln,lid,27,13);stitches(spine,edge(lid,.151,38));
  const [px,py,pz]=lid(.52,.408);ball(spine,copper,px,py,pz+.0026,.0042,.0046,.0021);
  surface(spine,hide,harness,19,37);
  for(const u of [.125,.873])stitches(spine,line(harness,u,48));
  const buckle=(u,v)=>{
   const [x,y,z]=harness(.081+.838*u,.610+.135*v);
   return [x,y,z+.0027];
  };
  strip(spine,copper,[[0,0],[1,0],[1,1],[0,1],[0,0]].map(q=>buckle(...q)),.00182);
  strip(spine,heat,[buckle(.46,.45),buckle(.94,.45)],.00126);
  // The bib load runs over the shoulder and into a broad stitched
  // saddle at the back, where the waist adjustment can be reached.
  const saddle=(u,v)=>{
   const q=2*u-1;
   return offset(q*(.142-.034*v),.449+.36*v+.072*q*q,.0020+.0034*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
  };
  surface(spine,duster?hide:kiln,saddle,35,27);
  for(const v of [.13,.87])sew(spine,thread,edge(saddle,v,46),{pitch:.0082,length:.00241,width:.00053,lift:-.0011});
  for(const side of [-1,1]){
   const backStrap=(u,v)=>{
    const q=2*u-1,t=side*(.058+.107*v)+q*(.016+.008*(1-v));
    return offset(t,.142+.785*v+.022*q*side,.0043+.0027*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(spine,hide,backStrap,22,34);
   for(const u of [.12,.88])sew(spine,thread,line(backStrap,u,40),{pitch:.0083,length:.00243,width:.00051,lift:-.00097});
   for(const v of [.31,.695]){
    const [x,y,z]=backStrap(.56,v);ball(spine,copper,x,y,z-.0017,.00345,.00376,.0018);
   }
  }
  const brace=(u,v)=>{
   const q=2*u-1;
   return offset(.105*q,.198+(.043+.015*(1-q*q))*v+.020*Math.sin(Math.PI*u),.0026+.0013*Math.sin(Math.PI*v));
  };
  surface(spine,hide,brace,29,13);
  sew(spine,thread,edge(brace,.88,41),{pitch:.0073,length:.00241,width:.00053,lift:-.00105});
  surface(spine,hide,waist,66,12);strip(spine,sole,edge(waist,.929,65),.00179);
  for(const [i,u] of [.532,.573,.613].entries()){
   const tab=(q,v)=>{
    const [x,y,z]=offset(u+(q-.5)*.021,.049+.240*v,.0043+.0067*Math.sin(Math.PI*q));
    return [x,y,z+.0009*i];
   };
   surface(spine,hide,tab,12,19);
   const [x,y,z]=tab(.51,.667);ball(spine,copper,x,y,z+.0021,.0038,.0043,.0022);
  }
  if(!duster)for(const arm of arms){
   // A rolled forge sleeve has a turned double edge near the bicep.
   // Use the existing deforming anatomy for the rest of the shirt.
   const cuff=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),s=Math.sin(t),y=(-.167+.048*v+.006*c*v*v)*L;
    const [rx,rz,z,x]=ringAt(arm.bicep,y);
    const tuck=.0044+.0016*Math.sin(2*Math.PI*v)-.0009*Math.cos(3*t)*Math.sin(Math.PI*v);
    return [x+(rx+tuck)*s,y,z+(rz+tuck)*c];
   };
   surface(arm.arm,twill,cuff,49,22);
   const folded=(u,v)=>{
    const t=(u-.5)*2*Math.PI,[x,y,z]=cuff(u,.093+.306*v),h=.00128+.00142*Math.sin(Math.PI*v);
    return [x+h*Math.sin(t),y,z+h*Math.cos(t)];
   };
   surface(arm.arm,hide,folded,49,12);
   stitches(arm.arm,edge(folded,.792,56));
   const tape=(u,v)=>{
    const q=2*u-1,ang=.5+arm.s*.176+q*(.046-.010*v);
    const [x,y,z]=cuff(ang,.378+.576*v),t=(ang-.5)*2*Math.PI,h=.00134+.00198*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+h*Math.sin(t),y,z+h*Math.cos(t)];
   };
   surface(arm.arm,kiln,tape,18,17);stitches(arm.arm,line(tape,.80,32));
  }
  if(duster)for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.010,.012),shin=fit(l.shin,.008,.011);
   clothFrames.push(fitTrouserLeg(twill,l,L,thigh,shin));
   for(const back of [false,true]){
    const frontLength=s<0?.386:.510;
    const panel=fieldTail(L,b,l,s,back,cut,frontLength,back?.453:.501);
    const drape=(u,v)=>{
     const q=2*u-1;
     const spread=1-(back?.092:.17)*v;
     const [x,y,z]=panel(.5+(u-.5)*spread+s*.041*v*v,v);
     const fold=.0089*Math.exp(-((q+.22*s-.12*v)**2)/.157)*Math.sin(Math.PI*v);
     const tapered=.0033*Math.sin(6.7*q+3.5*v)*Math.sin(Math.PI*u)*v;
     return [x+s*.0081*v*v,y+((back?.013:.028)+.052*q*s)*v*v*L,z+(back?-1:1)*(fold+tapered)];
    };
    const cloth=follow(l.upper,s,back,back?.58:.69,thigh,true);
    const skirting=finish(back?0x5b4745:s<0?0x61463a:0x74513d,back?'wool':'hide');
    surface(cloth,skirting,drape,44,32);
    for(const u of [.087,.917])stitches(cloth,line(drape,u));
    const bind=(u,v)=>{
     const [x,y,z]=drape(u,.943+.054*v);
     return [x,y,z+(back?-1:1)*(.0012+.0013*Math.sin(Math.PI*v))];
    };
    surface(cloth,sole,bind,46,9);
    stitches(cloth,edge(bind,.72,51));
    if(!back){
     const repair=(u,v)=>{
      const q=2*u-1,m=s<0?.36:.613,arch=.159*(.63+.37*Math.sin(Math.PI*v));
      const [x,y,z]=drape(m+q*arch,.267+.61*v+.084*q*s*v);
      return [x,y,z+.0018+.0056*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
     };
     surface(cloth,finish(s<0?0x7d573e:0x915f44,'hide'),repair,30,27);
     for(const u of [.066,.929])stitches(cloth,line(repair,u,38));
     stitches(cloth,edge(repair,.905,43));
    }
   }
  }
 }else if(slot==='shoulders'){
  // One leading heat shield mounts to a quilted sleeve. The back
  // shoulder stays unarmored for reach. Narrow lames are bolted down.
  const a=arms[0],cloth=(u,v)=>{
   const q=2*u-1,t=q*(1.18-.122*v)+a.s*(.132-.215*v);
   const y=(.023-.087*v-.020*q*q+.017*q*a.s*v)*L;
   const run=Math.max(0,Math.min(.35,(.024-y/L)/.487));
   const sleeve=ownSleeve?sleevePanels(run,b,L,a,'workwear'):null;
   const [rx,rz,z,x]=sleeve?[sleeve.ux,sleeve.uz,sleeve.uc,sleeve.ux0]:ringAt(a.bicep,y);
   const stitchLift=.0019*Math.sin(Math.PI*u)*Math.sin(4.2*Math.PI*v)**2;
   const d=(sleeve?.0025:.0045)+.0027*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+stitchLift;
   const slope=sleeve?crownSlope(run,Math.sin(t)*a.s,L,true):0;
   return [x+(rx+d)*Math.sin(t),y+slope,z+(rz+d)*Math.cos(t)];
  };
  surface(a.arm,hide,cloth,42,31);
  stitches(a.arm,edge(cloth,.91,46));
  for(const u of [.12,.895])stitches(a.arm,line(cloth,u,39));
  for(const k of [0,1,2]){
   const tile=(u,v)=>{
    const q=2*u-1,span=.352-.039*k;
    const [x,y,z]=cloth(.51+q*span*Math.sin(.58+1.83*v),.080+.235*k+.315*v-.048*q*q*v);
    return [x,y,z+.0019+.0035*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.arm,k===1?hide:heat,tile,31,22);
   strip(a.arm,sole,edge(tile,.911,41),.00137);
   for(const u of [.254,.755]){
    const [x,y,z]=tile(u,.54);ball(a.arm,copper,x,y,z+.00225,.0031,.0036,.0020);
   }
  }
 }else if(slot==='pants'){
  // A shaped cloth rise closes the trousers underneath the apron.
  // Do not draw a second leather belt beneath its hardware.
  const rise=(u,v)=>{
   const t=(u-.5)*2*Math.PI,c=Math.cos(t),s=Math.sin(t);
   const y=(-.076+.102*v+.011*Math.abs(c)*(1-v))*L;
   const r=1/Math.hypot(s/(b.hip+.004+.014*v),c/(.105*b.depth+.014-.007*v));
   return [r*s,y,.013+r*c];
  };
  surface(spine,twill,rise,62,21);
  const fell=(u,v)=>{
   const [x,y,z]=rise(u,.69+.089*v),t=(u-.5)*2*Math.PI;
   return [x+.0014*Math.sin(t),y,z+.0014*Math.cos(t)];
  };
  surface(spine,sole,fell,52,8);stitches(spine,edge(fell,.512,54));
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.009,.012),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(twill,l,L,thigh,shin));
   const patch=(u,v)=>{
    const q=2*u-1,t=s*(.80+.121*v)+q*(.408+.112*v),y=(-.306+.336*v-.022*q*q)*L;
    const [rx,rz,z,x]=ringAt(thigh,y),r=.0036+.0070*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+r)*Math.sin(t),y,z+(rz+r)*Math.cos(t)];
   };
   surface(l.upper,kiln,patch,28,26);
   for(const u of [.083,.914])stitches(l.upper,line(patch,u,42));
   const knee=(u,v)=>{
    const q=2*u-1,t=q*(.80+.310*Math.sin(Math.PI*v)),y=(.024-.124*v-.019*q*q)*L;
    const [rx,rz,z,x]=ringAt(shin,y),d=.0051+.0079*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*Math.cos(t)];
   };
   surface(l.lower,hide,knee,33,20);
   stitches(l.lower,edge(knee,.899,47));
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   const fitted=wristPattern(a.forearm,L,a.s,{longSleeve:true,desert:true}),base=(u,v)=>fitted(u,.088+.724*v);
   surface(a.fore,hide,base,42,22);
   for(const v of [.113,.902])stitches(a.fore,edge(base,v,46));
   // Overlapping leather gusset on the outer forearm; the split
   // opens toward the elbow and is held shut by two actual wrap straps.
   const outer=.5+a.s*.214;
   const onCuff=(u,v,d)=>{
    const [x,y,z]=base(u,v),t=(u-.5)*2*Math.PI;
    return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
   };
   const tongue=(u,v)=>{
    const q=2*u-1,span=(.055+.079*v)*Math.sin(.95+1.45*v);
    return onCuff(outer+q*span,.141+.709*v-.066*v*q*q,
     .0018+.0039*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(a.fore,kiln,tongue,34,31);
   for(const u of [.09,.91])stitches(a.fore,line(tongue,u,41));
   for(const level of [.36,.70]){
    const strap=(u,v)=>onCuff(outer+a.s*(u-.49)*.669,level+.061*(v-.5)+.039*(u-.48),
     .0030+.0039*Math.exp(-((u-.50)**2)/.048)+.0008*Math.sin(Math.PI*v));
    surface(a.fore,hide,strap,43,7);
    for(const v of [.123,.878])stitches(a.fore,edge(strap,v,42));
    const buckle=(u,v)=>{
     const c=outer+a.s*(u-.5)*.108;
     return onCuff(c,level+(v-.5)*.094,.0076);
    };
    const loop=[[0,0],[1,0],[1,1],[0,1],[0,0]];
    strip(a.fore,copper,loop.map(([u,v])=>buckle(u,v)),.00142);
    strip(a.fore,copper,[buckle(.48,.102),buckle(.48,.885)],.00107);
   }
  }
 }else if(slot==='boots'){
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.foot,sole,[row(-.071,.049,.105,.052),row(-.060,.054,.110,.052),row(-.051,.052,.108,.052)]);
   const hideCut=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),f=Math.max(0,c);
    return [(.053-.016*v)*Math.sin(t)*(.934+.066*f)+s*.0077*f**5*(1-.55*v),-.054+.080*v+.009*c*c*v,.052+(.109-.047*v)*c];
   };
   surface(l.foot,hide,hideCut,48,27);stitches(l.foot,edge(hideCut,.094,51));
   const toe=(u,v)=>{
    const q=2*u-1,[x,y,z]=hideCut(.50+.218*q,.092+(.352-.105*q*q)*v);
    return [x,y+.0027+.0035*Math.sin(Math.PI*v),z+.0032*Math.cos(q*Math.PI*.5)];
   };
   surface(l.foot,heat,toe,37,22);
   strip(l.foot,sole,edge(toe,.91,46),.00163);
   const shaft=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.413+.179*v+.010*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),d=.0091+.0032*Math.sin(8.3*t+15.5*v)*(1-v)**2;
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*c];
   };
   surface(l.lower,kiln,shaft,48,27);
   strip(l.lower,sole,edge(shaft,.949,49),.00190);
   const closure=(u,v)=>{
    const [x,y,z]=shaft(.503+s*.132+(u-.5)*(.200-.046*v)-s*.026*v,.120+.707*v);
    return [x+s*.002,y,z+.0035+.0013*Math.sin(Math.PI*u)];
   };
   surface(l.lower,hide,closure,25,26);
   for(const u of [.108,.89])stitches(l.lower,line(closure,u));
   const [x,y,z]=closure(.54,.63);ball(l.lower,copper,x,y,z+.0024,.0041,.0045,.0022);
  }
 }
}

// Kiln master's close work jacket. Thick wool does the work; the
// heat shield is a set of three convex strips on the leather apron.
export function fitKilnmaster(slot,{spine,b,L,arms,legs,pattern,clothFrames,kit},{surface,strip,ball,material,fit:fitRings,loft,row:shapeRow,follow}){
 const wool=finish(0x554247,'wool'),leather=finish(0x37282a,'hide');
 const oxblood=finish(0x643c41,'hide'),iron=finish(0x595554,'forged');
 const patina=finish(0x995a39,'bronze'),thread=material(0xb88b68,.93);
 if(slot==='boots'){
  const welt=finish(0x3a2b2a,'hide');
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   loft(l.foot,welt,[shapeRow(-.071,.049,.102,.050),shapeRow(-.061,.053,.107,.050),shapeRow(-.052,.052,.106,.050)]);
   const vamp=(u,v,d=0)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),s=Math.sin(t),f=Math.max(0,c);
    const y=-.054+.079*v+.009*c*c*v;
    const x=(.052-.015*v+d)*s*(.95+.05*f)+side*.0069*f**5*(1-.54*v);
    return [x,y,.050+(.108-.049*v+d)*c];
   };
   const row=(f,v,n=48)=>Array.from({length:n},(_,i)=>f(i/(n-1),v));
   const stitched=(p,t)=>sew(p,thread,t,{pitch:.0077,length:.00275,width:.00054,lift:.00105});
   surface(l.foot,leather,vamp,50,31);stitched(l.foot,row(vamp,.096));
   const toe=(u,v)=>{
    const q=2*u-1,[x,y,z]=vamp(.50+.221*q,.093+(.336-.107*q*q)*v,.0016);
    return [x,y+.00115+.0030*Math.sin(Math.PI*v),z+.0019*Math.cos(q*Math.PI*.5)];
   };
   surface(l.foot,iron,toe,39,26);strip(l.foot,patina,row(toe,.884),.00146);
   const gaiter=(u,v,d=0)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),s=Math.sin(t);
    const y=(-.414+.153*v+.012*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y);
    const r=.0084+d+.0034*Math.sin(7*t+v*10)*Math.sin(Math.PI*v)*(1-.49*v);
    return [x+(rx+r)*s,y,z+(rz+r)*c];
   };
   surface(l.lower,leather,gaiter,56,28);
   clothFrames.push(fitAnkleGusset(l,leather,u=>vamp(u,.942,-.0018),u=>gaiter(u,.167,-.0018)));
   const collar=(u,v)=>gaiter(u,.889+.109*v,.0021+.00145*Math.sin(Math.PI*v));
   surface(l.lower,oxblood,collar,53,10);stitched(l.lower,row(collar,.81,57));
   const closure=(u,v)=>gaiter(.50+side*.18+(u-.5)*(.166-.046*v),.188+.642*v,.0026+.00153*Math.sin(Math.PI*u));
   surface(l.lower,oxblood,closure,29,31);
   for(const v of [.26,.71]){
    const [x,y,z]=closure(.53,v);ball(l.lower,patina,x,y,z+.00220,.0038,.0038,.0020);
   }
  }
  return;
 }
 if(slot==='shoulders'){
  const own=kit.body==='ember-smith-body-1'||kit.robe==='ember-smith-robe-1';
  for(const a of arms){
   const hot=a.s<0;
   const cap=(u,v,extra=0)=>{
    const q=2*u-1,t=q*(1.228-.172*v)+a.s*.102;
    const y=((hot?.018:.012)-(.069-(hot?0:.021))*v-.020*q*q+.011*q*a.s*v)*L;
    const run=Math.max(0,Math.min(.30,(.024-y/L)/.487));
    const cut=own?sleevePanels(run,b,L,a,'workwear'):null;
    const [rx,rz,z,x]=cut?[cut.ux,cut.uz,cut.uc,cut.ux0]:ringAt(a.bicep,y);
    const fold=.0037+extra+.0023*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    const slope=cut?crownSlope(run,Math.sin(t)*a.s,L,'workwear'):0;
    return [x+(rx+fold)*Math.sin(t),y+slope,z+(rz+fold)*Math.cos(t)];
   };
   surface(a.arm,oxblood,cap,41,27);
   const row=(m,v,n=42)=>Array.from({length:n},(_,i)=>m(i/(n-1),v));
   sew(a.arm,thread,row(cap,.905),{pitch:.0073,length:.0026,width:.00050,lift:.00110});
   if(hot)for(let k=0;k<2;k++){
    const ridge=(u,v)=>{
     const q=2*u-1,w=.335-.042*k;
     return cap(.51+q*w*Math.sin(.41+2.17*v),.103+.353*k+.420*v-.025*q*q,
      .0029+.0052*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
    };
    surface(a.arm,k===0?patina:iron,ridge,34,22);
    strip(a.arm,leather,row(ridge,.94),.00130);
    for(const u of [.141,.865]){
     const [x,y,z]=ridge(u,.53);ball(a.arm,iron,x,y,z+.00252,.00339,.00348,.00212);
    }
   }
  }
  return;
 }
 if(slot==='pants'){
  const drill=finish(0x473d41,'waxed');
  const yoke=(u,v,d=0)=>{
   const a=(u-.5)*2*Math.PI,c=Math.cos(a),s=Math.sin(a);
   const y=(-.068+.108*v+.012*c*(1-v))*L;
   const r=1/Math.hypot(s/(b.hip+.010-.011*v),c/(.105*b.depth+.018-.009*v));
   return [(r+d)*s,y,.013+(r+d)*c];
  };
  surface(spine,drill,yoke,62,25);
  const waist=(u,v)=>yoke(u,.674+.210*v,.00212+.00178*Math.sin(Math.PI*v));
  surface(spine,leather,waist,65,13);
  sew(spine,thread,Array.from({length:68},(_,i)=>waist(i/67,.834)),
   {pitch:.0088,length:.00267,width:.00052,lift:.0011});
  for(const [i,l] of legs.entries()){
   const side=i?1:-1,thigh=fitRings(l.thigh,.008,.010),shin=fitRings(l.shin,.007,.008);
   clothFrames.push(fitTrouserLeg(drill,l,L,thigh,shin,{face:oxblood,rim:leather}));
   // Tool pocket is fitted to a thigh ring; the top lip and rivet
   // stay above the bending zone while the pad flexes with it.
   const pocket=(u,v,d=0)=>{
    const q=2*u-1,t=side*(1.12-.29*v)+q*(.366+.110*v);
    const y=(-.214+.237*v-.041*q*q*(1-v))*L;
    const [rx,rz,z,x]=ringAt(thigh,y);
    const w=d+.0028+.0051*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+w)*Math.sin(t),y,z+(rz+w)*Math.cos(t)];
   };
   surface(l.upper,oxblood,pocket,39,32);
   for(const u of [.091,.907])sew(l.upper,thread,Array.from({length:42},(_,j)=>pocket(u,j/41)),
    {pitch:.0074,length:.0027,width:.00055,lift:.00109});
   const lip=(u,v)=>pocket(.063+.872*u,.847+.123*v,.0016+.00148*Math.sin(Math.PI*v));
   surface(l.upper,leather,lip,36,11);
   for(const u of [.167,.833]){
    const [x,y,z]=lip(u,.60);ball(l.upper,patina,x,y,z+.00214,.0031,.0032,.0017);
   }
  }
  return;
 }
 if(slot==='gloves'){
  for(const a of arms){
   const draft=wristPattern(a.forearm,L,a.s,{longSleeve:true,desert:true});
   const cuff=(u,v,d=0)=>{
    const t=(u-.5)*2*Math.PI,[x,y,z]=draft(u,.174+.573*v+.029*Math.cos(t)*Math.sin(Math.PI*v));
    return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
   };
   const edge=(f,v,n=46)=>Array.from({length:n},(_,i)=>f(i/(n-1),v));
   const stitches=(pts)=>sew(a.fore,thread,pts,{pitch:.0063,length:.0026,width:.00049,lift:.00110});
   surface(a.fore,leather,cuff,50,26);
   const hem=(u,v)=>cuff(u,.902+.084*v,.00122+.00162*Math.sin(Math.PI*v));
   surface(a.fore,oxblood,hem,49,8);stitches(edge(hem,.72));
   const vent=(u,v)=>{
    const q=2*u-1;
    return cuff(.49+a.s*.155+q*(.20-.043*v)*Math.sin(.48+2.24*v),.174+.632*v-.022*q*q,
     .0024+.00478*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(a.fore,patina,vent,38,31);
   strip(a.fore,iron,edge(vent,.18),.00172);
   for(const u of [.253,.746]){
    const [x,y,z]=vent(u,.57);ball(a.fore,iron,x,y,z+.00215,.0034,.0034,.0019);
   }
   const lock=(u,v)=>cuff(.506+a.s*.152+.062*u,.70+.049*v,.0062+.00102*Math.sin(Math.PI*v));
   surface(a.fore,iron,lock,20,10);stitches(edge(lock,.903,33));
  }
  return;
 }
 const duster=slot==='robe';
 const fit=fittedFieldShell(L,b,pattern,.25,{chestBridge:true});
 const around=(u,v,d=0)=>{
  const t=(u-.5)*2*Math.PI,[x,y,z]=fit(u,v);
  return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
 };
 const row=(f,v,n=46)=>Array.from({length:n},(_,i)=>f(i/(n-1),v));
 const edge=(f,u,n=43)=>Array.from({length:n},(_,i)=>f(u,i/(n-1)));
 const sewEdge=(p)=>sew(spine,thread,p,{pitch:.0076,length:.0029,width:.00059,lift:.00118});
 for(const [a,z] of [[0,.231],[.231,.5],[.5,.769],[.769,1]])surface(spine,duster?finish(0x50383e,'waxed'):wool,(u,v)=>fit(a+(z-a)*u,v),28,38);
 for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,wool,b,L,a,sleeveCuffPlan(kit.gloves),'workwear',{armholeReturn:true}));
 const stand=(u,v)=>{
  const t=.40+u*(2*Math.PI-.80),back=Math.max(0,-Math.cos(t));
  const [x,y,z]=fit((.5+t/(2*Math.PI))%1,.987-.011*v);
  const tuck=(.074+.114*back)*v;
  return [x*(1-tuck),y+(.007+.022*back)*L*Math.sin(Math.PI*v*.63),.015+(z-.015)*(1-tuck)];
 };
 surface(spine,leather,stand,53,21);sewEdge(row(stand,.90,69));
 const apron=(u,v,lift=0)=>{
  const q=2*u-1,width=.161-.076*v+.016*Math.sin(Math.PI*v);
  const press=.0062*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)
   +.0040*Math.exp(-((q+.342-.12*v)**2)/.13)*Math.sin(Math.PI*v);
  return around(.477+.065*v+q*width,.116+.786*v-.060*q*q*v,.0037+press+lift);
 };
 surface(spine,oxblood,(u,v)=>apron(u,v),48,42);
 for(const u of [.072,.919])sewEdge(edge(apron,u,49));
 const bibEdge=(u,v)=>apron(u,.922+.069*v,.00145+.00140*Math.sin(Math.PI*v));
 surface(spine,leather,bibEdge,47,10);sewEdge(row(bibEdge,.81));
 for(let k=0;k<3;k++){
  const bar=(u,v)=>{
   const q=2*u-1,w=.368-.026*k;
   return apron(.51+q*w,.414+.137*k+.096*v-.037*q*q,
    .0042+.0045*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
  };
  surface(spine,k===2?patina:iron,bar,41,19);
  strip(spine,leather,row(bar,.14),.00147);
  for(const u of [.112,.874]){
   const [x,y,z]=bar(u,.63);ball(spine,patina,x,y,z+.00206,.0038,.0041,.0024);
  }
 }
 // The fitted low belt carries both crossed back straps. Their lower
 // ends stop below the visible fold rather than above it.
 const cinch=(u,v)=>around(u,.087+.076*v+.009*Math.cos(2*Math.PI*u),.0063+.0021*Math.sin(Math.PI*v));
 surface(spine,leather,cinch,70,12);sewEdge(row(cinch,.84,74));
 const buckle=(u,v)=>{
  const [x,y,z]=cinch(.61+.065*u,.13+.68*v);
  return [x,y,z+.00119+.00167*Math.sin(Math.PI*v)];
 };
 surface(spine,iron,buckle,22,13);
 for(const v of [.15,.85])strip(spine,patina,row(buckle,v,24),.00116);
 for(const side of [-1,1]){
  const belt=(u,v)=>around((1+side*(.158-.284*v)+(u-.5)*.037+1)%1,
   .148+.814*v,.0034+.0023*Math.sin(Math.PI*u)+(side>0?.004*Math.exp(-((v-.56)**2)/.023):0));
  surface(spine,oxblood,belt,23,47);
  for(const u of [.091,.903])sewEdge(edge(belt,u,51));
 }
 if(duster){
  const skirt=finish(0x51323a,'waxed'),knee=finish(0x493b3d,'linen');
  for(const [i,l] of legs.entries()){
   const side=i?1:-1,thigh=fitRings(l.thigh,.008,.010),shin=fitRings(l.shin,.007,.008);
   clothFrames.push(fitTrouserLeg(knee,l,L,thigh,shin,{face:leather,rim:oxblood}));
   for(const rear of [false,true]){
    const draft=fieldTail(L,b,l,side,rear,fit,side<0?.419:.442,rear?.514:.562);
    const cut=(u,v)=>{
     const q=2*u-1;
     const [x,y,z]=draft(.5+(u-.5)*(1-.149*v),v);
     const pleat=.0061*Math.sin(7.8*u+3.1*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     const ease=(rear?.003:.011)*Math.sin(Math.PI*v*.83)*Math.exp(-((q+.22*side)**2)/.54);
     return [x+.0072*side*v*v,y+(.014+.039*q*q-.022*q*side)*v*v*L,
      z+(rear?-1:1)*(pleat+ease)];
    };
    const p=follow(l.upper,side,rear,rear?.64:.75,thigh);
    surface(p,skirt,cut,53,41);
    const selvedge=(u,v)=>{
     const [x,y,z]=cut(u,.931+.061*v);
     return [x,y,z+(rear?-1:1)*(.00245+.00143*Math.sin(Math.PI*v))];
    };
    surface(p,leather,selvedge,50,11);
    sew(p,thread,row(selvedge,.785,61),{pitch:.0081,length:.00271,width:.00055,lift:.00121});
    if(!rear&&side<0){
     const pocket=(u,v)=>{
      const q=2*u-1,[x,y,z]=cut(.427+q*(.183+.048*v),.229+.314*v+.050*q*q);
      return [x,y,z+.0031+.0051*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
     };
     surface(p,oxblood,pocket,30,24);
     for(const u of [.084,.919])sew(p,thread,edge(pocket,u,35),{pitch:.0079,length:.00263,width:.00051,lift:.00117});
     const mouth=(u,v)=>{
      const [x,y,z]=pocket(.067+.862*u,.841+.133*v);
      return [x,y,z+.00131+.00191*Math.sin(Math.PI*v)];
     };
     surface(p,leather,mouth,28,10);
     sew(p,thread,row(mouth,.82,45),{pitch:.0071,length:.00236,width:.00055,lift:.00113});
    }
   }
  }
 }

}
