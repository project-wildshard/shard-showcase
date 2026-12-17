import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {fitAnkleGusset,ringAt,wristPattern} from './garment-cuff.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {sew} from './sewn-stitch.mjs';
import {flexVamp} from './panel-hang.mjs';
import {crownSlope,fitTailoredSleeve,sleeveCuffPlan,sleevePanels} from './tailored-sleeve.mjs';

export function fitOracle(slot,{spine,b,L,arms,legs,pattern,clothFrames,kit},{surface,strip,loft,row,fit,ball,material,follow}){
 const indigo=finish(0x3c506b,'linen'),slate=finish(0x4d667c,'waxed'),lining=finish(0x65768a,'velvet');
 const silk=finish(0x9eb6c5,'silk'), deepSilk=finish(0x3c5880,'silk');
 const faceSilk=finish(0x6192a4,'silk'), selvedge=finish(0x272e47,'linen');
 const lacquer=finish(0x465163,'hide'),dark=finish(0x353947,'hide'),silver=material(0xacbfcc,.55,.36);
 const thread=material(0xa9c2d0,.91),deep=finish(0x5c8290,'pearl');
 const glass=new T.MeshPhysicalMaterial({color:0x94c7d3,roughness:.22,metalness:.06,clearcoat:.72,clearcoatRoughness:.27,side:T.DoubleSide});
 const curve=(fn,n=37)=>Array.from({length:n},(_,i)=>fn(i/(n-1)));
 const edge=(f,v,n)=>curve(u=>f(u,v),n),line=(f,u,n)=>curve(v=>f(u,v),n);
 const sewOn=(p,path,dense=false)=>sew(p,thread,path,{pitch:dense?.0045:.0082,length:dense?.00263:.00274,width:dense?.00080:.00056,lift:.00114});
 const shell=fittedFieldShell(L,b,pattern,.27,{chestBridge:true});
 const ownSleeve=kit.body==='glass-oracle-body-0'||kit.robe==='glass-oracle-robe-0';
 if(slot==='body'||slot==='robe')for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,indigo,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true}));
 const at=(u,v,d=0)=>{
  const a=(u-.5)*2*Math.PI,[x,y,z]=shell(u,v);
  return [x+d*Math.sin(a),y,z+d*Math.cos(a)];
 };
 const bound=(u,v)=>at(u,.058+.098*v,.0040+.0022*Math.sin(Math.PI*v));
 if(slot==='body'||slot==='robe'){
  const robe=slot==='robe';
  for(const [a,z] of [[0,.237],[.237,.50],[.50,.763],[.763,1]])surface(spine,indigo,(u,v)=>shell(a+(z-a)*u,v),24,35);
  // A broad diagonal silken facing folds around a dark backing
  // panel. The folds fan out at the shoulder, with no rigid bulk.
  const placket=(u,v)=>{
   const q=2*u-1,m=robe?.347+.364*v-.024*Math.sin(Math.PI*v):.468+.130*v;
   const w=(robe?.052:.028)+.023*Math.sin(Math.PI*v);
   const bellow=.00255*Math.cos(11.7*q+v*4.2)*Math.sin(Math.PI*v)*Math.sin(Math.PI*u);
   return at(m+q*w,.147+.819*v+.043*q*v,.0022+.0041*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+bellow);
  };
  surface(spine,robe?silk:deepSilk,placket,45,40);
  for(const u of [.087,.905])sewOn(spine,line(placket,u,47));
  const fold=(u,v)=>{
   const [x,y,z]=placket(.117+.165*u,.103+.828*v);
   const lift=.0018+.0026*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return [x,y,z+lift];
  };
  surface(spine,deepSilk,fold,21,35);
  sewOn(spine,line(fold,.78,42));
  const collar=(u,v)=>{
   const t=.278+u*(2*Math.PI-.556),back=Math.max(0,-Math.cos(t));
   const [x,y,z]=shell((.5+t/(2*Math.PI))%1,.987-.009*v),roll=(.054+.17*back)*v;
   return [x*(1-roll),y+(.010+.026*back)*Math.sin(1.55*v)*L,.015+(z-.015)*(1-roll)];
  };
  surface(spine,lining,collar,54,18);sewOn(spine,edge(collar,.887,55));
  // Sew a backing plate to the folded silk before seating the glass.
  // Two small silver claws hold it, rather than a floating big gem.
  const mount=(u,v)=>{
   const a=u*2*Math.PI,k=.28+.72*v;
   const [x,y,z]=placket(.586+.152*k*Math.cos(a),.675+.074*k*Math.sin(a));
   return [x,y,z+.0019+.0017*Math.sin(Math.PI*v)];
  };
  surface(spine,lacquer,mount,36,15);
  sewOn(spine,edge(mount,.875,44));
  const [cx,cy,cz]=placket(.586,.675);
  const crystal=new T.Mesh(new T.OctahedronGeometry(.0140,0),glass);
  crystal.position.set(cx,cy,cz+.0030);crystal.scale.set(.64,1.13,.23);crystal.rotation.z=.23;spine.add(crystal);
  for(const u of [.120,.623]){
   const [x,y,z]=mount(u,.658);ball(spine,silver,x,y,z+.0019,.0029,.00315,.00154);
  }
  if(robe){
   const mapped=(u,v)=>{
    const [x,y,z]=placket(.14+.71*u,.145+.45*v);
    return [x,y,z+.00169];
   };
   const rays=[[.50,.08],[.744,.45],[.50,.91],[.256,.45],[.50,.08]];
   sewOn(spine,rays.map(pair=>mapped(...pair)),true);
   for(const s of [-1,1])sewOn(spine,[[.5,.496],[.5+s*.221,.638],[.5+s*.360,.534]].map(pair=>mapped(...pair)),true);
  }
  surface(spine,lacquer,bound,64,10);strip(spine,dark,edge(bound,.92,54),.00169);
  if(robe)for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.010,.012),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(indigo,l,L,thigh,shin));
   for(const back of [false,true]){
    // The pale bias-cut wrap is suspended from one hip; the opposite
    // side ends at mid-thigh and leaves the walking trousers visible.
    const focal=back?s>0:s<0;
    const gore=fieldTail(L,b,l,s,back,shell,focal?.505:.295,focal?.558:.372);
    const pleated=(u,v)=>{
     const q=2*u-1;
     const [x,y,z]=gore(.5+(u-.5)*(1-(back?.045:.085)*v),v);
     const g=(back?.0046:.0078)*Math.cos((u-.04)*38+2.3*v)*Math.sin(Math.PI*v*.89);
     const hem=(back?.012:.025)+(.032+.052*Number(focal))*q*s;
     const sidePull=(focal?.025:-.014)*s*v*v;
     return [x+sidePull,y+hem*v*v*L,z+(back?-1:1)*g];
    };
    const parent=follow(l.upper,s,back,back?.70:.77,thigh);
    surface(parent,focal?silk:indigo,pleated,53,34);
    const facing=(u,v)=>{
     const [x,y,z]=pleated(u,.872+(v*.122));
     return [x,y,z+(back?-1:1)*.00223];
    };
    surface(parent,focal?deepSilk:selvedge,facing,53,11);
    sewOn(parent,edge(facing,.84,58));
    if(focal){
     const inner=s<0?.81:.18;
     const tape=(u,v)=>{
      const [x,y,z]=pleated(inner+(.126*u-.061)+s*.065*v,.13+.809*v);
      return [x,y,z+(back?-1:1)*.00226];
     };
     surface(parent,faceSilk,tape,13,41);
     sewOn(parent,line(tape,.78,42));
    }
   }
  }
 }else if(slot==='shoulders'){
  const a=arms[1],pad=(u,v)=>{
   const q=2*u-1,t=q*(1.149-.112*v)+a.s*(.156-.229*v);
   const y=(.013-.052*v-.018*q*q+.010*q*a.s*v)*L;
   const run=Math.max(0,Math.min(.42,(.024-y/L)/.487));
   const sleeve=ownSleeve?sleevePanels(run,b,L,a,'fitted-linen'):null;
   const [rx,rz,z,x]=sleeve?[sleeve.ux,sleeve.uz,sleeve.uc,sleeve.ux0]:ringAt(a.bicep,y);
   const d=(ownSleeve?.0019:.0036)+.00223*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   const crown=sleeve?crownSlope(run,Math.sin(t)*a.s,L,true):0;
   return [x+(rx+d)*Math.sin(t),y+crown,z+(rz+d)*Math.cos(t)];
  };
  surface(a.arm,lining,pad,41,28);sewOn(a.arm,edge(pad,.918,51));
  const prism=(u,v)=>{
   const q=2*u-1,d=(.091+.167*Math.sin(Math.PI*v)**.72);
   const [x,y,z]=pad(.495+q*d,.112+.769*v);
   const ridge=.00255*(1-Math.abs(q))**1.1*Math.sin(Math.PI*v);
   return [x,y,z+.0019+ridge];
  };
  surface(a.arm,glass,prism,23,27);
  for(const u of [.073,.921])strip(a.arm,silver,line(prism,u,39),.00131);
  for(const v of [.142,.887])strip(a.arm,deep,edge(prism,v,36),.00178);
  const scarf=(u,v)=>{
   // Bias-cut shoulder scarf: start at the draped collar and taper into
   // the left waist. Keep a lap of both fabrics at its tucked end.
   const q=2*u-1,spread=(.061+.105*Math.sin(Math.PI*v)**1.45)*(1-.32*v);
   const ar=.895+.165*v-.018*Math.sin(Math.PI*v)+q*spread;
   const vv=.974-.820*v+.042*q*v;
   const hems=.0030*Math.exp(-((Math.abs(q)-.94)**2)/.008);
   const flutes=(.0031*Math.cos(14*q-3.5*v)+.00155*Math.cos(23*q+v))*Math.sin(Math.PI*v)*(1-.57*Math.abs(q));
   return at(ar%1,vv,.0048+hems+flutes);
  };
  surface(spine,ownSleeve?silk:deepSilk,scarf,47,37);
  for(const u of [.059,.941])sewOn(spine,line(scarf,u,55));
  const bar=(u,v)=>{
   const [x,y,z]=scarf(.245+.51*u,.886+.038*v);
   const scale=.0018+.0015*Math.sin(Math.PI*v);
   const t=(.535+(u-.5)*.031)*2*Math.PI;
   return [x+scale*Math.sin(t),y,z+scale*Math.cos(t)];
  };
  surface(spine,lacquer,bar,27,8);sewOn(spine,edge(bar,.80,33));
 }else if(slot==='pants'){
  loft(spine,indigo,[row(-.065*L,b.hip+.016,.108*b.depth),row(-.022*L,b.hip+.020,.116*b.depth),row(.019*L,b.waist+.024,.104*b.depth)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.010,.012),shin=fit(l.shin,.009,.010);
   clothFrames.push(fitTrouserLeg(indigo,l,L,thigh,shin));
   const organ=(u,v,lift=0)=>{
    const q=2*u-1,t=s*(.91+.129*v)+q*(.319+.133*Math.sin(Math.PI*v));
    const y=(-.300+.331*v-.024*q*q+.018*q*v*s)*L;
    const [rx,rz,z,x]=ringAt(thigh,y);
    const fold=.0023*Math.cos(9*q+2.0*v)*Math.sin(Math.PI*v)*Math.sin(Math.PI*u);
    const d=.0030+lift+fold+.0013*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*Math.cos(t)];
   };
   surface(l.upper,lining,(u,v)=>organ(u,v),39,29);
   const facing=(u,v)=>organ(.17+.067*u+.019*v,.078+.840*v,.0012+.00102*Math.sin(Math.PI*u));
   surface(l.upper,deepSilk,facing,10,33);
   for(const u of [.096,.88])sewOn(l.upper,line(organ,u,43));
   sewOn(l.upper,line(facing,.79,43));
   const gather=(u,v)=>organ(.335+.486*u,.122+.171*v-.029*Math.sin(Math.PI*u),.00102+.0007*Math.sin(Math.PI*v));
   surface(l.upper,indigo,gather,24,15);
   sewOn(l.upper,edge(gather,.814,35));
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   const fitted=wristPattern(a.forearm,L,a.s,{longSleeve:true,desert:true}),cuff=(u,v)=>fitted(u,.110+.658*v);
   surface(a.fore,lacquer,cuff,39,22);sewOn(a.fore,edge(cuff,.91,44));
   const inset=(u,v)=>{
    const q=2*u-1,[x,y,z]=cuff(.513+q*(.139-.040*v)*Math.sin(.42+2.3*v),.118+.746*v);
    return [x,y,z+.0032+.0033*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,deepSilk,inset,27,24);
   strip(a.fore,silver,line(inset,.85,36),.00131);
   const [x,y,z]=inset(.55,.57);ball(a.fore,silver,x,y,z+.0027,.0043,.0048,.0022);
  }
 }else if(slot==='boots'){
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.foot,dark,[row(-.071,.048,.103,.051),row(-.061,.052,.106,.052),row(-.052,.051,.106,.052)]);
   const upper=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),f=Math.max(0,c);
    return [(.051-.016*v)*Math.sin(t)*(.935+.065*f)+s*.0078*f**5*(1-.57*v),-.054+.079*v+.009*c*c*v,.052+(.107-.046*v)*c];
   };
   const boot=new T.Group();boot.name='flexible boot vamp';l.foot.add(boot);
   surface(boot,lacquer,upper,49,30);sewOn(boot,edge(upper,.086,56));
   // The toe counter is a sewn piece of leather over the actual boot.
   // The broad vamp between cap and ankle bends at push-off.
   const toe=(u,v)=>{
    const q=2*u-1,[x,y,z]=upper(.5+q*.236,.094+(.284-.060*q*q)*v);
    return [x,y+.0021+.0027*Math.sin(Math.PI*v),z+.00145*(1-q*q)];
   };
   surface(boot,dark,toe,38,20);sewOn(boot,edge(toe,.922,51));
   const tongue=(u,v)=>{
    const q=2*u-1,[x,y,z]=upper(.50+q*(.172-.035*v),.348+(.537-.141*q*q)*v);
    return [x,y+.0018+.0029*Math.sin(Math.PI*v),z+.0018*Math.cos(.52*Math.PI*q)];
   };
   surface(boot,lining,tongue,37,23);
   for(const u of [.069,.931])sewOn(boot,line(tongue,u,43));
   for(const level of [.27,.52,.77]){
    const strap=(u,v)=>{
     const [x,y,z]=tongue(.114+.772*u,level+.076*v+.010*Math.sin(Math.PI*u));
     return [x,y+.0016+.00105*Math.sin(Math.PI*u),z+.00103+.00071*Math.sin(Math.PI*v)];
    };
    surface(boot,lacquer,strap,28,8);
    const stud=(u,v)=>{
     const t=u*Math.PI*2,r=.18+.82*v;
     const [x,y,z]=strap(.832+.064*r*Math.cos(t),.50+.372*r*Math.sin(t));
     return [x,y+.0012+.00100*(1-v),z+.00114];
    };
    surface(boot,silver,stud,22,7);
   }
   clothFrames.push(flexVamp(boot,l.foot));
   const gaiter=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.414+.175*v+.011*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),d=.0082+.0030*Math.sin(8.1*t+14.7*v)*(1-v)**2;
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*c];
   };
   surface(l.lower,slate,gaiter,45,25);
   strip(l.lower,dark,edge(gaiter,.946,53),.00167);
   const strap=(u,v)=>{
    const [x,y,z]=gaiter(.50+s*.126+(u-.5)*(.168-.042*v),.115+.742*v);
    return [x+.0018*s,y,z+.0027+.0016*Math.sin(Math.PI*u)];
   };
   surface(l.lower,lacquer,strap,24,25);sewOn(l.lower,line(strap,.875,34));
   const [x,y,z]=strap(.57,.65);ball(l.lower,silver,x,y,z+.0027,.0036,.0047,.0021);
  }
 }
}

