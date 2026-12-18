import {fitWaymarkPocket,WAYMARK_GAITERS} from './slate-waymark-gaiter.mjs';
import * as T from 'three';
import {hangMantle} from './panel-hang.mjs';
import {ringAt,wristPattern} from './garment-cuff.mjs';
import {fittedFieldShell} from './fitted-field-shell.mjs';
import {sew} from './sewn-stitch.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {finish} from './garment-finish.mjs';
import {crownSlope,fitTailoredSleeve,sleeveCuffPlan,sleevePanels} from './tailored-sleeve.mjs';

// Greenbriar scout: cut waxed suede and inset bark scales, on a
// low-profile silhouette instead of parade-sized shoulder armor.
export function fitGreenbriar(slot,{spine,b,L,trunk,arms,legs,kit,pattern,clothFrames},{surface,loft,row,fit,strip,ball,material,follow}){
 const darkWax=finish(0x485b4c,'waxed');
 const suede=finish(0x6e5240,'hide'),bark=finish(0x4e4937,'hide'),linen=finish(0x435444,'linen');
 const trim=finish(0x302e2a,'hide'),oak=finish(0x97734e,'linen'),leaf=finish(0x687052,'pearl');
 const ring=material(0xa1875e,.56,.36),sole=material(0x302b24,.93);
 const edge=(fn,v,n=30)=>Array.from({length:n},(_,j)=>fn(j/(n-1),v));
 const seam=(fn,u,n=23)=>Array.from({length:n},(_,j)=>fn(u,j/(n-1)));
 const trace=(p,m,f,u,r=.0024)=>strip(p,m,seam(f,u),r);
 const shell=fittedFieldShell(L,b,pattern,.31,{chestBridge:true});
 const ownSleeve=kit.body==='thornrunner-body-1'||kit.robe==='thornrunner-robe-1';
 if(slot==='body'||slot==='robe')for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,slot==='robe'?darkWax:linen,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen'));
 const stitch=(p,path)=>sew(p,oak,path,{pitch:.0079,length:.00266,width:.00061,lift:.00122});
 if(slot==='body'){
  for(const [a,z] of [[0,.26],[.26,.50],[.50,.74],[.74,1]]){
   surface(spine,linen,(u,v)=>shell(a+(z-a)*u,v),21,33);
  }
  const facing=(u,v)=>{
   const [x,y,z]=shell(.432+.157*v+(u-.5)*(.164-.064*v),.056+.906*v);
   return [x,y,z+.0038+.0061*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
  };
  surface(spine,suede,facing,29,31);
  for(const u of [.083,.91])trace(spine,trim,facing,u,.0019);
  for(const v of [.28,.46,.63,.81]){
   const [x,y,z]=facing(.59,v);ball(spine,ring,x,y,z+.0025,.0039,.0047,.0021);
  }
  for(const s of [-1,1]){
   const pad=(u,v)=>{
    const q=2*u-1;
    const [x,y,z]=shell(.50+s*.19+.048*q,.37+.40*v+.061*q*s);
    const r=.0039+.0042*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+s*r*.77,y,z+r*.68];
   };
   surface(spine,bark,pad,24,35);
   for(const v of [.235,.448,.662,.88])strip(spine,oak,edge(pad,v,24),.00148);
   for(const u of [.11,.89])trace(spine,trim,pad,u,.00152);
  }
  const collar=(u,v)=>{
   const t=(u-.5)*2*Math.PI,c=Math.cos(t),rear=Math.max(0,-c);
   const [x,y,z]=shell(u,.997-.033*v);
   return [x*(1-.143*v),y+(.008+.013*rear)*L*Math.sin(v*Math.PI),.015+(z-.015)*(1-.20*v)];
  };
  surface(spine,linen,collar,55,16);
  strip(spine,oak,edge(collar,.49,53),.00168);
 }
 if(slot==='shoulders'){
  for(const a of arms){
   const lead=a.s<0;
   const mantle=(u,v,d=0)=>{
    const q=2*u-1,t=q*(1.173+.124*v)+a.s*.095;
    const y=((lead?.022:.018)-(.083-.009*Number(!lead))*v-.018*q*q+.013*q*a.s)*L;
    const run=Math.max(0,Math.min(.42,(.024-y/L)/.487));
    const sleeve=ownSleeve?sleevePanels(run,b,L,a,'fitted-linen'):null;
    const [rx,rz,z,x]=sleeve?[sleeve.ux,sleeve.uz,sleeve.uc,sleeve.ux0]:ringAt(a.bicep,y);
    const pad=(ownSleeve?.0029:.0048)+.0023*Math.sin(Math.PI*v)*Math.sin(Math.PI*u)+d;
    const slope=sleeve?crownSlope(run,Math.sin(t)*a.s,L,true):0;
    return [x+(rx+pad)*Math.sin(t),y+slope,z+(rz+pad)*Math.cos(t)];
   };
   surface(a.arm,linen,(u,v)=>mantle(u,v),41,24);
   for(const u of [.105,.91])stitch(a.arm,seam(mantle,u,35));
   strip(a.arm,suede,edge(mantle,.919,39),.00167);
   // Hand-cut leaf panels attached at their center vein, with
   // clearance measured along the sleeve's radial direction.
   for(let j=0;j<(lead?3:2);j++){
    const leafX=(j+.78)/(lead?3.44:2.53);
    const leaflet=(u,v)=>{
     const q=2*u-1,shape=Math.sin(v*Math.PI)**.66;
     return mantle(leafX+.129*q*shape-.044*v*a.s,.143+.69*v+.028*q*a.s,.0012+.0019*shape);
    };
    surface(a.arm,j===0&&lead?leaf:suede,leaflet,17,21);
    stitch(a.arm,seam(leaflet,.51,27));
   }
  }
 }
 if(slot==='pants'){
  loft(spine,trim,[row(-.068*L,b.hip+.032,.114),row(-.029*L,b.hip+.039,.121),row(.023*L,b.waist+.038,.108)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   const trousers=fit(l.thigh,.010,.012);
   const shin=['thornrunner-boots-1',WAYMARK_GAITERS].includes(kit.boots)?
    [row(-.396*L,.039,.044),row(-.314*L,.043,.050),row(-.248*L,.048,.056),row(-.207*L,.052,.061),row(.016*L,b.leg*.57,.063,.013)]:fit(l.shin,.008,.011);
   clothFrames.push(fitTrouserLeg(linen,l,L,trousers,shin));
   const gait=(u,v)=>{
    const q=2*u-1,t=s*(.90-.10*v)+q*(.51+.13*v);
    const y=(-.344+.361*v+.019*q*q)*L;
    const [rx,rz,z,x]=ringAt(trousers,y);
    const dart=.0046*Math.exp(-((q-.26*s+.18*v)**2)/.056)*Math.sin(Math.PI*v);
    return [x+(rx+.0031+dart)*Math.sin(t),y,z+(rz+.0036+dart)*Math.cos(t)];
   };
   surface(l.upper,suede,gait,38,27);
   for(const u of [.098,.898])trace(l.upper,trim,gait,u,.00165);
   const pocket=(u,v)=>{
    const [x,y,z]=gait(.16+.69*u,.641+.141*u+.051*v);
    return [x+.0025*s,y,z+.0039];
   };
   surface(l.upper,bark,pocket,25,10);
   strip(l.upper,oak,edge(pocket,.87,24),.00155);
   for(const u of [.11,.88]){
    const [x,y,z]=pocket(u,.52);ball(l.upper,ring,x,y,z+.0017,.0029,.0027,.00165);
   }
   const knee=(u,v)=>{
    const q=2*u-1,t=q*1.12*(.72+.28*Math.sin(Math.PI*v));
    const y=(.017-.142*v-.012*q*q)*L,[rx,rz,z,x]=ringAt(shin,y);
    const padding=.005+.006*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+padding)*Math.sin(t),y,z+(rz+padding)*Math.cos(t)];
   };
   surface(l.lower,bark,knee,27,20);
   strip(l.lower,trim,edge(knee,.86),.00175);
  }
 }
 if(slot==='gloves'){
  for(const a of arms){
   const longSleeve=kit.body==='frost-shepherd-body-1'||kit.robe==='frost-shepherd-robe-1'||kit.robe==='thornrunner-robe-1'||kit.body==='thornrunner-body-1';
   const cuff=wristPattern(a.forearm,L,a.s,{longSleeve});
   surface(a.fore,suede,cuff,36,24);
   for(const v of [.13,.949])strip(a.fore,trim,edge(cuff,v,37),.00205);
   const inset=(u,v)=>{
    const [x,y,z]=cuff(.19+.60*u,.18+.64*v);
    return [x,y,z+.0044+.00595*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,bark,inset,23,21);
   for(const u of [.17,.84])trace(a.fore,linen,inset,u,.0025);
   for(const v of [.23,.53,.84]){
    const [x,y,z]=inset(.54,v);ball(a.fore,ring,x,y,z+.006,.0055,.0063,.0030);
   }
   const palm=(u,v)=>{
    const q=2*u-1;
    return [q*(.032-.011*v),(-.036-.053*v+.009*a.s*q)*L,.022+.008*(1-q*q)];
   };
   surface(a.hand,suede,palm,27,18);
   strip(a.hand,trim,edge(palm,.887),.0035);
   for(let j=0;j<4;j++){
    const scute=(u,v)=>{
     const [x,y,z]=palm(.146+.231*j+(u-.5)*.164,.38+.43*v);
     return [x,y,z+.003+.006*Math.sin(Math.PI*v)*Math.sin(Math.PI*u)];
    };
    surface(a.hand,bark,scute,15,14);
   }
  }
 }
 if(slot==='robe'){
  const waist=fittedFieldShell(L,b,pattern,.33,{chestBridge:true});
  const leafWax=finish(0x5f6a50,'waxed'),mossWeft=finish(0x7c7b58,'wool');
  surface(spine,darkWax,waist,66,34);
  const facing=(u,v)=>{
   const q=2*u-1,m=.462+.139*v-.024*Math.sin(Math.PI*v);
   const [x,y,z]=waist(m+q*(.028+.045*Math.sin(Math.PI*v)),.181+.810*v+.020*q*v);
   return [x,y,z+.0049+.0048*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
  };
  surface(spine,suede,facing,36,38);
  const welt=(u,v)=>{const [x,y,z]=facing(.068+.145*u,.071+.865*v);return [x,y,z+.0015+.0023*Math.sin(Math.PI*u)];};
  surface(spine,mossWeft,welt,14,39);
  stitch(spine,seam(welt,.84,46));
  for(const u of [.115,.88])stitch(spine,seam(facing,u,45));
  for(const v of [.29,.49,.685,.861]){
   const keeper=(u,k)=>{
    const q=2*u-1,[x,y,z]=facing(.47+.29*q,.055*k+v-.023);
    return [x,y,z+.0017+.0025*Math.sin(Math.PI*u)*Math.sin(Math.PI*k)];
   };
   surface(spine,bark,keeper,20,13);
   stitch(spine,edge(keeper,.122,32));
   const [x,y,z]=keeper(.69,.54);ball(spine,ring,x,y,z+.0022,.00375,.0046,.0019);
  }
  // The hood is carried back. Two cut and sewn pieces form a
  // shallow sack, with its weight settling into the center of the back.
  // Its mouth is a turned edge over separate wool lining.
  const lining=finish(0x82705d,'wool'),neckLeather=finish(0x5a463b,'hide');
  const hood=new T.Group();hood.name='scout hood folded at nape';spine.add(hood);
  const hoodRest=(u,v)=>{
   const q=2*u-1,t=Math.PI+q*(1.291+.146*v),c=Math.cos(t),side=Math.sin(t);
   const rear=Math.max(0,-c),tail=(1-q*q)**1.38;
   const [x,y,z]=waist((.5+t/(2*Math.PI))%1,.991-v*(.181+.342*tail));
   const fall=.0116*Math.sin(Math.PI*v)*Math.sin(6.15*q-2.1*v)+.0041*Math.sin(13.7*q+3.31*v)*Math.sin(Math.PI*v);
   const fullness=.0039+.023*Math.sin(Math.PI*v)**1.7*tail+.0062*v+fall*tail;
   return [x+(fullness+.0062*v)*side,
    y+(.012+.017*q)*v*L-.017*tail*v*v*L,
    z+fullness*c-.0072*v*rear];
  };
  // Outer and inner faces are the same fitted two-panel cut so the
  // soft lining flashes at the mouth without intersecting the hood.
  const outer=finish(0x5f6a50,'waxed'),inner=finish(0x897b62,'wool');
  outer.side=T.BackSide;
  inner.side=T.FrontSide;
  for(const [a,z] of [[0,.502],[.502,1]]){
   const panel=(u,v)=>hoodRest(a+(z-a)*u,v);
   surface(hood,outer,panel,38,41);
   surface(hood,inner,panel,38,41);
  }
  const mouth=(u,v)=>{
   const t=Math.PI+(2*u-1)*1.43,[x,y,z]=hoodRest(u,.935+.064*v),d=.0013+.00145*Math.sin(Math.PI*v);
   return [x+d*Math.sin(t),y-.0011*Math.sin(Math.PI*v),z+d*Math.cos(t)];
  };
  surface(hood,neckLeather,mouth,64,11);
  stitch(hood,edge(mouth,.797,71));
  const centerSeam=(u,v)=>{
   const [x,y,z]=hoodRest(.50+(u-.5)*.040,.068+.879*v);
   return [x,y,z-.00098-.0013*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
  };
  surface(hood,neckLeather,centerSeam,14,34);
  sew(hood,lining,seam(centerSeam,.749,46),{pitch:.0066,length:.00228,width:.00053,lift:-.00098});
  for(const u of [.076,.928])sew(hood,lining,seam(hoodRest,u,45),{pitch:.0072,length:.00216,width:.00042,lift:-.0008});
  const neck=hoodRest(.5,0)[1],drop=Math.max(.070*L,neck-hoodRest(.5,1)[1]);
  clothFrames.push(hangMantle(hood,neck,drop,L,'hood'));
  for(const inc of [-1,1]){
   const hinge=(u,v)=>{
    const t=.51+inc*(.192+.073*v)+(u-.5)*.057;
    const [x,y,z]=waist(t,.918-.192*v+.013*Math.sin(Math.PI*u));
    return [x+.0017*inc,y,z+.0028+.0044*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(spine,neckLeather,hinge,19,23);
   stitch(spine,seam(hinge,inc<0?.12:.88,34));
   const [x,y,z]=hinge(.53,.68);ball(spine,ring,x,y,z+.0018,.0032,.0034,.00175);
  }
  const belt=(u,v)=>{
   const t=(u-.5)*2*Math.PI;
   const [x,y,z]=waist(u,.068+.113*v+.015*Math.cos(t));
   return [x+.0041*Math.sin(t),y,z+.0041*Math.cos(t)];
  };
  surface(spine,suede,belt,62,12);
  strip(spine,oak,edge(belt,.864,61),.00185);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   const trousers=fit(l.thigh,.010,.011);
   const shin=['thornrunner-boots-1',WAYMARK_GAITERS].includes(kit.boots)?
    [row(-.397*L,.039,.045),row(-.312*L,.043,.050),row(-.245*L,.048,.055),row(-.197*L,.052,.062),row(.017*L,b.leg*.57,.064,.010)]:fit(l.shin,.009,.012);
   clothFrames.push(fitTrouserLeg(linen,l,L,trousers,shin));
   for(const back of [false,true]){
    const parent=follow(l.upper,s,back,back?.71:.85,trousers,back?'vent':false),sgn=back?-1:1;
    const tail=(u,v)=>{
     const q=2*u-1,t=s*.73+q*(.67+.26*v);
     const tuck=.009*Math.exp(-((q-.24*s+.22*v)**2)/.048)*Math.sin(Math.PI*v*.92);
     const hem=(back?.465:s<0?.342:.435)+.076*Math.cos(q*1.53)+.057*s*q;
     const x=(b.hip*.74+.025+.036*v+tuck)*Math.sin(t)+s*.016*v*v;
     const y=(.019-hem*v)*L;
     const z=sgn*(.128+.046*v+tuck)*Math.cos(t);
     const theta=Math.atan2(x+l.upper.position.x,z-.015),[tx,ty,tz]=waist(.5+theta/(2*Math.PI),.124);
     const a=Math.min(1,v/.215),f=a*a*(3-2*a);
     return [f*x+(1-f)*(tx-l.upper.position.x-.008*Math.sin(theta)),
      f*y+(1-f)*(ty+.015*L-l.upper.position.y-v*.45*L),
      f*z+(1-f)*(tz-.009*Math.cos(theta))];
    };
    surface(parent,back?darkWax:s<0?leafWax:darkWax,tail,49,34);
    strip(parent,trim,edge(tail,.958,46),.0026);
    for(const u of [.08,.92])trace(parent,trim,tail,u,.00175);
    if(!back){
     // An angled access welt and a sewn bag sit on the swaying panel.
     const slash=(u,v)=>{
      const [x,y,z]=tail(.22+.55*u,.183+.074*v+.061*s*(2*u-1));
      return [x,y,z+.0026+.0021*Math.sin(Math.PI*v)];
     };
     surface(parent,suede,slash,29,12);
     stitch(parent,edge(slash,.842,41));
     const bag=(u,v)=>{
      const q=2*u-1,[x,y,z]=tail(.5+q*(.228-.036*v),.25+.301*v+.058*q*s);
      return [x,y,z+.0023+.0041*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
     };
     surface(parent,s<0?linen:suede,bag,26,25);
     for(const u of [.109,.893])stitch(parent,seam(bag,u,36));
    }

   }
  }
 }
 if(slot==='boots'){
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   // A boot last is wider at the ball than the heel, with a
   // turning seam and a padded vamp becoming a narrower instep.
   const last=(t,v)=>{
    const c=Math.cos(t),sn=Math.sin(t),front=Math.max(0,c),heel=Math.max(0,-c);
    const ball=Math.exp(-((c-.49)**2)/.17),tip=front**4;
    const r=(.048-.014*v)*(.86+.15*ball+.04*front-.014*heel);
    const x=side*.0068*front**2*(1-.57*v)+r*sn;
    const rise=.073*v+.0069*front**2*v+.0066*ball*Math.sin(Math.PI*v)+.0031*tip;
    const z=.049+(.102+.006*tip-.031*v)*c;
    return [x,-.052+rise,z];
   };
   const boot=(u,v)=>last((u-.5)*2*Math.PI,v);
   surface(l.foot,suede,boot,58,29);
   const welt=(u,v)=>{
    const t=(u-.5)*2*Math.PI,[x,y,z]=last(t,0),toe=Math.max(0,Math.cos(t))**6;
    const shelf=.0011+.002*Math.sin(Math.PI*v);
    return [x+shelf*Math.sin(t),y-(.016-.0021*toe)*v,z+shelf*Math.cos(t)];
   };
   surface(l.foot,sole,welt,58,10);
   surface(l.foot,sole,(u,v)=>{const [x,y,z]=welt(u,1);return [x*(1-v),y,.047+(z-.047)*(1-v)];},56,6);
   strip(l.foot,trim,edge(welt,.186,58),.00175);
   sew(l.foot,oak,edge(welt,.171,64),{pitch:.0067,length:.00219,width:.00051,lift:.00097});
   const vamp=(u,v)=>{
    const q=2*u-1,t=q*(1.36-.74*v),k=.114+.835*v-.055*q*q*Math.sin(Math.PI*v);
    const [x,y,z]=last(t,k),lift=.00125+.0023*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+.5*lift*Math.sin(t),y+lift,z+.71*lift*Math.cos(t)];
   };
   surface(l.foot,trim,vamp,33,24);
   for(const u of [.035,.965])stitch(l.foot,seam(vamp,u,40));
   for(const v of [.59,.702,.814,.926])strip(l.foot,linen,edge((u,k)=>vamp(.37+.26*u,k),v,20),.00155);
   const gaiter=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.413+.205*v+.009*v**3*c)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y);
    const roll=.0025*Math.sin(6*t+17*v)*(1-v)**2*Math.max(0,c);
    return [x+(rx+.0066+roll)*Math.sin(t),y,z+(rz+.0081+roll)*c];
   };
   surface(l.lower,linen,gaiter,45,27);
   strip(l.lower,trim,edge(gaiter,.951,44),.0024);
   const overlap=(u,v)=>{
    const [x,y,z]=gaiter(.51+side*.144+(u-.5)*.201-.062*v*side,.145+.718*v);
    return [x+side*.0022,y,z+.0040];
   };
   surface(l.lower,suede,overlap,22,25);
   for(const u of [.087,.918])trace(l.lower,oak,overlap,u,.00155);
   for(const v of [.25,.49,.73]){
    const [x,y,z]=overlap(.53,v);ball(l.lower,ring,x,y,z+.0022,.0032,.0026,.0017);
   }
   if(kit.boots===WAYMARK_GAITERS&&i===1)fitWaymarkPocket(l,L,{surface,strip,ball});
  }
 }
}
