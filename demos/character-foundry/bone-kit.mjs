import * as T from 'three';
import {flexPocket} from './panel-hang.mjs';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitAnkleGusset,ringAt,wristPattern} from './garment-cuff.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {crownSlope,fitTailoredSleeve,sleeveCuffPlan,sleevePanels} from './tailored-sleeve.mjs';
import {sew} from './sewn-stitch.mjs';

export function fitBone(slot,{spine,b,L,trunk,arms,legs,kit,pattern,clothFrames},{loft,row,fit,surface,strip,ball,material,follow}){
 const felt=finish(0x64604e,'wool'),clay=finish(0x877a63,'hide'),wood=finish(0x67553e,'hide');
 const soil=finish(0x504c37,'waxed'),dyed=finish(0x756f52,'linen');
 const dark=finish(0x3e3832,'hide'),ivory=finish(0xc0ae86,'pearl'),seed=material(0x5d6c4c,.83,.07);
 const brass=material(0xa18d64,.57,.38);
 const curve=(f,n=27)=>Array.from({length:n},(_,i)=>f(i/(n-1))),edge=(f,v)=>curve(u=>f(u,v)),line=(f,u)=>curve(v=>f(u,v));
 const shell=fittedFieldShell(L,b,pattern,.27,{chestBridge:true}),wax=finish(0x646755,'waxed'),thread=material(0xb0a085,.91);
 const stitch=(parent,points)=>sew(parent,thread,points,{pitch:.0086,length:.00274,width:.00054,lift:.00114});
 const offset=(u,v,d=0)=>{
  const t=(u-.5)*2*Math.PI,[x,y,z]=shell(u,v);
  return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
 };
 const cloth=(m)=>{for(const [a,z] of [[0,.248],[.248,.50],[.50,.757],[.757,1]])surface(spine,m,(u,v)=>shell(a+(z-a)*u,v),24,34);};
 const belt=(u,v)=>offset(u,.061+.109*v,.0039+.0026*Math.sin(Math.PI*v));
 if(slot==='body'){
  const oat=finish(0x827461,'linen'),smock=finish(0x62694c,'linen'),hemWax=finish(0x73634b,'waxed');
  cloth(oat);
  // Cover the arm transition with an actual sewn sleeve, while the
  // lower edge ends up the bicep and leaves the rest of the arm bare.
  for(const a of arms){
   const sleeve=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(.028-.125*v-.007*c*v**4)*L;
    const [rx,rz,z,x]=ringAt(a.bicep,y),d=.0049+.0030*Math.sin(Math.PI*v)*Math.sin(3.1*t+v*6);
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*c];
   };
   surface(a.arm,oat,sleeve,44,23);
   strip(a.arm,clay,edge(sleeve,.950),.00188);
   stitch(a.arm,edge(sleeve,.866));
  }
  // The green work bib takes the weight of the joined waist pocket.
  // It conforms to the measured canvas shirt without a plate shell.
  const bib=(u,v)=>{
   const q=2*u-1,m=.481+.054*v+.021*Math.sin(Math.PI*v),w=.072+.052*Math.sin(Math.PI*v)+.013*v**2;
   const press=.0034*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+.0039*Math.exp(-((q-.26)**2)/.14)*Math.sin(Math.PI*v);
   return offset(m+q*w,.128+.812*v+.031*q*v,.0031+press);
  };
  surface(spine,smock,bib,44,35);for(const u of [.069,.93])stitch(spine,line(bib,u));
  const facing=(u,v)=>{
   const [x,y,z]=bib(.077+.846*u,.922+.061*v);
   const roll=.0010+.00182*Math.sin(Math.PI*v);
   return [x+(u-.5)*roll*.37,y+.00145*Math.sin(Math.PI*v),z+roll];
  };
  surface(spine,hemWax,facing,37,10);stitch(spine,edge(facing,.83));

  // Two wide canvas carriers continue over the yoke and cross on the
  // back. They carry the heavy pocket without a second coat shell.
  for(const side of [-1,1]){
   const carrier=(u,v)=>{
    const q=2*u-1,angle=.5+side*(.201+.086*Math.sin(Math.PI*v)+.325*v**1.39);
    return offset((angle+q*(.032-.006*v)+1)%1,.203+.777*Math.sin(Math.PI*v*.87),
     .0038+.0031*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+.0032*v);
   };
   surface(spine,hemWax,carrier,22,43);
   for(const u of [.112,.89])stitch(spine,curve(v=>carrier(u,v),43));
   for(const u of [.26,.75]){
    const [x,y,z]=carrier(u,.089);
    ball(spine,brass,x,y,z+.0025,.0034,.0036,.00215);
   }
  }
  const skirting=(u,v)=>{
   const a=(u-.5)*Math.PI*1.49;
   const [x,y,z]=belt(.5+.39*(u-.5),.30);
   const gather=Math.sin(11.8*u+2.8*v)*Math.sin(Math.PI*v)*.0051;
   const spread=(.012+.019*Math.sin(Math.PI*u))*v;
   const scallop=(.056+.049*Math.sin(Math.PI*u)**1.6)*v*L;
   return [x+spread*Math.sin(a),y-scallop,z+(.0053+gather)*Math.cos(a)+.024*v];
  };
  surface(spine,smock,skirting,38,21);
  const selvedge=(u,v)=>{
   const [x,y,z]=skirting(u,.869+.127*v);
   return [x,y,z+.00201];
  };
  surface(spine,hemWax,selvedge,32,9);stitch(spine,edge(selvedge,.83));
  for(const side of [-1,1]){
   const patch=(u,v)=>{
    const [x,y,z]=skirting(.5+.243*side+(u-.5)*.252,.27+.542*v+.066*Math.sin(Math.PI*u));
    return [x,y,z+.0028+.0060*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(spine,dyed,patch,22,17);
   for(const u of [.095,.905])stitch(spine,line(patch,u));
   stitch(spine,edge(patch,.911));
  }
  // A root motif is sewn across the bib, not attached as rows of
  // solid plates on a gardener’s work coat.
  const knit=(u,v)=>{
   const [x,y,z]=bib(.183+.600*u,.422+.449*v);
   return [x,y,z+.00136];
  };
  const root=[[.473,.074],[.488,.22],[.522,.375],[.486,.572],[.551,.812],[.536,.924]];
  sew(spine,thread,root.map(([u,v])=>knit(u,v)),{pitch:.0040,length:.00360,width:.00130,lift:.00149});
  for(const [tip,branch] of [
   [[.108,.182],[[.489,.22],[.371,.257],[.225,.205]]],
   [[.916,.405],[[.52,.374],[.654,.416],[.817,.49]]],
   [[.131,.657],[[.483,.572],[.379,.654],[.234,.691]]],
   [[.877,.843],[[.548,.798],[.647,.88],[.74,.893]]]
  ]){
   sew(spine,thread,[...branch,tip].map(([u,v])=>knit(u,v)),{pitch:.0040,length:.0035,width:.00117,lift:.00141});
  }
  const pouch=(u,v)=>{
   const q=2*u-1,[x,y,z]=bib(.181+.584*u,.096+.294*v+.038*q*q);
   return [x,y,z+.0028+.0079*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
  };
  const seedbag=new T.Group();seedbag.name='sewn seed pouch';spine.add(seedbag);
  surface(seedbag,dark,pouch,35,26);stitch(seedbag,edge(pouch,.902));
  for(const v of [.63,.81]){
   const [x,y,z]=pouch(.70,v);ball(seedbag,seed,x,y,z+.0038,.0059,.0079,.0031);
  }
  // The divided seed pocket is open at the mouth. A folded tape
  // goes over its seam, not across the volume where seed goes in.
  const lip=(u,v)=>{
   const [x,y,z]=pouch(.105+.794*u,.902+.070*v);
   return [x,y,z+.0017+.0019*Math.sin(Math.PI*v)];
  };
  surface(seedbag,dyed,lip,29,11);
  stitch(seedbag,edge(lip,.191));
  stitch(seedbag,line(pouch,.511));
  const left=pouch(0,.5)[0],right=pouch(1,.5)[0],bottom=pouch(.5,0)[1],top=pouch(.5,1)[1];
  clothFrames.push(flexPocket(seedbag,left,right,bottom,top,L));
  surface(spine,wood,belt,67,13);strip(spine,dark,edge(belt,.91),.00178);
 }
 if(slot==='shoulders'){
  // One sleeve reinforcement with a stitched seed packet; the
  // off shoulder doesn't need a second wooden shell.
  const a=arms[1],pad=(u,v,lift=0)=>{
   const q=2*u-1,t=q*(1.10-.145*v)+a.s*(.128-.074*v);
   const y=(.022-.069*v-.018*q*q+.008*q*a.s*v)*L;
   const [rx,rz,z,x]=ringAt(a.bicep,y),d=.0042+lift+.0027*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*Math.cos(t)];
  };
  surface(a.arm,dyed,(u,v)=>pad(u,v),38,28);stitch(a.arm,edge(pad,.911));
  const folded=(u,v)=>pad(.045+.910*u,.763+.221*v,.0011+.0013*Math.sin(Math.PI*v));
  surface(a.arm,wood,folded,36,12);stitch(a.arm,edge(folded,.78));
  const packet=(u,v)=>{
   const q=2*u-1,width=.277-.078*v+.011*Math.sin(Math.PI*v);
   const lift=.0016+.0038*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return pad(.514+q*width+.051*v,.138+.606*v-.026*q*q*v,lift);
  };
  surface(a.arm,soil,packet,28,23);
  for(const u of [.07,.923])stitch(a.arm,line(packet,u));
  const lip=(u,v)=>pad(.255+.545*u,.66+.077*v+.034* Math.sin(Math.PI*u),.0022+.0013*Math.sin(Math.PI*v));
  surface(a.arm,clay,lip,30,10);stitch(a.arm,edge(lip,.73));
  const [x,y,z]=lip(.615,.521);ball(a.arm,seed,x,y,z+.00157,.0034,.0051,.00167);
 }
 if(slot==='pants'){
  // Waistband and cloth rise are one continuous fit. Close the large
  // rigid rim that formerly projected past the fitted gardener's smock.
  const rise=(u,v)=>{
   const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.080+.109*v+.013*Math.abs(c)*(1-v)**2)*L;
   const rail=Math.min(b.hip+.018,pattern(t,y)+.014);
   const r=(1-Math.abs(c)**3)*(rail+.004*(1-v))+Math.abs(c)**3*(.110*b.depth+.009+.002*(c<0));
   return [Math.sin(t)*r,y,.015+c*r];
  };
  surface(spine,wax,rise,57,23);
  const band=(u,v)=>{
   const p=rise(u,.81+.189*v),t=(u-.5)*2*Math.PI;
   p[0]+=.0019*Math.sin(t);p[2]+=.0019*Math.cos(t);return p;
  };
  surface(spine,dark,band,58,8);stitch(spine,edge(band,.65));
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   const thigh=fit(l.thigh,.010,.012),shin=kit.boots==='bone-gardener-boots-0'?
    [row(-.398*L,.040,.045),row(-.309*L,.043,.048),row(-.247*L,.049,.055),row(-.195*L,.052,.062),row(.017*L,b.leg*.58,.065,.015)]:fit(l.shin,.009,.011);
   // Rounded leather patch sampled directly from the bending cloth.
   // It follows both joints and replaces the rigid shell at the shin.
   clothFrames.push(fitTrouserLeg(i?felt:wax,l,L,thigh,shin,{face:wood,rim:clay}));
   const patch=(u,v)=>{
    const q=2*u-1,t=s*(.89+.106*v)+q*(.40+.078*v),y=(-.316+.334*v-.022*q*q)*L;
    const [rx,rz,z,x]=ringAt(thigh,y),room=.0035+.0058*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+room)*Math.sin(t),y,z+(rz+room)*Math.cos(t)];
   };
   surface(l.upper,clay,patch,29,25);
   for(const u of [.082,.921])stitch(l.upper,line(patch,u));
  }
 }
 if(slot==='gloves'){
  for(const a of arms){
   const base=wristPattern(a.forearm,L,a.s,{longSleeve:false,desert:true}),cuff=(u,v)=>base(u,.111+.664*v);
   surface(a.fore,dark,cuff,40,20);
   for(const v of [.137,.90])stitch(a.fore,edge(cuff,v));
   const brace=(u,v)=>{
    const q=2*u-1,[x,y,z]=cuff(.53+q*(.160-.035*v)*Math.sin(.47+2*v),.099+.732*v);
    return [x,y,z+.0032+.0044*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,wood,brace,24,21);
   for(const u of [.09,.923])stitch(a.fore,line(brace,u));
  }
 }
 if(slot==='robe'){
  cloth(wax);
  const lapel=(u,v)=>{
   const q=2*u-1;
   return offset(.495+.112*v+q*(.047+.039*Math.sin(Math.PI*v)),.126+.840*v+.019*q*v,
    .0042+.0056*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
  };
  surface(spine,clay,lapel,28,33);
  for(const u of [.086,.914])stitch(spine,line(lapel,u));
  const leaf=(u,v)=>{
   const [x,y,z]=lapel(.190+.65*u,.195+.586*v);return [x,y,z+.0012];
  };
  const seedMark=[[.5,.085],[.677,.20],[.775,.431],[.710,.661],[.5,.896],[.302,.72],[.235,.463],[.331,.23],[.5,.085]];
  sew(spine,thread,seedMark.map(q=>leaf(...q)),{pitch:.0038,length:.00259,width:.00078,lift:.00104});
  sew(spine,thread,[[.5,.093],[.507,.73],[.699,.592],[.507,.438],[.317,.553]].map(q=>leaf(...q)),{pitch:.0038,length:.00259,width:.00072,lift:.00104});
  surface(spine,wood,belt,66,12);strip(spine,dark,edge(belt,.90),.00169);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.010,.012),shin=fit(l.shin,.008,.011);
   clothFrames.push(fitTrouserLeg(felt,l,L,thigh,shin));
   for(const back of [false,true]){
    const pattern=fieldTail(L,b,l,s,back,shell,s<0?.313:.386,.467);
    const hem=(u,v)=>{
     const q=2*u-1;
     const [x,y,z]=pattern(.5+(u-.5)*(1-(back?.060:.154)*v),v);
     const fold=.0063*Math.exp(-((q-.27*s+.19*v)**2)/.065)*Math.sin(Math.PI*v);
     return [x+s*.0076*v*v,y+(.024+.030*q*s)*v*v*L,z+(back?-1:1)*fold];
    };
    const drape=follow(l.upper,s,back,back?.68:.75,thigh);
    surface(drape,back?felt:s>0?wax:soil,hem,47,29);
    for(const u of [.098,.885])stitch(drape,line(hem,u));
    const roll=(u,v)=>{
     const [x,y,z]=hem(u,.933+.065*v);
     return [x,y,z+(back?-1:1)*(.0011+.0014*Math.sin(Math.PI*v))];
    };
    surface(drape,clay,roll,45,10);
    stitch(drape,edge(hem,.912));
   }
  }
 }
 if(slot==='boots'){
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.foot,dark,[row(-.071,.050,.105,.052),row(-.060,.054,.110,.052),row(-.050,.053,.108,.052)]);
   const hide=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),f=Math.max(0,c);
    return [(.053-.016*v)*Math.sin(t)*(.937+.063*f)+s*.0081*f**5*(1-.57*v),-.053+.081*v+.008*c*c*v,.052+(.109-.047*v)*c];
   };
   surface(l.foot,clay,hide,50,28);
   stitch(l.foot,edge(hide,.099));
   // One curved protective toe and two inset stitched slats rather
   // than a stack of rectangular blocks.
   const cap=(u,v)=>{
    const q=2*u-1,[x,y,z]=hide(.50+.220*q,.067+(.357-.083*q*q)*v);
    return [x,y+.002+.0039*Math.sin(Math.PI*v),z+.0028*Math.cos(q*Math.PI*.5)];
   };
   surface(l.foot,wood,cap,37,20);
   stitch(l.foot,edge(cap,.895));
   const upper=(u,v)=>{
    const [x,y,z]=hide(.50+(u-.5)*(.325-.122*v),.387+.546*v);
    return [x,y+.0020+.0030*Math.sin(Math.PI*u),z+.0027];
   };
   surface(l.foot,wood,upper,26,24);
   for(const u of [.11,.895])stitch(l.foot,line(upper,u));
   for(const v of [.18,.40,.62,.83]){
    const [x,y,z]=upper(.25,v),[x1,y1,z1]=upper(.75,v+.059);
    strip(l.foot,dark,[[x,y+.002,z+.001],[(x+x1)*.5,(y+y1)*.5+.0041,(z+z1)*.5+.0020],[x1,y1+.002,z1+.001]],.00165);
   }
   const spats=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.412+.179*v+.012*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),d=.0091+.0034*Math.sin(7.9*t+14.6*v)*(1-v)**2;
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*c];
   };
   surface(l.lower,wax,spats,48,28);
   strip(l.lower,dark,edge(spats,.941),.0018);
   const buckle=(u,v)=>{
    const [x,y,z]=spats(.501+s*.145*(1-.41*v)+(u-.5)*(.196-.043*v),.179+.632*v);
    return [x+.0021*s,y,z+.0034+.0023*Math.sin(Math.PI*u)];
   };
   surface(l.lower,wood,buckle,28,24);
   for(const u of [.12,.893])stitch(l.lower,line(buckle,u));
   for(const v of [.30,.71]){
    const [x,y,z]=buckle(.53,v);ball(l.lower,brass,x,y,z+.0029,.0043,.0044,.0023);
   }
  }
 }
}

