import {buildCivicCornerWatch} from './civic-corner-watch.mjs';
import {projectLaneGallery} from './civic-projected-galleries.mjs';
import * as T from 'three';
import {drafter,prism,surf,tag} from './rebuilt-block.mjs';
import {chamberPlans,chamberProfile,carveWatchChamber} from './civic-watch-chambers.mjs';
import {laneLoggias,laneLoggiaCut,cutLaneLoggia} from './civic-lane-loggias.mjs';
import {addCivicArris} from './civic-arris.mjs';
import {addCivicLaneBase} from './civic-lane-bases.mjs';
import {towerWorkOpenings,workCut,buildTowerWorkBay,seatedFlanks} from './outer-work-bays.mjs';
const C=v=>new T.Color(v);
const F=n=>{const x=Math.sin(n*54.873+.784)*36238.78;return x-Math.floor(x);};
const kept={tower08:[-16,-9,-18,-7],tower09:[-16,-9,7,18],gateLane:[-18,0,-6.6,6.6]};
const arch=(x,b,w,shoulder)=>{
 const r=w/2,p=[[x-r,b],[x+r,b],[x+r,shoulder]];
 for(let i=1;i<=20;i++){const a=Math.PI*i/20;p.push([x+r*Math.cos(a),shoulder+r*Math.sin(a)]);}
 return p;
};
const stoneTones=['#a09780','#9a8d76','#a99b7d','#938c77','#a29883','#b09b77'];
function elevation(d,{w,h,id,face,frame,workBays=false,laneBases=null,watchChambers=false,laneLoggiasEnabled=false,projectedGalleries=false}){
 const civic=face==='west',lane=id===8?face==='south':face==='north',primary=civic||lane;
 const limestone=C(id===8?'#a39b82':'#a49b89'),shade=C('#6e6654'),oak=C('#494039');
 const floorSplit=lane&&laneBases?1.17+6*(h-1.17)/26:0;
 const door=(lane?[{x:civic?-.28:.56,w:1.58,b:.064,shoulder:1.92,door:true}]:[]);
 const tiers=civic?[[3.15,1.09],[5.77,1.16],[8.36,1.33]]:lane?[[4.37,.84],[7.0,1.04],[9.05,1.06]]:[[3.68,.67],[7.22,.78],[9.06,.73]];
 const chambers=watchChambers&&civic?chamberPlans[id].map(q=>({...q,chamber:true})):[];
 const laneLoggia=lane&&laneLoggiasEnabled?{...laneLoggias[id],laneLoggia:true}:null;
 const openings=door.concat(tiers.flatMap(([b,w],i)=>{
  if((chambers.length||laneLoggia)&&i<2)return [];
  const xx=civic?(i===2&&id===9?[0]:[-w*1.73,w*1.73]):lane?[-w*1.32,w*1.32]:face==='east'&&i===1?[-1.02,1.02]:[0];
  return xx.map(x=>({x,b,w,shoulder:b+(civic?.99:.78),door:false}));
 }));
 openings.push(...chambers);
 if(laneLoggia)openings.push(laneLoggia);
 const work=workBays?towerWorkOpenings(w,id,face):[];openings.push(...work);
 const v=(x,y)=>new T.Vector2(x,y);
 const profile=new T.Shape([v(-w/2,floorSplit),v(w/2,floorSplit),v(w/2,h),v(-w/2,h)]);
 for(const q of openings)if(!floorSplit||!q.door)profile.holes.push(new T.Path((q.chamber?chamberProfile(q):q.laneLoggia?laneLoggiaCut(q):q.workBay?workCut(q):arch(q.x,q.b,q.w,q.shoulder)).map(p=>v(...p))));
 d.add('limestone',new T.ExtrudeGeometry(profile,{depth:.47,bevelEnabled:false}).translate(0,0,-.48),shade.clone().lerp(limestone,.63),frame,.013);
 const poly=(m,p,a,z,c)=>d.add(m,prism(p,a,z),c,frame,.023);
 const box=(m,w,h,k,x,y,z,c)=>d.box(m,w,h,k,x,y,z,c,frame);
 const soft=(x,y)=>openings.some(q=>{
  if(y<q.b-.037||y>q.shoulder+(q.bend??q.w/2)+.18)return false;
  return Math.abs(x-q.x)<q.w/2+.23;
 });
 // Fit real small ashlar courses around all bays. Leave full dark reveal,
 // rather than drawing brick outlines across the aperture.
 const lines=[0,.234,.459,.681,.916,1.173];
 let blocks=0;
 for(let i=0;i<31;i++){
  const y=i<5?lines[i]:1.17+(i-5)*(h-1.17)/26;
  const top=i<5?lines[i+1]:1.17+(i-4)*(h-1.17)/26;
  const seed=i*21+id*71+face.charCodeAt(0)*4;
  for(let x=-w/2+.006,j=0;x<w/2-.044;j++){
   const end=Math.min(w/2-.008,x+(i<5?.49:.397)+.54*F(seed+j*7)+(j===0&&i%2===0?-.21:0));
   if(end-x>.091&&![x,end,(x+end)/2].some(xx=>[y,top,(y+top)/2].some(yy=>soft(xx,yy)))){
    const bevel=.025+.013*F(seed+j);
    const p=[[x+bevel,y+.021],[end-bevel,y+.014],[end,y+.072],[end-.017,top-.021],[x+bevel,top-.014],[x,y+.107]];
    const hue=limestone.clone().lerp(C(stoneTones[Math.floor(F(seed*19+j*8)*stoneTones.length)]),.43).multiplyScalar((i<5?.82:.93)+.17*F(j*116+seed));
    if(floorSplit&&i<11)d.reserveShadingSeeds(1);
    else {poly('limestone',p,-.016,(i<5?.092:.025)+.040*F(seed*28+j*2),hue);blocks++;}
   }
   x=end+.011;
  }
 }
 const rooms=[];let laneGallery=null;
 for(const [index,q] of openings.entries()){
  if(q.laneLoggia){
   laneGallery=projectedGalleries?
    d.preserveShading(ref=>cutLaneLoggia(ref,frame,q,id),()=>projectLaneGallery(d,frame,q,id)):
    cutLaneLoggia(d,frame,q,id);
   continue;
  }
  if(q.chamber){rooms.push(carveWatchChamber(d,frame,q,id,index));continue;}
  const j=chambers.length?index+4-(q.workBay?chambers.length:0):index;
  if(floorSplit&&q.door){d.reserveShadingSeeds(40);continue;}
  if(q.workBay){buildTowerWorkBay(d,frame,q,id,j);continue;}
  const {x,b,w,shoulder,door}=q,r=w/2;
  const path=arch(x,b,w,shoulder);
  poly(door?'oak':'glass',path,-.64,-.59,door?oak:C('#2c3837'));
  for(const sign of [-1,1]){
   for(let i=0,n=door?7:4;i<n;i++){
    const y=b+(i+.5)*(shoulder-b)/n,k=(shoulder-b)/n-.014;
    box('limestone',.166,k,.259,x+sign*(r+.079),y,.044,limestone.clone().multiplyScalar(.81+.21*F(i*16+j*7+sign)));
   }
  }
  for(let i=0;i<13;i++){
   const a=Math.PI*i/13+.012,e=Math.PI*(i+1)/13-.012;
   const outer=r+.165+(i===6?.026:0);
   poly('limestone',[[x+r*Math.cos(a),shoulder+r*Math.sin(a)],[x+outer*Math.cos(a),shoulder+outer*Math.sin(a)],[x+outer*Math.cos(e),shoulder+outer*Math.sin(e)],[x+r*Math.cos(e),shoulder+r*Math.sin(e)]],-.080,.14,limestone.clone().multiplyScalar(.79+.24*F(id*12+j*23+i)));
  }
  box('limestone',w+.27,.11,.27,x,b-.044,.069,limestone.clone().multiplyScalar(.94));
  if(!door){
   box('iron',.049,shoulder-b+r,.074,x,(b+shoulder+r)/2,-.39,oak);
   box('iron',w,.046,.079,x,shoulder-.13,-.39,oak);
  }else{
   for(let i=0;i<10;i++)box('oak',w/10-.011,shoulder-b-.016,.062,x+(i-4.5)*w/10,(shoulder+b)/2,-.53,oak.clone().multiplyScalar(.76+.26*F(i+id)));
   box('iron',w-.06,.079,.08,x,b+.38,-.501,C('#727166'));
  }
 }
 for(const y of [1.14,10.51,10.78]){
  const heavy=y<2,dec=heavy?.086:.168;
  if(floorSplit&&heavy)d.reserveShadingSeeds(1);
  else box('limestone',w+(heavy?.021:.064),.122,dec,0,y,dec*.48,limestone.clone().multiplyScalar(heavy?.88:1.03));
 }
 const lowerLane=floorSplit?addCivicLaneBase(laneBases,{w,high:floorSplit,id,frame}):null;
 return {face,primary,...(rooms.length?{rooms}:{}),openingCount:openings.length,blocks,...(lowerLane?{lowerLane}:{}),...(laneGallery?{laneGallery}:{}),...(work.length?{workBays:work.map(q=>[q.x,q.w,q.b,q.shoulder+q.bend])}:{})};
}
function crown(d,{w,k,h,id,frame}){
 const base=C(id===8?'#8d8571':'#968b77'),cap=C(id===8?'#9b9077':'#a89c84');
 const b=(m,w,h,k,x,y,z,c)=>d.box(m,w,h,k,x,y,z,c,frame);
 // Keep the original roof deck and landmark viewpoints in the middle.
 // Merlons occupy only a perimeter strip, with a lower lane-side wall.
 b('limestone',w+.19,.171,k+.19,0,h+.144,0,cap);
 const top=h+.59;
 for(const hand of [-1,1]){
  const x=hand*(w*.5-.14),z=hand*(k*.5-.14);
  b('limestone',.29,.52,k+.10,x,h+.53,0,base);
  b('limestone',w-.30,.52,.29,0,h+.53,z,base);
  for(let i=0;i<6;i++){
   const zz=(i/5-.5)*(k-.67),xx=(i/5-.5)*(w-.68);
   const corner=i%5===0;
   const depth=id===8&&hand===-1?.54:.64;
   const y=top+.40+(corner?.06:0);
   b('limestone',.41,depth,.74,x,y,zz,cap.clone().multiplyScalar(.87+.21*F(i+id*3)));
   b('limestone',.32,.064,.82,x,y+depth*.5+.031,zz,cap);
   if(!corner){
    b('limestone',.62,depth,.41,xx,y,z,cap.clone().multiplyScalar(.82+.23*F(i*53+id)));
    b('limestone',.69,.065,.31,xx,y+depth*.5+.031,z,cap);
   }
  }
 }
}
// W70: a roof one can recognize from street and parapet eye height.
function fittedCrown(d,{w,k,h,id,frame}){
 const base=C(id===8?'#888573':'#978975'),cap=C(id===8?'#a59b83':'#b0a087');
 const mortar=base.clone().multiplyScalar(.71);
 const box=(m,w,y,k,x,Y,z,c)=>d.box(m,w,y,k,x,Y,z,c,frame);
 const stone=(x,z,w,len,floor,top,key,tone)=>{
  const cuts=[[-.46,-.39],[-.30,-.49],[.39,-.47],[.48,-.24],[.47,.36],[.25,.48],[-.37,.46],[-.49,.29]];
  const v=[],ix=[];
  for(const [i,[y,scale]] of [[floor,.96],[top-.037,1],[top,.91]].entries()){
   for(const [j,[a,b]] of cuts.entries()){
    const xx=x+(a+.043*(F(key+j*13)-.5))*w*scale;
    const zz=z+(b+.064*(F(key+j*31)-.5))*len*scale;
    v.push(xx,y+.009*(F(key+j*27)-.5),zz);
    if(i){const q=(i-1)*8+j,r=(i-1)*8+(j+1)%8;ix.push(q,q+8,r,r,q+8,r+8);}
   }
  }
  for(let i=1;i<7;i++)ix.push(16,17+i,16+i);
  d.add('limestone',surf(v,ix),tone,frame,.024);
 };
 // Cap slab carries the exact old visible height, with paving fitted into it.
 box('limestone',w+.17,.155,k+.17,0,h+.135,0,mortar);
 let flags=0,faceBlocks=0,caps=0;
 for(let r=0,z=-k*.5+.20;z<k*.5-.29;r++){
  const seed=id*337+r*3379,dz=Math.min(.43+.13*F(seed+132),k*.5-.20-z);
  if(dz<.13)break;
  for(let j=0,x=-w*.5+.19;x<w*.5-.28;j++){
   const sx=Math.min(.57+.19*F(seed+j*131)+(j===0&&r%2===1?-.22:0),w*.5-.17-x);
   if(sx<.09)break;
   const wear=.73+.27*F(seed+j*122);
   stone(x+sx*.5,z+dz*.5,sx,dz,h+.302,h+.313+.007*F(seed+j*87),seed+j*27,base.clone().lerp(cap,wear*.56).multiplyScalar(.82+.23*F(seed+j*3)));
   x+=sx;flags++;
  }
  z+=dz;
 }
 const wall=(across,side)=>{
  const l=across?k:w-.65,e=(across?w:k)*.5-.145;
  const point=(u,v)=>across?[side*(e+v),u]:[u,side*(e+v)];
  // Battered courses stay on the old edge line and leave the original roof centre and seats clear.
  for(let t=0;t<3;t++){
   for(let j=0,u=-l*.5;u<l*.5-.055;j++){
    const seed=id*179+t*113+j*17+side*37+(across?556:0);
    const step=Math.min(.44+.26*F(seed)+(j===0&&t%2?.18:0),l*.5-u);
    if(step<.07)break;
    const [x,z]=point(u+step*.5,-.015);
    const thick=.34-.027*t;
    stone(x,z,across?thick:step,across?step:thick,h+.21+t*.19,h+.40+t*.19,seed,base.clone().lerp(cap,.21+.43*F(seed+35)).multiplyScalar(.85+.23*F(seed+8)));
    u+=step;faceBlocks++;
   }
  }
  const count=across?6:5;
  for(let j=0;j<count;j++){
   if(!across&&(j===0||j===count-1))continue;
   const off=(j/(count-1)-.5)*(l-.56),seed=id*653+j*491+side*11+(across?31:0),[x,z]=point(off,-.015);
   const depth=side===-1&&id===8?.53:.62, long=.64+.071*F(seed);
   const tone=base.clone().lerp(cap,.29+.37*F(seed+41));
   for(let p=0;p<3;p++){
    const [xx,zz]=point(off+.026*(F(seed+p*17)-.5),-.025*p);
    stone(xx,zz,across?.40-p*.021:long-p*.018,across?long-p*.018:.40-p*.021,
     h+.771+p*depth/3,h+.784+(p+1)*depth/3,seed+p*73,tone.clone().multiplyScalar(.89+.19*F(seed+p*313)));
   }
   const top=h+.784+depth;
   stone(x,z,across?.415:long+.046,across?long+.046:.415,top-.028,top+.04,seed+71,cap);caps++;
  }
 };
 for(const side of [-1,1]){wall(true,side);wall(false,side);}
 return {flagstones:flags,parapetBlocks:faceBlocks,beveledCaps:caps,roofCenterRetained:true};
}
function aprons(d,floorY){
 const bounds=[[-18.2,-8.6,-8.13,-7.19],[-18.2,-8.6,7.19,8.13]],samples=[];
 let n=0;
 for(const [a,b,z0,z1] of bounds)for(let row=0;row<3;row++){
  const width=(z1-z0)/3,z=z0+(row+.5)*width;
  for(let x=a+.18*(row%2),i=0;x<b-.12;i++){
   const e=Math.min(b,x+.24+.40*F(row*108+i*39+z)),center=(x+e)/2;
   const ps=[[x+.027,z-width*.47],[e-.025,z-width*.47],[e-.011,z-width*.33],[e-.028,z+width*.47],[x+.031,z+width*.47],[x+.008,z+width*.26]];
   const support=ps.map(([x,z])=>floorY(x,z));
   if(support.every(y=>y!==null&&y>-.07&&y<.20)&&Math.max(...support)-Math.min(...support)<.035){
    const top=.016+.010*F(i*93+row),p=[],ix=[];
    for(let j=0;j<2;j++)for(const [k,[px,pz]] of ps.entries())p.push(j?px*.92+center*.08:px,support[k]+(j?top:.005),j?pz*.94+z*.06:pz);
    for(let k=1;k<5;k++)ix.push(6,6+k+1,6+k);
    for(let k=0;k<6;k++){const q=(k+1)%6;ix.push(k,k+6,q,q,k+6,q+6);}
    d.add('road',surf(p,ix),C(stoneTones[Math.floor(F(i*31+row*13)*stoneTones.length)]).multiplyScalar(.84+.17*F(i+row*82)),null,.021);
    if(i%7===0)samples.push([center,floorY(center,z),z]);n++;
   }
   x=e+.013;
  }
 }
 return {bounds,samples,laid:n,maxRaise:.026};
}
export function renovateCivicGatehouses({scene,base,lots,floorY,crownFinish=false,outerWorkBays=false,rebuildLaneBases=false,watchChambers=false,laneLoggiasEnabled=false,arrisEnabled=false,projectedGalleries=false,cornerWatches=false}){
 const laneBases=rebuildLaneBases?drafter():null;
 const ids=new Set([8,9]),d=drafter(),old=[],count=new Map(),built=[],retainedDecks=[];
 base.traverse(o=>{if(!o.isMesh)return;const id=tag(o,base);if(!ids.has(id))return;if(new RegExp('LOT[^0-9]*0?'+id+'_gatehouse_3$', 'i').test(o.name)){
  retainedDecks.push(o.name);
  if(crownFinish)o.material=new T.MeshStandardMaterial({
   name:o.material.name,color:id===8?'#706b5b':'#776859',roughness:.96
  });
  return;
 }
 count.set(id,(count.get(id)??0)+1);old.push(o);});
 if(count.size!==2||retainedDecks.length!==2)throw Error('Need both original civic gatehouse lots');
 for(const id of ids){
  const l=lots[id-1],coords=[l.x0,l.x1,l.z0,l.z1];
  if(coords.some((v,i)=>v!==kept['tower0'+id][i]))throw Error('Gatehouse footprint drifted');
  const w=l.x1-l.x0-.77,k=l.z1-l.z0-.75,h=l.h,cx=(l.x0+l.x1)/2,cz=(l.z0+l.z1)/2;
  const faces=[];
  for(const [face,r,x,z,width] of [['north',Math.PI,cx,l.z0+.375,w],['south',0,cx,l.z1-.375,w],['east',Math.PI*.5,l.x1-.385,cz,k],['west',-Math.PI*.5,l.x0+.385,cz,k]]){
   const frame=new T.Matrix4().makeRotationY(r).setPosition(x,0,z);
   const cfg={w:width,h,id,face,frame,workBays:outerWorkBays,laneBases};
   faces.push(watchChambers&&face==='west'?
    d.preserveShading(q=>elevation(q,cfg),()=>elevation(d,{...cfg,watchChambers:true})):
    laneLoggiasEnabled&&((id===8&&face==='south')||(id===9&&face==='north'))?
     d.preserveShading(q=>elevation(q,{...cfg,laneBases:laneBases?drafter():null}),()=>elevation(d,{...cfg,laneLoggiasEnabled:true,projectedGalleries})):
     elevation(d,cfg));
  }
  const cfg={w,k,h,id,frame:new T.Matrix4().makeTranslation(cx,0,cz)};
  const cap=crownFinish?fittedCrown(d,cfg):(crown(d,cfg),null);
  built.push({id,masked:count.get(id),faces,crownFinish:cap});
 }
 let supportCount=0;
 for(let x=-23;x<.0;x+=.32)for(const z of [-4.65,-2.3,0,2.3,4.65]){
  const y=floorY(x,z);
  if(y===null||y<-.086||y>.27)throw Error('Original gate passage is unsupported '+[x,y,z]);
  supportCount++;
 }
 const paving=aprons(d,floorY),group=new T.Group();group.name='Paired civic gatehouses with carved masonry';
 const workAprons=outerWorkBays?seatedFlanks(d,floorY,lots,[8,9]):null;
 const arris=arrisEnabled?[...ids].map(id=>({id,...addCivicArris(d,lots[id-1],id,floorY)})):null;
 const watches=cornerWatches?[...ids].map(id=>({id,...buildCivicCornerWatch(d,lots[id-1],id)})):null;
 const triangles=d.attach(group);scene.add(group);
 const lowerBatches=laneBases?laneBases.attach(group):null;
 old.forEach(o=>o.visible=false);
 return {built,paving,...(watches?{watches}:{}),...(arris?{arris}:{}),...(lowerBatches?{lowerBatches}:{}),...(workAprons?{workAprons}:{}),triangles,supportCount,protectedLane:kept.gateLane,gatePortalChanged:false,retainedDecks,monumentChanged:false,collisionTested:false};
}
