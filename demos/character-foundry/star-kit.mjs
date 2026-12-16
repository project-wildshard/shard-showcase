import * as T from 'three';
import {finish} from './garment-finish.mjs';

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

export function fitStar(slot,rig,draw){
 const {spine,b,L,trunk,arms,legs}=rig,{loft,row,fit,surface,strip,ball,material,follow}=draw;
 const midnight=finish(chartColor,'linen'),liner=finish(0x332d45,'cloth'),graphite=finish(0x4a3c47,'hide');
 const gold=material(threadColor,.61,.33),bright=material(0xe0be76,.53,.31),indigo=finish(0x4f526e,'cloth');
 const edge=(p,m,fn,v,r=.0022)=>strip(p,m,Array.from({length:25},(_,i)=>fn(i/24,v)),r);
 const arch=(u,v)=>{
  const q=2*u-1,a=q*1.47,r=b.waist+.036+.052*Math.sin(v*2.31);
  const fl=(.007*Math.cos(18*a-4*v)+.003*Math.sin(35*a))*Math.sin(Math.PI*v);
  return [(r+fl)*Math.sin(a),(-.057+.383*v-.026*v*q*q+.019*q*q)*L,.023+(.150+fl)*Math.cos(a)];
 };
 const fittedCuff=(a,single=false)=>{
  const y0=(single?-.214:-.226)*L;
  const collar=(u,v)=>{
   const phi=(u-.5)*Math.PI*2,r=b.arm*(.605+.164*v),scallop=.008*Math.sin(phi*2)*v;
   return [r*Math.sin(phi),y0+.046*L*v+scallop,(.035+.008*v)*Math.cos(phi)+.002];
  };
  surface(a.fore,graphite,collar,32,16);
  for(const v of [.08,.938])edge(a.fore, v>.8?gold:liner,collar,v,.0021);
 };
 const gorget=(u,v)=>{
  const a=(u-.5)*Math.PI*2,c=Math.cos(a),front=Math.max(0,c);
  const radius=.048+.061*v,roll=.006*Math.sin(Math.PI*v);
  return [(radius+roll)*Math.sin(a),(.389-.078*v-.044*front*(.20+.80*v))*L,.014+(.045+.062*v+roll)*c];
 };
 if(slot==='body'){
  loft(spine,midnight,fit(trunk.slice(0,-1),.014,.017));
  surface(spine,indigo,gorget,43,16);
  for(const v of [.09,.916])edge(spine,gold,gorget,v,.0018);
  surface(spine,chartCloth(8,10,.48),arch,56,29);
  for(const v of [.027,.964])edge(spine,gold,arch,v,.0024);
  for(const a of arms)fittedCuff(a,true);
  for(const side of [-1,1]){
   const lapel=(u,v)=>{
    const [x,y,z]=arch(.50+side*(.035+.271*v+(u-.5)*.116),.23+.75*v);
    return [x,y,z+.009+.008*Math.sin(Math.PI*u)];
   };
   surface(spine,indigo,lapel,18,24);
   for(const u of [.13,.91])strip(spine,gold,Array.from({length:22},(_,j)=>lapel(u,j/21)),.0018);
  }
  const lens=new T.Mesh(new T.TorusGeometry(.030,.0040,11,42),bright);
  lens.position.set(-.022,.184*L,.192);lens.rotation.y=-.075;spine.add(lens);
  for(let i=0;i<9;i++){
   const a=i/9*Math.PI*2;
   ball(spine,gold,-.022+.027*Math.sin(a),.184*L+.028*Math.cos(a),.195,.0027,.0027,.0022);
  }
  const lensCenter=ball(spine,material(0x7890a2,.31,.29),-.022,.184*L,.193,.017,.021,.0045);
  lensCenter.rotation.z=-.25;
  strip(spine,gold,[[-.022,.211*L,.196],[-.030,.278*L,.170],[-.077,.311*L,.123]],.0022);
 }else if(slot==='shoulders'){
  const mantle=(u,v)=>{
   const a=(u-.5)*2*Math.PI,c=Math.cos(a),s=Math.sin(a),fr=Math.max(0,c);
   const weighted=Math.sin(a+.24),sideFall=Math.max(0,weighted);
   const r=.064+(b.shoulder+.020+.031*weighted)*v;
   const fl=.0041*Math.cos(a*15+v*11)*Math.sin(Math.PI*v);
   const v0=.390-(.084+.068*fr+.069*sideFall)*v+.019*Math.sin(2*a)*v;
   return [(r+fl)*s,v0*L,.020+(.063+.095*v+fl)*c];
  };
  surface(spine,chartCloth(13,4,.48),mantle,72,23);
  for(const v of [.058,.902,.968])edge(spine,v>.95?liner:gold,mantle,v,v>.95?.0038:.0019);
  for(const a of arms){
   if(a.s<0){
    const shoulder=(u,v)=>{
     const q=2*u-1,t=q*1.23;
     return [a.s*.009+(b.arm*1.26+.014*v)*Math.sin(t),(.086-.105*v-.027*q*q)*L,.012+(.074+.008*v)*Math.cos(t)];
    };
    surface(a.arm,liner,shoulder,32,19);edge(a.arm,gold,shoulder,.91,.0021);
    const [x,y,z]=shoulder(.54,.63);ball(a.arm,gold,x,y,z+.004,.011,.014,.0052);
    continue;
   }
   const fringe=(u,v)=>{
    const q=2*u-1,t=q*1.27,d=Math.sin(Math.PI*v);
    return [a.s*.017+(b.arm*1.42+.021*d)*Math.sin(t),(.076-.146*v-.028*q*q+.010*q*v)*L,.010+(.077+.013*d)*Math.cos(t)];
   };
   surface(a.arm,liner,fringe,32,20);edge(a.arm,gold,fringe,.90,.0024);
   for(let i=0;i<7;i++){
    const [x,y,z]=fringe(.105+.13*i,.88);
    strip(a.arm,indigo,[[x,y,z],[x+.003,y-.015,z+.002],[x+.006,y-.034-.004*Math.cos(i),z-.004]],.00225);
   }
  }
 }else if(slot==='pants'){
  const silk=finish(0x393650,'linen');
  loft(spine,graphite,[row(-.058*L,b.hip+.027,.108),row(-.022*L,b.hip+.032,.119),row(.017*L,b.waist+.044,.117)]);
  for(const [i,l] of legs.entries()){
   const s=i?1:-1;
   loft(l.upper,silk,fit(l.thigh,.014,.018));loft(l.lower,silk,fit(l.shin,.008,.010));
   const gusset=(u,v)=>{
    const q=2*u-1,a=s*.76+q*(.63+.23*v);
    const fold=.006*Math.cos(q*Math.PI*4.4+v*5)*Math.sin(Math.PI*v);
    return [(b.leg*(.75+.44*v)+.014+fold)*Math.sin(a),(-.365+.385*v-.019*q*q)*L,.013+(.091+.046*v+fold)*Math.cos(a)];
   };
   surface(l.upper,chartCloth(3,5,.52),gusset,34,24);
   for(const x of [.08,.92])strip(l.upper,gold,Array.from({length:21},(_,j)=>gusset(x,j/20)),.0021);
   loft(l.lower,graphite,[row(-.241*L,.046,.060),row(-.212*L,.052,.067),row(-.202*L,.055,.069)]);
  }
 }else if(slot==='robe'){
  const lining=finish(0x442e44,'linen');
  loft(spine,midnight,fit(trunk.slice(0,-1),.017,.017));
  surface(spine,chartCloth(8,9,.45),arch,53,27);
  const collar=(u,v)=>{
   const a=(u-.5)*2*Math.PI,c=Math.cos(a),fr=Math.max(0,c),r=.057+.067*v;
   return [r*Math.sin(a),(.382-.072*v-.047*fr*fr*Math.sin(Math.PI*v*.74))*L,.014+(.056+.057*v)*c];
  };
  surface(spine,indigo,collar,47,18);
  for(const v of [.08,.925])edge(spine,v>.5?liner:gold,collar,v,.0028);
  for(const s of [-1,1]){
   const p=arms.find(a=>a.s===s);
   fittedCuff(p);
   const lapel=(u,v)=>{
    const q=2*u-1,[x,y,z]=arch(.50+s*(.033+.272*v)+q*(.038+.025*v),.21+.76*v);
    return [x,y,z+.011+.008*Math.sin(Math.PI*u)];
   };
   surface(spine,indigo,lapel,20,23);
   for(const u of [.08,.91])strip(spine,bright,Array.from({length:22},(_,j)=>lapel(u,j/21)),.0017);
  }
  for(const v of [.31,.45,.61,.744]){
   const [x,y,z]=arch(.46,v),[a,b,c]=arch(.55,v);
   strip(spine,graphite,[[x,y,z+.016],[(x+a)*.5,y-.004,(z+c)*.5+.019],[a,b,c+.016]],.0032);
   ball(spine,gold,x,y,z+.021,.006,.005,.003);ball(spine,gold,a,b,c+.020,.005,.0048,.0032);
  }
  for(const [i,l] of legs.entries()){
   loft(l.upper,liner,fit(l.thigh,.011,.013));loft(l.lower,liner,fit(l.shin,.009,.011));
   const s=i?1:-1;
   for(const back of [false,true]){
    const cloth=follow(l.upper,s,back);
    const tails=(u,v)=>{
     const q=2*u-1,a=s*(back?.68:.79)+q*(.92+.25*v),fl=.008*Math.cos(9*a+4*v)*Math.sin(Math.PI*v);
     const r=.122+.053*v+fl,sw=.065*v**3*(q*s-.17);
     return [r*Math.sin(a)+s*.015*v,(.059-.502*v+sw)*L,(back?-1:1)*(.148+.035*v+fl)*Math.cos(a)];
    };
    surface(cloth,back?midnight:chartCloth(4,8,.55),tails,42,24);
    for(const v of [.84,.973])edge(cloth,v>.9?bright:indigo,tails,v,v>.9?.0032:.0075);
    for(const u of [.079,.915])strip(cloth,gold,Array.from({length:26},(_,j)=>tails(u,j/25)),.00175);
   }
  }
 }else if(slot==='boots'){
  const suede=finish(0x3c3749,'hide'),rubber=material(0x24212a,.98);
  for(const l of legs){
   loft(l.foot,rubber,[row(-.071,.051,.109,.053),row(-.057,.056,.108,.054),row(-.050,.053,.105,.054)]);
   loft(l.foot,suede,[row(-.056,.053,.110,.053),row(-.029,.050,.101,.051),row(.011,.044,.071,.029),row(.040,.037,.051,.008)]);
   loft(l.lower,suede,[row(-.394*L,.044,.052,.003),row(-.333*L,.048,.056,.003),row(-.235*L,.055,.069,.003)]);
   const satin=(u,v)=>{
    const q=2*u-1,a=q*1.76;
    return [(.048+.010*v)*Math.sin(a),(-.375+.171*v+.022*(1-q*q)*v)*L,.013+(.057+.018*v)*Math.cos(a)];
   };
   surface(l.lower,chartCloth(3,4,.46),satin,32,18);
   for(const v of [.24,.86])edge(l.lower,gold,satin,v,.0021);
   const toe=(u,v)=>{
    const q=2*u-1,a=q*1.11;
    return [(.055-.013*v)*Math.sin(a),-.042+.054*v+.007*(1-q*q),.048+(.116-.064*v)*Math.cos(a)];
   };
   surface(l.foot,indigo,toe,27,14);edge(l.foot,bright,toe,.78,.0019);
   for(const s of [-1,1])ball(l.foot,bright,s*.033,.008,.103,.006,.0055,.0038);
  }
 }else if(slot==='gloves'){
  for(const a of arms){
   loft(a.fore,graphite,fit(a.forearm.slice(0,-1),.016,.015));
   const bracer=(u,v)=>{
    const q=2*u-1,t=q*1.43,r=b.arm*.60+.029*v;
    return [r*Math.sin(t),(-.224+.153*v+.018*(1-q*q))*L,.012+(.045+.021*v)*Math.cos(t)];
   };
   surface(a.fore,chartCloth(4,5,.48),bracer,36,21);
   for(const v of [.08,.92])edge(a.fore,gold,bracer,v,.0026);
   const tab=(u,v)=>{const q=2*u-1;return [q*(.030-.005*v),(-.043-.046*v+.009*a.s*q)*L,.022+.008*(1-q*q)*Math.sin(Math.PI*v)];};
   surface(a.hand,graphite,tab,25,15);edge(a.hand,gold,tab,.85,.0021);
   const [x,y,z]=bracer(.53,.67);ball(a.fore,bright,x,y,z+.0045,.0075,.0088,.0037);
  }
 }
}
