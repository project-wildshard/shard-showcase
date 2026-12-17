import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {ringAt,wristPattern} from './garment-cuff.mjs';
import {sew} from './sewn-stitch.mjs';
import {hangMantle} from './panel-hang.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';

const chartColor=0x282b47,threadColor=0xbda876;
// Weave a small procedural repeat once. A standard sampled map is
// substantially cheaper than resynthesizing twill on every shaded pixel.
const chartTextures=new Map();
function makeChartTile(){
 const N=128,px=new Uint8Array(N*N*4);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  const cx=(x+.5)/N-.5,cy=(y+.5)/N-.5,d=Math.hypot(cx,cy);
  const phase=(x+2*y)%8,thread=.84+.15*(phase<4);
  const stroke=Math.max(0,1-Math.abs(d-.337)/.022)*.78;
  const ray=(Math.max(0,1-Math.abs((cx+cy)*.707-.081)/.017)+Math.max(0,1-Math.abs((cy-cx)*.707+.081)/.017))*Math.max(0,1-d/.32);
  const star=Math.max(0,1-d/.085);
  const glyph=Math.min(1,Math.max(.64*stroke,.55*ray,.89*star))*thread;
  const shadow=.93+.06*Math.sin(x*1.57)+.041*Math.sin(y*1.81-1.25*x);
  const i=(y*N+x)*4;
  px[i]=Math.round((40+(171-40)*glyph)*shadow);
  px[i+1]=Math.round((43+(137-43)*glyph)*shadow);
  px[i+2]=Math.round((71+(83-71)*glyph)*shadow);
  px[i+3]=255;
 }
 const map=new T.DataTexture(px,N,N,T.RGBAFormat,T.UnsignedByteType);
 map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.generateMipmaps=true;map.needsUpdate=true;
 return map;
}
const chartTile=makeChartTile();
function chartCloth(columns,rows,border=.0){
 const key=columns+':'+rows;
 let map=chartTextures.get(key);
 if(!map){map=chartTile.clone();map.repeat.set(columns,rows);map.needsUpdate=true;chartTextures.set(key,map);}
 const velvet=new T.MeshPhysicalMaterial({color:0xffffff,map,roughness:.78,metalness:.02,side:T.DoubleSide,sheen:.21,sheenRoughness:.88,sheenColor:0x655e55});
 velvet.userData.surfaceUV=true;
 return velvet;
}

// The field mantle carries one intentional sky chart, not a carpet
// of repeating badges. The atlas is sampled in the moving cloth UVs.
let atlasMap;
function atlasVelvet(){
 if(!atlasMap){
  const W=512,H=256,data=new Uint8Array(W*H*4);
  const constellation=[[-.255,.09],[-.163,.065],[-.095,-.067],[.011,-.036],[.08,-.12],[.151,-.062],[.235,-.106]];
  const segment=(x,y,a,b)=>{
   const dx=b[0]-a[0],dy=b[1]-a[1];
   const t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));
   return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy);
  };
  const ink=(d,t)=>Math.max(0,Math.min(1,1-(d-t)/.004));
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){
   const u=(i+.5)/W,v=(j+.5)/H,x=u-.5,y=(v-.49)*.68;
   const r=Math.hypot(x,y),theta=Math.atan2(y,x);
   const ring=.63*ink(Math.abs(r-.239),.0019)+.57*ink(Math.abs(r-.211),.0016);
   const ticks=r>.219&&r<.237?.58*Math.max(0,Math.cos(36*theta))**17:0;
   let glyph=Math.max(ring,ticks,.55*ink(Math.abs(v-.933),.002),.40*ink(Math.abs(v-.061),.0018));
   for(let k=0;k<constellation.length;k++){
    const a=constellation[k],b=constellation[k+1];
    if(b)glyph=Math.max(glyph,.68*ink(segment(x,y,a,b),.0024));
    const dx=Math.abs(x-a[0]),dy=Math.abs(y-a[1]);
    const d=Math.min(dx+dy*.38,dy+dx*.38);
    glyph=Math.max(glyph,ink(d,(k%3===0?.0114:.0072)));
   }
   const textile=.965+.034*Math.sin(i*1.81+j*1.57)+.022*Math.cos(2.29*j);
   const glint=.88+.12*Math.sin(2.650*i+2.15*j)**2,fade=Math.min(1,Math.max(0,(.494-Math.abs(x))*55));
   const a=glyph*fade*glint,n=(j*W+i)*4;
   data[n]=(50+161*a)*textile;data[n+1]=(43+135*a)*textile;data[n+2]=(66+58*a)*textile;data[n+3]=255;
  }
  atlasMap=new T.DataTexture(data,W,H,T.RGBAFormat,T.UnsignedByteType);
  atlasMap.colorSpace=T.SRGBColorSpace;
  atlasMap.magFilter=T.LinearFilter;atlasMap.minFilter=T.LinearMipmapLinearFilter;atlasMap.generateMipmaps=true;atlasMap.needsUpdate=true;
 }
 const material=new T.MeshPhysicalMaterial({color:0xffffff,map:atlasMap,roughness:.80,metalness:.02,side:T.DoubleSide,sheen:.28,sheenRoughness:.85,sheenColor:0x69556b});
 material.userData.surfaceUV=true;
 return material;
}

