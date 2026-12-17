import {ringAt,wristPattern} from './garment-cuff.mjs';
import {wrappedJacket} from './pattern-fit.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {sew} from './sewn-stitch.mjs';
import {finish} from './garment-finish.mjs';
import {crownSlope,fitTailoredSleeve,sleeveCuffPlan,sleevePanels} from './tailored-sleeve.mjs';

// The bastion masterwork uses a fitted, bevelled rib cage with three
// articulated waist bands. Engraving follows the curved panel in its
// local coordinates rather than floating on the wearer.
export function fitBastion(slot,{spine,b,L,trunk,arms,legs,kit,pattern,clothFrames},{loft,row,fit,surface,strip,ball,material,follow}){
 const steel=finish(0x657177,'forged'),iron=finish(0x37434a,'forged'),edge=finish(0x937b56,'bronze');
 const oxblood=finish(0x54392f,'linen'),suede=finish(0x3e3630,'hide');
 const brass=material(0xc39b66,.49,.56);
 const ownSleeve=kit.body==='ironward-body-1'||kit.robe==='ironward-robe-1';
 if(slot==='body'||slot==='robe')for(const a of arms)
  clothFrames.push(fitTailoredSleeve(spine,oxblood,b,L,a,sleeveCuffPlan(),'fitted-linen',{armholeReturn:true}));
 const along=(f,v,n=42)=>Array.from({length:n},(_,i)=>f(i/(n-1),v));
 const across=(f,u,n=24)=>Array.from({length:n},(_,i)=>f(u,i/(n-1)));
 if(slot==='gloves'){
  for(const a of arms){
   const cuff=wristPattern(a.forearm,L,a.s,{longSleeve:true,desert:true});
   const under=(u,v)=>cuff(u,.112+.721*v);
   surface(a.fore,suede,under,40,25);
   for(const v of [.10,.918])sew(a.fore,edge,along(under,v,51),{pitch:.0078,length:.00263,width:.00056,lift:.00113});
   const scallop=(u,v)=>{
    const q=2*u-1,[x,y,z]=under(.50+q*(.198-.046*v),.132+.746*v-.057*q*q*v);
    const lift=.0031+.0048*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x,y,z+lift];
   };
   surface(a.fore,steel,scallop,30,27);
   for(const v of [.12,.91])strip(a.fore,edge,along(scallop,v,38),.00175);
   for(const u of [.10,.901])strip(a.fore,iron,across(scallop,u,34),.00153);
   const raised=(u,v)=>{
    const [x,y,z]=scallop(.52+(u-.5)*(.425-.18*v),.168+.674*v);
    return [x,y,z+.0024+.0037*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,iron,raised,21,24);
   strip(a.fore,brass,across(raised,.523,34),.00140);
   const glove=(u,v)=>{
    const q=2*u-1;
    return [q*(.033-.009*v),(-.033-.053*v+.009*a.s*q)*L,.021+.009*Math.sin(Math.PI*u)];
   };
   surface(a.hand,suede,glove,26,16);
   for(let i=0;i<4;i++)for(let j=0;j<2;j++){
    const knuckle=(u,v)=>{
     const [x,y,z]=glove(.14+.24*i+(u-.5)*.19,.20+.36*j+.305*v);
     return [x,y,z+.003+.006*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
    };
    surface(a.hand,j?iron:steel,knuckle,10,11);
    strip(a.hand,edge,along(knuckle,.91,15),.00165);
   }
  }
  return;
 }
 if(slot==='boots'){
  for(const l of legs){
   loft(l.foot,suede,[row(-.071,.052,.112,.053),row(-.062,.055,.114,.054),row(-.049,.054,.110,.053)]);
   loft(l.foot,oxblood,[row(-.054,.053,.109,.053),row(-.029,.051,.101,.051),row(.010,.044,.078,.031),row(.044,.039,.049,.007)]);
   loft(l.lower,suede,[row(-.399*L,.044,.052,.002),row(-.337*L,.047,.057,.004),row(-.256*L,.056,.067,.006),row(-.205*L,.061,.073,.007)]);
   const greave=(u,v)=>{
    const q=2*u-1,t=q*(1.175-.13*v),y=(-.381+.190*v+.026*v*v*Math.cos(t))*L;
    const [rx,rz,z,x]=ringAt(l.shin,y);
    const crest=.0079*Math.exp(-(q*q)/.109)*Math.sin(Math.PI*v);
    const gap=.0078+.0041*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+gap)*Math.sin(t),y,z+(rz+gap+crest)*Math.cos(t)];
   };
   surface(l.lower,steel,greave,39,28);
   for(const u of [.075,.927])strip(l.lower,iron,across(greave,u,39),.00195);
   strip(l.lower,edge,across(greave,.50,41),.00175);
   for(const v of [.13,.871])strip(l.lower,edge,along(greave,v,45),.00162);
   for(let j=0;j<4;j++){
    const plate=(u,v)=>{
     const q=2*u-1,t=q*1.29,sup=.006*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     const r=.054-.004*j;
     return [r*Math.sin(t),-.039+.012*j+.018*v+.011*Math.cos(t)+sup,
      .052+(.110-.019*j-.031*v)*Math.cos(t)];
    };
    surface(l.foot,j%2?iron:steel,plate,33,15);
    strip(l.foot,edge,along(plate,.91,37),.0021);
   }
  }
  return;
 }
 if(slot==='robe'){
  const cut=(theta,y)=>{
   const blend=Math.max(0,Math.min(1,(.095*L-y)/(.133*L))),c=Math.cos(theta);
   const hip=1/Math.hypot(Math.sin(theta)/(b.hip+.012),c/(.112*b.depth+.016+.007*Math.max(0,-c)));
   const r=pattern(theta,y);
   return Math.max(r,r*(1-blend)+hip*blend);
  };
  const top=(u,v)=>wrappedJacket((u-.5)*Math.PI*2,v,L,cut,.43);
  const melton=finish(0x533533,'wool'),cinder=finish(0x754745,'velvet'),smoke=finish(0x403b37,'wool');
  const at=(u,v,gap=0)=>{
   const a=(u-.5)*2*Math.PI,[x,y,z]=top(u,v);
   return [x+gap*Math.sin(a),y,z+gap*Math.cos(a)];
  };
  surface(spine,melton,top,64,34);
  const sideStay=(side,u,v)=>{
   const q=2*u-1,t=.5+side*(.178+.079*v)+q*(.036+.024*Math.sin(Math.PI*v));
   return at(t,.169+.761*v+.051*q*v*side,.0030+.0037*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
  };
  for(const side of [-1,1]){
   const tab=(u,v)=>sideStay(side,u,v);
   surface(spine,cinder,tab,26,31);
   for(const u of [.086,.91])sew(spine,edge,across(tab,u,43),{pitch:.0086,length:.00261,width:.00051,lift:.0010});
  }
  const counter=(u,v)=>{
   const q=2*u-1,t=(1+q*(.151+.070*v))%1;
   const draw=.0045*Math.cos(9*q+3*v)*Math.sin(Math.PI*v)*Math.sin(Math.PI*u);
   return at(t,.148+.812*v+.055*q*q*v,.0033+draw);
  };
  surface(spine,smoke,counter,43,36);
  for(const u of [.089,.912])sew(spine,edge,across(counter,u,43),{pitch:.0094,length:.00261,width:.00051,lift:-.0011});
  for(const s of [-1,1]){
   const lapel=(u,v)=>{
    const q=2*u-1,t=.50+s*(.026+.144*v)+q*(.015+.049*Math.sin(Math.PI*v*.78));
    return at(t,.227+.755*v+.026*q*s*v,.0037+.0064*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(spine,cinder,lapel,29,34);
   const facing=(u,v)=>{
    const [x,y,z]=lapel((s<0?.742:.146)+.112*u,.10+.854*v);
    return [x,y,z+.0017+.0015*Math.sin(Math.PI*u)];
   };
   surface(spine,suede,facing,12,35);
   sew(spine,edge,across(facing,.826,44),{pitch:.0081,length:.00262,width:.00050,lift:.00107});
   const [x,y,z]=lapel(.52,.79);ball(spine,brass,x,y,z+.007,.0071,.0091,.0041);
  }
  const roll=(u,v)=>{
   const t=(u-.5)*2*Math.PI,c=Math.cos(t),[x,y,z]=top(u,.996-.025*v);
   return [x*(1-.194*v),y+(.016+.018*Math.max(0,-c))*L*Math.sin(v*Math.PI*.75),.015+(z-.015)*(1-.22*v)];
  };
  surface(spine,suede,roll,51,19);
  strip(spine,edge,along(roll,.087),.00305);
  const girdle=(u,v)=>{
   const t=(u-.5)*2*Math.PI;
   const [x,y,z]=top(u,.059+.144*v);
   const lip=.0042+.0014*Math.sin(Math.PI*v);
   return [x+lip*Math.sin(t),y,z+lip*Math.cos(t)];
  };
  surface(spine,suede,girdle,62,13);
  strip(spine,edge,along(girdle,.891,61),.0017);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   const trousers=fit(l.thigh,.011,.012);
   const shin=kit.boots?.startsWith('ironward-boots')?
    [row(-.399*L,.039,.044),row(-.290*L,.044,.052),row(-.207*L,.051,.059),row(.019*L,b.leg*.57,.064,.011)]:fit(l.shin,.010,.010);
   clothFrames.push(fitTrouserLeg(oxblood,l,L,trousers,shin));
   for(const back of [false,true]){
    const panel=follow(l.upper,s,back,back?.74:.83,trousers,back?'vent':true),dir=back?-1:1;
    const skirt=(u,v)=>{
     const q=2*u-1,t=s*.76+q*(.72+.23*v);
     const fold=.0105*Math.exp(-((q-.28*s+.15*v)**2)/.081)*Math.sin(v*Math.PI*.86);
     const x=(b.hip*.735+.029+.043*v+fold)*Math.sin(t)+s*.010*v*v;
     const y=(.019-(back?.498:.453)*v+.050*Math.abs(q)*v**4+.041*q*s*v)*L;
     const z=dir*(.136+.046*v+fold)*Math.cos(t);
     const theta=Math.atan2(x+l.upper.position.x,z-.015),[tx,ty,tz]=top(.5+theta/(2*Math.PI),.125);
     const speed=Math.min(1,v/.216),w=speed*speed*(3-2*speed);
     return [w*x+(1-w)*(tx-l.upper.position.x-.009*Math.sin(theta)),
      w*y+(1-w)*(ty+.015*L-l.upper.position.y-v*.469*L),
      w*z+(1-w)*(tz-.009*Math.cos(theta))];
    };
    surface(panel,back?smoke:melton,skirt,48,33);
    const turned=(u,v)=>{
     const [x,y,z]=skirt(u,.866+.132*v);
     return [x,y,z+dir*(.0021+.0015*Math.sin(Math.PI*v))];
    };
    surface(panel,cinder,turned,48,11);
    sew(panel,edge,along(turned,.897,57),{pitch:.0084,length:.0026,width:.00055,lift:dir*.00105});
    for(const u of [.09,.91])strip(panel,suede,across(skirt,u),.0035);
    if(!back){
     const crest=(u,v)=>{
      const [x,y,z0]=skirt(.40+(u-.5)*(.27-.10*v),.44+.25*v);
      return [x,y,z0+.006];
     };
     strip(panel,edge,along(crest,.78),.0022);
     for(const u of [.22,.51,.78])strip(panel,edge,across(crest,u),.00185);
    }
   }
  }
  return;
 }
 if(slot==='shoulders'){
  for(const a of arms){
   const dominant=a.s<0;
   const sample=(t,y,gap)=>{
    const run=Math.max(0,Math.min(.38,(.024-y/L)/.487));
    const ring=ownSleeve?sleevePanels(run,b,L,a,'fitted-linen'):null;
    const [rx,rz,z,x]=ring?[ring.ux,ring.uz,ring.uc,ring.ux0]:ringAt(a.bicep,y);
    return [x+(rx+gap)*Math.sin(t),y+(ring?crownSlope(run,Math.sin(t)*a.s,L,true):0),z+(rz+gap)*Math.cos(t)];
   };
   const lining=(u,v)=>{
    const q=2*u-1,t=q*(1.53-.15*v)+a.s*(.19-.16*v);
    const y=(.028-(dominant?.111:.094)*v-.022*q*q+.011*q*a.s*v)*L;
    return sample(t,y,.0033+.0027*Math.sin(Math.PI*v));
   };
   surface(a.arm,suede,lining,40,24);
   sew(a.arm,edge,along(lining,.938,47),{pitch:.0086,length:.00238,width:.00051,lift:.00093});
   // Each forged piece ends with a rolled return following its own
   // arc. Only the upper plate overlaps the next, not the full liner.
   for(let n=0;n<(dominant?3:2);n++){
    const cap=(u,v)=>{
     const q=2*u-1,w=(.70-.087*n)*(.67+.33*Math.sin(Math.PI*(.13+.83*v))**.53);
     const t=a.s*(.165+.110*n)+q*w*1.65;
     const y=(.022-.025*n-.042*v-.016*q*q+.005*q*a.s*v)*L;
     const crown=.0054*(1-q*q)*Math.sin(Math.PI*v)**.81;
     return sample(t,y,.0102-.0012*n+crown);
    };
    surface(a.arm,n===2?iron:steel,cap,37,24);
    strip(a.arm,edge,along(cap,.915,44),.00146);
    surface(a.arm,iron,(u,v)=>{
     const [x,y,z]=cap(u,1),[,,zc,xc]=ringAt(a.bicep,y);
     return [x+(xc-x)*.040*v,y+.0039*L*v,z+(zc-z)*.052*v];
    },37,6);
    for(const u of [.26,.76]){
     const [x,y,z]=cap(u,.43);ball(a.arm,brass,x,y,z+.0027,.00287,.00316,.00184);
    }
   }
  }
  return;
 }
 if(slot==='pants'){
  loft(spine,oxblood,[row(-.062*L,b.hip+.031,.120),row(-.029*L,b.hip+.037,.126),row(.024*L,b.waist+.039,.113)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   const trousers=fit(l.thigh,.011,.012);
   const shin=kit.boots?.startsWith('ironward-boots')?
    [row(-.397*L,.035,.043),row(-.282*L,.047,.051),row(-.188*L,.050,.055),row(.016*L,b.leg*.58,.061,.011)]:fit(l.shin,.012,.012);
   clothFrames.push(fitTrouserLeg(oxblood,l,L,trousers,shin));
   const cuisse=(u,v)=>{
    const q=2*u-1,t=s*.332+q*(.742+.083*v);
    const y=(-.345+.363*v+.026*q*q)*L,[rx,rz,z,x]=ringAt(trousers,y);
    const ridge=.0053*Math.cos(q*Math.PI*.5)*Math.sin(Math.PI*v);
    return [x+(rx+.0082+ridge)*Math.sin(t),y,z+(.0094+rz+ridge)*Math.cos(t)];
   };
   surface(l.upper,steel,cuisse,37,25);
   for(const u of [.074,.917])strip(l.upper,edge,across(cuisse,u,34),.00171);
   for(const v of [.076,.879])strip(l.upper,iron,along(cuisse,v,41),.00189);
   const flank=(u,v)=>{
    const q=2*u-1,t=s*(.86+.12*v)+q*.37;
    const y=(-.275+.304*v+.031*q*q)*L,[rx,rz,z,x]=ringAt(trousers,y);
    return [x+(rx+.0125)*Math.sin(t),y,z+(rz+.0143)*Math.cos(t)];
   };
   surface(l.upper,iron,flank,28,19);
   for(const v of [.173,.756]){
    const hinge=(u,h)=>{
     const [x,y,z]=flank(.22+.56*u,v+.072*h);
     return [x,y,z+.00182+.0017*Math.sin(Math.PI*u)];
    };
    surface(l.upper,suede,hinge,18,10);
    const [x,y,z]=hinge(.50,.50);ball(l.upper,brass,x,y,z+.00275,.0036,.0041,.0021);
   }
   const cup=(u,v)=>{
    const q=2*u-1,t=q*(1.18+.069*Math.sin(Math.PI*v));
    const y=(.039-.142*v-.026*q*q)*L,[rx,rz,z,x]=ringAt(shin,y);
    const roll=.009+.0079*Math.sin(Math.PI*v)*Math.cos(q*Math.PI*.47);
    return [x+(rx+roll)*Math.sin(t),y,z+(rz+roll)*Math.cos(t)];
   };
   surface(l.lower,steel,cup,31,24);
   for(const v of [.094,.899])strip(l.lower,edge,along(cup,v,36),.0038);
   strip(l.lower,iron,across(cup,.50),.0048);
  }
  return;
 }
 const plateFit=(theta,y)=>{
  const f=Math.max(0,Math.min(1,(.086*L-y)/(.131*L))),c=Math.cos(theta);
  const hip=1/Math.hypot(Math.sin(theta)/(b.hip+.010),c/(.110*b.depth+.013+.006*Math.max(0,-c)));
  const p=pattern(theta,y);
  return Math.max(p,p*(1-f)+hip*f);
 };
 const under=(u,v)=>{
  const t=(u-.5)*2*Math.PI,[x,y,z]=wrappedJacket(t,v,L,plateFit,.37);
  const radius=Math.hypot(x,z-.015),front=Math.max(0,Math.cos(t));
  const compression=(.0031+.0128*(1-v)**1.44)*front**1.8;
  const fit=Math.max(plateFit(t,y)+.0049,radius-compression);
  return [fit*Math.sin(t),y,.015+fit*Math.cos(t)];
 };
 // An internal fit minimum uses the actual shaped liner, not a
 // constant radial padding that hides intersecting layers at the hip.
 const liningAt=(t,y)=>{
  const u=.5+t/(2*Math.PI);
  let v=Math.max(0,Math.min(1,(y/L+.084)/.393)),p;
  for(let n=0;n<5;n++){
   p=under(u,v);
   v=Math.max(0,Math.min(1,v+(y-p[1])/(.393*L)));
  }
  return Math.hypot(p[0],p[2]-.015);
 };
 surface(spine,suede,under,64,34);
 const treated=finish(0x596d74,'forged'),padCloth=finish(0x66514b,'wool');
 const back=(u,v)=>{
  const q=2*u-1,theta=Math.PI+q*(.963+.312*v);
  const at=(.5+theta/(2*Math.PI))%1;
  const [x,y,z]=under(at,.220+.684*v-.063*q*q*v);
  const depth=.0054+.0044*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
  return [x+depth*Math.sin(theta),y,z+depth*Math.cos(theta)];
 };
 surface(spine,padCloth,back,43,29);
 for(const side of [-1,1]){
  const backFlange=(u,v)=>{
   const q=2*u-1,centre=.50+side*(.148+.057*v);
   const [x,y,z]=back(centre+q*(.107+.040*Math.sin(Math.PI*v)),.130+.764*v-.071*q*side);
   return [x,y,z-.0035-.0048*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
  };
  surface(spine,treated,backFlange,31,29);
  for(const u of [.130,.891])strip(spine,iron,across(backFlange,u,39),.00185);
  for(const v of [.19,.773]){
   const [x,y,z]=backFlange(.64,v);
   ball(spine,brass,x,y,z-.0028,.0036,.0039,.0019);
  }
 }
 const breast=(u,v)=>{
  const q=2*u-1,t=q*1.40,d=Math.abs(q);
  const top=.330-.042*Math.exp(-((q/.28)**2))-.025*d**3;
  const bot=.022+.030*d*d-.012*Math.cos(3*q),y=(bot+(top-bot)*v)*L;
  const base=plateFit(t,y);
  const bridge=Math.max(0,(plateFit(t-.23,y)+plateFit(t+.23,y))*.5-base);
  const r=Math.max(liningAt(t,y)+.0038,base+.0137+.0062*Math.sin(Math.PI*v)+Math.min(.0084,bridge*.66));
  const ridge=.0096*(1-d)**4*Math.sin(Math.PI*v)**.72;
  return [r*Math.sin(t),y,.015+r*Math.cos(t)+ridge];
 };
 surface(spine,steel,breast,54,29);
 for(const end of [0,1])surface(spine,iron,(u,v)=>{
  const [x,y,z]=breast(u,end);return [x*(1-.012*v),y+(end===0?.0062:-.0064)*v,z-.0138*v];
 },54,8);
 for(const v of [.020,.966])strip(spine,edge,along(breast,v),.0039);
 for(const u of [.022,.979])strip(spine,iron,across(breast,u),.0039);
 for(const side of [-1,1]){
  const shell=(u,v)=>{
   const t=side*(.99+.23*v)+(2*u-1)*.45;
   const y=(.020+.274*v+.025*Math.cos(t))*L;
   const r=Math.max(liningAt(t,y)+.0031,plateFit(t,y)+.0113+.0059*Math.sin(v*Math.PI*.82));
   return [r*Math.sin(t),y,.015+r*Math.cos(t)];
  };
  surface(spine,iron,shell,34,23);
  for(const v of [.082,.907])strip(spine,edge,along(shell,v,28),.00245);
  for(const x of [.15,.35,.64,.83]){
   const [a,y,z]=shell(x,.76);ball(spine,brass,a,y,z+.006,.0056,.0056,.0039);
  }
 }
 for(let band=0;band<3;band++){
  const laminate=(u,v)=>{
   const q=2*u-1,t=q*1.53;
   const scallop=.012*(1-Math.cos(5.3*t))*(1-v)**2;
   const y=(-.080+.037*band+.031*v+scallop)*L;
   const r=Math.max(liningAt(t,y)+.0043+.0018*band,plateFit(t,y)+.0105+.0022*band+.0029*Math.sin(Math.PI*v));
   return [r*Math.sin(t),y,.015+r*Math.cos(t)];
  };
  surface(spine,band===1?iron:steel,laminate,48,15);
  strip(spine,edge,along(laminate,.091),.0032);
  for(const u of [.154,.744]){
   const [x,y,z]=laminate(u,.55);ball(spine,brass,x,y,z+.005,.0046,.0047,.0036);
  }
 }
 const badge=(u,v)=>{
  const q=2*u-1;
  const [x,y,z]=breast(.5+q*.155,.40+.24*v-.057*Math.abs(q)*(1-v));
  return [x,y,z+.0036+.0047*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
 };
 surface(spine,iron,badge,31,18);
 for(const v of [.07,.937])strip(spine,edge,along(badge,v),.00225);
 for(const u of [.078,.923])strip(spine,edge,across(badge,u),.00225);
 const ornament=(path)=>strip(spine,brass,path.map(([u,v])=>{const [x,y,z]=badge(u,v);return [x,y,z+.004];}),.0026);
 ornament([[.19,.25],[.26,.53],[.37,.43],[.50,.79],[.63,.43],[.74,.53],[.81,.25],[.19,.25]]);
 ornament([[.36,.25],[.42,.40],[.50,.36],[.58,.40],[.64,.25]]);
 const piping=(u,v)=>{
  const t=(u-.5)*Math.PI*2,c=Math.cos(t),[x,y,z]=under(u,.995-.024*v);
  return [x*(1-.228*v),y+(.012+.019*Math.max(0,-c))*L*Math.sin(Math.PI*v),.015+(z-.015)*(1-.217*v)];
 };
 surface(spine,oxblood,piping,56,15);
 strip(spine,edge,along(piping,.47,54),.0019);
}