let dawnWeave;
function dawnSilk(){
 if(!dawnWeave){
  const w=128,h=232,pix=new Uint8Array(w*h*4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const u=(x+.5)/w,v=(y+.5)/h,side=Math.min(u,1-u);
   const warp=.953+.044*Math.cos(x*Math.PI+y*.32);
   const ridge=.5+Math.abs(u-.50)*.60;
   const ray=Math.abs(((v*9+ridge)%1)-.30)<.029&&side>.091;
   const trim=side>.047&&side<.081;
   const c=trim?[143,142,114]:ray?[104,152,143]:[72,133,130];
   const i=(y*w+x)*4;
   for(let j=0;j<3;j++)pix[i+j]=Math.round(c[j]*warp);
   pix[i+3]=255;
  }
  dawnWeave=new T.DataTexture(pix,w,h,T.RGBAFormat,T.UnsignedByteType);
  dawnWeave.colorSpace=T.SRGBColorSpace;dawnWeave.magFilter=T.LinearFilter;
  dawnWeave.minFilter=T.LinearMipmapLinearFilter;dawnWeave.generateMipmaps=true;dawnWeave.needsUpdate=true;
 }
 const m=finish(0xffffff,'silk');m.map=dawnWeave;m.userData.surfaceUV=true;return m;
}