export function fitStar(slot,rig,draw){
 const {spine,b,L,trunk,arms,legs,pattern,clothFrames}=rig,{loft,row,fit,surface,strip,ball,material,follow}=draw;
 const midnight=finish(chartColor,'linen'),liner=finish(0x332d45,'cloth'),graphite=finish(0x4a3c47,'hide');
 const gold=material(threadColor,.61,.33),bright=material(0xe0be76,.53,.31),indigo=finish(0x4f526e,'cloth');
 const edge=(p,m,fn,v,r=.0022)=>strip(p,m,Array.from({length:25},(_,i)=>fn(i/24,v)),r);
 const thread=material(0xbfa984,.91);
 const cut=fittedFieldShell(L,b,pattern,.28,{chestBridge:true});
 const offset=(u,v,raise=0)=>{
  const a=(u-.5)*2*Math.PI,[x,y,z]=cut(u,v);
  return [x+raise*Math.sin(a),y,z+raise*Math.cos(a)];
 };
 const line=(f,u,n=42)=>Array.from({length:n},(_,i)=>f(u,i/(n-1)));
 const stitch=(p,curve)=>sew(p,thread,curve,{pitch:.0072,length:.0027,width:.00057,lift:.00118});
 const fitted=(m)=>{for(const [a,z] of [[0,.233],[.233,.50],[.50,.767],[.767,1]])surface(spine,m,(u,v)=>cut(a+(z-a)*u,v),25,34);};
 const collar=(u,v)=>{
  const t=.248+(2*Math.PI-.496)*u,back=Math.max(0,-Math.cos(t)),[x,y,z]=cut((.5+t/(2*Math.PI))%1,.985-.012*v);
  const taper=(.045+.158*back)*v;
  return [x*(1-taper),y+(.008+.026*back)*v*L,.015+(z-.015)*(1-taper)];
 };
 const belt=(u,v)=>offset(u,.059+.081*v,.0037+.0027*Math.sin(Math.PI*v));
 if(slot==='body'){
  fitted(midnight);
  surface(spine,indigo,collar,54,16);
  stitch(spine,Array.from({length:54},(_,i)=>collar(i/53,.88)));
  const inset=(u,v)=>{
   const q=2*u-1,w=.127+.040*Math.sin(v*Math.PI)-.043*v**5;
   return offset(.48+q*w+.020*v,.168+.751*v-.042*q*q*v,.0036+.0041*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
  };
  surface(spine,chartCloth(3,4),inset,49,40);
  for(const u of [.082,.925])stitch(spine,line(inset,u));
  const facing=(u,v)=>offset(.54+.026*v+(u-.5)*(.034+.013*v),.188+.717*v,.0052+.0041*Math.sin(Math.PI*u));
  surface(spine,indigo,facing,21,34);stitch(spine,line(facing,.92));
  const [x,y,z]=inset(.378,.592);
  const setting=new T.Mesh(new T.TorusGeometry(.018,.0024,10,34),bright);
  setting.position.set(x,y,z+.0052);setting.rotation.y=-.14;spine.add(setting);
  ball(spine,material(0x7890a2,.37,.22),x,y,z+.0038,.011,.014,.0038);
  const suspended=[inset(.378,.673),inset(.392,.762),inset(.423,.832),inset(.489,.942)].map(([x,y,z])=>[x,y,z+.0029]);
  stitch(spine,suspended);
 }else if(slot==='shoulders'){
  const weighted=c=>Math.max(0,-c);
  // The star-map capelet is supported at the fitted collar and wraps
  // the rear and one shoulder. A front gap avoids a puffy neck ring.
  const mantle=(u,v)=>{
   const t=.82+(2*Math.PI-1.69)*u,c=Math.cos(t),s=Math.sin(t),back=weighted(c);
   const side=Math.max(0,-s),q=(.5+t/(2*Math.PI))%1;
   // An armhole relief at each clavicle breaks the formerly straight
   // cylinder across the sleeve. The cape falls lower at centre back.
   const armhole=Math.exp(-((Math.abs(s)-1)**2)/.022);
   const [x,y,z]=cut(q,.969-(.170+.282*back+.045*side)*(1-.35*armhole)*v);
   const folds=.0037*Math.cos(9*t+6*v)*v*v+.0029*Math.exp(-((t-3.83)**2)/.18)*Math.sin(Math.PI*v);
   const ease=.0037+.0074*v+.0036*back+folds;
   return [x+ease*s,y+(.001-.015*back)*v*L-.019*armhole*(1-v)*L,z+ease*c+(.012*armhole*(1-v))*c];
  };
  const capelet=new T.Group();capelet.name='sewn capelet';spine.add(capelet);
  surface(capelet,atlasVelvet(),mantle,68,30);
  const hem=(u,v)=>{
   const t=.82+(2*Math.PI-1.69)*u,[x,y,z]=mantle(u,.916+.081*v);
   const rr=.0026+.0012*Math.sin(Math.PI*v);
   return [x+rr*Math.sin(t),y,z+rr*Math.cos(t)];
  };
  surface(capelet,indigo,hem,66,8);
  stitch(capelet,Array.from({length:66},(_,i)=>hem(i/65,.74)));
  for(const u of [.028,.972])stitch(capelet,line(mantle,u));
  const neck=mantle(.5,0)[1],drop=Math.max(.047*L,neck-mantle(.5,1)[1]);
  clothFrames.push(hangMantle(capelet,neck,drop,L));
  const a=arms[0],mount=(u,v)=>{
   const q=2*u-1,t=q*(1.01-.10*v)+a.s*(.076+.121*v);
   const y=(.022-.075*v-.030*q*q+.009*q*a.s)*L;
   const [rx,rz,z,x]=ringAt(a.bicep,y),d=.0067+.0041*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*Math.cos(t)];
  };
  surface(a.arm,graphite,mount,33,24);
  stitch(a.arm,Array.from({length:37},(_,i)=>mount(i/36,.91)));
  const [x,y,z]=mount(.54,.60);ball(a.arm,bright,x,y,z+.0029,.0067,.0081,.0031);
 }else if(slot==='pants'){
  const silk=finish(0x393650,'linen');
  loft(spine,silk,[row(-.073*L,b.hip+.016,.105),row(-.042*L,b.hip+.015,.112),row(.011*L,b.waist+.013,.099)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   const thigh=fit(l.thigh,.009,.012),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(silk,l,L,thigh,shin));
   const gusset=(u,v)=>{
    const q=2*u-1,t=s*.86+q*(.37+.11*v),y=(-.331+.342*v-.019*q*q)*L;
    const [rx,rz,z,x]=ringAt(thigh,y),d=.0037+.0048*Math.cos(q*Math.PI*3.2+v*5)*Math.sin(Math.PI*v);
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*Math.cos(t)];
   };
   surface(l.upper,chartCloth(3,5,.52),gusset,34,24);
   for(const x of [.08,.92])strip(l.upper,gold,Array.from({length:21},(_,j)=>gusset(x,j/20)),.0021);
   loft(l.lower,graphite,[row(-.241*L,.046,.060),row(-.212*L,.052,.067),row(-.202*L,.055,.069)]);
  }
 }else if(slot==='robe'){
  const lining=finish(0x442e44,'velvet'),body=finish(0x343856,'linen');
  const violet=finish(0x6d4e69,'velvet'),bronzeSilk=finish(0xa5855c,'silk');
  fitted(body);
  // The wider front lives on the actual robe cut, with the grain
  // bending toward the clasp instead of printing loose stars on it.
  const front=(u,v)=>{
   const q=2*u-1,c=.496+.014*v;
   const fold=.0041*Math.sin(8.1*q+4.9*v)*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
   return offset(c+q*(.086+.078*Math.sin(Math.PI*v*.865)),.119+.837*v+.042*q*q*v,
    .0037+.0046*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)+fold);
  };
  surface(spine,violet,front,45,37);
  for(const u of [.073,.928])stitch(spine,line(front,u,44));
  surface(spine,indigo,collar,53,17);stitch(spine,Array.from({length:54},(_,i)=>collar(i/53,.885)));
  const sash=(u,v)=>{
   const q=2*u-1,c=.474+.136*v+.022*Math.sin(Math.PI*v);
   return offset(c+q*(.026+.032*Math.sin(Math.PI*v)),.131+.815*v+.022*q*v,.0092+.0068*Math.sin(Math.PI*u)*Math.sin(Math.PI*v));
  };
  surface(spine,chartCloth(1,3),sash,34,36);
  for(const u of [.061,.937]){
   stitch(spine,line(sash,u));
   const narrow=(a,v)=>{
    const [x,y,z]=sash(u+(.043*a-.022),v);
    return [x,y,z+.00158];
   };
   surface(spine,bronzeSilk,narrow,7,35);
  }
  for(const v of [.22,.40,.62,.82]){
   const [x,y,z]=sash(.79,v);ball(spine,bright,x,y,z+.0023,.0040,.0048,.0019);
  }
  surface(spine,graphite,belt,65,11);
  edge(spine,gold,belt,.877,.0016);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1,thigh=fit(l.thigh,.010,.012),shin=fit(l.shin,.008,.010);
   clothFrames.push(fitTrouserLeg(lining,l,L,thigh,shin));
   for(const back of [false,true]){
    const gores=fieldTail(L,b,l,s,back,cut,s<0?.526:.353,.568);
    const tail=(u,v)=>{
     const q=2*u-1,[x,y,z]=gores(.5+(u-.5)*(1-(back?.066:.112)*v),v);
     const rise=.018+.043*Math.sqrt(Math.abs(q))+.015*q*s;
     return [x+s*.0108*v*v,y+rise*v*v*L,z+(back?-1:1)*.0056*Math.sin(11*q+4*v)*Math.sin(Math.PI*v)];
    };
    const cloth=follow(l.upper,s,back,back?.70:.76,thigh);
    surface(cloth,back?midnight:violet,tail,44,32);
    // One oriented panel of larger jacquard centres instead of a
    // powerfully uniform miniature repeat over four entire panels.
    const embroidered=(u,v)=>{
     const q=2*u-1, centre=back?.5+.115*s:.48-.119*s+.047*s*v;
     const [x,y,z]=tail(centre+q*(.210-.080*v)*Math.sin(.42+2.35*v),.145+.709*v);
     return [x,y,z+(back?-1:1)*.00194];
    };
    surface(cloth,chartCloth(1,3),embroidered,28,33);
    for(const u of [.085,.923])stitch(cloth,line(embroidered,u,40));
    const turned=(u,v)=>{
     const [x,y,z]=tail(u,.874+.121*v);
     return [x,y,z+(back?-1:1)*.0017];
    };
    surface(cloth,bronzeSilk,turned,45,9);
    edge(cloth,indigo,turned,.876,.00175);
    stitch(cloth,line(tail,s<0?.14:.85,42));
   }
  }
 }else if(slot==='boots'){
  const suede=finish(0x3c3749,'hide'),rubber=material(0x24212a,.98);
  for(const [i,l] of legs.entries()){
   const side=i?1:-1;
   loft(l.foot,rubber,[row(-.071,.049,.106,.052),row(-.059,.052,.109,.052),row(-.051,.051,.107,.052)]);
   const leather=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),f=Math.max(0,c);
    return [(.052-.016*v)*Math.sin(t)*(.937+.063*f)+side*.0081*f**5*(1-.59*v),-.053+.078*v+.008*c*c*v,.052+(.107-.046*v)*c];
   };
   surface(l.foot,suede,leather,49,27);
   edge(l.foot,graphite,leather,.085,.0018);
   const vamp=(u,v)=>{
    const q=2*u-1,[x,y,z]=leather(.50+.197*q,.113+(.582-.276*q*q)*v);
    return [x,y+.0018+.00285*Math.sin(Math.PI*v),z+.0026*Math.cos(.52*Math.PI*q)];
   };
   surface(l.foot,indigo,vamp,36,22);
   stitch(l.foot,Array.from({length:43},(_,i)=>vamp(i/42,.891)));
   const shaft=(u,v)=>{
    const t=(u-.5)*2*Math.PI,c=Math.cos(t),y=(-.411+.186*v+.011*c*v**3)*L;
    const [rx,rz,z,x]=ringAt(l.shin,y),d=.0088+.0028*Math.sin(8.4*t+15*v)*(1-v)**2;
    return [x+(rx+d)*Math.sin(t),y,z+(rz+d)*c];
   };
   surface(l.lower,suede,shaft,45,26);
   const wrap=(u,v)=>{
    const q=2*u-1,[x,y,z]=shaft(.5+q*(.175+.030*Math.sin(Math.PI*v))+side*.050*v,.18+.67*v);
    return [x+.0016*side,y,z+.0033+.0031*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(l.lower,chartCloth(2,3),wrap,31,26);
   for(const u of [.106,.902])stitch(l.lower,line(wrap,u,34));
   const [x,y,z]=wrap(.63,.64);ball(l.lower,bright,x,y,z+.0025,.0037,.0044,.0021);
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   const fitted=wristPattern(a.forearm,L,a.s,{longSleeve:true,desert:true}),cuff=(u,v)=>fitted(u,.093+.707*v);
   surface(a.fore,graphite,cuff,42,21);
   for(const v of [.12,.91])edge(a.fore,liner,cuff,v,.00151);
   const card=(u,v)=>{
    const q=2*u-1,[x,y,z]=cuff(.50+q*(.177-.043*v)*Math.sin(.48+2.21*v),.117+.746*v);
    return [x,y,z+.0041+.0056*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
   };
   surface(a.fore,chartCloth(2,2),card,26,22);
   for(const u of [.085,.92])stitch(a.fore,line(card,u,24));
   const [x,y,z]=card(.59,.66);ball(a.fore,gold,x,y,z+.0026,.0038,.0041,.0022);
  }
 }
}
