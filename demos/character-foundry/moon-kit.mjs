import {fitVermilionTailor} from './vermilion-tailor.mjs';
import * as T from 'three';
import {hangRainYoke,hangTabard} from './panel-hang.mjs';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitAnkleGusset,ringAt,wristPattern} from './garment-cuff.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {sew} from './sewn-stitch.mjs';
import {crownSlope,fitTailoredSleeve,sleeveCuffPlan,sleevePanels} from './tailored-sleeve.mjs';

export function fitMoon(slot,{spine,b,L,arms,legs,pattern,clothFrames,kit},{surface,strip,loft,row,fit,ball,material,follow}){
 const silk=finish(0x3c3754,'velvet'),plum=finish(0x5d4761,'velvet'),linen=finish(0x53506c,'linen');
 const satin=finish(0x76618d,'silk'), shadowSilk=finish(0x504463,'silk');
 const moonSilver=finish(0x9897ad,'silk'), moonShade=finish(0x655877,'silk');
 const polish=finish(0x9d9ab6,'pearl'),hide=finish(0x36323c,'hide'),thread=material(0xc2b6ce,.87),mist=material(0x9b90b2,.93);
 const shell=fittedFieldShell(L,b,pattern,.30,{chestBridge:true});
 const ownSleeve=kit.body==='moon-cantor-body-0'||kit.robe==='moon-cantor-robe-0';
 if(slot==='body'||slot==='robe')for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,silk,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true}));
 const rows=(f,n=34)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const edge=(f,v,n)=>rows(u=>f(u,v),n),line=(f,u,n)=>rows(v=>f(u,v),n);
 const stitch=(p,trace,dense=false)=>sew(p,thread,trace,{pitch:dense?.00346:.0085,length:dense?.00259:.00276,width:dense?.00082:.00058,lift:.00121});
 const rise=(u,v,offset=0)=>{
  const t=(u-.5)*2*Math.PI,[x,y,z]=shell(u,v);
  return [x+offset*Math.sin(t),y,z+offset*Math.cos(t)];
 };
 const binding=(u,v)=>rise(u,.067+.085*v+.006*Math.sin((u-.5)*Math.PI*2),.0038+.0032*Math.sin(Math.PI*v));
 if(slot==='body'||slot==='robe'){
  const long=slot==='robe';
  for(const [a,z] of [[0,.247],[.247,.50],[.50,.753],[.753,1]])surface(spine,silk,(u,v)=>shell(a+(z-a)*u,v),25,35);
  const throat=(u,v)=>{
   const t=.267+u*(2*Math.PI-.534),c=Math.cos(t),back=Math.max(0,-c),[x,y,z]=shell((.5+t/(2*Math.PI))%1,.984-.010*v);
   const inset=(.074+.160*back)*v;
   return [x*(1-inset),y+(.010+.031*back)*v*L,.015+(z-.015)*(1-inset)];
  };
  surface(spine,shadowSilk,throat,55,15);stitch(spine,edge(throat,.877,55));
  const facing=(u,v)=>{
   const q=2*u-1,m=long?.478+.123*v+.022*Math.sin(Math.PI*v):.493+.027*v;
   const w=(long?.059:.061)+.052*Math.sin(Math.PI*v)**.96;
   const tuck=.0038*Math.cos(10.7*q+3.5*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return rise(m+q*w,.152+.792*v+.026*q*v,.0039+.0054*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+tuck);
  };
  surface(spine,long?satin:shadowSilk,facing,44,38);
  for(const u of [.072,.918])stitch(spine,line(facing,u,44));
  // Both arcs land on the shaped facing. No disc floating in front
  // of the shirt: the emblem is raised thread on the real fabric.
  const crescent=(u,v)=>{
   const t=.26+u*5.46,r=v===0?.302:.236;
   const [x,y,z]=facing(.492+(v===0?-.018:.088)+r*Math.cos(t),.606+.361*Math.sin(t)*(v===0?1:.865));
   return [x,y,z+.0016];
  };
  for(const v of [0,1])stitch(spine,edge(crescent,v,44),true);
  for(const u of [0,1])stitch(spine,[crescent(u,0),crescent(u,1)],true);
  for(const v of [.217,.34,.465]){
   const [x,y,z]=facing(.73,v);ball(spine,polish,x,y,z+.0022,.0034,.0042,.0020);
  }
  surface(spine,hide,binding,66,12);strip(spine,linen,edge(binding,.902,59),.00148);
  const clasp=(u,v)=>{
   const q=2*u-1,[x,y,z]=binding(.505+.075*q,.50+.40*v*Math.sin(Math.PI*u));
   return [x,y,z+.0031+.0021*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
  };
  surface(spine,shadowSilk,clasp,28,13);
  strip(spine,polish,edge(clasp,.93,37),.00158);
  const [bx,by,bz]=clasp(.50,.62);ball(spine,polish,bx,by,bz+.0024,.0071,.0041,.0024);
  if(long){
   // Ceremonial tabard hangs from the centre clasp. It narrows over
   // the knees; the side gores remain independent and free to stride.
   const tabard=(u,v)=>{
    const q=2*u-1, [ax,ay,az]=binding(.5+q*.069,.45);
    const draw=.060*(1-.20*v)*q;
    const billow=.008*Math.cos(Math.PI*q)*Math.sin(Math.PI*v);
    const x=ax*(1-v)+draw*v-.013*v*v;
    const y=ay-(.301+.032*Math.cos(Math.PI*q))*v*L;
    return [x,y,az+(.0042+.024*v)*(1-.19*q*q)+billow+.0029*Math.sin(8*q+2.6*v)*Math.sin(Math.PI*v)];
   };
   const apron=new T.Group();apron.name='belt-anchored ceremonial tabard';spine.add(apron);
   surface(apron,moonSilver,tabard,38,42);
   for(const sign of [-1,1]){
    const selvage=(u,v)=>{
     const [x,y,z]=tabard((sign<0?.009:.891)+.10*u,v);
     return [x,y,z+.00166];
    };
    surface(apron,shadowSilk,selvage,10,40);
    stitch(apron,line(selvage,sign<0?.83:.16,43));
   }
   const tail=(u,v)=>{
    const [x,y,z]=tabard(u,.942+.052*v);
    return [x,y,z+.00182];
   };
   surface(apron,moonShade,tail,37,8);
   stitch(apron,edge(tail,.73,42));
   clothFrames.push(hangTabard(apron,tabard(.5,0),.333*L,legs));
   for(const a of arms){
    // The cuff flares below the forearm, leaving its upper half tight
    // enough for gloves and the low point free to move with the arm.
    const bell=(u,v)=>{
     const theta=(u-.5)*2*Math.PI,c=Math.cos(theta),sn=Math.sin(theta);
     const fall=Math.max(0,-c),inside=Math.max(0,-sn*a.s);
     const y=(-.136-.042*v-(.007+.020*fall+.009*inside)*v**1.65)*L;
     const [rx,rz,z,x]=ringAt(a.forearm,y);
     // Two gravity folds release from the forearm yoke; keep the
     // back of the hand clear so mixed gloves do not need wider cloth.
     const pleat=.0019*Math.cos(5*theta+.41*a.s+1.75*v)*Math.sin(Math.PI*v*.86);
     const ease=.0040+.0022*Math.sin(Math.PI*v)+(.0034+.0040*fall)*v**2+pleat;
     return [x+(rx+ease)*sn,y,z+(rz+ease)*c];
    };
    surface(a.fore,moonShade,bell,49,22);
    const crescentHem=(u,v)=>{
     const t=(u-.5)*2*Math.PI,[x,y,z]=bell(u,.911+.085*v);
     const fold=.00112+.00112*Math.sin(Math.PI*v);
     return [x+fold*Math.sin(t),y,z+fold*Math.cos(t)];
    };
    surface(a.fore,finish(0x7e7787,'velvet'),crescentHem,49,8);
    stitch(a.fore,edge(crescentHem,.87,51));
    const seam=(u,v)=>{const [x,y,z]=bell(.52+a.s*(.262+.027*v)+(u-.5)*.032,.075+.821*v);return [x+a.s*.0011,y,z];};
    surface(a.fore,shadowSilk,seam,7,30);
    stitch(a.fore,line(seam,.50,42));
   }
  }
  if(long)for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.010,.012),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(silk,l,L,thigh,shin));
   for(const back of [false,true]){
    const pattern=fieldTail(L,b,l,s,back,shell,s<0?.425:.454,back&&s<0?.514:.549);
    const fan=(u,v)=>{
     const q=2*u-1;
     const open=Math.max(0,Math.min(1,(v-.11)/.89)),spread=open*open*(3-2*open);
     const folded=.5+(u-.5)*(1-(back?.041:.106)*(1-spread));
     const phase=Math.PI*(back?5:6)*(folded+.042*Math.sin(Math.PI*v)*(1-q*q))+s*.31*v;
     const tuck=Math.sin(phase),crease=Math.sign(tuck)*Math.abs(tuck)**1.44;
     const [x,y,z]=pattern(folded+.017*crease*spread*Math.sin(Math.PI*u),v);
     const pleat=(back?.0061:.0102)*crease*Math.sin(Math.PI*u)*spread;
     const hem=(back?.017:.036)+.027*q*s+.0083*tuck*spread;
     return [x+s*.0055*v*v,y+hem*v*v*L,z+(back?-1:1)*pleat];
    };
    const panel=follow(l.upper,s,back,back?.69:.77,thigh);
    surface(panel,back?silk:plum,fan,53,34);
    const turned=(u,v)=>{
     const [x,y,z]=fan(u,.937+.062*v);
     return [x,y,z+(back?-1:1)*(.0011+.0013*Math.sin(v*Math.PI))];
    };
    surface(panel,back?shadowSilk:plum,turned,48,8);
    stitch(panel,edge(fan,.917,62));
    stitch(panel,line(fan,s<0?.18:.82,44));
    if(!back&&s>0){
     const ribbon=(u,v)=>{
      const [x,y,z]=fan(.075+.85*u,.820+.072*v+.019*Math.sin(Math.PI*u));
      return [x,y,z+.0015];
     };
     surface(panel,shadowSilk,ribbon,43,12);
     stitch(panel,edge(ribbon,.867,55));
    }
   }
  }
 }else if(slot==='shoulders'){
  const a=arms[0],mount=(u,v)=>{
   const q=2*u-1,t=q*(1.205-.151*v)+a.s*(.106-.167*v);
   const y=(.014-.058*v-.016*q*q+.008*a.s*q*v)*L;
   const run=Math.max(0,Math.min(.42,(.024-y/L)/.487));
   const sleeve=ownSleeve?sleevePanels(run,b,L,a,true):null;
   const [rx,rz,z,x]=sleeve?[sleeve.ux,sleeve.uz,sleeve.uc,sleeve.ux0]:ringAt(a.bicep,y);
   const d=(ownSleeve?.0021:.0039)+.0021*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   const sweep=ownSleeve?L*Math.exp(-((run/.118)**2))*(.005*(1-Math.sin(t)*a.s)-.028*Math.max(0,Math.sin(t)*a.s)**1.5):0;
   return [x+(rx+d)*Math.sin(t),y+sweep,z+(rz+d)*Math.cos(t)];
  };
  surface(a.arm,plum,mount,40,27);stitch(a.arm,edge(mount,.905,50));
  const guard=(u,v)=>{
   const q=2*u-1,t=.155+.69*v;
   const [x,y,z]=mount(.50+q*(.234+.087*Math.sin(Math.PI*v)),t+.08*q*q*v);
   return [x,y,z+.0023+.0038*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
  };
  surface(a.arm,shadowSilk,guard,32,24);
  const crescent=(u,v)=>{
   const theta=.17+5.20*u,r=.351-.088*v;
   const [x,y,z]=guard(.492+.068*v+r*Math.cos(theta),.54+r*1.09*Math.sin(theta));
   return [x,y,z+.00164];
  };
  surface(a.arm,polish,crescent,40,13);
  // The free shoulder is held by a turned bias panel, not by a
  // second rigid cap. Its two tapered edges meet a diagonal nape seam.
  const drape=(u,v)=>{
   const q=2*u-1,w=.52+.55*Math.sin(Math.PI*v)**1.12,t=1.84+.38*v+q*w;
   const c=Math.cos(t),s=Math.sin(t),uv=(.5+t/(2*Math.PI))%1;
   const [x,y,z]=shell(uv,.987-(.115+.217*(1-q*q))*v+.018*q*v);
   const roll=.0019*Math.cos(12.2*q+3.4*v)*Math.sin(Math.PI*v);
   const r=.0037+.0044*Math.sin(Math.PI*v)*Math.sin(Math.PI*u)+roll;
   return [x+r*s,y,z+r*c];
  };
  surface(spine,linen,drape,50,32);
  for(const u of [.061,.948])stitch(spine,line(drape,u,42));
  const bias=(u,v)=>{
   const q=2*u-1,p=.43+q*(.048+.082*Math.sin(Math.PI*v));
   const [x,y,z]=drape(p,.148+.694*v),theta=1.84+.38*v;
   return [x+.00146*Math.sin(theta),y,z+.00146*Math.cos(theta)];
  };
  surface(spine,shadowSilk,bias,16,35);stitch(spine,line(bias,.818,42));
 }else if(slot==='pants'){
  loft(spine,hide,[row(-.067*L,b.hip+.025,.109),row(-.022*L,b.hip+.031,.118),row(.018*L,b.waist+.031,.107)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.009,.012),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(silk,l,L,thigh,shin));
   const welt=(u,v)=>{
    const t=s*(.89+.119*v)+(u-.5)*.085,y=(-.334+.354*v)*L;
    const [rx,rz,z,x]=ringAt(thigh,y);
    return [x+(rx+.0026)*Math.sin(t),y,z+(rz+.0031)*Math.cos(t)];
   };
   surface(l.upper,plum,welt,12,29);stitch(l.upper,line(welt,.69,42));
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   const outline=wristPattern(a.forearm,L,a.s,{longSleeve:true,desert:true}),base=(u,v)=>outline(u,.095+.695*v);
   surface(a.fore,hide,base,37,22);stitch(a.fore,edge(base,.91,47));
   const inset=(u,v)=>{
    const q=2*u-1,[x,y,z]=base(.513+q*(.176-.047*v)*Math.sin(.46+2.14*v),.101+.741*v);
    return [x,y,z+.0030+.0053*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,plum,inset,25,24);
   for(const u of [.094,.908])stitch(a.fore,line(inset,u));
   const [x,y,z]=inset(.62,.64);ball(a.fore,polish,x,y,z+.0026,.0036,.0047,.0023);
  }
 }else if(slot==='boots'){
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.foot,hide,[row(-.071,.048,.104,.052),row(-.060,.051,.108,.052),row(-.051,.050,.107,.052)]);
   const velvet=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),f=Math.max(0,c);
    return [(.051-.015*v)*Math.sin(t)*(.939+.061*f)+s*.0079*f**5*(1-.59*v),-.053+.080*v+.008*c*c*v,.052+(.107-.046*v)*c];
   };
   surface(l.foot,silk,velvet,47,24);strip(l.foot,hide,edge(velvet,.085,54),.00166);
   const vamp=(u,v)=>{
    const q=2*u-1,[x,y,z]=velvet(.50+.215*q,.195+(.529-.168*q*q)*v);
    return [x,y+.0028+.0035*Math.sin(Math.PI*v),z+.0020*Math.cos(q*Math.PI*.5)];
   };
   surface(l.foot,plum,vamp,37,19);stitch(l.foot,edge(vamp,.901,51));
   const shaft=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.413+.182*v+.011*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),d=.0087+.0028*Math.sin(8.3*t+14.8*v)*(1-v)**2;
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*c];
   };
   surface(l.lower,silk,shaft,43,26);strip(l.lower,hide,edge(shaft,.942,53),.00168);
   const clasp=(u,v)=>{
    const [x,y,z]=shaft(.501+s*.142+(u-.5)*(.152-.042*v),.21+.65*v);
    return [x+.00184*s,y,z+.0025+.0014*Math.sin(Math.PI*u)];
   };
   surface(l.lower,plum,clasp,24,27);
   stitch(l.lower,line(clasp,.85,38));
   for(const v of [.33,.72]){
    const [x,y,z]=clasp(.61,v);ball(l.lower,mist,x,y,z+.0028,.0039,.0046,.0021);
   }
  }
 }
}

