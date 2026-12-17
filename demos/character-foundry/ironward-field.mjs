import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {ringAt,wristPattern} from './garment-cuff.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {sew} from './sewn-stitch.mjs';

export function fitIronwardField(slot,{spine,b,L,arms,legs,pattern,clothFrames,kit},{loft,row,fit,surface,strip,ball,material,follow}){
 const mail=finish(0x414b52,'mail'),twill=finish(0x4b3c37,'waxed'),steel=finish(0x788587,'forged');
 const facing=finish(0x59483e,'waxed');
 const blued=finish(0x627479,'forged'), saddle=finish(0x70513a,'hide'), lining=finish(0x494447,'wool');
 const oxide=finish(0x49595e,'forged'),hide=finish(0x47382e,'hide'),inner=finish(0x383634,'hide');
 const rivet=material(0xb39a74,.51,.52),thread=material(0xa39480,.93),hard=material(0x282b2e,.86,.09);
 const track=(f,n=36)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const edge=(f,v,n)=>track(u=>f(u,v),n),line=(f,u,n)=>track(v=>f(u,v),n);
 const stitch=(p,path)=>sew(p,thread,path,{pitch:.0081,length:.00268,width:.00054,lift:.00118});
 const fitBody=fittedFieldShell(L,b,pattern,.25,{chestBridge:true});
 const around=(u,v,d=0)=>{
  const t=(u-.5)*2*Math.PI,[x,y,z]=fitBody(u,v);
  return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
 };
 const belt=(u,v)=>around(u,.065+.068*v+.010*Math.cos(2*Math.PI*u),.0034+.0024*Math.sin(Math.PI*v));
 if(slot==='body'){
  for(const [a,z] of [[0,.242],[.242,.50],[.50,.758],[.758,1]])surface(spine,mail,(u,v)=>fitBody(a+(z-a)*u,v),25,35);
  // The central steel is one forged breastplate; a slight keel
  // bridges the sternum. Its width fades at the moving armpits.
  const cuirass=(u,v)=>{
   const q=2*u-1,w=.092+.108*Math.sin(Math.PI*v*.86)**1.18-.019*v**6;
   const ridge=.0169*Math.exp(-(q*q)/.041)*Math.sin(Math.PI*v)**.62;
   const ribs=(.0042*Math.exp(-((Math.abs(q)-.568+.066*v)**2)/.013)-
    .0021*Math.exp(-((Math.abs(q)-.385+.070*v)**2)/.008))*Math.sin(Math.PI*v);
   const round=.0058*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   const [x,y,z]=around(.497+q*w,.256+.676*v+.048*q*q-.152*q*q*v**2,.0074+ridge+ribs+round);
   return [x,y,z];
  };
  surface(spine,blued,cuirass,56,44);
  const roll=(u,v)=>{
   const q=2*u-1,[x,y,z]=cuirass(u,.934+.060*v-.011*q*q);
   const angle=q*.67,d=.00128+.00242*Math.sin(Math.PI*v)**.8;
   return [x+d*Math.sin(angle),y+.00070*Math.sin(Math.PI*v),z+d*Math.cos(angle)];
  };
  surface(spine,steel,roll,54,10);
  strip(spine,oxide,edge(cuirass,.075,58),.00172);
  for(const side of [-1,1]){
   const edgeReturn=(u,v)=>{
    const [x,y,z]=cuirass(side<0?.052*u:1-.052*u,.143+.813*v);
    const d=.00064+.00223*Math.sin(Math.PI*u)**.9*Math.sin(Math.PI*v)**.51;
    return [x+.519*d*side,y,z+.855*d];
   };
   surface(spine,oxide,edgeReturn,10,44);
   strip(spine,steel,line(edgeReturn,.435,51),.00109);
  }

  for(const u of [.049,.951])strip(spine,saddle,line(cuirass,u,50),.00212);
  for(const side of [-1,1]){
   const flute=(u,v)=>{
    const t=.50+side*(.274-.061*v)+(.010+.008*Math.sin(Math.PI*v))*u;
    const [x,y,z]=cuirass(t,.19+.617*v);
    return [x,y,z+.0018+.0012*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(spine,steel,flute,8,33);
  }
  // Rolled ridge and a small engraved shield interrupt the broad
  // steel planes. Both sit on the forged plate rather than floating.
  const crest=(u,v)=>{
   const [x,y,z]=cuirass(.63+.175*u,.583+.217*v);
   return [x,y,z+.00210];
  };
  const trace=[[.13,.73],[.503,.856],[.884,.725],[.80,.35],[.503,.171],[.214,.35],[.13,.73]];
  strip(spine,rivet,trace.map(q=>crest(...q)),.00157);
  strip(spine,oxide,[[.30,.56],[.50,.68],[.71,.56],[.50,.38],[.30,.56]].map(q=>crest(...q)),.00169);

  for(const s of [-1,1]){
   const strap=(u,v)=>{
    const q=2*u-1;
    return around(.50+s*(.091+.086*v)+q*.021,.792+.168*v+.024*q,.0067+.0073*Math.sin(Math.PI*u));
   };
   surface(spine,hide,strap,18,17);stitch(spine,line(strap,.884,34));
   for(const v of [.38,.75]){
    const [x,y,z]=strap(.57,v);ball(spine,rivet,x,y,z+.0032,.0045,.0052,.0028);
   }
   const back=(u,v)=>{
    const q=2*u-1,uv=((s>0?.944:.056)+q*(.048+.051*Math.pow(Math.sin(Math.PI*v),1.34))+1)%1;
    return around(uv,.270+.615*v-.098*q*q*v,.0058+.0059*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(spine,blued,back,30,31);
   for(const u of [.08,.92])stitch(spine,line(back,u,37));
   const hinge=(u,v)=>{
    const q=2*u-1,t=(1+s*(.041+.127*v)+q*(.027-.011*v))%1;
    return around(t,.315+.284*v+.036*q*s,.0105+.0054*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
   };
   surface(spine,saddle,hinge,24,25);
   stitch(spine,line(hinge,.82,36));
   const [fx,fy,fz]=hinge(.53,.20);
   ball(spine,rivet,fx,fy,fz-.0018,.0053,.0044,.0021);
  }
  const waist=(u,v)=>{
   const a=(u-.5)*2*Math.PI,accordion=Math.sin(6*a+.38)*Math.sin(Math.PI*v)**2;
   return around(u,.101+.170*v+.009*Math.cos(a),.0025+.0023*Math.sin(Math.PI*v)+.00053*accordion);
  };
  surface(spine,lining,waist,68,17);
  strip(spine,inner,edge(waist,.91,66),.00116);
  for(const u of [.234,.766])stitch(spine,line(waist,u,24));
  for(let i=0;i<3;i++){
   const lame=(u,v)=>{
    const q=2*u-1,w=.113+.019*i+.013*Math.sin(Math.PI*v);
    const overlap=.0065+(.0082-.0018*i)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return around(.50+q*w,.128+.041*i+.053*v+.042*q*q,overlap);
   };
   surface(spine,i===0?oxide:blued,lame,41,18);
   strip(spine,inner,edge(lame,.088,47),.00166);
   for(const u of [.134,.866]){
    const [x,y,z]=lame(u,.36);
    ball(spine,rivet,x,y,z+.0017,.0026,.0025,.0015);
   }
  }
  surface(spine,hide,belt,65,10);strip(spine,inner,edge(belt,.902,58),.00174);
 }else if(slot==='shoulders'){
  for(const a of arms){
   const lead=a.s<0;
   const shoulder=(u,v)=>{
    const q=2*u-1,t=q*(1.177+.096*v)+a.s*.083;
    const y=((lead?.032:.022)-.089*v-.023*q*q+.012*q*a.s*v)*L;
    const [rx,rz,z,x]=ringAt(a.bicep,y),d=.0050+.0045*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*Math.cos(t)];
   };
   surface(a.arm,hide,shoulder,38,24);stitch(a.arm,edge(shoulder,.919,50));
   for(let i=0;i<(lead?2:1);i++){
    const shield=(u,v)=>{
     const q=2*u-1,tU=.50+q*(.401-.070*i)*Math.sin(.45+2.09*v),tV=.107+.322*i+.441*v-.036*q*q*v;
     const [x,y,z]=shoulder(tU,tV),a0=(2*tU-1)*(1.177+.096*tV)+a.s*.083;
     const dome=.0019+.00435*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     return [x+dome*Math.sin(a0),y,z+dome*Math.cos(a0)];
    };
    surface(a.arm,i===0?steel:oxide,shield,33,22);
    strip(a.arm,inner,edge(shield,.944,41),.00167);
    for(const u of [.26,.74]){
     const [x,y,z]=shield(u,.57);ball(a.arm,rivet,x,y,z+.0029,.0037,.0040,.0022);
    }
   }
  }
 }else if(slot==='pants'){
  loft(spine,hide,[row(-.066*L,b.hip+.025,.108),row(-.022*L,b.hip+.031,.118),row(.019*L,b.waist+.032,.108)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.010,.012),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(mail,l,L,thigh,shin));
   const leaf=(u,v)=>{
    const q=2*u-1,t=s*(.62+.15*v)+q*(.48+.08*v);
    const y=(-.316+.323*v-.018*q*q)*L,[rx,rz,z,x]=ringAt(thigh,y),d=.0065+.010*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*Math.cos(t)];
   };
   surface(l.upper,oxide,leaf,34,26);
   for(const u of [.092,.901])strip(l.upper,inner,line(leaf,u,38),.00176);
   for(const v of [.19,.813]){
    const [x,y,z]=leaf(.56,v);ball(l.upper,rivet,x,y,z+.0028,.0041,.0045,.0021);
   }
   const cup=(u,v)=>{
    const q=2*u-1,t=q*(.792+.412*Math.sin(Math.PI*v)),y=(.027-.110*v-.020*q*q)*L;
    const [rx,rz,z,x]=ringAt(shin,y);
    const d=.0059+.0088*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*Math.cos(t)];
   };
   surface(l.lower,steel,cup,33,22);strip(l.lower,hide,edge(cup,.905,49),.00163);
  }
 }else if(slot==='robe'){
  for(const [a,z] of [[0,.235],[.235,.50],[.50,.763],[.763,1]])surface(spine,twill,(u,v)=>fitBody(a+(z-a)*u,v),26,35);
  // The wrap-front outer panel is cut on a straight diagonal, not
  // a stretched mail stripe following each chest contour. Its rolled
  // free edge reveals a narrow backing from the fastening to the throat.
  const facingLine=v=>.464+.123*v;
  const facingWidth=v=>.048+.039*Math.sin(Math.PI*v)**.8;
  const opening=(u,v)=>{
   const q=2*u-1;
   return around(facingLine(v)+q*facingWidth(v),
    .145+.842*v+.028*q*v,.0049+.0054*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
  };
  surface(spine,inner,opening,33,40);
  const wrap=(u,v)=>{
   const q=2*u-1,m=facingLine(v),w=facingWidth(v);
   const wave=.0041*Math.sin(Math.PI*v)*Math.sin(Math.PI*u);
   return around(m-w-.012+(.058+.030*v)*u,.145+.842*v+.028*q*v,
    .0070+wave+.0037*Math.sin(Math.PI*u)**1.28);
  };
  surface(spine,facing,wrap,29,40);
  strip(spine,hide,line(wrap,.941,60),.0017);
  stitch(spine,line(wrap,.796,55));
  for(const v of [.28,.460,.64,.82]){
   const [x,y,z]=wrap(.689,v);
   ball(spine,rivet,x,y,z+.0023,.0044,.0049,.0023);
  }
  const collar=(u,v)=>{
   const t=.281+(2*Math.PI-.562)*u,back=Math.max(0,-Math.cos(t)),[x,y,z]=fitBody((.5+t/(2*Math.PI))%1,.984-.009*v);
   const draw=(.075+.161*back)*v;
   return [x*(1-draw),y+(.009+.029*back)*v*L,.015+(z-.015)*(1-draw)];
  };
  surface(spine,hide,collar,54,17);stitch(spine,edge(collar,.894,55));
  surface(spine,hide,belt,66,11);strip(spine,inner,edge(belt,.917,53),.00161);
  // Cut the rear yoke as its own piece and taper it into the sleeve seam.
  // The center-back box pleat gives walking ease without ballooning the waist.
  const yoke=(u,v)=>{
   const q=2*u-1, t=(q*(.226+.024*v)+1)%1;
   return around(t,.708+.263*v+.077*q*q*(1-v)-.035*q*q*v,.0024+.0043*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
  };
  surface(spine,facing,yoke,46,20);
  stitch(spine,edge(yoke,.075,61));
  const pleat=(u,v)=>{
   const q=2*u-1,t=(q*(.031+.013*Math.sin(Math.PI*v))+1)%1;
   return around(t,.140+.591*v,.0029+.0052*Math.sin(Math.PI*u)*(1-.53*v));
  };
  surface(spine,twill,pleat,15,32);
  for(const u of [.13,.86])stitch(spine,line(pleat,u,43));
  const keeper=(u,v)=>around((.969+.062*u)%1,.072+.082*v,.008);
  surface(spine,facing,keeper,16,13);
  for(const u of [.10,.90])stitch(spine,line(keeper,u,16));
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.010,.012),shin=fit(l.shin,.008,.011);
   clothFrames.push(fitTrouserLeg(mail,l,L,thigh,shin));
   for(const back of [false,true]){
    const draft=fieldTail(L,b,l,s,back,fitBody,s<0?.318:.360,.500);
    const flap=(u,v)=>draft(.5+(u-.5)*(1-(back?.041:.113)*v),v);
    const parent=follow(l.upper,s,back,back?.70:.76,thigh);
    surface(parent,back?twill:hide,flap,42,28);
    for(const u of [.12,.896])stitch(parent,line(flap,u,37));
    strip(parent,inner,edge(flap,.965,50),.00186);
   }
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   const fitted=wristPattern(a.forearm,L,a.s,{longSleeve:true,desert:true}),cuff=(u,v)=>fitted(u,.101+.687*v);
   surface(a.fore,hide,cuff,38,22);
   for(const v of [.132,.916])stitch(a.fore,edge(cuff,v,49));
   const bracer=(u,v)=>{
    const q=2*u-1,[x,y,z]=cuff(.514+q*(.172-.042*v)*Math.sin(.45+2.21*v),.111+.745*v);
    return [x,y,z+.0037+.0061*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,steel,bracer,29,24);
   for(const u of [.105,.901])strip(a.fore,oxide,line(bracer,u,36),.00146);
   const [x,y,z]=bracer(.57,.618);ball(a.fore,rivet,x,y,z+.0026,.0040,.0048,.0021);
  }
 }else if(slot==='boots'){
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.foot,hard,[row(-.071,.049,.106,.052),row(-.060,.054,.110,.052),row(-.051,.052,.108,.052)]);
   const leather=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),f=Math.max(0,c);
    return [(.052-.015*v)*Math.sin(t)*(.938+.062*f)+s*.0081*f**5*(1-.56*v),-.054+.080*v+.008*c*c*v,.052+(.108-.045*v)*c];
   };
   surface(l.foot,hide,leather,47,27);
   stitch(l.foot,edge(leather,.087,54));
   for(const k of [0,1]){
    const sabaton=(u,v)=>{
     const q=2*u-1,[x,y,z]=leather(.50+q*(.195-.027*k),.12+.197*k+(.229-.059*q*q)*v);
     return [x,y+.0030+.0039*Math.sin(Math.PI*u)*Math.sin(Math.PI*v),z+.0028*Math.cos(q*Math.PI*.5)];
    };
    surface(l.foot,k===0?steel:oxide,sabaton,35,20);
    strip(l.foot,inner,edge(sabaton,.928,46),.00162);
   }
   const shin=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.416+.205*v+.010*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),d=.0092+.0027*Math.sin(8.3*t+14.7*v)*(1-v)**2;
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*c];
   };
   surface(l.lower,hide,shin,48,26);
   const greave=(u,v)=>{
    const q=2*u-1,[x,y,z]=shin(.50+q*(.169+.031*v),.091+.801*v-.030*q*q*v);
    const keel=.0039+.0091*Math.exp(-(q*q)/.093)*Math.sin(Math.PI*v);
    return [x,y,z+keel];
   };
   surface(l.lower,oxide,greave,37,28);
   for(const u of [.104,.896])strip(l.lower,inner,line(greave,u,39),.00156);
   for(const v of [.28,.719]){
    const [x,y,z]=greave(.58,v);ball(l.lower,rivet,x,y,z+.0029,.0041,.0042,.0022);
   }
  }
 }
}
