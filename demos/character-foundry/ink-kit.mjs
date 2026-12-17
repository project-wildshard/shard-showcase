import * as T from 'three';
import {hangRainYoke} from './panel-hang.mjs';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {ringAt,wristPattern} from './garment-cuff.mjs';
import {sew} from './sewn-stitch.mjs';
import {flexPocket} from './panel-hang.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {crownSlope,fitTailoredSleeve,sleeveCuffPlan,sleevePanels} from './tailored-sleeve.mjs';

export function fitInk(slot,rig,draw){
 const {spine,b,L,trunk,arms,legs,kit,pattern,clothFrames}=rig,{loft,row,fit,surface,strip,ball,material,follow}=draw;
 const drill=finish(0x585b4c,'linen'),canvas=finish(0x807f67,'linen'),ink=finish(0x33444b,'linen');
 const trim=finish(0x39362f,'hide'),suede=finish(0x716249,'hide'),copper=material(0xb39763,.55,.35);
 const paper=material(0xd1ba87,.92),rubber=material(0x342f2b,.92);
 const across=(shape,v,n=23)=>Array.from({length:n},(_,k)=>shape(k/(n-1),v));
 function chartCase(parent,x,y,z,lean){
  const pack=new T.Group();pack.position.set(x,y,z);pack.rotation.z=lean;parent.add(pack);
  const tube=(u,v,d=0)=>{
   const t=(u-.5)*2*Math.PI,c=Math.cos(t),r=.019+.0042*Math.sin(Math.PI*v)**.49;
   const waist=.0014*Math.sin(7.3*t+2.2*v)*Math.sin(Math.PI*v)**2;
   return [(r+waist+d)*Math.sin(t),-.104+.184*v,.002+(.022+.0047*Math.sin(Math.PI*v)+waist+d)*c];
  };
  surface(pack,finish(0x78694d,'waxed'),tube,49,34);
  for(const v of [.049,.931]){
   const cap=(u,k)=>tube(u,v+(k-.5)*.069,.0012+.0031*Math.sin(Math.PI*k));
   surface(pack,suede,cap,48,9);
   sew(pack,canvas,across(cap,.61,46),{pitch:.0067,length:.0021,width:.00050,lift:.00093});
  }
  const seam=(v)=>tube(.12,v,.00137);
  sew(pack,trim,Array.from({length:44},(_,i)=>seam(i/43)),{pitch:.0060,length:.0021,width:.00059,lift:.00089});
  loft(pack,trim,[row(.073,.021,.023),row(.079,.022,.023),row(.085,.021,.023)]);
  loft(pack,paper,[row(.080,.019,.019),row(.097,.018,.019),row(.101,.017,.018)]);
  const rim=(u,v)=>{
   const a=(u-.5)*2*Math.PI,r=(.0165+.0018*Math.sin(9*a))*v;
   return [r*Math.sin(a),.101+.0018*(1-v)+.0013*Math.sin(3*a)*v,r*Math.cos(a)];
  };
  surface(pack,paper,rim,42,13);
  for(const v of [.48,.70,.90])strip(pack,material(0x937e59,.90),across(rim,v,29),.00055);
  pack.userData.tube=tube;
  return pack;
 }
 const thread=material(0xb2a079,.88);
 const line=(f,u,n=35)=>Array.from({length:n},(_,i)=>f(u,i/(n-1)));
 const stitch=(parent,points)=>sew(parent,thread,points,{pitch:.0086,length:.0027,width:.00051,lift:.00110});
 const shell=fittedFieldShell(L,b,pattern,.25,{chestBridge:true});
 const lightShirt=kit.body==='ink-cartographer-body-0';
 const ownSleeve=kit.body==='ink-cartographer-body-0'||kit.robe==='ink-cartographer-robe-0';
 if(slot==='body'||slot==='robe')for(const a of arms){
  const m=slot==='robe'?finish(0x3d5157,'waxed'):drill;
  clothFrames.push(fitTailoredSleeve(spine,m,b,L,a,sleeveCuffPlan(kit.gloves),lightShirt?'fitted-linen':true,{armholeReturn:true}));
 }
 const at=(u,v,d=0,cut=shell)=>{
  const t=(u-.5)*Math.PI*2,[x,y,z]=cut(u,v);
  return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
 };
 const shirt=(m,cut=shell)=>{for(const [a,z] of [[0,.246],[.246,.50],[.50,.754],[.754,1]])surface(spine,m,(u,v)=>cut(a+(z-a)*u,v),24,35);};
 if(slot==='body'){
  const linen=finish(0x666850,'linen'),drab=finish(0x535948,'linen'),parchment=finish(0x867d5f,'linen');
  shirt(linen);
  // Woven side pieces steepen into the waist and let the vest sit
  // close over the short jacket. The shoulders keep their drape.
  for(const side of [-1,1]){
   const cutPanel=(u,v)=>{
    const q=2*u-1,m=.5+side*(.198+.052*v);
    const w=.091-.024*Math.sin(Math.PI*v);
    return at(m+q*w,.099+.799*v+.048*q*side*v,
     .0022+.0045*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(spine,drab,cutPanel,34,36);
   for(const u of [.088,.915])stitch(spine,line(cutPanel,u,42));
  }
  const shoulderSeam=(u,v)=>{
   const q=2*u-1,t=(1+q*(.223+.020*v))%1;
   return at(t,.643+.331*v+.095*q*q*(1-v),.0031+.0026*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
  };
  surface(spine,parchment,shoulderSeam,49,23);
  stitch(spine,across(shoulderSeam,.091,58));
  // Travel vest neckline: bound stand collar split at the top button,
  // with a soft rear roll to keep the shoulder strap off the neck.
  const stand=(u,v)=>{
   const t=.225+u*(2*Math.PI-.45),back=Math.max(0,-Math.cos(t));
   const [x,y,z]=shell((.5+t/(2*Math.PI))%1,.985-.007*v);
   const taper=(.048+.153*back)*v;
   return [x*(1-taper),y+(.011+.026*back)*v*L,.015+(z-.015)*(1-taper)];
  };
  surface(spine,ink,stand,54,15);
  stitch(spine,across(stand,.884,54));
  for(const u of [.026,.974])strip(spine,trim,line(stand,u,20),.00136);
  const closure=(u,v)=>at(.50+(u-.5)*(.058+.012*v)+.011*Math.sin(Math.PI*v),.107+.838*v,
   .0034+.0032*Math.sin(Math.PI*u));
  surface(spine,ink,closure,20,32);
  stitch(spine,line(closure,.83,43));
  for(const v of [.18,.32,.47,.61,.76,.87]){
   const [x,y,z]=closure(.52,v);ball(spine,copper,x,y,z+.0025,.0044,.0047,.0024);
  }
  // Two slim, sewn map pockets are built into the garment rather
  // than attached as four identical floating bags on the front.
  for(const side of [-1,1]){
   const cabinet=(u,v,lift=0)=>{
    const q=2*u-1;
    const arc=.50+side*(.132+.051*v)+q*(.051+.021*v);
    const drape=.0042*Math.sin(Math.PI*u)*Math.sin(.23+2.29*v);
    return at(arc,.217+.276*v+.049*q*side,.0027+lift+drape);
   };
   surface(spine,drill,(u,v)=>cabinet(u,v),29,28);
   for(const u of [.087,.917])stitch(spine,line(cabinet,u,37));
   const slotMouth=(u,v)=>cabinet(.047+.906*u,.823+.116*v+.023*Math.sin(Math.PI*u),.0016+.00125*Math.sin(Math.PI*v));
   surface(spine,trim,slotMouth,32,11);
   stitch(spine,across(slotMouth,.79,49));
   if(side>0){
    const paperTab=(u,v)=>{
     const [x,y,z]=cabinet(.271+.301*u,.858+.123*v,.0021);
     return [x,y+.009*v-.0014*Math.sin(Math.PI*u)*v,z+.0018*Math.sin(Math.PI*u)];
    };
    surface(spine,paper,paperTab,15,10);
    const fold=(u,v)=>paperTab(.006+.988*u,.88+.116*v);
    strip(spine,copper,across(fold,.402,23),.00058);
   }
  }
  const sling=(u,v)=>at(.382+.230*v+.023*Math.sin(Math.PI*v)+(u-.50)*.021,
   .217+.732*v,.0050+.0054*Math.sin(Math.PI*v)+.0021*Math.sin(Math.PI*u));
  surface(spine,trim,sling,14,30);
  stitch(spine,line(sling,.86,41));
  const [x,y,z]=sling(.51,.69);ball(spine,copper,x,y,z+.004,.008,.0107,.0033);
  const belt=(u,v)=>at(u,.057+.082*v,.0039+.0027*Math.sin(Math.PI*v));
  surface(spine,trim,belt,66,11);strip(spine,suede,across(belt,.86,55),.00180);
 }else if(slot==='shoulders'){
  const a=arms[0],patch=(u,v)=>{
   const q=2*u-1,t=q*(1.167-.133*v)+a.s*(.142-.193*v);
   const y=(.019-.077*v-.020*q*q+.013*q*a.s*v)*L;
   const run=Math.max(0,Math.min(.42,(.024-y/L)/.487));
   const sleeve=ownSleeve?sleevePanels(run,b,L,a,lightShirt?'fitted-linen':true):null;
   const [rx,rz,z,x]=sleeve?[sleeve.ux,sleeve.uz,sleeve.uc,sleeve.ux0]:ringAt(a.bicep,y);
   const ease=(ownSleeve?.0021:.0042)+.0031*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   const slope=sleeve?crownSlope(run,Math.sin(t)*a.s,L,true):0;
   return [x+(rx+ease)*Math.sin(t),y+slope,z+(rz+ease)*Math.cos(t)];
  };
  surface(a.arm,suede,patch,41,29);stitch(a.arm,across(patch,.914,48));
  const keeper=(u,v)=>{
   const q=2*u-1,[x,y,z]=patch(.48+q*(.303-.037*v),.20+.609*v+.058*q*v);
   return [x,y,z+.0021+.0024*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
  };
  surface(a.arm,trim,keeper,29,22);
  for(const u of [.112,.889])stitch(a.arm,line(keeper,u,34));
  const [kx,ky,kz]=keeper(.55,.57);
  ball(a.arm,copper,kx,ky,kz+.00258,.0041,.0041,.0022);
  // The chart tube sits on a broad leather saddle sewn to its
  // diagonal carrier. Narrow stays actually meet both tube bands.
  const backStrap=(u,v)=>at(.037+.138*v+(u-.5)*(.013+.017*Math.sin(Math.PI*v)**.65),.887-.631*v,.0044+.0033*Math.sin(Math.PI*u));
  surface(spine,trim,backStrap,21,37);
  for(const u of [.126,.874])stitch(spine,line(backStrap,u,43));
  const [x,y,z]=backStrap(.53,.419);
  const pack=chartCase(spine,x-.001,y-.019*L,z-.016,-.372);
  pack.updateMatrix();
  for(const [tBand,sBand] of [[.288,.510],[.742,.246]]){
   // Cut the leather around the case. The two sewn ends bridge
   // separately to the actual carrier instead of stopping in air.
   const cuff=(u,v)=>pack.userData.tube(u,tBand+(v-.5)*.073,.0018+.0015*Math.sin(Math.PI*v));
   surface(pack,trim,cuff,43,10);
   stitch(pack,across(cuff,.825,49));
   for(const [u,sign] of [[.196,-1],[.804,1]]){
    const bridge=(a,v)=>{
     const point=new T.Vector3(...cuff(u+(a-.5)*.072,.48)).applyMatrix4(pack.matrix);
     const [bx,by,bz]=backStrap(.5+sign*.12+(a-.5)*.399,sBand+(v-.5)*.03);
     const t=v*v*(3-2*v);
     return [point.x+(bx-point.x)*t,point.y+(by-point.y)*t,point.z+(bz-point.z)*t-.0024*Math.sin(Math.PI*v)];
    };
    surface(spine,suede,bridge,17,14);
    stitch(spine,across(bridge,.91,29));
   }
  }

 }else if(slot==='pants'){
  const twill=finish(0x535945,'linen'),patch=finish(0x696b52,'linen');
  // Shaped textile rise fits underneath the travelling vest; no
  // additional leather cylinder is needed at the overlap.
  const top=(u,v)=>{
   const t=(u-.5)*Math.PI*2,c=Math.cos(t),s=Math.sin(t);
   const y=(-.073+.101*v+.013*c*c*(1-v))*L;
   const r=1/Math.hypot(s/(b.hip+.006+.012*v),c/(.104*b.depth+.016-.007*v));
   return [s*r,y,.014+c*r];
  };
  surface(spine,twill,top,60,21);
  const tape=(u,v)=>{
   const [x,y,z]=top(u,.791+.208*v),t=(u-.5)*Math.PI*2;
   return [x+.00143*Math.sin(t),y,z+.00143*Math.cos(t)];
  };
  surface(spine,drill,tape,64,8);stitch(spine,across(tape,.618,63));
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   const thigh=fit(l.thigh,.010,.012),shin=kit?.boots==='ink-cartographer-boots-0'?[
    row(-.397*L,.039,.045,.003),row(-.325*L,.043,.051,.002),row(-.259*L,.050,.060),
    row(-.165*L,.058,.072),row(.012*L,b.leg*.57,.064,.013)
   ]:fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(twill,l,L,thigh,shin));
   const seat=(u,v)=>{
    const q=2*u-1,a=side*.83+q*(.43+.10*v),y=(-.304+.322*v-.021*q*q)*L;
    const [rx,rz,z,x]=ringAt(thigh,y),d=.0036+.0056*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+d)*Math.sin(a),y,z+(rz+d)*Math.cos(a)];
   };
   surface(l.upper,patch,seat,37,21);
   for(const u of [.07,.91])strip(l.upper,trim,Array.from({length:21},(_,j)=>seat(u,j/20)),.0019);
   for(const v of [.079,.92])strip(l.upper,canvas,across(seat,v),.0018);
   if(side>0){
    // A folding-map slip lies along the thigh with a cloth bellows.
    // Its soft center flexes, but stitches keep the mouth at the seam.
    const mapSleeve=new T.Group();mapSleeve.name='sewn thigh map slip';l.upper.add(mapSleeve);
    const bag=(u,v,d=0)=>{
     const q=2*u-1,t=.62+q*(.341-.045*Math.abs(2*v-1)),y=(-.134+.131*v-.014*q*q)*L;
     const [rx,rz,z,x]=ringAt(thigh,y),ease=.0070+d+.0086*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     return [x+(rx+ease)*Math.sin(t),y,z+(rz+ease)*Math.cos(t)];
    };
    surface(mapSleeve,suede,(u,v)=>bag(u,v),32,28);
    for(const u of [.078,.923])stitch(mapSleeve,line(bag,u,40));
    stitch(mapSleeve,across(bag,.124,43));
    const lip=(u,v)=>bag(.056+.888*u,.831+(.116-.043*(2*u-1)**2)*v,.0022+.00175*Math.sin(Math.PI*v));
    surface(mapSleeve,trim,lip,33,13);stitch(mapSleeve,across(lip,.156,46));
    const card=(u,v)=>bag(.20+.51*u,.829+.096*v-.033*u,.0028+.00071*v);
    surface(mapSleeve,paper,card,25,10);
    for(const v of [.29,.61])strip(mapSleeve,canvas,across(card,v,28),.00060);
    clothFrames.push(flexPocket(mapSleeve,bag(0,.5)[0],bag(1,.5)[0],bag(.5,0)[1],bag(.5,1)[1],L));
   }
   const knee=(u,v)=>{
    const q=2*u-1,t=q*(1.02+.132*Math.sin(Math.PI*v));
    const y=(.028-.111*v-.020*q*q)*L;
    const [rx,rz,z,x]=ringAt(shin,y),lift=.0038+.0051*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+lift)*Math.sin(t),y,z+(rz+lift)*Math.cos(t)];
   };
   surface(l.lower,suede,knee,32,19);
   for(const v of [.08,.915])strip(l.lower,canvas,across(knee,v),.0018);
  }
 }else if(slot==='robe'){
  const wax=finish(0x3d5157,'waxed'),facing=finish(0x718478,'linen'),dark=finish(0x574437,'hide');
  const rain=finish(0x657065,'waxed'),turnback=finish(0x947456,'linen');
  const fitted=fittedFieldShell(L,b,pattern,.35,{chestBridge:true});
  const layer=(u,v,d)=>at(u,v,d,fitted);
  shirt(wax,fitted);
  // Short storm yoke: sewn to the collar but open at its scalloped
  // lower edge so rain sheds past the back seam and notebook pocket.
  const yoke=(u,v,lift=0)=>{
   const end=Math.abs(2*u-1)**4, t=(u-.5)*(4.88-.22*end*v)+Math.PI;
   const theta=(.5+t/(2*Math.PI))%1,rear=Math.max(0,-Math.cos(t));
   const fall=.137+.379*rear**1.28+.029*Math.sin(2.4*t);
   const ease=.0028+(.0045+.0029*rear)*v+.0026*Math.sin(t*9+v*2.5)*Math.sin(Math.PI*v);
   return layer(theta,.991-fall*v+.023*end*v,lift+ease);
  };
  const yokeGroup=new T.Group();yokeGroup.name='fitted moving cartographer rain yoke';spine.add(yokeGroup);
  surface(yokeGroup,rain,(u,v)=>yoke(u,v),58,31);
  const bindYoke=(u,v)=>yoke(.014+.972*u,.916+.078*v,.00130+.00095*Math.sin(Math.PI*v));
  surface(yokeGroup,dark,bindYoke,58,9);
  stitch(yokeGroup,across(bindYoke,.826,63));
  for(const u of [.062,.934])stitch(yokeGroup,line(yoke,u,42));
  clothFrames.push(hangRainYoke(yokeGroup,yoke(.5,0)[1],.164*L,.55));
  const placket=(u,v)=>{
   const q=2*u-1;
   return layer(.546+.021*v+q*(.033+.013*v),.111+.823*v+.025*q*v,.004+.0028*Math.sin(Math.PI*u));
  };
  surface(spine,facing,placket,22,35);
  for(const u of [.089,.916])stitch(spine,line(placket,u,41));
  for(const v of [.21,.37,.54,.71,.87]){
   const [x,y,z]=placket(.58,v);ball(spine,copper,x,y,z+.0026,.0045,.0052,.0025);
  }
  const stormCollar=(u,v)=>{
   const t=.303+(2*Math.PI-.606)*u,c=Math.cos(t),back=Math.max(0,-c);
   const [x,y,z]=fitted((.5+t/(2*Math.PI))%1,.983-.009*v);
   const inset=(.061+.16*back)*v;
   return [x*(1-inset),y+(.009+.025*back)*v*L,.015+(z-.015)*(1-inset)];
  };
  surface(spine,dark,stormCollar,52,15);stitch(spine,across(stormCollar,.894,55));
  const clasp=(u,v)=>layer(.427+.079*v+(u-.50)*(.095-.015*v),.351+.341*v,.0068+.0038*Math.sin(Math.PI*u));
  surface(spine,ink,clasp,24,25);
  const compass=(u,v)=>{
   const [x,y,z]=clasp(.100+.80*u,.072+.833*v);return [x,y,z+.00205];
  };
  const mark=(points)=>sew(spine,thread,points,{pitch:.00331,length:.00238,width:.00078,lift:.00101});
  const outer=[[.50,.96],[.63,.67],[.92,.50],[.63,.36],[.50,.07],[.37,.36],[.08,.50],[.37,.67],[.50,.96]];
  mark(outer.map(q=>compass(...q)));
  mark([[.5,.69],[.64,.50],[.50,.31],[.36,.50],[.50,.69]].map(q=>compass(...q)));
  const belt=(u,v)=>layer(u,.063+.081*v,.0039+.0027*Math.sin(Math.PI*v));
  surface(spine,trim,belt,62,10);strip(spine,suede,across(belt,.85,56),.00157);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.010,.013),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(ink,l,L,thigh,shin));
   for(const back of [false,true]){
    const cut=fieldTail(L,b,l,s,back,fitted,s<0?.252:.293,.589);
    const panel=(u,v)=>{
     const q=2*u-1;
     const [x,y,z]=cut(.5+(u-.5)*(1-(back?.051:.104)*v),v);
     const breakLine=.0067*Math.sin(8.7*q+4.1*v)*Math.sin(Math.PI*v)*Math.sin(Math.PI*u);
     const kick=back?.012:.0019;
     const returnHem=back?.018+.075*Math.max(0,-q*s)**2:.010+.047*q*s;
     return [x+s*kick*v*v,y+returnHem*L*v*v,z+(back?-1:1)*breakLine];
    };
    const drape=follow(l.upper,s,back,back?.69:.77,thigh);
    surface(drape,back?ink:wax,panel,41,27);
    stitch(drape,line(panel,s<0?.20:.80,35));
    const turned=(u,v)=>{
     const [x,y,z]=panel(u,.882+.115*v);
     return [x,y,z+(back?-1:1)*.00195];
    };
    surface(drape,back?dark:turnback,turned,43,9);
    stitch(drape,across(turned,.817,49));
    if(!back&&s>0){
     // Cut the notebook pocket from the same moving surface; its
     // envelope follows the coat and cannot hang from a fixed hip.
     const journal=(u,v)=>{
      const q=2*u-1,[x,y,z]=panel(.579+q*(.204+.027*v),.143+.370*v+.048*q);
      return [x,y,z+.0039+.0048*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
     };
     surface(drape,canvas,journal,30,26);
     for(const u of [.093,.91])stitch(drape,line(journal,u,32));
     const cover=(u,v)=>{
      const [x,y,z]=journal(.051+.898*u,.079+.222*v+.031*Math.sin(Math.PI*u));
      return [x,y,z+.0023+.0022*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
     };
     surface(drape,suede,cover,25,15);
     stitch(drape,across(cover,.862,40));
     const [x,y,z]=cover(.515,.561);
     ball(drape,copper,x,y,z+.0028,.0036,.0043,.0024);
    }
   }
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   const fitCuff=wristPattern(a.forearm,L,a.s,{longSleeve:true,desert:true}),cuff=(u,v)=>fitCuff(u,.115+.64*v);
   surface(a.fore,trim,cuff,39,18);
   for(const v of [.167,.89])stitch(a.fore,across(cuff,v,46));
   const holder=(u,v)=>{
    const q=2*u-1,[x,y,z]=cuff(.56+q*(.098+.035*Math.sin(Math.PI*v)),.155+.68*v);
    return [x,y,z+.0035+.0043*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,suede,holder,23,19);
   const [x,y,z]=holder(.59,.64);ball(a.fore,copper,x,y,z+.0026,.0034,.0040,.00195);
  }
 }else if(slot==='boots'){
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   loft(l.foot,rubber,[row(-.071,.049,.105,.052),row(-.058,.052,.109,.052),row(-.050,.051,.108,.052)]);
   const upper=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),f=Math.max(0,c),r=.052-.016*v;
    return [r*Math.sin(t)*(.94+.06*f)+side*.0079*f**5*(1-.58*v),-.053+.077*v+.008*c*c*v,.052+(.108-.045*v)*c];
   };
   surface(l.foot,suede,upper,49,26);
   strip(l.foot,trim,across(upper,.073,43),.00179);
   const brogue=(u,v)=>{
    const q=2*u-1,[x,y,z]=upper(.50+.241*q,.093+(.43-.15*q*q)*v);
    return [x,y+.0019+.0037*Math.sin(Math.PI*v),z+.0021*Math.cos(q*Math.PI*.50)];
   };
   surface(l.foot,trim,brogue,36,20);stitch(l.foot,across(brogue,.901,47));
   const throat=(u,v)=>{
    const [x,y,z]=upper(.496+(u-.50)*(.342-.128*v),.405+.544*v);
    return [x,y+.0027+.0029*Math.sin(Math.PI*u),z+.0021];
   };
   surface(l.foot,suede,throat,25,24);
   for(const u of [.113,.89])stitch(l.foot,line(throat,u,27));
   for(const v of [.16,.34,.53,.72,.90]){
    const [x,y,z]=throat(.24,v),[x1,y1,z1]=throat(.76,v+.06);
    strip(l.foot,canvas,[[x,y+.002,z+.001],[(x+x1)*.5,(y+y1)*.5+.0040,(z+z1)*.5+.0021],[x1,y1+.002,z1+.001]],.00139);
   }
   const gaiter=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.416+.216*v+.011*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),d=.009+.0034*Math.sin(8.3*t+14.5*v)*(1-v)**2;
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*c];
   };
   surface(l.lower,drill,gaiter,47,27);
   strip(l.lower,trim,across(gaiter,.941,58),.00179);
   const closure=(u,v)=>{
    const [x,y,z]=gaiter(.499+side*.116+(u-.5)*(.192-.065*v)+side*.052*v,.136+.707*v);
    return [x+.0021*side,y,z+.0037+.0016*Math.sin(Math.PI*u)];
   };
   surface(l.lower,trim,closure,27,29);
   for(const u of [.103,.901])stitch(l.lower,line(closure,u,34));
   for(const v of [.25,.51,.76]){
    const [x,y,z]=closure(.58,v);ball(l.lower,copper,x,y,z+.0022,.0034,.0039,.00199);
   }
  }
 }
}