export function fitRootwarden(slot,{spine,b,L,arms,legs,kit,pattern,clothFrames},{loft,row,fit,surface,strip,ball,material,follow}){
 const canvas=finish(0x536d62,'waxed'),clay=finish(0x86634d,'linen'),wax=finish(0x62513f,'hide');
 const hemp=finish(0x756b53,'wool'),linen=finish(0x999676,'linen'), brass=material(0xba9977,.57,.39);
 const curve=(p,n=40)=>Array.from({length:n},(_,i)=>p(i/(n-1)));
 const line=(p,u,n)=>curve(v=>p(u,v),n),edge=(p,v,n)=>curve(u=>p(u,v),n);
 const stitch=(owner,path)=>sew(owner,brass,path,{pitch:.0081,length:.0025,width:.00057,lift:.00115});
 const shell=fittedFieldShell(L,b,pattern,.296,{chestBridge:true});
 const shinFor=l=>kit.boots==='bone-gardener-boots-1'?
  [row(-.411*L,.034,.040),row(-.333*L,.043,.047),row(-.253*L,.046,.052),row(-.181*L,.052,.056),row(.011*L,b.leg*.59,.060,.015)]:fit(l.shin,.008,.009);

 const laid=(u,v,r=0)=>{
  const t=(u-.5)*Math.PI*2,[x,y,z]=shell(u,v);
  return [x+r*Math.sin(t),y,z+r*Math.cos(t)];
 };
 if(slot==='body'){
  surface(spine,canvas,shell,61,35);
  for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,canvas,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true}));
  const edgeOf=(u,v)=>laid(.480+.100*v+(u-.5)*(.113+.137*v),.125+.82*v,.0031+.0036*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
  surface(spine,hemp,edgeOf,37,37);
  for(const u of [.055,.946])stitch(spine,line(edgeOf,u,43));
  for(const v of [.20,.378,.579,.752]){
   const clip=(u,k)=>{
    const [x,y,z]=edgeOf(.19+.69*u,v+.018*(2*k-1)+.02*u);
    return [x,y,z+.0022+.0019*Math.sin(Math.PI*k)*Math.sin(Math.PI*u)];
   };
   surface(spine,wax,clip,21,9);stitch(spine,edge(clip,.86,27));
   const [x,y,z]=clip(.83,.55);ball(spine,brass,x,y,z+.00192,.0042,.0038,.0016);
  }
  for(const sign of [-1,1]){
   const pocket=(u,v)=>{
    const q=2*u-1,t=.5+sign*(.177+.024*v)+q*.068;
    return laid(t,.132+.246*v+.045*q*sign,.0032+.0081*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(spine,clay,pocket,29,25);
   for(const u of [.062,.943])stitch(spine,line(pocket,u,30));
   const lip=(u,v)=>{
    const [x,y,z]=pocket(.07+.864*u,.887+.103*v);
    return [x,y,z+.00163+.0022*Math.sin(Math.PI*v)];
   };
   surface(spine,wax,lip,26,10);stitch(spine,edge(lip,.85,34));
  }
  const collar=(u,v)=>{
   const theta=.44+u*(2*Math.PI-.88),rear=Math.max(0,-Math.cos(theta));
   const [x,y,z]=shell((.5+theta/(2*Math.PI))%1,.995-.025*v);
   return [x*(1-(.105+.109*rear)*v),y+(.008+.016*rear)*L*Math.sin(Math.PI*v*.52),.012+(z-.012)*(1-.159*v)];
  };
  surface(spine,wax,collar,58,17);stitch(spine,edge(collar,.841,61));
  return;
 }
 if(slot==='pants'){
  const rise=(u,v)=>{
   const t=(u-.5)*2*Math.PI,s=Math.sin(t),c=Math.cos(t),y=(-.104+.142*v+.018*c*(1-v)**2)*L;
   const r=1/Math.hypot(s/(b.hip+.014-.008*v),c/(.110*b.depth+.012-.008*v));
   const tuck=.0022*Math.sin(9*t-2.3*v)*Math.sin(Math.PI*v);
   return [(r+tuck)*s,y,.014+(r+tuck)*c];
  };
  surface(spine,hemp,rise,52,25);
  stitch(spine,edge(rise,.938,59));
  for(const l of legs){
   const s=l===legs[0]?-1:1,thigh=fit(l.thigh,.008,.009),shin=shinFor(l);
   clothFrames.push(fitTrouserLeg(hemp,l,L,thigh,shin));
   const patch=(u,v)=>{
    const q=2*u-1,t=s*(.51+.165*v)+q*(.83-.219*v),y=(-.363+.235*v+.045*q*q)*L;
    const [rx,rz,z,x]=ringAt(thigh,y),ease=.0026+.0027*Math.sin(Math.PI*v)*Math.sin(Math.PI*u);
    return [x+(rx+ease)*Math.sin(t),y,z+(rz+ease)*Math.cos(t)];
   };
   surface(l.upper,canvas,patch,31,27);
   for(const u of [.071,.934])stitch(l.upper,line(patch,u,39));
   stitch(l.upper,edge(patch,.145,32));
  }
  return;
 }
 if(slot==='shoulders'){
  const lined=kit.robe==='bone-gardener-robe-1'||kit.body==='bone-gardener-body-1';
  for(const a of arms){
   const cap=(u,v)=>{
    const q=2*u-1,t=(1.17-.34*v)*q+a.s*(.20-.29*v),run=.013+.137*v+.037*q*q;
    const y=(.024-.487*run)*L;
    const p=sleevePanels(run,b,L,a,'fitted-linen'),[rx,rz,z,x]=ringAt(a.bicep,y);
    const ease=(lined?.0041:.006)+.0025*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+((lined?p.ux:rx)+ease)*Math.sin(t),y+crownSlope(run,Math.sin(t)*a.s,L,lined),z+((lined?p.uz:rz)+ease)*Math.cos(t)];
   };
   surface(a.arm,wax,cap,37,23);stitch(a.arm,edge(cap,.93));
   const strap=(u,v)=>{
    const [x,y,z]=cap(.18+.62*u+.06*a.s*v,.13+.72*v);
    return [x,y,z+.0025+.0017*Math.sin(Math.PI*u)];
   };
   surface(a.arm,hemp,strap,22,26);
   for(const u of [.084,.912])stitch(a.arm,line(strap,u,35));
  }
  return;
 }
 if(slot==='gloves'){
  const inner=finish(0x6c6963,'linen'),facing=finish(0x834e3c,'hide');
  for(const a of arms){
   const cuff=(u,v,lift=0)=>{
    const theta=(u-.5)*2*Math.PI,c=Math.cos(theta);
    const y=(-.206+.056*v+.011*c*v**2)*L,[rx,rz,z,x]=ringAt(a.forearm,y);
    const flex=.0018*Math.sin(7*theta-11*v)*Math.sin(Math.PI*v);
    const d=.0074+flex+lift;
    return [x+(rx+d)*Math.sin(theta),y,z+(rz+d)*c];
   };
   surface(a.fore,inner,(u,v)=>cuff(u,v),43,24);
   const seam=(u,v)=>cuff((u+.039*a.s*v+1)%1,.702+.267*v,.00155+.00121*Math.sin(Math.PI*v));
   surface(a.fore,facing,seam,42,10);stitch(a.fore,edge(seam,.851));
   const strap=(u,v)=>cuff((u+.113*a.s*v+1)%1,.199+.139*v+.049*Math.cos((u-.5)*2*Math.PI),.0026);
   surface(a.fore,wax,strap,43,10);
   stitch(a.fore,edge(strap,.85));
   for(const u of [.20,.31]){
    const [x,y,z]=strap(u,.51);ball(a.fore,brass,x,y,z+.0020,.0034,.0036,.0019);
   }
  }
  return;
 }
 if(slot==='boots'){
  const leather=finish(0x534439,'hide'),sole=finish(0x312d27,'hide');
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   const vamp=(u,v)=>{
    const theta=(u-.5)*Math.PI*2,c=Math.cos(theta),front=Math.max(0,c);
    const width=(.048-.017*v)*(1-.09*Math.max(0,-c));
    return [width*Math.sin(theta)+side*.007*front**3*(1-v),-.054+.081*v+.006*c*c*v,.053+(.105-.066*v)*c-.023*v*v];
   };
   const wall=(u,v)=>{
    const [x,y,z]=vamp(u,0),g=.010*Math.sin(Math.PI*v);
    return [x*(1+g),y-.014*v,.053+(z-.053)*(1+g)];
   };
   surface(l.foot,sole,wall,49,10);surface(l.foot,leather,vamp,51,28);
   strip(l.foot,wax,edge(vamp,.110,53),.00183);stitch(l.foot,edge(vamp,.156,53));
   const boot=(u,v)=>{
    const theta=(u-.5)*2*Math.PI,c=Math.cos(theta),y=(-.416+.155*v+.009*c*v**3)*L,[rx,rz,z,x]=ringAt(l.shin,y);
    const ease=.0083+.0016*Math.sin(7.4*theta+11*v)*Math.sin(Math.PI*v);
    return [x+(rx+ease)*Math.sin(theta),y,z+(rz+ease)*c];
   };
   surface(l.lower,leather,boot,45,25);
   clothFrames.push(fitAnkleGusset(l,leather,u=>vamp(u,.964),u=>boot(u,.204)));
   const cuff=(u,v)=>{
    const t=(u-.5)*2*Math.PI,[x,y,z]=boot(u,.756+.243*v),d=.0021+.0021*Math.sin(Math.PI*v);
    return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
   };
   surface(l.lower,wax,cuff,46,14);stitch(l.lower,edge(cuff,.87,51));
   const buckle=(u,v)=>{
    const [x,y,z]=cuff(.61+.167*u,.21+.67*v);
    return [x+.0013*side,y,z+.0031+.0016*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(l.lower,clay,buckle,19,18);
   for(const u of [.115,.872])strip(l.lower,brass,line(buckle,u,25),.00095);
   stitch(l.lower,edge(buckle,.83,27));
  }
  return;
 }
 if(slot==='robe'){
  surface(spine,canvas,shell,62,42);
  for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,canvas,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true}));
  const bib=(u,v)=>{
   const q=2*u-1,t=.495+.030*v+.011*Math.sin(Math.PI*v)+q*(.161-.073*v+.043*Math.sin(Math.PI*v));
   const ease=(.0041+.0025*Math.sin(Math.PI*u))+.0024*Math.sin(12.8*q+3*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return laid(t,.070+.807*v+.031*q*q*v,ease);
  };
  surface(spine,clay,bib,44,40);
  for(const u of [.064,.93])stitch(spine,line(bib,u,47));
  const lip=(u,v)=>{
   const [x,y,z]=bib(.09+.82*u,.282+.046*v+.029*Math.sin(Math.PI*u));
   return [x,y,z+.0034+.0036*Math.sin(Math.PI*v)];
  };
  surface(spine,wax,lip,34,12);stitch(spine,edge(lip,.85,41));
  const pocket=(u,v)=>{
   const t=(u-.5)*2*Math.PI, [x,y,z]=bib(.083+.828*u,.083+.208*v+.026*Math.cos(t)*v);
   return [x,y,z+.0026+.0073*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
  };
  surface(spine,finish(0x74614e,'waxed'),pocket,36,21);
  stitch(spine,edge(pocket,.115,39));
  for(const u of [.064,.50,.94])stitch(spine,line(pocket,u,33));
  for(const sign of [-1,1]){
   const strap=(u,v)=>{
    const q=2*u-1,t=.512+sign*(.088+.163*Math.sin(Math.PI*v)+.398*v**1.21)+q*(.025-.009*v);
    const y=.768+.224*Math.sin(Math.PI*v)-.519*v**3;
    return laid((t+1)%1,y,.0058+.0022*Math.sin(Math.PI*u)+.0027*v+(sign===1?.0029:0)*v**5);
   };
   surface(spine,wax,strap,22,48);
   for(const u of [.115,.886])stitch(spine,line(strap,u,49));
   for(const u of [.32,.69]){
    const [x,y,z]=strap(u,.078);ball(spine,brass,x,y,z+.0033,.0032,.0037,.0017);
   }
  }
  for(const [i,l] of legs.entries()){
   const side=i?1:-1,thigh=fit(l.thigh,.009,.010),shin=shinFor(l);
   clothFrames.push(fitTrouserLeg(hemp,l,L,thigh,shin));
   for(const rear of [true,false]){
    const s=rear?-1:1,p=follow(l.upper,side,rear,rear?.71:.78,thigh);
    const stem=fieldTail(L,b,l,side,rear,shell,rear?.429:.491,rear?.449:.488);
    const drape=(u,v)=>{
     const q=2*u-1,[x,y,z]=stem(.5+(u-.5)*(.94-.027*v),v);
     const ease=.0048*Math.sin(13*u+2.8*v)*Math.sin(Math.PI*v)+.009*Math.sin(Math.PI*v);
     return [x+.006*side*v*v,y+(.028+.053*q*q)*L*v*v,z+s*(.003+ease+.006*v*v)];
    };
    surface(p,rear?canvas:clay,drape,48,33);
    const selvage=(u,v)=>{
     const [x,y,z]=drape(u,.949+.047*v);return [x,y,z+s*(.00182+.00106*Math.sin(Math.PI*v))];
    };
    surface(p,linen,selvage,42,9);stitch(p,edge(selvage,.74,45));
    for(const u of [.087,.913])stitch(p,line(drape,u,39));
   }
  }
 }
}
