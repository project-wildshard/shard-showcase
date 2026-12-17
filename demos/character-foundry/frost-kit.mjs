import {crownSlope,fitTailoredSleeve,sleeveCuffPlan,sleevePanels} from './tailored-sleeve.mjs';
import {fit as groomFur} from './frost-fur.mjs';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitAnkleGusset,ringAt,wristPattern} from './garment-cuff.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {sew} from './sewn-stitch.mjs';

export function fitFrost(slot,{spine,b,L,arms,legs,pattern,clothFrames,kit},{loft,row,fit,surface,strip,ball,material,follow}){
 const ownSleeve=kit.body==='frost-shepherd-body-0'||kit.robe==='frost-shepherd-robe-0';
 const wool=finish(0x405660,'wool'),storm=finish(0x51616b,'waxed'),felt=finish(0x3c4f56,'wool');
 const fleece=finish(0x9e8e80,'fur'),oiled=finish(0x594a42,'hide'),lining=finish(0x3d4245,'hide'),dark=finish(0x30353b,'hide');
 const weatherWool=finish(0x5b6871,'wool'),frostTape=finish(0x8c8579,'linen'),melton=finish(0x354751,'wool');
 const brass=material(0xb1a085,.54,.39),thread=material(0xb8a99b,.92);
 const track=(f,n=39)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const edge=(f,v,n)=>track(u=>f(u,v),n),line=(f,u,n)=>track(v=>f(u,v),n);
 const stitch=(p,path)=>sew(p,thread,path,{pitch:.0085,length:.0027,width:.00054,lift:.00112});
 const measured=fittedFieldShell(L,b,pattern,.34);
 // Quilted winter cloth spans the hollows between its contact
 // points. Fill those hollows locally rather than enlarging the
 // shoulders, waist, or thickness of the full winter outfit.
 const cut=(u,v)=>{
  const [x,y,z]=measured(u,v),t=(u-.5)*2*Math.PI,front=Math.max(0,Math.cos(t));
  const mid=Math.exp(-((v-.605)**2)/.0305)*front**3.2;
  const near=Math.max(measured(u-.048,v)[2],measured(u+.048,v)[2],measured(u,v-.055)[2],measured(u,v+.055)[2]);
  const bridge=Math.min(.023,Math.max(0,near-z))*.88*mid;
  const ease=(b.feminine?.0067:.0032)*mid;
  return [x,y,z+bridge+ease];
 };
 const raise=(u,v,d=0)=>{
  const t=(u-.5)*2*Math.PI,[x,y,z]=cut(u,v);
  return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
 };
 const belt=(u,v)=>{
  const t=(u-.5)*2*Math.PI,f=Math.max(0,Math.cos(t));
  return raise(u,.080+.063*v+.007*Math.sin(t),.0037+.0020*Math.sin(Math.PI*v)+.0034*f**3);
 };
 if(slot==='body'||slot==='robe'){
  const long=slot==='robe';
  const sleeve=finish(0x435761,'linen');
  for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,sleeve,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true}));
  for(const [a,z] of [[0,.237],[.237,.50],[.50,.762],[.762,1]])surface(spine,long?storm:wool,(u,v)=>cut(a+(z-a)*u,v),25,35);
  const channels=long?5:6;
  const liner=(u,v)=>{
   const q=2*u-1,m=.512+.053*v-.026*Math.sin(Math.PI*v);
   const w=.059+(long?.086:.071)*Math.sin(Math.PI*v);
   const t=v*channels,f=t-Math.floor(t);
   const diagonal=.104*(q*.84+.16*Math.abs(q))*(.77+.23*Math.sin(Math.PI*v));
   // Each baffle grows out of the stitched channel then relaxes
   // towards the side bindings, never inflating the whole chest.
   const puff=(long?.0035:.0048)*Math.sin(Math.PI*f)**1.32*Math.sin(Math.PI*u)**.81;
   const press=.0018*Math.exp(-((q+.25+.1*Math.cos(8*v))**2)/.16)*Math.sin(Math.PI*v);
   return raise(m+q*w,.126+.777*v+diagonal,.0060+puff-press);
  };
  const ripstop=long?weatherWool:finish(0x586b73,'waxed');
  const warp=finish(long?0x4b5e69:0x52666e,'wool');
  for(let k=0;k<channels;k++)surface(spine,k===4||k===1?warp:ripstop,(u,v)=>liner(u,(k+v)/channels),44,12);
  for(const u of [.058,.942])stitch(spine,line(liner,u,49));
  for(let k=1;k<channels;k++){
   const v=k/channels;
   const channel=(u)=>liner(.055+.886*u,v);
   strip(spine,lining,track(channel,50),.00086);
   stitch(spine,track(u=>liner(.055+.886*u,v+.011),51));
  }
  const boundEdge=(u,v)=>liner(1-u,.984+.014*v);
  surface(spine,felt,boundEdge,44,6);
  stitch(spine,edge(boundEdge,.75,52));
  const wind=(u,v)=>{
   const t=.358+(2*Math.PI-.716)*u,c=Math.cos(t),back=Math.max(0,-c),front=Math.max(0,c);
   const tip=Math.abs(2*u-1)**12;
   const [x,y,z]=cut((.5+t/(2*Math.PI))%1,.982-.009*v);
   const lean=(.084+.134*back+.033*front)*(1-.37*tip)*v;
   const height=(.010+.033*back+.007*front)*Math.sin(Math.PI*v*.53)*(1-.73*tip);
   return [x*(1-lean),y+height*L-.005*tip*v*L,.015+(z-.015)*(1-lean)];
  };
  surface(spine,wool,wind,56,19);
  const cuff=(u,v)=>{
   const t=.358+(2*Math.PI-.716)*u,tip=Math.abs(2*u-1)**10;
   const [x,y,z]=wind(u,.784+.211*v-.119*tip),d=.00103+.00144*Math.sin(Math.PI*v);
   return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
  };
  surface(spine,fleece,cuff,54,12);groomFur(spine,cuff,192,long?.34:.28);
  stitch(spine,edge(wind,.37,62));
  for(const u of [.043,.957])stitch(spine,line(wind,u,29));
  // A single waxed yoke sheds rain down the back. The dropped join
  // is sewn into the winter coat, not built as another shoulder shell.
  const yoke=(u,v)=>{
   const q=2*u-1,t=Math.PI+q*(1.18-.075*v),sculpt=Math.max(0,1-q*q);
   return raise((.5+t/(2*Math.PI))%1,.967-(.258+.122*sculpt)*v,.0047+.0029*sculpt*Math.sin(Math.PI*v)+.0037*sculpt*v);
  };
  surface(spine,long?melton:finish(0x455662,'waxed'),yoke,58,29);
  if(long){
   // Bias-cut storm panel tucks under the yoke at the shoulder
   // and stays flat where the pack or wool belt takes weight.
   const scallop=(u,v)=>{
    const q=2*u-1,t=Math.PI+q*(.881+.146*v);
    return raise((.5+t/(2*Math.PI))%1,.151+.498*v+.078*q*q*v,
     .0036+.0044*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(spine,weatherWool,scallop,46,28);
   for(const u of [.091,.904])stitch(spine,line(scallop,u,39));
   const bound=(u,v)=>{
    const [x,y,z]=yoke(u,.827+.163*v);
    return [x,y,z-.0015-.0013*Math.sin(Math.PI*v)];
   };
   surface(spine,frostTape,bound,54,8);
   stitch(spine,edge(bound,.86,60));
  }
  stitch(spine,edge(yoke,.906,65));
  stitch(spine,edge(yoke,.967,65));
  for(const u of [.055,.945])stitch(spine,line(yoke,u,37));
  for(const s of [-1,1]){
   // Slash pockets sit behind the coat. Only the turned double welt
   // and the thread ends are visible, not an overstuffed exterior bag.
   const welt=(u,v,offset=0)=>{
    const q=2*u-1,theta=.50+s*(.178+.071*u)+.012*q*v;
    const y=.265+.160*u+.023*(v-.5)+.007*Math.sin(Math.PI*u)*s;
    const fold=.0015+.0021*Math.sin(Math.PI*u)**.48*Math.sin(v*Math.PI);
    return raise(theta,y,fold+offset);
   };
   surface(spine,lining,(u,v)=>welt(u,v,.00065),35,12);
   for(const band of [0,1]){
    const lip=(u,v)=>welt(.031+.938*u,band*.71+.285*v,.0012*Math.sin(Math.PI*v));
    surface(spine,long?storm:felt,lip,41,9);
    stitch(spine,edge(lip,band?.88:.15,48));
   }
   for(const end of [.065,.937])stitch(spine,line(welt,end,17));
  }
  surface(spine,oiled,belt,67,11);strip(spine,lining,edge(belt,.925,59),.00172);
  const [sx,sy,sz]=belt(.527,.48);ball(spine,brass,sx,sy,sz+.0041,.0073,.0066,.0037);
  if(long)for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.010,.012),shin=fit(l.shin,.008,.011);
   clothFrames.push(fitTrouserLeg(wool,l,L,thigh,shin));
   for(const back of [false,true]){
    const draft=fieldTail(L,b,l,s,back,cut,.427,.512);
    const drop=(u,v)=>{
     const q=2*u-1,[x,y,z]=draft(.5+(u-.5)*(1-(back?.113:.213)*v)-s*.028*v*v,v);
     const fold=.0058*Math.cos(9.0*q+v*4.1)*Math.sin(Math.PI*u)*Math.sin(2.88*v);
     const roll=(.015+(.023+.041*Math.max(0,q*s))*Math.abs(q)**3)*v**2.8;
     return [x+s*.0038*v*v,y+roll*L,z+(back?-1:1)*(fold-.0121*v*v)];
    };
    const hem=follow(l.upper,s,back,back?.69:.74,thigh,back?'vent':true);
    surface(hem,back?melton:storm,drop,46,33);
    const liningHem=(u,v)=>{
     const [x,y,z]=drop(u,.944+.054*v);
     return [x,y,z+(back?-1:1)*(.00125+.00115*Math.sin(Math.PI*v))];
    };
    surface(hem,lining,liningHem,46,11);
    stitch(hem,edge(liningHem,.86,57));
    stitch(hem,line(drop,s<0?.109:.892,39));
   }
  }
 }else if(slot==='shoulders'){
  for(const a of arms){
   const lead=a.s>0;
   const pad=(u,v)=>{
    const q=2*u-1,t=q*(1.045-.11*v)+a.s*(.091+.092*v),y=((lead?.020:.013)-.060*v-.022*q*q+.010*a.s*q*v)*L;
    const run=Math.max(0,Math.min(.36,(.024-y/L)/.487));
    const sleeve=ownSleeve?sleevePanels(run,b,L,a,'fitted-linen'):null;
    const [rx,rz,z,x]=sleeve?[sleeve.ux,sleeve.uz,sleeve.uc,sleeve.ux0]:ringAt(a.bicep,y);
    const gap=(ownSleeve?.0028:.0042)+.0022*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+gap)*Math.sin(t),y+(sleeve?crownSlope(run,Math.sin(t)*a.s,L,true):0),z+(rz+gap)*Math.cos(t)];
   };
   surface(a.arm,lead?oiled:wool,pad,40,23);stitch(a.arm,edge(pad,.891,49));
   const trim=(u,v)=>{
    const q=2*u-1,[x,y,z]=pad(.091+.819*u,.778+.119*v-.053*q*q);
    return [x,y,z+.0021+.0016*Math.sin(Math.PI*u)];
   };
   surface(a.arm,fleece,trim,33,13);if(lead)groomFur(a.arm,trim,144,.22);
   stitch(a.arm,edge(trim,.87,40));
  }
 }else if(slot==='pants'){
  loft(spine,lining,[row(-.068*L,b.hip+.024,.110),row(-.024*L,b.hip+.031,.117),row(.016*L,b.waist+.032,.108)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.010,.012),shin=fit(l.shin,.008,.011);
   clothFrames.push(fitTrouserLeg(wool,l,L,thigh,shin,{face:lining,rim:oiled}));
   const quilt=(u,v)=>{
    const q=2*u-1,t=s*(.86+.094*v)+q*(.38+.10*v),y=(-.297+.323*v-.022*q*q)*L;
    const [rx,rz,z,x]=ringAt(thigh,y);
    const fill=.0040+.0064*Math.cos(10.2*q+4.6*v)*Math.sin(Math.PI*v);
    return [x+(rx+fill)*Math.sin(t),y,z+(rz+fill)*Math.cos(t)];
   };
   surface(l.upper,felt,quilt,32,26);
   for(const u of [.10,.32,.68,.91])stitch(l.upper,line(quilt,u,38));

  }
 }else if(slot==='gloves'){
  for(const a of arms){
   const wrist=wristPattern(a.forearm,L,a.s,{longSleeve:true,desert:true}),cuff=(u,v)=>wrist(u,.101+.700*v);
   surface(a.fore,oiled,cuff,41,22);
   const trim=(u,v)=>{
    const t=(u-.5)*2*Math.PI,[x,y,z]=cuff(u,.734+.243*v),d=.00185+.0023*Math.sin(Math.PI*v);
    return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
   };
   surface(a.fore,fleece,trim,38,13);
   stitch(a.fore,edge(trim,.13,53));
   const side=(u,v)=>{
    const [x,y,z]=cuff(.50+a.s*.071+(u-.5)*(.208-.035*v),.123+.633*v);
    return [x,y,z+.0031+.0034*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,lining,side,24,21);stitch(a.fore,line(side,.901,34));
  }
 }else if(slot==='boots'){
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   loft(l.foot,dark,[row(-.071,.049,.106,.052),row(-.060,.053,.109,.052),row(-.051,.052,.107,.052)]);
   const leather=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),f=Math.max(0,c);
    return [(.052-.016*v)*Math.sin(t)*(.936+.064*f)+side*.0079*f**5*(1-.58*v),-.053+.080*v+.009*c*c*v,.052+(.108-.046*v)*c];
   };
   surface(l.foot,oiled,leather,49,26);stitch(l.foot,edge(leather,.083,49));
   const tongue=(u,v)=>{
    const [x,y,z]=leather(.5+(u-.5)*(.345-.104*v),.291+.628*v);
    return [x,y+.0021+.0043*Math.sin(Math.PI*u),z+.0028];
   };
   surface(l.foot,lining,tongue,24,22);
   for(const u of [.095,.892])stitch(l.foot,line(tongue,u,35));
   for(const v of [.193,.396,.60,.812]){
    const [x,y,z]=tongue(.24,v),[x1,y1,z1]=tongue(.76,v+.06);
    strip(l.foot,lining,[[x,y+.0021,z+.0010],[(x+x1)*.5,(y+y1)*.5+.0038,(z+z1)*.5+.0026],[x1,y1+.0021,z1+.0010]],.00135);
   }
   const shaft=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.415+.199*v+.010*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),r=.0092+.0031*Math.sin(8.2*t+15*v)*(1-v)**2;
    return [x+(rx+r)*Math.sin(t),y,z+(rz+r)*c];
   };
   surface(l.lower,oiled,shaft,49,27);
   clothFrames.push(fitAnkleGusset(l,oiled,u=>leather(u,.950),u=>shaft(u,.160)));
   const lip=(u,v)=>{
    const t=(u-.5)*2*Math.PI,[x,y,z]=shaft(u,.836+.156*v),r=.0021+.0022*Math.sin(Math.PI*v);
    return [x+r*Math.sin(t),y,z+r*Math.cos(t)];
   };
   surface(l.lower,fleece,lip,46,11);
   stitch(l.lower,edge(lip,.12,55));
   const strap=(u,v)=>{
    const [x,y,z]=shaft(.49+side*.117+(u-.5)*.187,.153+.567*v);
    return [x+side*.0021,y,z+.0033+.00141*Math.sin(Math.PI*u)];
   };
   surface(l.lower,lining,strap,25,25);
   stitch(l.lower,line(strap,.910,35));
   const [x,y,z]=strap(.59,.69);ball(l.lower,brass,x,y,z+.0024,.0037,.0044,.0021);
  }
 }
}
