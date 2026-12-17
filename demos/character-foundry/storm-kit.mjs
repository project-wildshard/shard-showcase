import * as T from 'three';
import {hangRainYoke,lamellaSettle} from './panel-hang.mjs';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {ringAt,wristPattern} from './garment-cuff.mjs';
import {sew} from './sewn-stitch.mjs';
import {crownSlope,fitTailoredSleeve,sleeveCuffPlan,sleevePanels} from './tailored-sleeve.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';

// Layered lacquered steel over a rider's weatherproof textile on the
// Foundry rig. Curved panels and staggered seams are geometry.
export function fitStorm(slot,{spine,b,L,trunk,arms,legs,kit,pattern,clothFrames},{loft,row,fit,surface,strip,ball,material,follow}){
 const wool=finish(0x2e3c54,'wool'),steel=finish(0x8b99a9,'forged'),blade=finish(0x536f91,'forged');
 const ink=finish(0x303641,'hide'),azure=finish(0x41667c,'pearl'),metal=material(0xbaa16f,.47,.54);
 const edge=(f,v,n=28)=>Array.from({length:n},(_,j)=>f(j/(n-1),v));
 const line=(f,u,n=24)=>Array.from({length:n},(_,j)=>f(u,j/(n-1)));
 const riderCut=ease=>{
  const fitted=fittedFieldShell(L,b,pattern,ease);
  return (u,v)=>{
   const t=(u-.5)*2*Math.PI,c=Math.cos(t),s=Math.sin(t),front=Math.max(0,c);
   const [x,y,z]=fitted(u,v);
   const clavicle=Math.max(0,(v-.825)/.175)**1.35*Math.exp(-((Math.abs(s)-.72)**2)/.10)*front;
   const bridge=(b.feminine?1:.40)*front**4*(.0105*Math.exp(-((v-.62)**2)/.0155)+.005*Math.exp(-((v-.48)**2)/.032));
   return [x+(.0045*clavicle+bridge)*s,y+.0118*clavicle*L,z+(.0043*clavicle+bridge)*c];
  };
 };
 const ownSleeve=kit.body==='storm-lancer-body-0'||kit.robe==='storm-lancer-robe-0';
 const sleeveCut=slot==='robe'?0x304761:0x354962;
 if(slot==='body'||slot==='robe')for(const arm of arms)
  clothFrames.push(fitTailoredSleeve(spine,finish(sleeveCut,'waxed'),b,L,arm,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true}));
 if(slot==='body'){
  const wax=finish(0x354962,'waxed'),seam=material(0x83958e,.89),shell=riderCut(.25);
  const oilCloth=finish(0x556f7d,'waxed'),edgeLeather=finish(0x625b49,'hide');
  for(const [a,z] of [[0,.213],[.213,.50],[.50,.787],[.787,1]])
   surface(spine,wax,(u,v)=>shell(a+(z-a)*u,v),25,34);
  const anchor=(u,v,raise)=>{
   const t=(u-.5)*Math.PI*2,[x,y,z]=shell(u,v);
   return [x+raise*Math.sin(t),y,z+raise*Math.cos(t)];
  };
  const stormFlap=(u,v)=>{
   const centre=.537-.091*v+.024*Math.sin(Math.PI*v);
   const half=.024+.019*v+.017*Math.sin(Math.PI*v);
   const q=2*u-1,loft=.0027+.0047*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return anchor(centre+q*half,.126+.857*v+.012*q*v,loft);
  };
  surface(spine,oilCloth,stormFlap,31,40);
  strip(spine,ink,line(stormFlap,.92,41),.0019);
  sew(spine,seam,line(stormFlap,.86,44),{pitch:.0079,length:.0029,width:.00055,lift:.0012});
  for(const v of [.23,.37,.52,.68,.82]){
   const [x,y,z]=stormFlap(.77,v);
   ball(spine,metal,x,y,z+.0028,.0046,.0046,.0023);
  }
  // A thin saddle-stiffened carrier is sewn into the coat. Three
  // staggered lames overlap across it rather than floating apart.
  const carrier=(u,v)=>{
   const q=2*u-1,center=.460+.079*v,span=.103+.090*Math.sin(Math.PI*v*.84);
   return anchor(center+q*span,.415+.514*v+.068*q*(1-v)-.035*q*q,
    .0050+.0053*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
  };
  surface(spine,ink,carrier,42,31);
  for(const u of [.069,.934])sew(spine,seam,line(carrier,u,46),{pitch:.0071,length:.00252,width:.00054,lift:.00117});
  for(let i=0;i<3;i++){
   const plate=(u,v)=>{
    const q=2*u-1,s=(.412-.029*i)*(1-.109*v);
    const [x,y,z]=carrier(.477+.054*i+q*s,.055+.258*i+.313*v+.052*q-.063*q*q);
    const fold=.0042*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+.0018*Math.cos(q*6.7)*Math.sin(Math.PI*v);
    return [x,y,z+.0017+fold];
   };
   const pivot=plate(.51,.967),plateMount=new T.Group();
   plateMount.name='mounted riding plate';plateMount.position.set(...pivot);spine.add(plateMount);
   const fittedPlate=(u,v)=>plate(u,v).map((n,j)=>n-pivot[j]);
   surface(plateMount,i===1?blade:finish(i===0?0x5b778b:0x91a7b3,'forged'),fittedPlate,40,23);
   strip(plateMount,ink,edge(fittedPlate,.069,39),.00115);
   for(const u of [.116,.894]){
    const [x,y,z]=fittedPlate(u,.72);
    ball(plateMount,metal,x,y,z+.00166,.00285,.00296,.00165);
   }
   clothFrames.push((phase,walk)=>{plateMount.rotation.x=-lamellaSettle(phase,walk,i);});
  }
  // Split riding vents are lap-seamed from the back yoke into the
  // waist, which avoids a rigid plate and leaves the ribs free to turn.
  for(const side of [-1,1]){
   const panel=(u,v,d=0)=>{
    const q=2*u-1,t=side*(.031+.075*v)+q*(.046+.056*v);
    const y=.199+.741*v-.057*q*side*v**2;
    const roll=.0033*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    const crease=.0021*Math.sin(8.7*q+3.3*v)*Math.sin(Math.PI*v)*(1-Math.abs(q));
    return anchor((1+t)%1,y,.0022+d+roll+crease);
   };
   surface(spine,side>0?oilCloth:wax,(u,v)=>panel(u,v),37,32);
   const edgeLine=(u,v)=>panel(side>0?.053+.056*u:.894+.054*u,.108+.759*v,.00142);
   surface(spine,ink,edgeLine,9,30);
   sew(spine,seam,line(edgeLine,.46,41),{pitch:.0082,length:.00274,width:.00053,lift:.00107});
  }
  const hitch=(u,v)=>{
   const q=2*u-1,t=(1+.102*q)%1;
   return anchor(t,.197+.048*v+.011*q*q,.0032+.0023*Math.sin(Math.PI*v));
  };
  surface(spine,edgeLeather,hitch,32,11);
  sew(spine,seam,edge(hitch,.83,42),{pitch:.0084,length:.0026,width:.00053,lift:.0011});
  for(const u of [.14,.86]){
   const [x,y,z]=hitch(u,.494);
   ball(spine,metal,x,y,z-.0022,.0038,.0040,.00177);
  }
  const neckBinding=(u,v)=>anchor(.342+.316*u,.976+.018*v+.010*Math.sin(Math.PI*u),.0020);
  surface(spine,ink,neckBinding,41,7);
  sew(spine,seam,edge(neckBinding,.54,45),{pitch:.0072,length:.0023,width:.00046,lift:.0010});
  for(const side of [-1,1]){
   const dart=v=>anchor(.50+side*(.108+.113*Math.sin(1.15*v)+.026*v),.149+.781*v,.00205);
   sew(spine,seam,Array.from({length:47},(_,i)=>dart(i/46)),{pitch:.0094,length:.0026,width:.00048,lift:.00097});
  }
  for(const side of [-1,1]){
   const backDart=(u,v)=>anchor((side<0?.11:.89)+side*.031*(1-v)+(u-.5)*.013,.192+.728*v,.0021);
   surface(spine,wax,backDart,7,32);
   sew(spine,seam,line(backDart,.81,40),{pitch:.0098,length:.0028,width:.0005,lift:.0011});
  }
 }
 if(slot==='shoulders'){
  for(const a of arms){
   const lead=a.s<0;
   // Contrasting shapes: one mounted hard saddle, one weather flap.
   const pad=(u,v,metalLift=0)=>{
    const q=2*u-1,t=q*((lead?1.272:1.10)-.101*v)+a.s*(.143-.151*v);
    const y=((lead?.021:.014)-(lead?.072:.061)*v-.020*q*q+.012*q*a.s)*L;
    const run=Math.max(0,Math.min(.42,(.024-y/L)/.487));
    const sleeve=ownSleeve?sleevePanels(run,b,L,a,'fitted-linen'):null;
    const [rx,rz,z,x]=sleeve?[sleeve.ux,sleeve.uz,sleeve.uc,sleeve.ux0]:ringAt(a.bicep,y);
    const rise=(ownSleeve?.0022:lead?.0048:.0040)+.0025*Math.sin(Math.PI*v)*Math.sin(Math.PI*u)+metalLift;
    const slope=sleeve?crownSlope(run,Math.sin(t)*a.s,L,true):0;
    return [x+(rx+rise)*Math.sin(t),y+slope,z+(rz+rise)*Math.cos(t)];
   };
   surface(a.arm,ink,pad,33,25);
   sew(a.arm,metal,edge(pad,.90,37),{pitch:.0076,length:.0026,width:.00050,lift:.0012});
   if(!lead)continue;
   for(const i of [0,1]){
    const shingle=(u,v)=>{
     const q=2*u-1,w=(.38-.037*i)*Math.sin(.45+.75*Math.PI*v);
     const rise=.0018+.0038*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     return pad(.50+q*w,.065+.37*i+.45*v-.029*q*q*v,rise);
    };
    surface(a.arm,i===0?steel:blade,shingle,26,18);
    strip(a.arm,ink,edge(shingle,.91),.0017);
    for(const u of [.22,.78]){
     const [x,y,z]=shingle(u,.63);ball(a.arm,metal,x,y,z+.0028,.0036,.0036,.0022);
    }
   }
  }
 }
 if(slot==='pants'){
  const wax=finish(0x364452,'waxed');
  loft(spine,ink,[row(-.067*L,b.hip+.023,.111),row(-.025*L,b.hip+.029,.118),row(.023*L,b.waist+.030,.106)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.0078,.0101);
   const shin=kit.boots==='storm-lancer-boots-0'?
    [row(-.399*L,.037,.044),row(-.322*L,.040,.049),row(-.249*L,.047,.054),row(-.194*L,.052,.061),row(.018*L,b.leg*.56,.063,.012)]:fit(l.shin,.009,.011);
   clothFrames.push(fitTrouserLeg(wax,l,L,thigh,shin));
   const pad=(u,v)=>{
    const q=2*u-1,t=s*(.78+.14*v)+q*(.30+.35*Math.sin(Math.PI*v));
    const y=(-.294+.315*v+.012*q*q)*L,[rx,rz,z,x]=ringAt(thigh,y);
    const ease=.0032+.0037*Math.sin(Math.PI*v)*(1-q*q);
    return [x+(rx+ease)*Math.sin(t),y,z+(rz+ease)*Math.cos(t)];
   };
   surface(l.upper,wool,pad,25,24);
   for(const u of [.12,.89])sew(l.upper,metal,line(pad,u,35),{pitch:.0101,length:.0027,width:.00051,lift:.0012});
   if(s<0)for(let j=0;j<2;j++){
    const guard=(u,v)=>{
     const [x,y,z]=pad(.07+.86*u,.463+.207*j+.172*v);
     const d=.0034+.0053*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     return [x,y,z+d];
    };
    surface(l.upper,j===0?blade:steel,guard,22,13);
    strip(l.upper,ink,edge(guard,.91),.0016);
   }
   const knee=(u,v)=>{
    const q=2*u-1,t=q*(.74+.40*Math.sin(Math.PI*v)),y=(.021-.112*v-.024*q*q+.011*q*q*v)*L;
    const [rx,rz,z,x]=ringAt(shin,y),ease=.0039+.0045*Math.sin(Math.PI*v)*(1-q*q);
    return [x+(rx+ease)*Math.sin(t),y,z+(rz+ease)*Math.cos(t)];
   };
   surface(l.lower,wool,knee,29,21);
   for(const u of [.11,.89])sew(l.lower,azure,line(knee,u,31),{pitch:.0086,length:.0024,width:.00049,lift:.0010});
   strip(l.lower,wool,edge(knee,.952,45),.0013);
  }
 }
 if(slot==='gloves'){
  for(const a of arms){
   const base=wristPattern(a.forearm,L,a.s,{longSleeve:true,desert:true});
   const cuff=(u,v)=>base(u,.12+.66*v);
   surface(a.fore,ink,cuff,32,23);
   for(const v of [.121,.89])sew(a.fore,metal,edge(cuff,v,46),{pitch:.0065,length:.0025,width:.0005,lift:.0012});
   // Single slim bracer blade follows the cuff, not the hand joint.
   const splint=(u,v)=>{
    const q=2*u-1,at=.465+q*(.147-.041*v)*Math.sin(.42+.81*Math.PI*v);
    const [x,y,z]=cuff(at,.12+.72*v);
    return [x,y,z+.0036+.0047*(1-q*q)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,blade,splint,23,23);
   for(const u of [.11,.92])strip(a.fore,steel,line(splint,u),.00146);
  }
 }
 if(slot==='robe'){
  const wax=finish(0x304761,'waxed'),seam=material(0x85988f,.87),wrap=riderCut(.34);
  for(const [a,z] of [[0,.27],[.27,.50],[.50,.74],[.74,1]])
   surface(spine,wax,(u,v)=>wrap(a+(z-a)*u,v),24,31);
  const weatherShield=(u,v)=>{
   const q=2*u-1,t=(.5+(q*.102+.061*v)*Math.sin(.56+1.76*v)-.5)*2*Math.PI;
   const [x,y,z]=wrap(.5+t/(2*Math.PI),.395+.58*v+.04*q);
   const ease=.0032+.0036*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return [x+ease*Math.sin(t),y,z+ease*Math.cos(t)];
  };
  surface(spine,ink,weatherShield,30,26);
  seamPath(weatherShield,.86);
  const welt=(u,v)=>{
   const [x,y,z]=weatherShield(.046+.119*u,.072+.859*v);
   const rise=.00118+.00119*Math.sin(Math.PI*u);
   return [x-.0007*Math.sin(Math.PI*u),y,z+rise];
  };
  surface(spine,wax,welt,11,39);
  seamPath(welt,.714);
  function seamPath(f,u){
   sew(spine,seam,line(f,u,39),{pitch:.0074,length:.0026,width:.00054,lift:.00119});
  }
  for(const v of [.26,.49,.72,.88]){
   const [x,y,z]=weatherShield(.67,v);
   ball(spine,metal,x,y,z+.00258,.00383,.00434,.00215);
  }
  // Wind collar is raised only at the back and has a deliberate front
  // break rather than a funnel perched over the torso.
  const collar=(u,v)=>{
   const t=.36+(2*Math.PI-.72)*u,back=Math.max(0,-Math.cos(t));
   const [x,y,z]=wrap((.5+t/(2*Math.PI))%1,.985-.007*v);
   const cinch=.132*v*(.38+.62*back);
   return [x*(1-cinch),y+(.010+.031*back)*v*L,.015+(z-.015)*(1-cinch)];
  };
  surface(spine,ink,collar,46,20);
  sew(spine,seam,edge(collar,.87,55),{pitch:.009,length:.00265,width:.00056,lift:.0012});
  // Stitched back yoke and vent keeper carry the coat across the seat.
  // The seam converges at the spine; tail pieces remain free to move.
  const rainYoke=(u,v)=>{
   const q=2*u-1,a=q*(.204+.021*v),t=(a+1)%1;
   const [x,y,z]=wrap(t,.679+.278*v+.131*q*q*(1-v));
   const r=.0033+.0030*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return [x-r*Math.sin(a*2*Math.PI),y,z-r*Math.cos(a*2*Math.PI)];
  };
  const yoke=new T.Group(); yoke.name='storm coat pinned back yoke';spine.add(yoke);
  surface(yoke,finish(0x3d5060,'waxed'),rainYoke,49,29);
  const selvedge=(u,v)=>{
   const [x,y,z]=rainYoke(.023+.954*u,.037+.088*v);
   return [x,y,z-.00122-.00141*Math.sin(Math.PI*v)];
  };
  surface(yoke,ink,selvedge,47,10);
  sew(yoke,seam,edge(selvedge,.81,57),{pitch:.0080,length:.0026,width:.00052,lift:-.00111});
  clothFrames.push(hangRainYoke(yoke,rainYoke(.50,1)[1],.132*L,.58));
  const vent=(u,v)=>{
   const q=2*u-1,a=q*(.031+.012*Math.sin(Math.PI*v)),t=(a+1)%1;
   const [x,y,z]=wrap(t,.113+.573*v);
   return [x-.003*Math.sin(a*2*Math.PI),y,z-.0053-.0029*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
  };
  surface(spine,wax,vent,19,31);
  for(const u of [.12,.895])sew(spine,seam,line(vent,u,43),{pitch:.0083,length:.00265,width:.00053,lift:.00115});
  const waist=(u,v)=>{
   const t=(u-.5)*Math.PI*2,[x,y,z]=wrap(u,.059+.089*v+.004*Math.sin(t));
   const offset=.0038+.0028*Math.sin(Math.PI*v);
   return [x+offset*Math.sin(t),y,z+offset*Math.cos(t)];
  };
  surface(spine,ink,waist,68,10);
  strip(spine,blade,edge(waist,.83,69),.0017);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.010,.012);
   const shin=kit.boots==='storm-lancer-boots-0'?
    [row(-.399*L,.037,.044),row(-.317*L,.042,.049),row(-.249*L,.046,.054),row(-.193*L,.051,.061),row(.016*L,b.leg*.57,.064,.011)]:fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(wool,l,L,thigh,shin));
   for(const back of [false,true]){
    const attached=follow(l.upper,s,back,back?.72:.78,thigh);
    const gored=fieldTail(L,b,l,s,back,wrap,s<0?.298:.326,back&&s<0?.495:.536);
    const panel=(u,v)=>{
     const q=2*u-1,[x,y,z]=gored(.5+(u-.5)*(1-(back?.035:.102)*v),v);
     const fold=.0061*Math.sin(10.3*q+4.2*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     return [x+s*.0050*v*v,y+(.017+.018*q*s)*v*v*L,z+(back?-1:1)*fold];
    };
    surface(attached,back?wax:wool,panel,42,25);
    sew(attached,seam,edge(panel,.964,63),{pitch:.0089,length:.0025,width:.00050,lift:.001});
    for(const u of [.10,.90])strip(attached,ink,line(panel,u,31),.00155);
   }
  }
 }
 if(slot==='boots'){
  const leather=finish(0x303a49,'hide'),wax=finish(0x344558,'waxed'),thread=material(0x9d9a86,.93);
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   loft(l.foot,ink,[row(-.071,.048,.104,.052),row(-.062,.051,.107,.052),row(-.052,.051,.107,.052)]);
   const boot=(u,v)=>{
    const t=(u-.5)*Math.PI*2,c=Math.cos(t),f=Math.max(0,c),r=.050-.014*v;
    return [r*(.927+.073*f)*Math.sin(t)+side*.0079*f**5*(1-.64*v),-.055+.081*v+.009*c*c*v,.052+(.107-.046*v)*c];
   };
   surface(l.foot,leather,boot,49,28);
   sew(l.foot,thread,edge(boot,.07,65),{pitch:.0059,length:.0020,width:.00046,lift:.00115});
   const toe=(u,v)=>{
    const q=2*u-1,[x,y,z]=boot(.5+.237*q,.066+(.38-.13*q*q)*v);
    return [x,y+.00165+.00235*Math.sin(Math.PI*v),z+.00252*Math.cos(Math.PI*q*.50)];
   };
   surface(l.foot,leather,toe,42,19);
   sew(l.foot,thread,edge(toe,.847,47),{pitch:.0055,length:.0022,width:.00049,lift:.00105});
   const vamp=(u,v)=>{
    const [x,y,z]=boot(.50+(u-.5)*(.34-.127*v),.374+.570*v);
    return [x,y+.0021,z+.0021];
   };
   surface(l.foot,wax,vamp,26,25);
   for(const u of [.12,.88])strip(l.foot,leather,line(vamp,u),.00155);
   for(const v of [.17,.35,.53,.71,.89]){
    const [x,y,z]=vamp(.24,v),[ex,ey,ez]=vamp(.76,v+.07);
    strip(l.foot,ink,[[x,y+.002,z+.001],[.5*(x+ex),.5*(y+ey)+.003,.5*(z+ez)+.002],[ex,ey+.002,ez+.001]],.00145);
   }
   const gaiter=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.415+.186*v+.009*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y);
    const fold=.00265*Math.sin(8.1*t+15*v)*(1-v)**2;
    return [x+(rx+.0089+fold)*Math.sin(t),y,z+(rz+.0099+fold)*c];
   };
   surface(l.lower,leather,gaiter,46,28);
   strip(l.lower,ink,edge(gaiter,.946,54),.0021);
   const guard=(u,v)=>{
    const q=2*u-1,[x,y,z]=gaiter(.50+q*(.199-.052*v),.18+.68*v-.037*q*q);
    return [x,y,z+.0037+.0046*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(l.lower,blade,guard,32,25);
   for(const u of [.11,.91])strip(l.lower,ink,line(guard,u),.00156);
   for(const v of [.26,.73]){
    const strap=(q,w)=>{
     const [x,y,z]=gaiter(q,.25+.48*v+.071*w+.013*Math.cos(q*Math.PI*2));
     const t=(q-.5)*Math.PI*2;
     return [x+.0029*Math.sin(t),y,z+.0061*Math.cos(t)];
    };
    surface(l.lower,ink,strap,48,8);
    const [x,y,z]=strap(.69,.51);ball(l.lower,metal,x+.0044*side,y,z+.0029,.0061,.0068,.0034);
   }
  }
 }
}
