import * as T from 'three';
import {hangMantle} from './panel-hang.mjs';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {ringAt,wristPattern} from './garment-cuff.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {sew} from './sewn-stitch.mjs';

export function fitSunExile(slot,{spine,b,L,arms,legs,pattern,clothFrames},{loft,row,fit,surface,strip,ball,material,follow}){
 const red=finish(0x7a4a37,'linen'),rust=finish(0x8b583a,'waxed'),sand=finish(0xab845c,'linen'),dark=finish(0x5c493c,'linen');
 const hide=finish(0x5a4436,'hide'),leather=finish(0x775640,'hide'),sole=finish(0x3f352b,'hide'),bronze=finish(0xa17d55,'steel');
 const bleached=finish(0xb99a74,'linen'),dye=finish(0x9e603f,'linen'),oldTurquoise=finish(0x526f69,'linen');
 const warm=material(0xbda485,.91),eye=material(0xc3a274,.53,.40);
 const curve=(f,n=38)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const edge=(f,v,n)=>curve(u=>f(u,v),n),line=(f,u,n)=>curve(v=>f(u,v),n);
 const stitch=(p,path,dense=false)=>sew(p,warm,path,{pitch:dense?.0043:.0086,length:dense?.00263:.00273,width:dense?.00078:.00055,lift:.00118});
 const cut=fittedFieldShell(L,b,pattern,.29,{chestBridge:true});
 const on=(u,v,d=0)=>{
  const t=(u-.5)*2*Math.PI,[x,y,z]=cut(u,v);
  return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
 };
 const sash=(u,v)=>on(u,.047+.124*v+.007*Math.sin((u-.5)*2*Math.PI),.0040+.0036*Math.sin(Math.PI*v));
 if(slot==='body'||slot==='robe'){
  const long=slot==='robe';
  for(const [a,z] of [[0,.227],[.227,.50],[.50,.774],[.774,1]])surface(spine,long?red:dark,(u,v)=>cut(a+(z-a)*u,v),25,35);
  const overlap=(u,v,d=0)=>{
   const q=2*u-1,m=.615-.226*v+.030*Math.sin(Math.PI*v),w=(long?.068:.049)+(long?.093:.063)*Math.sin(Math.PI*v);
   const fold=.0045*Math.exp(-((q+.272-.14*v)**2)/.087)*Math.sin(Math.PI*v);
   return on(m+q*w,.119+.826*v+.031*q*v,.0035+.0050*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+fold+d);
  };
  surface(spine,long?bleached:rust,overlap,42,36);
  for(const u of [.086,.913])stitch(spine,line(overlap,u,43));
  // Field grade leaves skin near the throat and breathable panels
  // between the small bronze scales. Eclipsed Sun stays separate.
  const neck=(u,v)=>{
   const t=.294+(2*Math.PI-.588)*u,c=Math.cos(t),back=Math.max(0,-c);
   const [x,y,z]=cut((.5+t/(2*Math.PI))%1,.987-.009*v);
   const taper=(.067+.158*back)*v;
   return [x*(1-taper),y+(.008+.021*back)*Math.sin(1.58*v)*L,.015+(z-.015)*(1-taper)];
  };
  surface(spine,long?dark:sand,neck,52,14);stitch(spine,edge(neck,.886,55));
  if(!long){
   // Small overlapping scales are laced onto one curved saddle of
   // textile, rather than spaced apart like gems on a flat facing.
   const carrier=(u,v,d=0)=>{
    const q=2*u-1,curvature=.0012+.0019*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return overlap(.491+.038*v+q*(.355-.064*v),.401+.425*v-.032*q*q,curvature+d);
   };
   surface(spine,hide,(u,v)=>carrier(u,v),39,32);
   for(const u of [.084,.914])stitch(spine,line(carrier,u,43));
   for(let row=0;row<2;row++)for(let i=0;i<4;i++){
    const scale=(u,v)=>{
     const q=2*u-1,c=.086+.242*i+.067*row;
     const rim=.0017+(.0021+.00025*i)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     return carrier(c+q*(.123-.020*v)*Math.sin(.43+2.18*v),.091+.333*row+.406*v+.014*q,rim);
    };
    surface(spine,(row+i)%2?bronze:leather,scale,18,21);
    strip(spine,eye,edge(scale,.895,24),.00104);
    for(const u of [.36,.64]){
     const [x,y,z]=scale(u,.655);ball(spine,eye,x,y,z+.00116,.00165,.00185,.00115);
    }
   }
   const backing=(u,v)=>carrier(.052+.895*u,.056+.067*v+.014*Math.sin(Math.PI*u),.0014+.0009*Math.sin(Math.PI*v));
   surface(spine,sand,backing,34,10);stitch(spine,edge(backing,.43,40));
  }
  if(long){
   const sun=(u,v)=>{
    const [x,y,z]=overlap(.26+.53*u,.32+.45*v);return [x,y,z+.0017];
   };
   const round=curve(t=>sun(.5+.28*Math.cos(t*2*Math.PI),.5+.32*Math.sin(t*2*Math.PI)),50);
   stitch(spine,round,true);
   for(let i=0;i<6;i++){
    const a=i/6*2*Math.PI;
    stitch(spine,[sun(.50+.32*Math.cos(a),.50+.35*Math.sin(a)),sun(.50+.42*Math.cos(a),.50+.45*Math.sin(a))],true);
   }
  }
  if(long){
   // The wrap begins under the nape, then narrows toward the belt.
   // Its outside edge is stitched and pressed into two wind folds.
   const returned=(u,v)=>{
    const q=2*u-1,center=.985+.065*v+.077*Math.sin(Math.PI*v*.78);
    const w=.062+.061*Math.sin(Math.PI*v*.84);
    const tension=.0068*Math.cos(10.8*q+3.7*v)*(1-q*q)*Math.sin(Math.PI*v);
    const fall=.358+.201*(1-q*q)+.082*q;
    return on((center+q*w+1)%1,.977-fall*v,.0050+.0098*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+tension);
   };
   const shoulderWrap=new T.Group();shoulderWrap.name='desert windcloth';spine.add(shoulderWrap);
   surface(shoulderWrap,bleached,returned,52,39);
   for(const u of [.093,.891])sew(shoulderWrap,warm,line(returned,u,49),{pitch:.0082,length:.00241,width:.00053,lift:-.00103});
   const striping=(u,v)=>{
    const [x,y,z]=returned(.068+.867*u,.842+.089*v+.020*Math.sin(Math.PI*u));
    return [x,y,z-.0017];
   };
   surface(shoulderWrap,oldTurquoise,striping,46,11);
   sew(shoulderWrap,warm,edge(striping,.87,55),{pitch:.0074,length:.00233,width:.00049,lift:-.00093});
   const y=returned(.5,0)[1],drop=y-returned(.5,1)[1];
   clothFrames.push(hangMantle(shoulderWrap,y,Math.max(.05*L,drop),L,'silk'));
  }
  surface(spine,hide,sash,65,12);
  for(const v of [.13,.875])stitch(spine,edge(sash,v,59));
  const [x,y,z]=sash(.599,.57);
  ball(spine,eye,x,y,z+.0031,.0080,.0074,.0032);
  if(long)for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.008,.011),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(dark,l,L,thigh,shin));
   for(const back of [false,true]){
    const longFront=!back&&s>0;
    const base=fieldTail(L,b,l,s,back,cut,s<0?.260:.487,s<0?.415:.465);
    // One side of the sarong is doubled over the belt. The shorter
    // opposing side is caught high; the long side carries deep pleats.
    const fold=(u,v)=>{
     const q=2*u-1;
     const [x,y,z]=base(.5+(u-.5)*(1-(back?.039:longFront?.016:.159)*v),v);
     const lift=v*v*(longFront?.076+q*.031:back?.033*q:.052*(.4+q));
     const gather=(longFront?.0088:.0049)*Math.sin(v*2.62)*Math.sin(5.5*q+1.15*v)*Math.sin(Math.PI*u);
     return [x+gather*s*.40,y+lift*L,z+(back?-1:1)*gather];
    };
    const panel=follow(l.upper,s,back,back?.70:longFront?.67:.76,thigh,longFront?'silk':false);
    surface(panel,back?dye:longFront?bleached:rust,fold,46,33);
    stitch(panel,line(fold,s<0?.11:.885,39));
    for(const v of [.921,.963])stitch(panel,edge(fold,v,55));
    if(longFront){
     const band=(u,v)=>{
      const [x,y,z]=fold(.055+.89*u,.839+.061*v+.018*Math.sin(Math.PI*u));
      return [x,y,z+.00165];
     };
     surface(panel,oldTurquoise,band,43,12);
     for(let j=0;j<5;j++){
      const center=.14+.181*j;
      const path=[[center-.05,.49],[center,.81],[center+.05,.49],[center,.23],[center-.05,.49]];
      stitch(panel,path.map(q=>band(...q)),true);
     }
    }
   }
  }
 }else if(slot==='shoulders'){
  for(const a of arms){
   const lead=a.s>0;
   // Light linen lies on the sleeve. Its leading edge is drawn up
   // toward the neck; the opposite end slopes down toward the arm.
   const pad=(u,v,lift=0)=>{
    const q=2*u-1,t=q*(1.083+.083*v)+a.s*(.129-.21*v);
    const y=((lead?.025:.013)-(lead?.083:.057)*v-.018*q*q-.019*q*a.s*v)*L;
    const [rx,rz,z,x]=ringAt(a.bicep,y);
    const wave=.00175*Math.sin(7*u+4*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    const d=.0040+.0021*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+wave+lift;
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*Math.cos(t)];
   };
   surface(a.arm,lead?leather:red,(u,v)=>pad(u,v),44,28);
   stitch(a.arm,edge(pad,.923,52));stitch(a.arm,line(pad,lead?.11:.84,37));
   const piping=(u,v)=>pad(.052+.896*u,.841+.126*v,.00112+.00107*Math.sin(Math.PI*v));
   surface(a.arm,lead?hide:sand,piping,40,9);
   stitch(a.arm,edge(piping,.85,47));
   if(!lead)continue;
   for(const i of [0,1,2]){
    const scale=(u,v)=>{
     const q=2*u-1,span=.341-.049*i;
     const radial=.00165+.0029*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     return pad(.485+q*span*Math.sin(.56+2.03*v),.106+.227*i+.291*v-.017*q*q*v,radial);
    };
    surface(a.arm,i===1?hide:bronze,scale,32,21);
    strip(a.arm,i===1?warm:eye,edge(scale,.913,44),.00127);
    for(const u of [.33,.67]){
     const [x,y,z]=scale(u,.265);ball(a.arm,eye,x,y,z+.00155,.00265,.00283,.00150);
    }
   }
  }
 }else if(slot==='pants'){
  loft(spine,hide,[row(-.065*L,b.hip+.024,.108),row(-.024*L,b.hip+.029,.117),row(.018*L,b.waist+.031,.108)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.009,.012),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(dark,l,L,thigh,shin));
   const panel=(u,v)=>{
    const q=2*u-1,t=s*(.79+.136*v)+q*(.418+.141*v),y=(-.308+.330*v-.023*q*q)*L;
    const [rx,rz,z,x]=ringAt(thigh,y),ease=.0032+.0072*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+ease)*Math.sin(t),y,z+(rz+ease)*Math.cos(t)];
   };
   surface(l.upper,red,panel,31,25);
   for(const u of [.097,.901])stitch(l.upper,line(panel,u,40));
   // A single linen strip winds up the calf. Each lap holds its
   // tension against the measured trouser, not a stack of cylinders.
   const onShin=(t,y,d)=>{
    const [rx,rz,z,x]=ringAt(shin,y);
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*Math.cos(t)];
   };
   const liner=(u,v)=>{
    const t=(u-.5)*2*Math.PI,y=(-.308+.128*v+.005*Math.sin(t))*L;
    return onShin(t,y,.0021+.0016*Math.sin(6*t+4.7*v)*Math.sin(Math.PI*v));
   };
   surface(l.lower,dye,liner,48,24);
   const wound=(u,v)=>{
    const turns=3.42,t=s*(u*2*Math.PI*turns)+.548;
    const q=2*v-1,y=(-.303+.112*u+q*(.018-.0026*u)+.0026*Math.sin(2*t+.32))*L;
    const bend=.0030*Math.sin(Math.PI*v)+.0021*Math.sin(Math.PI*u);
    const tucks=.012*Math.sin(Math.PI*u*.84)*Math.cos(3*t+2.1*v)*.10;
    return onShin(t,y,.0037+bend+tucks);
   };
   surface(l.lower,sand,wound,124,16);
   for(const v of [.100,.886])stitch(l.lower,edge(wound,v,120));
   const pin=(u,v)=>{
    const q=2*u-1,t=.60+s*(.92+q*.242),y=(-.210+.062*v-.004*q*q)*L;
    return onShin(t,y,.0087+.00265*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(l.lower,leather,pin,28,22);
   stitch(l.lower,edge(pin,.88,41));
   const [px,py,pz]=pin(.55,.65);
   ball(l.lower,eye,px+Math.sin(.60+s*.92)*.0017,py,pz+Math.cos(.60+s*.92)*.0017,.0039,.0038,.00157);
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   const shape=wristPattern(a.forearm,L,a.s,{longSleeve:false,desert:true}),cuff=(u,v)=>shape(u,.100+.693*v);
   surface(a.fore,leather,cuff,38,23);
   for(const v of [.127,.905])stitch(a.fore,edge(cuff,v,47));
   const fastener=(u,v)=>{
    const q=2*u-1,[x,y,z]=cuff(.514+q*(.166-.04*v)*Math.sin(.47+2.21*v),.116+.741*v);
    return [x,y,z+.0035+.0043*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,rust,fastener,23,24);
   for(const u of [.102,.90])stitch(a.fore,line(fastener,u,31));
  }
 }else if(slot==='boots'){
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.foot,sole,[row(-.071,.049,.104,.052),row(-.060,.053,.109,.052),row(-.051,.052,.108,.052)]);
   const shoe=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),f=Math.max(0,c);
    return [(.052-.016*v)*Math.sin(t)*(.937+.063*f)+s*.0077*f**5*(1-.60*v),-.054+.080*v+.009*c*c*v,.052+(.108-.046*v)*c];
   };
   surface(l.foot,leather,shoe,48,27);stitch(l.foot,edge(shoe,.083,49));
   for(const dir of [-1,1]){
    const lace=(u,v)=>{
     const q=2*u-1,[x,y,z]=shoe(.50+q*(.192-.035*v)+dir*(.051-.098*v),.295+.495*v+.052*q*dir);
     return [x,y+.0019+.0036*Math.sin(Math.PI*u)*Math.sin(Math.PI*v),z+.0022];
    };
    surface(l.foot,hide,lace,22,24);
    stitch(l.foot,line(lace,dir>0?.13:.875,27));
   }
   const gaiter=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.415+.175*v+.010*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),d=.0091+.0030*Math.sin(8.2*t+15*v)*(1-v)**2;
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*c];
   };
   surface(l.lower,leather,gaiter,47,26);
   for(const v of [.26,.617,.914]){
    const ribbon=(u,h)=>{
     const t=(u-.5)*2*Math.PI,[x,y,z]=gaiter(u,v+.079*h+.018*Math.sin(t)),d=.0018+.0012*Math.sin(Math.PI*h);
     return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
    };
    surface(l.lower,sand,ribbon,43,10);
    stitch(l.lower,edge(ribbon,.89,44));
   }
  }
 }
}
