import {crownSlope,fitTailoredSleeve,sleeveCuffPlan,sleevePanels} from './tailored-sleeve.mjs';
import {flexVamp} from './panel-hang.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {fittedFieldShell} from './fitted-field-shell.mjs';
import {sew} from './sewn-stitch.mjs';
import {ringAt,wristPattern} from './garment-cuff.mjs';
import * as T from 'three';
import {finish} from './garment-finish.mjs';

// Open-water surgeon's dress: layered oilcloth, hand-sewn seams, and
// small ceramic containers. No part of the field garment is reused.
export function fitTideMasterwork(slot,{spine,b,L,trunk,arms,legs,kit,pattern,clothFrames},{surface,loft,row,fit,strip,ball,material,follow}){
 const coatSleeve=kit.robe==='tide-physician-robe-1';
 const sail=finish(0xc6b69a,'waxed'),tea=finish(0x6a5140,'hide'),salt=finish(0xddd1ad,'linen');
 const teal=finish(0x3f645d,'linen'),sole=material(0x33302c,.94),dark=finish(0x4a4539,'hide');
 const glaze=finish(0x6a9085,'pearl'),ivory=finish(0xbbac82,'pearl'),brass=material(0xa98b5a,.62,.39);
 const around=(f,v,n=28)=>Array.from({length:n},(_,j)=>f(j/(n-1),v));
 const rise=(f,u,n=24)=>Array.from({length:n},(_,j)=>f(u,j/(n-1)));
 function bottle(parent,x,y,z,t,lean){
  const g=new T.Group();g.position.set(x,y,z);g.rotation.z=lean;parent.add(g);
  loft(g,t,[row(-.027,.0115,.016),row(-.021,.0142,.018),row(.015,.0136,.017),row(.023,.0085,.0104)]);
  loft(g,ivory,[row(.018,.0095,.011),row(.027,.0106,.0114),row(.035,.0085,.0091)]);
  loft(g,tea,[row(-.011,.0152,.0189),row(-.004,.0156,.0194),row(.003,.0153,.0190)]);
  ball(g,brass,0,-.003,.020,.0034,.0044,.002);
 }
 const habit=fittedFieldShell(L,b,pattern,.37,{chestBridge:true});
 const stitch=(p,path)=>sew(p,salt,path,{pitch:.0076,length:.0027,width:.00061,lift:.00112});
 if(slot==='body'){
  for(const [a,z] of [[0,.245],[.245,.51],[.51,.76],[.76,1]]){
   surface(spine,teal,(u,v)=>habit(a+(z-a)*u,v),21,32);
  }
  // The sailmaker's apron is drawn into the waist band, with
  // a narrow bib and two diagonal pull folds below the fastener.
  const apron=(u,v)=>{
   const q=2*u-1, waist=Math.exp(-((v-.23)**2)/.018);
   const uv=.499+.043*v+q*(.155-.060*v-.028*waist);
   const [x,y,z]=habit(uv,.031+.885*v+.020*q*q);
   const edge=Math.max(0,1-q*q), pull=Math.max(0,1-Math.abs(v-.23)*2.2);
   const fold=(.0035*Math.exp(-((q-.51+.32*v)**2)/.032)-
    .0015*Math.exp(-((q-.21+.26*v)**2)/.031))*edge*pull;
   return [x,y,z+.0032+.0034*edge*Math.sin(Math.PI*v)+fold];
  };
  surface(spine,sail,apron,48,40);
  for(const u of [.043,.958])stitch(spine,rise(apron,u,43));
  strip(spine,tea,around(apron,.056,52),.0013);
  // A tapered tool pocket has a modeled welt; the upper edge is
  // left unstitched so the pocket reads as a usable opening.
  const pocket=(u,v)=>{
   const q=2*u-1;
   const [x,y,z]=apron(.57+q*(.227+.041*v),.073+(.165+.017*q)*v);
   const wall=.0019+.0040*Math.sin(Math.PI*u)*Math.sin(Math.PI*v*.75);
   return [x,y,z+wall];
  };
  surface(spine,sail,pocket,32,21);
  for(const u of [.073,.929])stitch(spine,rise(pocket,u,30));
  stitch(spine,around(pocket,.098,40));
  strip(spine,tea,around(pocket,.952,43),.00165);
  const divider=rise(pocket,.523,30).slice(3,27);
  stitch(spine,divider);
  const band=(u,v)=>{
   const t=(u-.5)*Math.PI*2;
   const [x,y,z]=habit(u,.205+.060*v+.009*Math.cos(t));
   return [x+.0051*Math.sin(t),y,z+.0051*Math.cos(t)];
  };
  surface(spine,tea,band,65,12);
  for(const v of [.17,.83])stitch(spine,around(band,v,70));
  const keeper=(u,v)=>{
   const [x,y,z]=band(.563+.033*u,.09+.81*v);
   return [x,y,z+.0014+.0018*Math.sin(Math.PI*u)];
  };
  surface(spine,dark,keeper,17,21);
  for(const u of [.108,.892])stitch(spine,rise(keeper,u,29));
  const [bx,by,bz]=band(.583,.48);ball(spine,brass,bx,by,bz+.0028,.0044,.0040,.0025);
  for(let i=0;i<2;i++){
   const [x,y,z]=band(.697+i*.042,.35);
   bottle(spine,x,y-.019*L,z+.011,i?ivory:glaze,-.10);
  }
  for(const arm of arms){
   const roll=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t);
    const y=(-.171+.050*v+.007*c*v*v+.004*Math.sin(t)*arm.s)*L;
    const [rx,rz,z,x]=ringAt(arm.bicep,y);
    const first=.0014*Math.exp(-((v-.25)**2)/.021),second=.0009*Math.exp(-((v-.70)**2)/.038);
    const width=.0027+first+second+.00072*Math.sin(7*t+v*1.1)*Math.sin(Math.PI*v);
    return [x+(rx+width)*Math.sin(t),y,z+(rz+width)*c];
   };
   surface(arm.arm,teal,roll,47,24);
   const turned=(u,v)=>{
    const t=(u-.5)*2*Math.PI,[x,y,z]=roll(u,.06+.29*v),r=.00110*Math.sin(Math.PI*v);
    return [x+r*Math.sin(t),y,z+r*Math.cos(t)];
   };
   surface(arm.arm,salt,turned,48,10);
   stitch(arm.arm,around(roll,.61,58));
   const tab=(u,v)=>{
    const uv=.50+arm.s*.143+(u-.5)*(.081-.024*v);
    const t=(uv-.5)*2*Math.PI,[x,y,z]=roll(uv,.356+.585*v),d=.0014+.0017*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
   };
   surface(arm.arm,tea,tab,18,18);
   stitch(arm.arm,rise(tab,arm.s>0?.13:.87,28));
   const [x,y,z]=tab(.47,.53);ball(arm.arm,brass,x,y,z+.0010,.0025,.0027,.0016);
  }
 }
 if(slot==='shoulders'){
  for(const arm of arms){
   const flag=arm.s<0;
   const shoulder=(u,v,d=0)=>{
    const q=2*u-1,t=q*(1.218-.172*v)+arm.s*(.136-.211*v);
    const y=((flag?.024:.015)-(.052+.019*Math.sin(Math.PI*u))*v-.014*q*q+.010*q*arm.s)*L;
    const run=Math.max(0,Math.min(.36,(.024-y/L)/.487));
    const sleeve=coatSleeve?sleevePanels(run,b,L,arm,'fitted-linen'):null;
    const [rx,rz,z,x]=sleeve?[sleeve.ux,sleeve.uz,sleeve.uc,sleeve.ux0]:ringAt(arm.bicep,y);
    const lift=(sleeve?.0025:.0034)+.0021*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+d;
    return [x+(rx+lift)*Math.sin(t),y+(sleeve?crownSlope(run,Math.sin(t)*arm.s,L,true):0),z+(rz+lift)*Math.cos(t)];
   };
   surface(arm.arm,flag?sail:teal,(u,v)=>shoulder(u,v),39,25);
   for(const u of [.085,.91])stitch(arm.arm,rise(shoulder,u,30));
   strip(arm.arm,dark,around(shoulder,.924,43),.00167);
   if(flag){
    const keeper=(u,v)=>{
     const q=2*u-1;
     return shoulder(.52+q*(.301-.035*v),.29+.392*v+.067*q,.0019+.0020*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
    };
    surface(arm.arm,tea,keeper,26,17);
    for(const v of [.091,.921])stitch(arm.arm,around(keeper,v,36));
    const [x,y,z]=keeper(.60,.54);ball(arm.arm,brass,x,y,z+.0024,.0042,.0044,.0022);
   }
  }
 }
 if(slot==='pants'){
  loft(spine,tea,[row(-.066*L,b.hip+.033,.116),row(-.022*L,b.hip+.032,.122),row(.023*L,b.waist+.037,.108)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   const trousers=fit(l.thigh,.010,.012);
   const shin=kit.boots==='tide-physician-boots-1'?
    [row(-.398*L,.039,.044),row(-.317*L,.043,.050),row(-.240*L,.048,.055),row(-.198*L,.054,.062),row(.011*L,b.leg*.58,.060,.015)]:fit(l.shin,.0095,.013);
   clothFrames.push(fitTrouserLeg(teal,l,L,trousers,shin));
   const reinforced=(u,v)=>{
    const q=2*u-1,t=s*(.93-.16*v)+q*(.49+.18*v),y=(-.344+.361*v+.019*q*q)*L;
    const [rx,rz,z,x]=ringAt(trousers,y);
    const fold=.0041*Math.exp(-((q+.24*s-.21*v)**2)/.061)*Math.sin(v*Math.PI);
    return [x+(rx+.0031+fold)*Math.sin(t),y,z+(rz+.0031+fold)*Math.cos(t)];
   };
   surface(l.upper,teal,reinforced,38,28);
   for(const u of [.096,.908])strip(l.upper,tea,rise(reinforced,u,27),.00147);
   const welt=(u,v)=>{
    const [x,y,z]=reinforced(.15+.70*u,.659+.124*u+.052*v);
    return [x+s*.0019,y,z+.0032];
   };
   surface(l.upper,tea,welt,24,9);
   strip(l.upper,salt,around(welt,.827,22),.0016);
   const patch=(u,v)=>{
    const q=2*u-1,t=q*1.12*(.76+.24*Math.sin(Math.PI*v)),y=(.021-.133*v-.018*q*q)*L;
    const [rx,rz,z,x]=ringAt(shin,y);
    const cushion=.0041+.006*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+cushion)*Math.sin(t),y,z+(rz+cushion)*Math.cos(t)];
   };
   surface(l.lower,dark,patch,29,21);
   strip(l.lower,teal,around(patch,.89,25),.0016);
  }
 }
 if(slot==='gloves'){
  for(const a of arms){
   const cuff=wristPattern(a.forearm,L,a.s,{longSleeve:kit.body==='frost-shepherd-body-1'||kit.robe==='frost-shepherd-robe-1',desert:true});
   surface(a.fore,tea,cuff,37,23);
   for(const v of [.11,.94])strip(a.fore,teal,around(cuff,v,33),.0019);
   // Waxed leather turns over the fitted wrist, while the rig’s
   // gloved hand stays fully articulated without a second palm shell.
   const flap=(u,v)=>{
    const q=2*u-1,uv=.50+a.s*.114+q*(.128-.028*v)*Math.sin(.52+2.05*v),t=(uv-.5)*Math.PI*2;
    const [x,y,z]=cuff(uv,.283+.591*v),d=.0019+.00265*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
   };
   surface(a.fore,dark,flap,29,24);
   for(const u of [.089,.909])stitch(a.fore,rise(flap,u,34));
   const buckle=(u,v)=>{
    const [x,y,z]=flap(.191+.630*u,.47+.091*v);
    return [x+.0018*a.s,y,z+.0021+.00112*Math.sin(Math.PI*v)];
   };
   surface(a.fore,tea,buckle,26,10);
   stitch(a.fore,around(buckle,.71,35));
   const [x,y,z]=buckle(.74,.49);
   ball(a.fore,brass,x+.0012*a.s,y,z+.0019,.0032,.00335,.00174);
  }
 }
 if(slot==='robe'){
  const canvas=fittedFieldShell(L,b,pattern,.34,{chestBridge:true});
  const darkSail=finish(0x405a58,'waxed'),bleached=finish(0xb7a686,'linen'),waistOil=finish(0x5d6e5e,'waxed');
  const lift=(u,v,gap=0)=>{
   const t=(u-.5)*2*Math.PI,[x,y,z]=canvas(u,v);
   return [x+gap*Math.sin(t),y,z+gap*Math.cos(t)];
  };
  surface(spine,sail,canvas,63,35);
  for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,teal,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true}));
  // Offset oilcloth reinforcement is a separate cut with a sewn
  // transition, leaving the elbows and shoulders free.
  const underlap=(u,v)=>{
   const q=2*u-1,cent=.518+.121*v;
   const width=.038+.088*Math.sin(Math.PI*v*.94);
   const fold=.00185*Math.cos(11*q+3.8*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return lift(cent+q*width,.104+.834*v+.069*q*v,
    .0029+.0031*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+fold);
  };
  surface(spine,bleached,underlap,41,37);
  for(const u of [.071,.933])stitch(spine,rise(underlap,u,51));
  const apronBack=(u,v)=>{
   const q=2*u-1,t=(1+q*(.087+.132*v))%1;
   const relief=.0044*Math.cos(8*q+4.1*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return lift(t,.136+.786*v+.046*q*q*(1-v),.0027+.0051*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+relief);
  };
  surface(spine,waistOil,apronBack,50,36);
  for(const u of [.082,.913])stitch(spine,rise(apronBack,u,45));
  // An offset storm flap crosses one side of the chest. The
  // opposing side is a low rolled facing, not a second broad panel.
  const closure=(u,v)=>{
   const q=2*u-1,t=.472+.127*v+q*(.020+.030*Math.sin(Math.PI*v)**.84);
   const y=.213+.727*v+.022*q*v;
   const ease=.0096+.0021*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return lift(t,y,ease);
  };
  surface(spine,darkSail,closure,36,42);
  for(const u of [.10,.88])stitch(spine,rise(closure,u,47));
  strip(spine,salt,rise(closure,.119,47),.00114);
  for(const t of [.27,.453,.630,.807]){
   const [x,y,z]=closure(.67,t);ball(spine,brass,x,y,z+.0027,.0044,.0046,.0022);
  }
  const facing=(u,v)=>{
   const q=2*u-1,t=.432-.061*v+q*(.015+.009*v);
   const d=.0065+.0021*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return lift(t,.704+.246*v+.015*q*v,d);
  };
  surface(spine,teal,facing,20,25);stitch(spine,rise(facing,.131,35));
  // Open at the throat and rolled down over the thicker waterproof
  // facing. Avoid the high rigid band that reads as a second jaw.
  const stand=(u,v)=>{
   const t=.45+(2*Math.PI-.90)*u,c=Math.cos(t),[x,y,z]=canvas((.5+t/(2*Math.PI))%1,.981-.016*v);
   const back=Math.max(0,-c), roll=Math.sin(Math.PI*v);
   const pinch=(.074+.118*back)*v;
   return [x*(1-pinch)+.0050*Math.sin(t)*roll,
    y+(.009+.021*back)*v*L+.0052*roll,.015+(z-.015)*(1-pinch)+.0051*c*roll];
  };
  surface(spine,teal,stand,56,22);
  stitch(spine,around(stand,.888,65));
  strip(spine,salt,around(stand,.826,63),.00112);
  strip(spine,tea,around(canvas,.093,56),.00186);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   const trousers=fit(l.thigh,.010,.012);
   const shin=kit.boots==='tide-physician-boots-1'?
    [row(-.401*L,.038,.044),row(-.315*L,.043,.050),row(-.238*L,.048,.055),row(-.196*L,.054,.062),row(.016*L,b.leg*.57,.064,.012)]:fit(l.shin,.009,.012);
   clothFrames.push(fitTrouserLeg(teal,l,L,trousers,shin));
   for(const back of [false,true]){
    const parent=follow(l.upper,s,back,back?.71:.83,trousers,back?'vent':true),sign=back?-1:1;
    const sailcloth=(u,v)=>{
     const q=2*u-1,t=s*.76+q*(.74+.25*v);
     const fold=.0071*Math.exp(-((q-.29*s+.21*v)**2)/.071)*Math.sin(Math.PI*v*.9);
     const hem=(back?.502:.443)+.069*q*s+.086*Math.cos(q*1.41);
     const x=(b.hip*.73+.022+.028*v+fold)*Math.sin(t)+s*.015*v*v;
     const y=(.016-hem*v)*L,z=sign*(.133+.035*v+fold)*Math.cos(t);
     const theta=Math.atan2(x+l.upper.position.x,z-.015),[tx,ty,tz]=canvas(.5+theta/(2*Math.PI),.118);
     const a=Math.min(1,v/.219),blend=a*a*(3-2*a);
     return [blend*x+(1-blend)*(tx-l.upper.position.x-.009*Math.sin(theta)),
      blend*y+(1-blend)*(ty+.015*L-l.upper.position.y-v*.46*L),
      blend*z+(1-blend)*(tz-.009*Math.cos(theta))];
    };
    surface(parent,back?darkSail:sail,sailcloth,49,33);
    const lining=(u,v)=>{
     const [x,y,z]=sailcloth(u,.893+.104*v);
     return [x,y,z+sign*(.0016+.0009*Math.sin(Math.PI*v))];
    };
    surface(parent,back?bleached:waistOil,lining,45,9);
    stitch(parent,around(lining,.84,55));
    stitch(parent,around(sailcloth,.115,55));
    for(const u of [.084,.461,.912])stitch(parent,rise(sailcloth,u,42));
    for(const u of [.18,.73]){
     const seam=(t,v)=>{
      const [x,y,z]=sailcloth(u+(t-.5)*(.059-.043*v),.07+.83*v);
      return [x,y,z+sign*(.0012+.0033*Math.sin(Math.PI*t)*Math.sin(Math.PI*v))];
     };
     surface(parent,back?teal:salt,seam,12,23);
    }
    if(!back){
     const pocket=(u,v)=>{
      const q=2*u-1,[x,y,z]=sailcloth(.48+q*(.224+.037*v),.28+.227*v+.030*q*s);
      return [x,y,z+.0032+.0038*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
     };
     surface(parent,teal,pocket,23,19);
     strip(parent,tea,around(pocket,.913),.0024);
     for(const u of [.083,.914])stitch(parent,rise(pocket,u,28));
     const [x,y,z]=pocket(.51,.77);ball(parent,brass,x,y,z+.003,.0040,.0042,.0021);
    }
   }
  }
 }
 if(slot==='boots'){
  const oilskin=finish(0x385853,'waxed'),trim=finish(0x5e5145,'hide');
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   const foot=(u,v,d=0)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),f=Math.max(0,c),back=Math.max(0,-c);
    const eased=v*v*(3-2*v),r=(.053-.018*v)*(1-.12*back);
    const y=-.055+v*(.092-.021*f*(1-eased)+back*.007)+.0047*f**4*(1-v);
    return [(r+d)*Math.sin(t)+side*.0069*f**3*(1-.53*v),y,.052-.046*eased+(.107-.064*v+d)*c];
   };
   const upper=new T.Group();upper.name='flexing deck leather';l.foot.add(upper);
   surface(upper,dark,(u,v)=>foot(u,v),51,27);
   const panel=(u,v)=>foot(.217+.566*u,.027+(.44+.102*Math.sin(Math.PI*u))*v,.0012+.0018*Math.sin(Math.PI*v));
   surface(upper,tea,panel,33,22);
   stitch(upper,around(panel,.925,48));
   clothFrames.push(flexVamp(upper,l.foot));
   const welt=(u,v)=>{
    const [x,y,z]=foot(u,0,.0012+.0017*Math.sin(Math.PI*v));
    return [x,y+(-.071-y)*v,z];
   };
   surface(l.foot,sole,welt,52,10);
   surface(l.foot,sole,(u,v)=>{const [x,,z]=welt(u,1);return [x*v,-.071,.052+(z-.052)*v];},53,5);
   stitch(l.foot,around(welt,.239,61));
   const gaiter=(u,v,d=0)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),sn=Math.sin(t),y=(-.417+.172*v+.006*v*v*c-.009*side*sn*v*v)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),crease=.0027*Math.sin(8.1*t+16*v)*(1-v)**2;
    const heel=.0068*Math.max(0,-c)**2*Math.exp(-((v-.15)**2)/.047);
    const allow=.0067+.0078*v*v+crease+heel+d;
    return [x+(rx+allow)*sn,y,z+(rz+allow)*c];
   };
   surface(l.lower,oilskin,(u,v)=>gaiter(u,v),51,29);
   const cuff=(u,v)=>gaiter(u,.932+.065*v,.0010+.00165*Math.sin(Math.PI*v));
   surface(l.lower,trim,cuff,48,11);stitch(l.lower,around(cuff,.19,55));
   const closure=(u,v)=>{
    const q=2*u-1,angle=.53+side*(.116+.047*v)+q*(.108-.033*v)*.5;
    return gaiter(angle,.112+.747*v,.0019+.0028*Math.sin(Math.PI*u));
   };
   surface(l.lower,sail,closure,23,27);
   for(const u of [.129,.883])stitch(l.lower,rise(closure,u,37));
   for(const v of [.23,.428,.626,.799]){
    const [x,y,z]=closure(.62,v);ball(l.lower,brass,x+side*.00135,y,z+.00165,.00310,.00314,.00160);
   }
  }
 }
}
