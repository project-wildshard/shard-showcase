import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { hash, noise, texture } from './materials.mjs';

const BED_X=-1.23, ZA=-1.90, ZB=.42, TOP=.445;
const mix=(a,b,t)=>a+(b-a)*t;
const soft=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
const peak=(x,r)=>Math.exp(-((x/r)**2));

/** Adds a compact single bed. Z negative is the head. No external art assets. */
export function buildBed(T, room, options={}) {
 const resolve=typeof document!=='undefined';
 const bed=new T.Group();bed.name='Bedroom/Low oak platform bed';
 bed.userData={collision:[BED_X-.53,BED_X+.53,ZA-.06,ZB+.035],assetId:'watcher.prologue.bed'};
 const grain=resolve?texture('oak',256):null, weave=resolve?texture('cloth',256):null;
 if(grain)grain.repeat.set(1,2.5);
 if(weave)weave.repeat.set(12,17);
 const mat=(color,roughness,extras={})=>new T.MeshStandardMaterial({color,roughness,...extras});
 const wood=mat(0xf7e7d4,.62,{map:grain});
 const woodEdge=mat(0xe8d5bc,.66,{map:grain});
 const darkWood=mat(0x49332a,.76,{map:grain});
 const linen=mat(0xece4d2,.96,{map:weave,bumpMap:weave,bumpScale:.00047});
 const offwhite=mat(0xf9f0de,.94,{map:weave,bumpMap:weave,bumpScale:.00037});
 const thread=mat(0xc7bbab,.94);
 const blueThread=mat(0x516075,.96);
 const cloth=new T.MeshPhysicalMaterial({color:0xffffff, roughness:.94,map:weave,bumpMap:weave,bumpScale:.0006,side:T.DoubleSide,sheen:0.19,sheenColor:0x657188,sheenRoughness:.91,vertexColors:true});
 const indigo=new T.Color(0x303e60),deep=new T.Color(0x26334f),salt=new T.Color(0xc6c5bc),chalk=new T.Color(0xe3dccd), foldDark=new T.Color(0x637083);
 const box=(name,w,h,d,x,y,z,m,r=.009)=>{
  const o=new T.Mesh(new RoundedBoxGeometry(w,h,d,3,r),m);o.name=name;o.position.set(x,y,z);
  o.castShadow=true;o.receiveShadow=true;bed.add(o);return o;
 };
 const surf=(name,cols,rows,fn,m,pigment)=>{
  const p=[],uv=[],colors=[],idx=[];
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
   const u=i/cols,v=j/rows,q=fn(u,v);p.push(...q);uv.push(u,v);
   if(pigment)colors.push(...pigment(u,v,q).toArray());
   if(i<cols&&j<rows){const a=i+j*(cols+1),b=a+cols+1;idx.push(a,b,a+1,a+1,b,b+1);}
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setIndex(idx);
  if(pigment)g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.computeVertexNormals();const o=new T.Mesh(g,m);o.name=name;o.castShadow=true;o.receiveShadow=true;bed.add(o);return o;
 };
 const cord=(name,pts,r,m,closed=false)=>{
  const path=new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a)),closed);
  const o=new T.Mesh(new T.TubeGeometry(path,pts.length*2,r,5,closed),m);
  o.name=name;o.castShadow=true;o.receiveShadow=true;bed.add(o);return o;
 };
 const elev=.198,mid=(ZA+ZB)/2;
 box('Shadowed oak platform core',.955,.125,2.24,BED_X,elev,mid,darkWood);
 box('Oak deck with eased corners',1.062,.062,2.36,BED_X,.265,mid,wood,.013);
 for(const s of [-1,1]){
  box('Long side rail '+s,.046,.093,2.305,BED_X+s*.499,.21,mid,woodEdge,.007);
  for(const q of [-1,1]){
   box('Inset oak leg '+s+'/'+q,.065,.193,.065,BED_X+s*.421,.102,mid+q*1.022,woodEdge,.007);
   box('Felt foot '+s+'/'+q,.066,.013,.066,BED_X+s*.421,.0065,mid+q*1.022,darkWood,.003);
  }
 }
 box('Foot fascia',.985,.105,.055,BED_X,.205,ZB-.011,wood,.008);
 box('Headboard vertical plank',1.056,.390,.055,BED_X,.469,ZA-.012,wood,.011);
 box('Headboard cap',1.077,.033,.070,BED_X,.674,ZA-.011,woodEdge,.009);
 for(const s of [-1,1]){
  box('Headboard oak end stile '+s,.050,.456,.068,BED_X+s*.502,.445,ZA-.010,woodEdge,.007);
 }
 box('Mattress off-white fitted cotton',.998,.161,2.251,BED_X,.3655,mid+.005,offwhite,.037);
 const piping=[];
 for(let i=0;i<64;i++){
  const a=i/64*Math.PI*2,c=Math.cos(a),s=Math.sin(a),w=n=>Math.sign(n)*Math.pow(Math.abs(n),.11);
  piping.push([BED_X+.491*w(c),.331,mid+.005+1.115*w(s)]);
 }
 cord('Mattress lower piping',piping,.0027,thread,true);

 // Parametric drape uses a wrapped mattress cross-section: sides fall
 // continuously along the rounded top edge instead of intersecting rigid pads.
 function duvet(u,v){
  const a=(2*u-1),edge=Math.abs(a);
  const z=-1.440+1.910*v+.035*a+.054*Math.sin(a*4.7+.9)*peak(v-.98,.22);
  const spread=.580+.014*Math.sin(v*7.4+.31)+.010*Math.sin(v*21.7+1.3);
  const x=BED_X-.008+a*spread+.009*Math.sin(v*5.2)*edge;
  // Let gravity take over only outside the upholstered mattress, so
  // the drape's valleys and dangling edges cannot expose the pad.
  const skirt=soft(.505,.593,Math.abs(x-BED_X));
  const foot=soft(.399,.534,z);
  const valley=peak(a+.19+.18*Math.sin(v*5.6),.15);
  const r1=peak(a-.42-.15*Math.sin(v*5.1+.2),.12);
  const r2=peak(a+.61-.15*Math.cos(v*6.5-.4),.11);
  const gathered=peak(v-(.12+.082*Math.sin(a*2.5-.8)),.061);
  const shortFold=.024*peak(v-(.54+.10*Math.sin(a*3.7+.3)),.034)*peak(a-.27,.46);
  const twist=peak(v-(.34+.16*a+.069*Math.sin(a*3.5)),.026)*peak(a+.36,.36);
  const pooled=peak(v-.68-.038*Math.sin(a*8),.032)*peak(a-.32,.52);
  const lengthFold=.044*r1+.052*r2-.020*valley+.067*gathered+shortFold+.034*twist-.012*pooled;
  const subtle=.009*Math.sin(22*a+9*v+3*noise(3*a,4*v))*peak(v-.28,.52);
  const flutes=.017*skirt*Math.sin(v*32+Math.cos(a*4)+a*2)+.007*skirt*Math.sin(v*63+.3);
  const drape=skirt*(.135+.038*soft(.14,.94,v)+.014*Math.sin(v*8.6))+.100*foot*(1-.73*skirt);
  const y=TOP+.034+lengthFold*(1-.69*skirt)+subtle*(1-.8*foot)+flutes-drape;
  return[x,y,z];
 }
 const tint=new T.Color();
 function dye(u,v,p){
  // 5 asymmetrical narrow woven bands, with a cream folded top return.
  const top=1-soft(.102,.118,v+.012*Math.sin(u*10));
  const broad=soft(.20,.70,v);
  const cell=Math.sin(v*34+.25);
  const thin=soft(.935,.992,Math.sin(v*12.7+.8))*.19+.032*soft(.90,.994,Math.sin(v*76+.4));
  const selv=.14*(soft(.925,1,Math.abs(u*2-1)));
  const fog=.09*(noise(u*11,v*11)-.28)+.035*(hash(u*683,v*200)-.5);
  tint.copy(indigo).lerp(deep,.36*broad+.14*selv).lerp(salt,thin+selv).lerp(chalk,top*.99);
  tint.lerp(foldDark,.16*peak(2*u-1+.19+.18*Math.sin(v*5.6),.17)*(1-top));
  tint.multiplyScalar(1+fog+.075*(p[1]-TOP)/.09);
  return tint;
 }
 const duvetMesh=surf('Indigo cotton duvet with rolled cream header and draped folds',67,99,duvet,cloth,dye);
 duvetMesh.userData={cloth:true,profile:'fixed sculpt; replaceable with cloth sim'};
 const border=[];
 for(let i=0;i<41;i++)border.push(duvet(i/40,0));
 for(let i=1;i<50;i++)border.push(duvet(1,i/50));
 for(let i=40;i>=0;i--)border.push(duvet(i/40,1));
 for(let i=49;i>0;i--)border.push(duvet(0,i/50));
 cord('Duvet dark bound selvage',border,.0021,blueThread,true);
 const header=Array.from({length:26},(_,i)=>{
  const p=duvet(.026+.948*i/25,.116);p[1]+=.0014;return p;
 });
 cord('Header parallel edge topstitch',header,.0010,blueThread);
 for(let j=0;j<2;j++){
  const u=j?.966:.034;
  const stitch=Array.from({length:31},(_,i)=>{const p=duvet(u,.142+.82*i/30);return [p[0],p[1]+.0015,p[2]];});
  cord('Side panel woven stitch '+j,stitch,.0009,blueThread);
 }

 // Pillowcases have padded centers, a very narrow pinched seam and
 // different stuffing distribution, not scaled spheres or identical copies.
 const pillowcase=new T.MeshPhysicalMaterial({color:0xf2ead8,roughness:.97,map:weave,bumpMap:weave,bumpScale:.00035,side:T.DoubleSide,sheen:.22,sheenColor:0xe5ddce});
 const pillowSeam=mat(0xcfc4ac,.89);
 function pillow(name,cx,cz,w,d,theta,lift,seed){
  const c=Math.cos(theta),s=Math.sin(theta),N=48,M=15;
  const q=(u,v,side)=>{
   const a=u*Math.PI*2,h=1-v;
   const sc=t=>Math.sign(t)*Math.pow(Math.abs(t),.43);
   const ca=Math.cos(a),sa=Math.sin(a);
   const flute=.008*peak(h-.78,.26)*(Math.sin(a*10+seed)+.27*Math.sin(a*19+.8));
   const x=(w*.5+flute)*sc(ca)*h,z=(d*.5+flute)*sc(sa)*h;
   const loft=Math.pow(1-h*h,.72)*(.061+.014*Math.cos(3*x+seed)*Math.cos(13*z));
   const wave=.003*Math.sin(a*9+seed)*h**5+.009*z/d;
   return [cx+x*c-z*s,TOP+lift+wave+side*loft*(side>0?1:.30),cz+x*s+z*c];
  };
  const obj=surf(name,N,M,(u,v)=>q(u,v,1),pillowcase);
  obj.castShadow=true;
  surf(name+' bottom',N,M,(u,v)=>q(1-u,v,-1),pillowcase);
  cord(name+' turned seam',Array.from({length:48},(_,i)=>q(i/48,0,1)),.0014,pillowSeam,true);
 }
 pillow('Main ecru pillow, half-compressed',BED_X-.095,-1.631,.642,.365,-.097,.037,.5);
 pillow('Smaller cotton sham, offset',BED_X+.167,-1.535,.418,.316,.173,.066,2.83);

 if(options.rug===true){
  const rug=new T.MeshPhysicalMaterial({color:0x485260,roughness:1,map:weave,bumpMap:weave,bumpScale:.001,sheen:.48,sheenColor:0x778aa0});
  const rugEdge=mat(0x586473,.98,{map:weave});
  box('Low indigo bedside runner',.454,.010,.835,-.491,.008,-.079,rug,.004);
  for(const z of [-.455,.298]){
   box('Woven pinstripe',.424,.002,.008,-.491,.016,z,rugEdge,.0005);
   box('Woven pinstripe',.424,.002,.004,-.491,.016,z+.015,rugEdge,.0005);
  }
 }
 if(room?.isObject3D)room.add(bed);
 return bed;
}