let nocturneThread;
function crescentWeft(){
 if(!nocturneThread){
  const w=192,h=256,rgba=new Uint8Array(w*h*4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const u=(x+.5)/w,v=(y+.5)/h,flank=Math.min(u,1-u),row=(v*6.0)%1;
   const a=u-.50+.065*Math.sin(v*24),b=(row-.51)*.38;
   const cres=Math.hypot(a,b)<.120&&Math.hypot(a+.046,b-.01)>.109;
   const star=(Math.abs(a-.144)+Math.abs(b+.025)*.80)<.015;
   const stem=Math.abs((a+.32*b)-.238*Math.sin(v*38))<.012&&flank>.226;
   const selvedge=flank>.075&&flank<.086||flank>.121&&flank<.132;
   const col=cres||star?[143,131,154]:stem||selvedge?[116,101,125]:[62,52,82];
   const thread=.946+.037*Math.sin(1.43*x+2.38*y)+.018*Math.cos(2.96*x-2.26*y),i=(y*w+x)*4;
   for(let j=0;j<3;j++)rgba[i+j]=Math.round(col[j]*thread);rgba[i+3]=255;
  }
  nocturneThread=new T.DataTexture(rgba,w,h,T.RGBAFormat,T.UnsignedByteType);
  nocturneThread.colorSpace=T.SRGBColorSpace;nocturneThread.magFilter=T.LinearFilter;
  nocturneThread.minFilter=T.LinearMipmapLinearFilter;nocturneThread.generateMipmaps=true;nocturneThread.needsUpdate=true;
 }
 const m=finish(0xffffff,'silk');m.roughness=.66;m.sheen=.18;m.map=nocturneThread;m.userData.surfaceUV=true;return m;
}
export function fitNocturne(slot,{spine,b,L,arms,legs,kit,pattern,clothFrames},{loft,row,fit,surface,strip,ball,material,follow}){
 const ember=b.cut==='vermillion';
 if(ember&&(slot==='robe'||slot==='body')){fitVermilionTailor(slot,{spine,b,L,arms,legs,kit,pattern,clothFrames},{surface,strip,ball,follow,fit,row});return;}
 const velvet=finish(ember?0x45292e:0x3b344e,'velvet'),silk=finish(ember?0xb95b47:0x554c6a,'silk'),dark=finish(ember?0x332127:0x352f40,'hide');
 const night=finish(ember?0x412b31:0x4b475c,'wool'),silver=finish(ember?0xcba15e:0x9c9aab,'pearl'),thread=material(ember?0xeecc91:0xb4aabf,.83,.09);
 const curve=(p,n=41)=>Array.from({length:n},(_,i)=>p(i/(n-1)));
 const line=(p,u,n)=>curve(v=>p(u,v),n),edge=(p,v,n)=>curve(u=>p(u,v),n);
 const stitch=(p,path)=>sew(p,thread,path,{pitch:.0081,length:.00246,width:.00054,lift:.00113});
 const cloth=fittedFieldShell(L,b,pattern,.231,{chestBridge:true});
 const at=(u,v,offset=0)=>{
  const t=(u-.5)*2*Math.PI,[x,y,z]=cloth(u,v);
  return [x+offset*Math.sin(t),y,z+offset*Math.cos(t)];
 };
 const shinFor=l=>kit.boots==='moon-cantor-boots-1'?
  [row(-.418*L,.029,.041),row(-.314*L,.039,.046),row(-.226*L,.048,.054),row(.012*L,b.leg*.59,.061,.015)]:fit(l.shin,.007,.008);
 if(slot==='gloves'){
  for(const a of arms){
   const cuff=(u,v,lift=0)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.212+.056*v+.008*c*v*v)*L;
    const [rx,rz,z,x]=ringAt(a.forearm,y),ease=.0077+lift+.0019*Math.sin(7.9*t+9*v)*Math.sin(Math.PI*v);
    return [x+(rx+ease)*Math.sin(t),y,z+(rz+ease)*c];
   };
   surface(a.fore,dark,(u,v)=>cuff(u,v),42,25);
   const lining=(u,v)=>cuff((u+.056*a.s*v+1)%1,.673+.306*v,.00175+.00142*Math.sin(Math.PI*v));
   surface(a.fore,velvet,lining,42,16);stitch(a.fore,edge(lining,.822,47));
   for(const u of [.38,.54]){
    const piping=v=>cuff(u+.015*Math.sin(Math.PI*v),.18+.57*v,.0013);
    strip(a.fore,silk,curve(piping,28),.00108);
   }
  }
  return;
 }
 if(slot==='boots'){
  const sole=finish(0x292831,'hide'),leather=finish(ember?0x442c2a:0x474253,'hide');
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   const last=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),toe=Math.max(0,c);
    return [(.049-.014*v)*(1-.102*Math.max(0,-c))*Math.sin(t)+side*.007*toe**4*(1-v),
      -.056+.085*v+.006*c*c*v,.053+(.102-.060*v)*c-.019*v*v];
   };
   loft(l.foot,sole,[row(-.068,.046,.099,.050),row(-.062,.050,.105,.050),row(-.055,.049,.104,.050)]);
   surface(l.foot,leather,last,47,28);
   const vamp=(u,v)=>{const [x,y,z]=last(.5+(u-.5)*(.64-.341*v),.106+.501*v);return [x,y+.00265,z+.0013];};
   surface(l.foot,velvet,vamp,32,22);stitch(l.foot,edge(vamp,.781,38));
   const shaft=(u,v,d=0)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.419+.209*v+.011*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),e=.0083+d+.0017*Math.sin(t*8.6-v*11)*Math.sin(Math.PI*v);
    return [x+(rx+e)*Math.sin(t),y,z+(rz+e)*c];
   };
   surface(l.lower,leather,(u,v)=>shaft(u,v),50,28);
   clothFrames.push(fitAnkleGusset(l,leather,u=>last(u,.952),u=>shaft(u,.153)));
   const band=(u,v)=>shaft(u,.861+.128*v,.00157+.00177*Math.sin(Math.PI*v));
   surface(l.lower,silk,band,49,13);stitch(l.lower,edge(band,.884,55));
   for(const u of [.36,.63]){
    const trace=v=>shaft(u+.026*side*v,.144+.69*v,.00119);
    strip(l.lower,velvet,curve(trace,39),.00131);
   }
  }
  return;
 }
 if(slot==='pants'){
  const waist=(u,v)=>{
   const t=(u-.5)*2*Math.PI,c=Math.cos(t),s=Math.sin(t);
   const r=1/Math.hypot(s/(b.hip+.011-.008*v),c/(.111*b.depth+.012-.007*v));
   return[r*s,(-.101+.139*v+.013*c*(1-v)**2)*L,.013+r*c];
  };
  surface(spine,night,waist,54,26);stitch(spine,edge(waist,.88,59));
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,th=fit(l.thigh,.009,.009);clothFrames.push(fitTrouserLeg(night,l,L,th,shinFor(l)));
   const braid=(u,v)=>{
    const theta=s*(1.337+.066*Math.sin(3.1*v))+(u-.5)*(.237-.074*v),y=(-.386+.391*v)*L;
    const [rx,rz,z,x]=ringAt(th,y),d=.0029+.00155*Math.sin(Math.PI*u);
    return [x+(rx+d)*Math.sin(theta),y,z+(rz+d)*Math.cos(theta)];
   };
   surface(l.upper,silk,braid,16,34);stitch(l.upper,line(braid,.826,47));
  }
  return;
 }
 if(slot==='shoulders'){
  const own=kit.robe==='moon-cantor-robe-1'||kit.body==='moon-cantor-body-1';
  for(const a of arms){
   const raised=a.s<0;
   const panel=(u,v,d=0)=>{
    const q=2*u-1,t=q*(1.17-.435*v)+a.s*(.625+.26*v),k=.014+(raised?.20:.122)*v+.029*q*q;
    const y=(.024-.487*k)*L,[rx,rz,z,x]=ringAt(a.bicep,y);
    const sl=sleevePanels(k,b,L,a,'fitted-linen'),e=d+.0050+.0031*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+((own?sl.ux:rx)+e)*Math.sin(t),y+crownSlope(k,Math.sin(t)*a.s,L,own),z+((own?sl.uz:rz)+e)*Math.cos(t)];
   };
   surface(a.arm,velvet,panel,41,29);
   const sea=(u,v)=>panel(.083+.833*u,.098+.804*v,.00132+.00147*Math.sin(Math.PI*u));
   surface(a.arm,raised?crescentWeft():silk,sea,24,23);stitch(a.arm,edge(sea,.822,41));
   for(const u of [.091,.904])stitch(a.arm,line(sea,u,39));
   const [x,y,z]=sea(.49,.37);
   ball(a.arm,silver,x,y,z+.0026,.0054,.0047,.003);
  }
  return;
 }
 const robe=slot==='robe';
 surface(spine,velvet,cloth,60,43);
 for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,velvet,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true,compression:true}));
 const across=(u,v,d=0)=>{
  const q=2*u-1,a=.365+.298*v+.020*Math.sin(3.07*v)+q*(.084+.078*Math.sin(Math.PI*v*.879));
  return at(a,.086+.886*v+.043*q*v,.0044+d+.0042*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
 };
 surface(spine,crescentWeft(),(u,v)=>across(u,v),48,43);
 for(const u of [.082,.916])stitch(spine,line(across,u,54));
 const closing=(u,v)=>across(.134+.085*u,.127+.786*v,.0014+.0017*Math.sin(Math.PI*u));
 surface(spine,silk,closing,12,35);
 for(const v of [.238,.406,.619,.791]){
  const [x,y,z]=closing(.53,v);ball(spine,silver,x,y,z+.0023,.0047,.0031,.002);
 }
 const collar=(u,v)=>{
  const t=.43+(2*Math.PI-.86)*u,rear=Math.max(0,-Math.cos(t));
  const [x,y,z]=cloth((.5+t/(2*Math.PI))%1,.992-.017*v);
  return [x*(1-(.088+.124*rear)*v),y+(.009+.027*rear)*L*Math.sin(Math.PI*v*.62),.014+(z-.014)*(1-.143*v)];
 };
 surface(spine,dark,collar,59,20);stitch(spine,edge(collar,.87,62));
 const waist=(u,v)=>at(u,.062+.087*v+.014*Math.sin((u-.5)*Math.PI*2),.0034+.00162*Math.sin(Math.PI*v));
 surface(spine,dark,waist,62,12);stitch(spine,edge(waist,.863,63));
 const sideTie=(u,v)=>{
  const q=2*u-1,t=.653+.041*v+q*(.080-.022*v);
  const [x,y,z]=waist(t,.358+.48*v);
  return [x,y-.011*Math.sin(Math.PI*u)*v*L,z+.00137+.00216*Math.sin(Math.PI*v)];
 };
 surface(spine,silk,sideTie,22,18);stitch(spine,edge(sideTie,.861,32));

 if(!robe)return;
 const wings=new T.Group();spine.add(wings);
 const cape=(u,v,d=0)=>{
  const q=2*u-1,t=Math.PI+.211+q*(1.03+.199*v);
  const drop=(.175+.419*(1-q*q)+.075*q)*v;
  const hold=.0037+(v*v*.00658)+.0062*Math.sin(8.7*q+1.5*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
  return at((.5+t/(2*Math.PI))%1,.986-drop,d+hold);
 };
 surface(wings,silk,(u,v)=>cape(u,v),49,41);
 const piped=(u,v)=>cape(.029+.944*u,.937+.057*v,.00203+.00129*Math.sin(Math.PI*v));
 surface(wings,crescentWeft(),piped,58,9);stitch(wings,edge(piped,.843,64));
 clothFrames.push(hangRainYoke(wings,cape(.5,0)[1],.183*L,.92));
 for(const [i,l] of legs.entries()){
  const s=i?1:-1,th=fit(l.thigh,.010,.011);clothFrames.push(fitTrouserLeg(night,l,L,th,shinFor(l)));
  for(const rear of [true,false]){
   const z=rear?-1:1,p=follow(l.upper,s,rear,rear?.67:.80,th);
   const tail=fieldTail(L,b,l,s,rear,cloth,rear?.515:(s<0?.445:.566),rear?.586:.520);
   const drape=(u,v,d=0)=>{
    const q=2*u-1,[x,y,p]=tail(.5+(u-.5)*(1-.054*v),v);
    const crease=.0063*Math.sin(15.4*u+3.03*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return[x+s*.0104*v*v,y+L*(.036+.080*q*q+.030*s*q)*v*v,p+z*(d+.003+crease+.0112*Math.sin(Math.PI*v))];
   };
   surface(p,rear?velvet:silk,(u,v)=>drape(u,v),52,40);
   const border=(u,v)=>drape(.026+.947*u,.919+.077*v,.0026+.0018*Math.sin(Math.PI*v));
   surface(p,crescentWeft(),border,54,12);stitch(p,edge(border,.804,59));
   if(!rear&&s>0){
    const falling=(u,v)=>drape(.161+.172*u+.061*Math.sin(2.9*v),.104+.834*v,.00201+.00238*Math.sin(Math.PI*u));
    surface(p,crescentWeft(),falling,32,37);stitch(p,line(falling,.837,44));
   }
  }
 }
}
