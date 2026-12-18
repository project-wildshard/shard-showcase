import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { hash, noise, texture } from './materials.mjs';

const BED_X=-1.23, ZA=-1.90, ZB=.42, TOP=.445;
const mix=(a,b,t)=>a+(b-a)*t;
const soft=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
const peak=(x,r)=>Math.exp(-((x/r)**2));

/** Adds a compact single bed. Z negative is the head. No external art assets. */
export function buildBed(T, room, options={}) {
 const resolve=typeof document!=='undefined';
 const variant=options.style??-1;
 const bed=new T.Group();bed.name='Bedroom/Low oak platform bed';
 bed.userData={collision:[BED_X-.53,BED_X+.53,ZA-.06,ZB+.035],assetId:'watcher.prologue.bed'};
 const grain=resolve?texture('oak',256):null, weave=resolve?texture('cloth',256):null;
 if(grain)grain.repeat.set(1,2.5);
 if(weave)weave.repeat.set(12,17);
 const mat=(color,roughness,extras={})=>new T.MeshStandardMaterial({color,roughness,...extras});
 const wood=mat(options.colors?.[1]??0xf7e7d4,.62,{map:grain});
 const woodEdge=mat(0xe8d5bc,.66,{map:grain});
 const darkWood=mat(0x49332a,.76,{map:grain});
 const linen=mat(0xece4d2,.96,{map:weave,bumpMap:weave,bumpScale:.00047});
 const offwhite=mat(0xf9f0de,.94,{map:weave,bumpMap:weave,bumpScale:.00037});
 const thread=mat(0xc7bbab,.94);
 const blueThread=mat(0x516075,.96);
 const cloth=new T.MeshPhysicalMaterial({color:0xffffff, roughness:.94,map:weave,bumpMap:weave,bumpScale:.0006,side:T.DoubleSide,sheen:0.19,sheenColor:0x657188,sheenRoughness:.91,vertexColors:true});
 const indigo=new T.Color(options.colors?.[0]??0x303e60),deep=options.colors?new T.Color(options.colors[0]).multiplyScalar(.66):new T.Color(0x26334f),salt=new T.Color(0xc6c5bc),chalk=new T.Color(0xe3dccd), foldDark=new T.Color(0x637083);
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

 // A compressed shoulder/seat lane keeps the authored wake poses on the
 // same mattress. The free corners fall rather than scaling the whole blanket.
 function duvet(u,v){
  const a=2*u-1,s=Math.sign(a),e=Math.abs(a);
  const seat=peak(v-.373,.114),shoulder=peak(v-.151,.24)*peak(a+.02,.30);
  const foldX=.042*Math.sin(v*9.1+.5)+.018*Math.sin(v*24+1.7);
  const half=.535+.057*soft(.18,.85,v)+.020*Math.sin(v*17.1)+.035*peak(v-.69,.17);
  const inner=BED_X+.007*peak(v-.7,.45);
  const x=inner+a*half+e*e*foldX*(.44+.56*soft(.18,.71,v));
  // V mapping runs to a real loose foot, with asymmetric tucked and loose tips.
  const z=-1.437+1.96*v+.037*a+.043*Math.sin(a*5.2+1.1)*soft(.68,.99,v)
   -.091*peak(a+.78,.29)*soft(.74,1,v)+.016*Math.sin(a*7.2)*(1-v)**4;
  const overSide=soft(.501,.624,Math.abs(x-BED_X));
  const overFoot=soft(.397,.545,z);
  const headRoll=.055*peak(v-(.09+.027*Math.sin(a*3.6)-.021*a),.038)*(.42+.58*peak(a+.37,.55));
  const sweep1=peak(a-(.25-.49*v+.11*Math.sin(v*7.1)),.15+.035*v)*peak(v-.58,.33);
  const sweep2=peak(a-(-.64+.46*v+.068*Math.sin(v*12.2)),.103+.075*v)*peak(v-.65,.31);
  const bank=peak(v-(.61+.13*a+.10*Math.sin(a*3.9+.62)),.047)*peak(a-.17,.70);
  const kicked=peak(v-(.82-.051*Math.sin(a*5.4)),.075)*peak(a-.57,.32);
  const channel=peak(a-(.17-.42*v+.097*Math.sin(v*8.7)),.095)*peak(v-.63,.33);
  const radius=.026+.048*peak(v-.61,.35);
  const pinch=peak(v-(.309+.098*a+.052*Math.sin(a*8.4)),radius)*peak(a+.58,.34);
  const recovery=1-.81*seat*soft(.08,.68,a)-.84*shoulder;
  const profileScale=[1.16,1.04,.84,1.26][variant]??1;
 const relief=profileScale*(.064*sweep1+.053*sweep2+.048*bank+.041*kicked+.040*pinch-.035*channel)*recovery;
  const wind=.0072*Math.sin(15*a+9*v+4*noise(3*a+4,v*5))*peak(v-.65,.43);
  const fall=overSide*(.172+.030*s+.018*Math.sin(v*13)+.033*peak(v-.76,.22))
   +.128*overFoot*(1-.67*overSide);
  const pleats=overSide*(.018*Math.sin(v*29+e*11)+.010*Math.sin(v*57-e*7))*soft(.25,.85,v);
  const base=TOP+.018-.016*seat*soft(.28,.82,a)-.010*shoulder;
  let y=base+headRoll+relief*(1-.59*overSide)+wind+pleats-fall;
  const support=(1-overSide)*(1-overFoot);
  y=Math.max(y,TOP+.006*support-.158*(1-support));
  return[x,y,z];
 }
 const tint=new T.Color();
 function dye(u,v,p){
  const a=2*u-1;
  // The turned-out cotton lining follows the top fold, including a narrow
  // woven reveal on the far and foot edges, rather than straight graphic bars.
  const turned=.11+.024*Math.sin(a*3.6)-.019*a;
  const top=1-soft(turned-.015,turned+.013,v);
  const trim=(1-soft(.006,.014,Math.abs(v-turned-.020)))*.21;
  const edge=soft(.934,1,Math.abs(a))*.27+soft(.973,1,v)*.11;
  const grain=.086*(noise(8*u+1,v*12)-.49)+.024*(hash(u*683,v*200)-.5);
  const loft=Math.max(-.36,Math.min(.14,(p[1]-TOP)*.72));
  tint.copy(indigo).lerp(deep,.20+.17*soft(.52,1,v)).lerp(salt,Math.min(.72,trim+edge));
  if(variant>=0){
  const edgeBand=1-soft(.015,.024,Math.abs(u-(variant===3?.842:.890)-.006*Math.sin(v*8)));
  const narrow=1-soft(.006,.013,Math.abs(u-.942));
  tint.lerp(chalk,(.68*edgeBand+.61*narrow)*(1-top));
 }
 tint.lerp(foldDark,.09*peak(a-.31+.34*v,.13)*(1-top));
  tint.lerp(chalk,top*.96).multiplyScalar(1+grain+loft);
  return tint;
 }
 const duvetMesh=surf('Cotton duvet: weighted skirt, loose corner and turned cream lining',79,107,duvet,cloth,dye);
 duvetMesh.userData={cloth:true,profile:'contact-aware drape with compressed wake/seat lane'};
 const border=[];
 for(let i=0;i<41;i++)border.push(duvet(i/40,0));
 for(let i=1;i<50;i++)border.push(duvet(1,i/50));
 for(let i=40;i>=0;i--)border.push(duvet(i/40,1));
 for(let i=49;i>0;i--)border.push(duvet(0,i/50));
 cord('Duvet dark bound selvage',border,.0021,blueThread,true);
 const header=Array.from({length:26},(_,i)=>{
  const u=.026+.948*i/25,a=2*u-1;const p=duvet(u,.110+.024*Math.sin(a*3.6)-.019*a+.021);p[1]+=.0014;return p;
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
  const pillowMaterial=variant>=0&&seed>2?pillowcase.clone():pillowcase;
  if(pillowMaterial!==pillowcase)pillowMaterial.color.set(options.colors[0]).multiplyScalar(variant===2?1.21:1.10);
  const obj=surf(name,N,M,(u,v)=>q(u,v,1),pillowMaterial);
  obj.castShadow=true;
  surf(name+' bottom',N,M,(u,v)=>q(1-u,v,-1),pillowMaterial);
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