export function fitDawnPrism(slot,{spine,b,L,arms,legs,kit,pattern,clothFrames},{surface,strip,ball,material,loft,row,fit,follow}){
 const linen=finish(0x34444a,'linen'),ivory=finish(0xbbb59e,'wool'),dark=finish(0x233b3b,'hide');
 const brass=material(0xb8a282,.50,.41),thread=material(0xb6b7a1,.89);
 const mineral=finish(0x81a195,'pearl');
 const glint=finish(0xa1b3a2,'pearl');
 const curve=(n,f)=>Array.from({length:n},(_,i)=>f(i/(n-1)));
 const across=(f,v,n=47)=>curve(n,u=>f(u,v)),down=(f,u,n=49)=>curve(n,v=>f(u,v));
 const stitch=(p)=>sew(spine,thread,p,{pitch:.0076,length:.0026,width:.00053,lift:.00111});
 if(slot==='boots'){
  const sole=finish(0x283033,'hide'),leather=finish(0x3d635f,'hide');
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   loft(l.foot,sole,[row(-.071,.049,.102,.048),row(-.061,.052,.106,.049),row(-.053,.052,.105,.049)]);
   const vamp=(u,v,d=0)=>{
    const a=(u-.5)*2*Math.PI,cs=Math.cos(a),sn=Math.sin(a),f=Math.max(0,cs);
    return [(.051-.015*v+d)*sn*(.948+.052*f)+side*.0068*f**4*(1-.55*v),
     -.054+.097*v+.0062*cs*cs*v,.05+(.107-.052*v+d)*cs];
   };
   surface(l.foot,leather,vamp,51,33);
   const welt=(u,v)=>vamp(u,.064+.106*v,.00183+.0013*Math.sin(Math.PI*v));
   surface(l.foot,sole,welt,49,11);
   sew(l.foot,thread,across(welt,.774),{pitch:.0079,length:.00265,width:.00054,lift:.00112});
   const face=(u,v)=>{
    const q=2*u-1,[x,y,z]=vamp(.50+q*.217,.142+.408*v-.109*q*q*v,.00104);
    return [x,y+.00115+.00275*Math.sin(Math.PI*v),z+.0020*Math.cos(q*Math.PI*.5)];
   };
   surface(l.foot,dark,face,45,29);strip(l.foot,brass,across(face,.861),.00109);
   const shaft=(u,v,d=0)=>{
    const a=(u-.5)*2*Math.PI,c=Math.cos(a),s=Math.sin(a),y=(-.417+.138*v+.008*c*v*v)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),a0=.0095+d+.0018*Math.cos(8*a-6*v)*Math.sin(Math.PI*v);
    return [x+(rx+a0)*s,y,z+(rz+a0)*c];
   };
   surface(l.lower,leather,shaft,56,30);
   clothFrames.push(fitAnkleGusset(l,leather,u=>vamp(u,.944,-.00158),u=>shaft(u,.183,-.00191)));
   const band=(u,v)=>shaft(u,.829+.152*v,.00112+.00143*Math.sin(Math.PI*v));
   surface(l.lower,ivory,band,53,10);strip(l.lower,dark,across(band,.914),.00147);
   sew(l.lower,thread,across(band,.62),{pitch:.0074,length:.0025,width:.00049,lift:.00108});
  }
  return;
 }
 if(slot==='shoulders'){
  const owned=kit.body==='glass-oracle-body-1'||kit.robe==='glass-oracle-robe-1';
  const sheen=finish(0x4f7e73,'silk');
  for(const a of arms){
   const lead=a.s<0;
   const lay=(u,v,d=0)=>{
    const q=2*u-1,t=q*(1.201-.186*v)+a.s*.086;
    const y=((lead?.021:.012)-(.068-(lead?0:.022))*v-.013*q*q+.012*a.s*q*v)*L;
    const run=Math.max(0,Math.min(.315,(.024-y/L)/.487));
    const cut=owned?sleevePanels(run,b,L,a,'fitted-linen'):null;
    const [rx,rz,z,x]=cut?[cut.ux,cut.uz,cut.uc,cut.ux0]:ringAt(a.bicep,y);
    const slope=cut?crownSlope(run,Math.sin(t)*a.s,L,'fitted-linen'):0;
    const pressed=.0033+d+.0018*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+pressed)*Math.sin(t),y+slope,z+(rz+pressed)*Math.cos(t)];
   };
   surface(a.arm,ivory,lay,43,27);
   const lining=(u,v)=>lay(.048+.905*u,.819+.157*v,.00142+.00122*Math.sin(Math.PI*v));
   surface(a.arm,sheen,lining,43,12);
   sew(a.arm,thread,across(lining,.86,49),{pitch:.0078,length:.00252,width:.00048,lift:.00112});
   if(lead){
    const blade=(u,v)=>{
     const q=2*u-1,w=.264*Math.sin(.51+2.05*v);
     return lay(.52+q*w,.108+.697*v-.038*q*q*v,.0029+.0047*(1-q*q)*Math.sin(Math.PI*v));
    };
    surface(a.arm,mineral,blade,34,25);
    for(const u of [.179,.822])strip(a.arm,brass,down(blade,u,41),.00089);
    for(const v of [.226,.773]){
     const [x,y,z]=blade(.52,v);ball(a.arm,glint,x,y,z+.00234,.0043,.0047,.0019);
    }
   }else{
    const end=(u,v)=>lay(.275+.443*u,.282+.262*v,.00222+.0027*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
    surface(a.arm,glint,end,23,18);
    strip(a.arm,brass,across(end,.85,33),.00087);
   }
  }
  return;
 }
 if(slot==='pants'){
  const drill=finish(0x7f8075,'wool'),spun=finish(0x3c6964,'silk');
  const top=(u,v,d=0)=>{
   const t=(u-.5)*2*Math.PI,s=Math.sin(t),c=Math.cos(t);
   const rho=1/Math.hypot(s/(b.hip+.009-.011*v),c/(.106*b.depth+.018-.007*v));
   return [(rho+d)*s,(-.067+.103*v+.011*c*(1-v))*L,.015+(rho+d)*c];
  };
  surface(spine,drill,top,62,22);
  const tape=(u,v)=>top(u,.817+.123*v,.00121+.00111*Math.sin(Math.PI*v));
  surface(spine,dark,tape,65,9);stitch(across(tape,.81));
  for(const [i,l] of legs.entries()){
   const side=i?1:-1,thigh=fit(l.thigh,.008,.010),shin=fit(l.shin,.007,.009);
   clothFrames.push(fitTrouserLeg(drill,l,L,thigh,shin));
   const panel=(u,v,d=0)=>{
    const q=2*u-1,t=side*(1.34-.141*v)+q*(.27+.081*v);
    const y=(-.256+.286*v-.022*q*q)*L,[rx,rz,z,x]=ringAt(thigh,y);
    const pad=.0041+d+.0028*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
    return [x+(rx+pad)*Math.sin(t),y,z+(rz+pad)*Math.cos(t)];
   };
   surface(l.upper,spun,panel,34,34);
   for(const u of [.097,.902])sew(l.upper,thread,down(panel,u),{pitch:.0088,length:.00261,width:.00051,lift:.00108});
   const face=(u,v)=>panel(.099+.804*u,.914+.062*v,.00175+.00133*Math.sin(Math.PI*v));
   surface(l.upper,ivory,face,32,10);
   sew(l.upper,thread,across(face,.772),{pitch:.0076,length:.00247,width:.00046,lift:.00108});
  }
  return;
 }
 if(slot==='gloves'){
  const spun=finish(0x577970,'silk');
  for(const a of arms){
   const base=wristPattern(a.forearm,L,a.s,{longSleeve:true,desert:true});
   const cuff=(u,v,d=0)=>{
    const t=(u-.5)*2*Math.PI,[x,y,z]=base(u,.158+.560*v+.027*Math.cos(t)*Math.sin(Math.PI*v));
    return [x+d*Math.sin(t),y,z+d*Math.cos(t)];
   };
   surface(a.fore,dark,cuff,48,27);
   for(const k of [0,1]){
    const tape=(u,v)=>cuff(u,(k===0?.109:.811)+.085*v,.00143+.00145*Math.sin(Math.PI*v));
    surface(a.fore,spun,tape,47,10);
    sew(a.fore,thread,across(tape,.79),{pitch:.0074,length:.00255,width:.00050,lift:.00108});
   }
   const stone=(u,v)=>{
    const q=2*u-1,w=.168*(1-.50*Math.abs(2*v-1));
    return cuff(.48+a.s*.129+q*w,.248+.481*v,.0021+.00373*(1-Math.abs(q))*Math.sin(Math.PI*v));
   };
   surface(a.fore,mineral,stone,23,23);
   strip(a.fore,brass,across(stone,.784),.00097);
  }
  return;
 }
 const cloak=slot==='robe';
 const raw=fittedFieldShell(L,b,pattern,.251,{chestBridge:true});
 const cut=(u,v)=>{
  const t=(u-.5)*2*Math.PI,[x,y,z]=raw(u,v),r=Math.max(0,-Math.cos(t));
  const ease=(.0068+.0097*r)*Math.pow(1-Math.min(1,v/.235),1.45);
  return [x+ease*Math.sin(t),y,z+ease*Math.cos(t)];
 };
 const shell=(u,v,d=0)=>{
  const a=(u-.5)*2*Math.PI,[x,y,z]=cut(u,v);
  return [x+d*Math.sin(a),y,z+d*Math.cos(a)];
 };
 for(const [a,z] of [[0,.237],[.237,.5],[.5,.763],[.763,1]])surface(spine,cloak?finish(0x416056,'silk'):linen,(u,v)=>cut(a+(z-a)*u,v),27,37);
 for(const a of arms)clothFrames.push(fitTailoredSleeve(spine,linen,b,L,a,sleeveCuffPlan(kit.gloves),'fitted-linen',{armholeReturn:true}));
 const vest=(u,v)=>{
  const q=2*u-1,span=.197-.087*v+.019*Math.sin(Math.PI*v);
  const roll=.0026+.00553*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
  return shell(.495+q*span+.018*v,.129+.834*v+.045*q*q*v**2,roll);
 };
 surface(spine,ivory,vest,57,47);
 for(const u of [.083,.914])stitch(down(vest,u));
 const wrap=(u,v,d=0)=>{
  const q=2*u-1,tmp=.366+.248*v+.033*Math.sin(Math.PI*v),width=.116-.037*v;
  const [x,y,z]=vest(tmp+q*width,.104+.826*v+.018*q*v);
  return [x+(tmp-.5)*d,y,z+.00462+.0042*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+d];
 };
 surface(spine,dawnSilk(),(u,v)=>wrap(u,v),39,49);
 for(const u of [.128,.868])stitch(down(wrap,u));
 for(const [i,v] of [.392,.685].entries()){
  const facet=(u,k)=>{
   const q=2*u-1,w=.26*(1-.43*Math.abs(2*k-1)),d=.0031+.0031*(1-Math.abs(q))*Math.sin(Math.PI*k);
   return wrap(.535+q*w,v+.088*(k-.5),d);
  };
  surface(spine,i%2?glint:mineral,facet,18,21);strip(spine,brass,across(facet,.884,29),.00098);
  for(const u of [.142,.863]){
   const [x,y,z]=facet(u,.60);ball(spine,brass,x,y,z+.00211,.00265,.0030,.00155);
  }
 }
 const collar=(u,v)=>{
  const a=.474+u*(2*Math.PI-.948),rear=Math.max(0,-Math.cos(a));
  const [x,y,z]=cut((.5+a/(2*Math.PI))%1,.989-.012*v);
  const tuck=(.068+.144*rear)*v;
  return [x*(1-tuck),y+(.008+.025*rear)*L*Math.sin(1.58*v),.015+(z-.015)*(1-tuck)];
 };
 surface(spine,dark,collar,59,19);stitch(across(collar,.87,64));
 for(const side of [-1,1]){
  const dart=(u,v)=>{
   const t=(1+side*(.110+.069*v)+(u-.5)*(.039-.012*v))%1;
   return shell(t,.17+.755*v,.0023+.0031*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
  };
  surface(spine,ivory,dart,17,37);stitch(down(dart,side<0?.21:.78));
 }
 const waist=(u,v)=>shell(u,.073+.057*v+.008*Math.cos((u-.5)*Math.PI*2),.0037+.0019*Math.sin(Math.PI*v));
 surface(spine,dark,waist,68,12);stitch(across(waist,.85,68));
 if(cloak){
  const under=finish(0x566962,'linen'),jade=finish(0x4b8077,'silk');
  const foldShade=finish(0x264846,'silk'),lighter=finish(0x8eaa98,'linen');
  for(const [i,l] of legs.entries()){
   const side=i?1:-1,thigh=fit(l.thigh,.008,.010),shin=fit(l.shin,.007,.009);
   clothFrames.push(fitTrouserLeg(under,l,L,thigh,shin));
   for(const rear of [false,true]){
    const draft=fieldTail(L,b,l,side,rear,cut,rear?.448:.418,rear?.586:(side<0?.465:.529));
    const panel=(u,v,d=0)=>{
     const q=2*u-1;
     const [x,y,z]=draft(.50+(u-.5)*(1-(rear?.104:.136)*(1-v)),v);
     const fold=.0042*Math.cos(u*12.6+5.30*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
     const pass=(rear?.004:.011)*Math.sin(Math.PI*v*.83)*Math.exp(-((q+.38*side)**2)/.55);
     return [x+.0099*v*v*side,y+(.028+.046*q*q+.034*q*side)*L*v*v,
      z+(rear?-1:1)*(fold+pass+d)];
    };
    const rig=follow(l.upper,side,rear,rear?.66:.76,thigh);
    surface(rig,rear?foldShade:jade,panel,52,40);
    const hem=(u,v)=>panel(u,.927+.066*v,.00222+.00121*Math.sin(Math.PI*v));
    surface(rig,lighter,hem,48,10);
    sew(rig,thread,across(hem,.785,59),{pitch:.0075,length:.00264,width:.00054,lift:.00117});
    if(!rear){
     const stripe=(u,v)=>{
      const q=2*u-1,w=.074+.087*Math.sin(Math.PI*v)**.87;
      return panel(.52+.07*side*v+q*w,.139+.747*v,.00222+.00166*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
     };
     surface(rig,dawnSilk(),stripe,32,33);
     for(const u of [.092,.903])sew(rig,thread,down(stripe,u,46),{pitch:.0079,length:.00251,width:.00051,lift:.00114});
    }
   }
  }
 }

}
