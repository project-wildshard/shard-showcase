// Inkpetal: a crossed silk dance jacket anchored to the fitted torso and
// four independently leg-following skirt gores. No painted-on neckline.
import {fitKeelCoat,KEEL_COAT,KEEL_LINEN} from './nari-keelcoat.mjs';
import {fitWickerCoat,WICKER_COAT,WICKER_UNDER} from './nari-wicker-coat.mjs';
import {fitAutumnDress,AUTUMN_DRESS,AUTUMN_SILK} from './nari-autumn-dress.mjs';
import {fitCairncoat,CAIRNCOAT,CAIRN_WOOL} from './nari-cairncoat.mjs';
import {fitNariEmbassy,NARI_EMBASSY,EMBASSY_NAVY} from './nari-embassy.mjs';
import {finish} from './garment-finish.mjs';
import {ringAt} from './garment-cuff.mjs';
import {fittedFieldShell} from './fitted-field-shell.mjs';
import {inkpetalClearance} from './nari-cloth-clearance.mjs';
import {inkpetalGore} from './nari-cloth-motion.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {fitTailoredSleeve,sleeveCuffPlan} from './tailored-sleeve.mjs';
const S=Math.sin,C=Math.cos,P=Math.PI,T=2*P,mix=(a,b,t)=>a+(b-a)*t;
export function inkpetal({spine,b,L,arms,legs,kit,pattern,clothFrames},{surface,strip,ball,fit,follow}){
 const keel=kit.robe===KEEL_COAT;
 const wicker=kit.robe===WICKER_COAT;
 const autumn=kit.robe===AUTUMN_DRESS;
 const cairn=kit.robe===CAIRNCOAT;
 const embassy=kit.robe===NARI_EMBASSY;
 const rider=kit.robe==='frost-shepherd-riding-tunic';
 const travel=keel||wicker||autumn||cairn||embassy||rider||kit.robe==='frost-shepherd-travel-silk';
 const nari=b.label?.startsWith('Nari ·');
 const silk=finish(keel?KEEL_LINEN:wicker?WICKER_UNDER:autumn?AUTUMN_SILK:cairn?CAIRN_WOOL:embassy?EMBASSY_NAVY:rider?0x492b3f:travel?0x2e5a54:0x553448,rider||embassy||cairn?'linen':'silk'),rose=finish(rider?0x503141:travel?0x416e62:0x6e3a52,rider||embassy||cairn?'linen':'silk'),wine=finish(keel?KEEL_LINEN:wicker?WICKER_UNDER:autumn?AUTUMN_SILK:cairn?CAIRN_WOOL:embassy?EMBASSY_NAVY:rider?0x432638:travel?0x2b605b:0x442c40,rider||embassy||cairn?'linen':travel?'silk':'velvet'),ink=finish(rider?0x2b2a2a:travel?0x283e3b:0x332939,'wool'),gold=finish(0xb19063,'bronze'),copper=finish(0x98736c,'silk');
 // Sanded outer silk: soft broad highlight under a key, not glossy
 // plastic. Matte velvet and low-luster metallic thread stay distinct.
 silk.roughness=.716;silk.sheen=.075;silk.specularIntensity=.29;
 rose.roughness=.77;rose.sheen=.105;rose.specularIntensity=.28;
 gold.roughness=.66;gold.metalness=.36;
 const fibre=finish(0xa98069,'linen'),purl=finish(0x5e3b53,'linen');
 const shell=fittedFieldShell(L,b,pattern,.11,{chestBridge:true});
 const panel=(p,m,name,fn,wide=64,high=32)=>{let obj=surface(p,m,fn,wide,high);obj.name='Inkpetal / '+name;return obj;};
 const braid=(p,m,fn,w=.0011,n=58)=>strip(p,m,Array.from({length:n},(_,i)=>fn(i/(n-1))),w);
 const at=(u,v,d=0)=>{const a=(u-.5)*T,[x,y,z]=shell(u,.02+.95*v);
  // Shorten the outward fold at the arm seam, while retaining positive
  // ease at the upper outer chest and underarm.
  const shoulder=(nari?.0168:.0132)*Math.max(0,(v-.55)/.45)*Math.abs(S(a))**2;
  const smoothFront=((travel?.012:.0092)*Math.exp(-(((v-.66)/.112)**2))+.0037*Math.exp(-(((v-.78)/.12)**2)))*Math.max(0,C(a))**1.55;
  const cant=Math.max(0,C(a))**2.3;
  const support=travel?(.0072*Math.exp(-(((v-.618)/.090)**2))+.0034*Math.exp(-(((v-.510)/.12)**2)))*cant:0;
  const relief=.0038*S(P*v)**2+shoulder-smoothFront-support;
  return [x+(d-relief)*S(a),y,z+(d-relief)*C(a)];};
 const shellHem=u=>.392+.011*S((u-.5)*T);
 const armCut=u=>{const a=(u-.5)*T,c=C(a);return .877-.122*Math.abs(S(a))**2+.041*Math.max(0,c);};
 panel(spine,silk,'fitted cropped wrap',(u,v)=>at(u,mix(shellHem(u),nari?armCut(u):1.,v)),82,44);
 if(nari){
  // Lay the upper bias panel in the same velvet as the body-bound sleeves.
  // The material break stays below the moving shoulder rather than tracing
  // every underlying triangle intersection across the silk.
  const shoulderPanel=(u,v,d=0)=>at(u,mix(armCut(u)-.008,1.,v),d+.0009);
  panel(spine,wine,'continuous shoulder facing',shoulderPanel,92,31);
  braid(spine,purl,u=>shoulderPanel(u,.061,.0011),.00083,90);
 }
 if(!nari&&!wicker&&!keel)for(const arm of arms)clothFrames.push(fitTailoredSleeve(spine,wine,b,L,arm,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:false,compression:true}));
 const collar=(u,v,d=0)=>{const a=(u-.5)*T,[x,y,z]=at(u,1,.001),front=Math.max(0,C(a)),k=S(P*v);
  const ease=nari?.0034:.006;
  const y0=nari?y-.0056*Math.abs(S(a))**2.25:y;
  return [mix(x,.049*S(a),v)+(ease*k+d)*S(a),mix(y0,(.362-.025*front)*L,v)+k*.002,mix(z,.012+.050*C(a),v)+(ease*k+d)*C(a)];};
 if(keel){fitKeelCoat({spine,b,L,legs,clothFrames,at,collar,panel,braid,fit,ball});return;}
 if(wicker){fitWickerCoat({spine,b,L,legs,clothFrames,at,collar,panel,braid,fit,ball});return;}
 if(autumn){fitAutumnDress({spine,b,L,legs,clothFrames,at,collar,panel,braid,fit,ball});return;}
 if(cairn){fitCairncoat({spine,b,L,legs,clothFrames,at,collar,panel,braid,fit,follow,ball});return;}
 if(embassy){fitNariEmbassy({spine,b,L,legs,clothFrames,at,collar,panel,braid,fit,follow,ball});return;}
 panel(spine,silk,'turned collar',collar);
 panel(spine,wine,'bound collar',(u,v)=>collar(u,.86+.125*v,.0019),74,9);
 braid(spine,copper,u=>collar(u,.938,.0021),.0007,82);
 if(rider){
  const cream=finish(0xbaa78a,'linen'),seam=finish(0xa27c74,'linen');
  const modesty=(u,v)=>{
   const angle=(u-.5)*T,[x,y,z]=at(u,.399,.0025);
   const [bx,by,bz]=at(u,.140,.0085);
   const fall=Math.sin(Math.PI*v)**2*.0025;
   return [mix(x,bx,v)+S(angle)*fall,mix(y,by,v),mix(z,bz,v)+C(angle)*fall];
  };
  panel(spine,wine,'continuous light undershirt tucked into trousers',modesty,84,30);
  for(const arm of arms){
   const cuff=(u,v,d=0)=>{
    const t=(u-.5)*T,st=S(t),ct=C(t);
    const y=(-.207+.040*v+.0045*st*st)*L;
    const [rx,rz,z,x]=ringAt(arm.forearm,y);
    const lift=.0053+.0017*S(P*v)+d;
    return [x+(rx+lift)*st,y,z+(rz+lift)*ct];
   };
   panel(arm.fore,cream,'turned linen cuff',cuff,54,17);
   braid(arm.fore,cream,u=>cuff(u,.085,.0008),.00062,62);
   braid(arm.fore,seam,u=>cuff(u,.79,.0009),.00048,62);
  }
  const placket=(u,v,d=0)=>at(.529+.042*S(v*P*.75)+(u-.5)*(.044+.006*v),.391+.524*v,.0049+d);
  panel(spine,wine,'diagonal closure placket',placket,21,40);
  for(const u of [.14,.86])braid(spine,seam,v=>placket(u,v,.00115),.00065,45);
  for(let i=0;i<4;i++){
   const q=.30+i*.166;
   const tab=(u,v,d=0)=>at(.510+.042*S(q*P*.75)+.067*u,.391+.524*q+(v-.5)*(.032-.011*u),.0073+d);
   panel(spine,wine,'toggle tab',tab,19,8);
   braid(spine,seam,u=>tab(u,.81,.0011),.00055,24);
   const [x,y,z]=tab(.79,.51,.0027);
   ball(spine,gold,x,y,z,.0047,.00245,.00245);
  }
  const belt=(u,v,d=0)=>at(u,.335+.114*v,.0071+d);
  panel(spine,wine,'waist stay',belt,84,12);
  braid(spine,seam,u=>belt(u,.72,.00103),.00065,84);
  for(const [i,leg] of legs.entries()){
   const side=i?1:-1,th=fit(leg.thigh,.0035,.004),sh=fit(leg.shin,.0035,.004);
   clothFrames.push(fitTrouserLeg(ink,leg,L,th,sh));
   for(const rear of [false,true]){
    const mount=follow(leg.upper,side,rear,.39,th,'riding');
    const tail=(u,v,d=0)=>{
     const gap=(.018+.038*v*v),a=(side*(.78+gap)+(2*u-1)*(.685-.037*v));
     const t=rear?P-a:a,angle=((.5+t/T)%1+1)%1,st=S(t),ct=C(t);
     const [x,y,z]=belt(angle,.57,.001);
     const drape=.009*S(P*v)*S(u*P)+.0043*S(11*u+.57*side)*S(P*v)**2;
     const fx=(b.hip+.025+.014*v+d+drape)*st, fz=(.141+.036*(rear?1:.31)+d+drape)*ct;
     return [mix(x,fx,v**.81)-leg.upper.position.x,y-(.231+.059*rear+.035*S(P*u))*v*L-leg.upper.position.y,mix(z,fz,v**.81)];
    };
    panel(mount,rear?rose:silk,'riding split skirt',tail,52,42);
    panel(mount,wine,'tunic hem facing',(u,v)=>tail(u,.926+.073*v,.00165),52,8);
    braid(mount,seam,u=>tail(u,.952,.0022),.00074,58);
   }
  }
  return;
 }
 if(travel){
  // The short double-vent hem starts at a fitted waist. Two side vents
  // overlap at their tops and open at the natural hip crease.
  for(const half of [0,1]){
   const vent=(u,v,d=0)=>{
    const inset=.022*v*v,angle=(half===0?mix(.25+inset,.75-inset,u):mix(.75+inset,1.25-inset,u))%1;
    const t=(angle-.5)*T,[x,y,z]=at(angle,shellHem(angle),.0022);
    const q=at(angle,.283,.0085),edge=Math.sin(Math.PI*u);
    const fold=Math.sin(Math.PI*v)**1.27;
    const ease=.0048*v*v+.0035*Math.sin(2*Math.PI*u+.42)*fold+.0019*Math.sin(7*Math.PI*u-1.2*v)*fold*edge;
    return [mix(x,q[0],v)+S(t)*(ease+d),y-(.104+.037*(1-edge)+.012*Math.sin(2.4*Math.PI*u))*v*L,mix(z,q[2],v)+C(t)*(ease+d)];
   };
   panel(spine,half===0?silk:rose,'double-vent short peplum',vent,65,26);
   panel(spine,wine,'folded silk hem',(u,v)=>vent(u,.89+.11*v,.00115),65,7);
   braid(spine,copper,u=>vent(u,.915,.002),.00072,78);
   for(const u of [.014,.986])braid(spine,copper,v=>vent(u,v,.00170),.00075,27);
  }
  for(const side of [-1,1]){
   const dart=(u,v,d=0)=>at(.5+side*(.084+.055*v-.014*S(P*v))+(u-.5)*(.018+.012*S(P*v)),.400+.393*v,
     .00270+d+.00085*Math.sin(P*u)*Math.sin(P*v));
   braid(spine,rose,v=>dart(side<0?.31:.69,v,.0009),.00059,52);
  }
  const facing=(u,v,d=0)=>at(.497+.039*v-.011*S(P*v)+(u-.5)*(.036+.013*S(P*v)),.398+.470*v,.00450+d);
  panel(spine,wine,'turned waistcoat facing',facing,16,36);
  braid(spine,copper,v=>facing(.16,v,.00073),.00061,44);
  for(let i=0;i<4;i++){
   const [x,y,z]=facing(.50,.21+.17*i,.00152);
   ball(spine,gold,x,y,z,.0029,.0031,.00145);
  }
  for(const leg of legs){
   const th=fit(leg.thigh,.0035,.004),sh=fit(leg.shin,.0035,.004);
   clothFrames.push(fitTrouserLeg(ink,nari&&kit.boots==='cinder-witch-boots-1'?{...leg,boot:'inkpetal-wrap-boot'}:leg,L,th,sh));
  }
  return;
 }
 // The waist wrap is an unbroken closure. Two narrow facings follow the
 // cut from the base of the neck, and overlap only at their natural finish.
 if(!travel)for(const i of [0,1]){
  const side=i?1:-1,end=i?.434:.655,lo=i?-.084:-.010;
  const across=(u,v)=>.50+side*mix(.094,lo,v)+(u-.5)*(.047-.023*v);
  const lap=(u,v,d=0)=>at(across(u,v),mix(1,end,v),.0032+.0013*i+d);
  const upper=(u,v,d=0)=>collar(across(u,0),1-v,.002+.0012*v+d);
  panel(spine,i?wine:rose,'inner lapel return',upper,16,21);
  panel(spine,i?wine:rose,'bias-cut overlapping lapel',lap,19,45);
  braid(spine,i?copper:silk,v=>lap(.91,v,.0010),.00080);
 }
 const sash=(u,v,d=0)=>at(u,shellHem(u)-.016+.075*v,.0027+.0011*S(P*v)+d);
 panel(spine,wine,'continuous waist belt',sash,88,14);
 for(const v of [.18,.82])braid(spine,copper,u=>sash(u,v,.0008),.00072,90);
 const [bx,by,bz]=sash(.590,.62,.004);ball(spine,gold,bx,by,bz,.0078,.0101,.0026);
 const rfn=(u,v)=>[bx+.018*S(v*4.8)+.007*(2*u-1)*(1-.35*v),by-v*.143-.006*u*v,bz+.009*S(v*P)+.027*v];
 panel(spine,wine,'narrow ribbon tie',rfn,5,24);braid(spine,copper,v=>rfn(.96,v),.00065,27);
 // One skirt yoke comes from under the belt; it shares the skirt colour
 // and has its own fitted hip shape instead of a projecting layer.
 const apron=(u,v,d=0)=>{const a=(u-.5)*T,cs=C(a),sn=S(a),[x,y,z]=sash(u,.118,-.0017);
  const fold=.0025*S(13*a+.46*v)*v*(1-.70*v),hem=(-.120+.014*S(2*a+.32)+.009*C(a))*L;
  const rear=Math.max(0,-cs),rake=1-(1-v)**2.72;
  const f=mix(S(v*P*.5),rake,.83*rear),flat=1/Math.hypot(sn/(b.hip+.013+.006*rear),cs/(.131+.038*rear));
  const bias=.006*S(P*v)**1.19*rear*(.45+.55*Math.abs(sn));
  // Sash vertices are not radially distributed: preserve both measured
  // coordinates at the seam, then bias into the actual cloth drape.
  const rad=flat+fold+bias;
  return [mix(x,rad*sn,f)+d*sn,mix(y,hem,v),mix(z,.015+rad*cs,f)+d*cs];};
 const yoke=panel(spine,rose,'bias-cut hip yoke',apron,102,30);
 clothFrames.push(inkpetalClearance(yoke,legs,L,{yoke:true}));

 for(const [i,leg] of legs.entries()){
  const side=i?1:-1,th=fit(leg.thigh,.003,.004),sh=fit(leg.shin,.003,.004);
  const under=nari&&kit.boots==='cinder-witch-boots-1'?{...leg,boot:'inkpetal-wrap-boot'}:leg;
  clothFrames.push(fitTrouserLeg(ink,under,L,th,sh));
  for(const rear of [false,true]){
   const rig=follow(leg.upper,side,rear,.49,th,'inkpetal');
   const skirt=(u,v,d=0)=>{const q=inkpetalGore({u,v,side,rear,L,b,anchor:apron,d});
    return [q[0]-leg.upper.position.x,q[1]+.004*L-leg.upper.position.y,q[2]];};
   panel(rig,rear?wine:rose,'bias-cut petal skirt',skirt,61,55);
   const hem=(u,v)=>skirt(u,.874+.116*v,.0015);panel(rig,purl,'turned hem facing',hem,61,10);
   // Two satin yarns interlace on the fold rather than using metal edging.
   for(const [j,thread] of [[0,fibre],[1,copper]]){
    braid(rig,thread,u=>skirt(u,.901+.020*j+.007*S(u*T*19+j*P),.00205),.00059,126);
   }
   if(!rear){
    // Grace note echoes the watercourse of the Maegu fan. Stem and short
    // leaf barbs are sewn into the same cloth and deform with the gore.
    const u0=.67,uRun=.130;
    const stem=t=>[u0+uRun*S(t*P*.72),.506+.31*t];
    braid(rig,fibre,t=>skirt(...stem(t),.0018),.00067,50);
    for(let k=0;k<5;k++){
     const [a,z]=stem(.13+.179*k);
     const s=k%2?1:-1;
     panel(rig,k%2?copper:fibre,'embroidered reed',(u,v)=>skirt(a+s*.065*v+.007*S(P*v)*(2*u-1),z-.037*v+.008*S(P*v)*(2*u-1),.0018),6,14);
    }
   }
   clothFrames.push(inkpetalClearance(rig,legs,L));
  }
 }
}
